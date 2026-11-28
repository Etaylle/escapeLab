/**
 * The owner's own music as a pack the settings offer (docs/sound.md „Eigene Musik"):
 *
 *   pnpm --filter @escapelab/client music-import <pack-name>             imports the folder
 *   pnpm --filter @escapelab/client music-import <pack-name> --dry-run   says what it would do
 *   pnpm --filter @escapelab/client music-import <pack-name> --default   and makes it the default
 *   … --source "<where the pieces come from>" --licence "<on what terms>"
 *
 * The pieces lie in music-in/<pack-name>/ (git ignores the folder), each named by the place it
 * fills (src/world/packFile.ts SLOTS: menu-theme, lobby, title, calm, tense, critical, end-won,
 * end-lost) as an mp3, wav, m4a, flac or ogg. Any of them may be missing: such a place plays the
 * game's own score's piece (the pack `nachtschicht`), written into the pack in its place. A
 * pack.json beside them may give the pack's `name` — else the folder's — and where the pieces come
 * from and on what terms (`source`, `licence`), which the two flags give as well, and a title
 * for single pieces (`titles`: { "calm": "…" }); a piece without one is called by its place.
 *
 * A run reads the folder and says every problem at once — a file that names no place, with the
 * nearest one; two files for one place; a piece too short, too long, silent or clipped; a name
 * the game's own packs have — and then changes nothing. Else each piece is decoded with afconvert,
 * the silence before and after it cut away, a looped place (menu-theme, lobby, calm, tense,
 * critical) given its loop — the piece's start coming in over LOOP_FADE_MS as its end goes out,
 * from where its body ends (`bodyEndOf`), so that a song fading out over its last seconds is not
 * played through its fade — the title cut to TITLE_MAX_S with a fade, each encoded as AAC at the
 * packs' rate into public/music/packs/<id>/<place>.m4a, measured as encoded and brought to the
 * score's −19 LUFS by its gain, as the found packs' pieces are (packs.ts). The pack's pack.json
 * says it is imported and unaligned: its stems are songs, which the run's music crosses at once
 * and takes up where they stopped (src/world/music.ts).
 *
 * A piece whose source, settings and code are what its file was made from (its `build` hash) is
 * kept as it is, so a second run writes nothing; a file taken out of the folder takes its place
 * out of the pack. Nothing of a pack changes before every piece of it is built: the pieces are
 * encoded as parts, then moved in one after the other and pack.json written last — a run killed
 * within that last moment leaves files newer than pack.json, which the next run sets right.
 *
 * Without a source and a licence the pack is for this machine alone: a .gitignore in both of its
 * folders — written before the first byte lands in them, lifted last and only for a pack with its
 * terms — keeps it out of every commit, and the run says so. With both, the folders can be
 * committed and the pack stands in docs/sound.md's table of imported packs, which the run writes
 * anew. A .gitignore takes nothing out of a repository: a pack once committed is not made local
 * by a run without its terms, which is refused with what to do (`git rm --cached`). `--default`
 * names the pack in audio/packs.default.json, so that it plays until a player picks another; a
 * run without the flag takes that back.
 *
 * Nothing here asks any service for anything. Runs on Node's own TypeScript, as the pack script
 * does: it imports nothing of the app but the pack format.
 */
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  renameSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  crossfadeFlaws,
  crossfadePeriod,
  DEFAULT_PACK,
  EDITED,
  MIN_LEAD_MS,
  ONCE_SECONDS,
  playedOnce,
  SLOT_NAMES,
  SLOTS,
  type Credit,
  type Crossfade,
  type FoundPiece,
  type Imported,
  type PackFile,
  type PackPiece,
  type Slot,
} from '../src/world/packFile.ts';
import {
  afconvertIn,
  afconvertOut,
  requireAfconvert,
  type Decode,
  type Encode,
} from './afconvert.ts';
import { timeless } from './mp4.ts';
import { EDGE_MS, gainTo, LEAD_MS, PACK_BITRATE, TAIL_MS, TARGET_LUFS } from './packs.ts';
import { fadedOf, lengthOf, loudnessOf, lufsOf, SILENCE, sliceOf, type Pcm } from './pcm.ts';

const HERE = dirname(fileURLToPath(import.meta.url));

/** The kinds of file a piece may be dropped as, by their endings. */
export const KINDS = ['mp3', 'wav', 'm4a', 'flac', 'ogg'] as const;
/** The file beside the pieces that may name the pack, its source and its licence. */
export const META_FILE = 'pack.json';
/** A loop's start comes in over this long as its end goes out, ms. */
export const LOOP_FADE_MS = 4000;
/** A looped piece goes round no sooner than this, s: under it, it is a jingle heard too often. */
export const MIN_LOOP_S = 30;
/** A piece played once lasts this long at least, s. */
export const MIN_ONCE_S = 10;
/** No piece lasts longer than this, s: six minutes are 5.9 MB as encoded. */
export const MAX_PIECE_S = 360;
/** The opening's title is cut to this, s, the opening's own length (packFile.ts ONCE_SECONDS). */
export const TITLE_MAX_S = ONCE_SECONDS[1];
/** A title cut short goes out over this long, ms. */
export const TITLE_FADE_MS = 3000;
/** The most an imported pack's files may take together, bytes. */
export const OWN_PACK_CAP = 32 * 1024 * 1024;
/** A piece's body ends where a second of it last lay within this far under its own level, dB. */
export const BODY_DB = -6;
/**
 * How far before a piece's end its body may end, s: a longer quiet close is the piece's own — an
 * outro under a loud chorus's level — and is played, not looped over.
 */
export const BODY_REACH_S = 20;
/** No piece is brought up further than this, dB (test/musicPacks.test.ts holds the packs to it). */
export const MAX_GAIN_DB = 20;
/** A sample this near full scale, in a run of CLIP_RUN and more, was cut off by its master. */
export const CLIP_LEVEL = 0.999;
export const CLIP_RUN = 3;
/** The share of a piece's samples cut off that is said, and the share that is refused. */
export const CLIP_SAID = 0.0001;
export const CLIP_REFUSED = 0.001;
/**
 * How far a piece's loudest three seconds may lie over its own loudness before the run says so,
 * LU: beyond it a sung passage sits closer under the radio than the duck was weighed for
 * (docs/sound.md „Eigene Musik", test/ownMusicPlay.test.ts).
 */
export const MAX_SWELL_LU = 8;
/** What every piece of an imported pack names as its author, and the pack as its composers. */
export const OWN_AUTHOR = 'Eigene Stücke';
/** The lines of docs/sound.md between which the table of imported packs is written. */
export const TABLE_START = '<!-- imported-packs:start (written by scripts/musicImport.ts) -->';
export const TABLE_END = '<!-- imported-packs:end -->';

/** Where the script reads and writes. */
export interface Places {
  /** music-in/: each pack's pieces in a folder of its own */
  readonly drop: string;
  /** audio/packs/: each pack's pack.json in a folder of its own */
  readonly packs: string;
  /** public/music/packs/: each pack's files in a folder of its own */
  readonly music: string;
  /** audio/packs.default.json: the pack that plays until a player picks */
  readonly named: string;
  /** docs/sound.md, whose table of imported packs the run writes */
  readonly doc: string;
}

export const PLACES: Places = {
  drop: resolve(HERE, '../music-in'),
  packs: resolve(HERE, '../audio/packs'),
  music: resolve(HERE, '../public/music/packs'),
  named: resolve(HERE, '../audio/packs.default.json'),
  doc: resolve(HERE, '../../../docs/sound.md'),
};

/** What a run works with: its folders, how it decodes and encodes. */
export interface Bench {
  readonly places: Places;
  readonly decode: Decode;
  readonly encode: Encode;
  /** the files under `folders` that git tracks: committed, or added to be */
  readonly tracked: (folders: readonly string[]) => string[];
}

/**
 * The files under `folders` that git tracks, as `git ls-files` names them; none for a folder that
 * is not there. Where this is no checkout of a repository nothing is committed, which is said;
 * any other failure of git stops the run with what git said — a pack is never taken for
 * uncommitted because git could not be asked.
 */
export function trackedByGit(folders: readonly string[]): string[] {
  const there = folders.filter((folder) => existsSync(folder));
  const [first] = there;
  if (first === undefined) return [];
  try {
    const options = { cwd: first, encoding: 'utf8', stdio: 'pipe' } as const;
    const listed = execFileSync('git', ['ls-files', '--', ...there], options);
    return listed.split('\n').filter((line) => line !== '');
  } catch (error) {
    const why = error instanceof Error ? error.message : String(error);
    if (!/not a git repository/i.test(why)) {
      throw new Error(`music-import: git could not say what is committed under ${first}: ${why}`);
    }
    console.log(`music-import: ${first} lies in no git repository — nothing of it is committed`);
    return [];
  }
}

export interface Options {
  /** the folder under music-in/; null where the only one there is meant */
  readonly pack: string | null;
  readonly dryRun: boolean;
  readonly makeDefault: boolean;
  readonly source: string | null;
  readonly licence: string | null;
}

const USAGE = '<pack-name> [--dry-run] [--default] [--source <text>] [--licence <text>]';

/** What the owner has to set right, said in English as the scripts speak, and in German. */
const both = (english: string, german: string): string => `${english} (Deutsch: ${german})`;

/** The options that stand alone, and those a text follows. */
const SWITCHES = ['--dry-run', '--default'];
const TEXTS = ['--source', '--licence'];

/** The text given after the option `flag`; fails, naming it, where none follows, or a blank one. */
function textAfter(flag: string, value: string | undefined): string {
  const text = value?.trim() ?? '';
  if (text !== '' && !text.startsWith('--')) return text;
  throw new Error(
    `music-import: ${flag} needs a text after it — ${USAGE}\n` +
      `  (${flag} braucht einen Text dahinter, in Anführungszeichen.)`,
  );
}

/** `args` taken apart: the switches set, each text given, and what is no option — the names. */
function argsOf(args: readonly string[]) {
  const switches = new Set<string>();
  const texts = new Map<string, string>();
  const names: string[] = [];
  for (let i = 0; i < args.length; i++) {
    const arg = args[i] ?? '';
    if (SWITCHES.includes(arg)) switches.add(arg);
    else if (TEXTS.includes(arg)) texts.set(arg, textAfter(arg, args[++i]));
    else if (!arg.startsWith('--')) names.push(arg);
    else throw new Error(`music-import: no such option ${arg} — ${USAGE}`);
  }
  return { switches, texts, names };
}

/** The options `args` give; fails, naming the usage, on any other. */
export function optionsOf(args: readonly string[]): Options {
  const { switches, texts, names } = argsOf(args);
  if (names.length > 1) throw new Error(`music-import: one pack a run, not ${names.join(', ')}`);
  const text = (flag: string): string | null => texts.get(flag) ?? null;
  return {
    pack: names[0] ?? null,
    dryRun: switches.has('--dry-run'),
    makeDefault: switches.has('--default'),
    source: text('--source'),
    licence: text('--licence'),
  };
}

// --- the folder -----------------------------------------------------------------------------

/** The folders under music-in/, by name; none where it is not there. */
function foldersIn(drop: string): string[] {
  if (!existsSync(drop)) return [];
  return readdirSync(drop)
    .filter((name) => !name.startsWith('.') && statSync(join(drop, name)).isDirectory())
    .sort();
}

/**
 * The folder the run imports: the one `asked` names, or the only one there is; fails, saying what
 * lies in music-in/ and where to put the pieces, where it is not there or none is named among many.
 */
export function folderOf(asked: string | null, drop: string): string {
  const folders = foldersIn(drop);
  const [only] = folders;
  const had = folders.length === 0 ? 'no folder yet' : folders.join(', ');
  if (asked === null) {
    if (folders.length === 1 && only !== undefined) return only;
    throw new Error(`music-import: name the pack to import — ${drop} holds ${had}`);
  }
  if (folders.includes(asked)) return asked;
  throw new Error(
    `music-import: ${join(drop, asked)} is not there (${had}) — make the folder and put the ` +
      `pieces into it, named ${SLOTS.join(', ')}`,
  );
}

/** The id a pack named `name` goes by: plain letters, digits and hyphens; '' where none is left. */
export function idOf(name: string): string {
  return name
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** How many single edits turn `a` into `b` (Levenshtein). */
export function editsBetween(a: string, b: string): number {
  let row = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      const swap = (row[j - 1] ?? 0) + (a[i - 1] === b[j - 1] ? 0 : 1);
      next.push(Math.min((row[j] ?? 0) + 1, (next[j - 1] ?? 0) + 1, swap));
    }
    row = next;
  }
  return row[b.length] ?? 0;
}

/** The place whose name lies nearest `name`. */
export function nearestSlot(name: string): Slot {
  const plain = name.toLowerCase().replace(/[^a-z]+/g, '-');
  return [...SLOTS].sort((a, b) => editsBetween(plain, a) - editsBetween(plain, b))[0] as Slot;
}

/** What the folder holds: each place's file, what its pack.json says, and what is wrong in it. */
export interface Folder {
  readonly files: ReadonlyMap<Slot, string>;
  readonly meta: Readonly<Record<string, unknown>>;
  readonly problems: readonly string[];
}

/** What the pack.json at `path` says; a problem where it does not read as an object. */
function metaOf(path: string): { meta: Record<string, unknown>; problems: string[] } {
  if (!existsSync(path)) return { meta: {}, problems: [] };
  try {
    const read: unknown = JSON.parse(readFileSync(path, 'utf8'));
    if (read !== null && typeof read === 'object' && !Array.isArray(read)) {
      return { meta: read as Record<string, unknown>, problems: [] };
    }
    const german = `${META_FILE} enthält kein Objekt`;
    const english = `${META_FILE} holds no object — { "name": …, "source": … }`;
    return { meta: {}, problems: [both(english, german)] };
  } catch (error) {
    const why = error instanceof Error ? error.message : String(error);
    const german = `${META_FILE} ist kein gültiges JSON`;
    return { meta: {}, problems: [both(`${META_FILE} does not read as JSON: ${why}`, german)] };
  }
}

/** The place the file `name` fills, or what is wrong with it as a piece. */
function placeOf(name: string): { slot: Slot } | { problem: string } {
  const ending = extname(name).slice(1).toLowerCase();
  const stem = name.slice(0, name.length - extname(name).length).toLowerCase();
  if (!(KINDS as readonly string[]).includes(ending)) {
    const kinds = KINDS.join(', ');
    return {
      problem: both(
        `${name} is no music file — ${kinds} are`,
        `${name} ist keine Musikdatei — erlaubt sind ${kinds}`,
      ),
    };
  }
  const slot = SLOTS.find((each) => each === stem);
  if (slot !== undefined) return { slot };
  const near = `${nearestSlot(stem)}${extname(name)}`;
  return {
    problem: both(
      `${name} names no place of the music — did you mean ${near}?`,
      `${name} nennt keinen Platz der Musik — war ${near} gemeint?`,
    ),
  };
}

/** The folder `dir` read: its pieces by place, its pack.json, and every problem in it. */
export function readFolder(dir: string): Folder {
  const files = new Map<Slot, string>();
  const { meta, problems } = metaOf(join(dir, META_FILE));
  const names = readdirSync(dir).filter((name) => !name.startsWith('.') && name !== META_FILE);
  for (const name of names.sort()) {
    const place = placeOf(name);
    if ('problem' in place) problems.push(place.problem);
    else if (files.has(place.slot)) {
      const first = files.get(place.slot);
      problems.push(
        both(
          `${first} and ${name} both fill ${place.slot}: keep one`,
          `${first} und ${name} belegen beide ${place.slot}: nur eine behalten`,
        ),
      );
    } else files.set(place.slot, name);
  }
  if (files.size === 0) {
    const names = `${SLOTS.join(', ')} (${KINDS.join(', ')})`;
    problems.push(
      both(
        `no piece in the folder — name them ${names}`,
        `kein Stück im Ordner — die Dateien heißen ${names}`,
      ),
    );
  }
  return { files, meta, problems };
}

/** A text the folder's pack.json or a flag gives: trimmed, null where empty or none. */
const textOf = (value: unknown): string | null =>
  typeof value === 'string' && value.trim() !== '' ? value.trim() : null;

/** What a run knows of the pack before it hears a piece. */
export interface Named {
  readonly id: string;
  /** the folder under music-in/ the pack is imported from */
  readonly folder: string;
  readonly name: string;
  readonly imported: Imported;
  /** what pack.json calls single pieces (`titles`), by place */
  readonly titles: Readonly<Partial<Record<Slot, string>>>;
  readonly problems: readonly string[];
}

/**
 * The titles pack.json gives single pieces (`titles`: a place's name to its piece's title), and
 * what is wrong with them: no object, a key that is no place, a title that is no text.
 */
export function titlesOf(meta: Folder['meta']): Pick<Named, 'titles' | 'problems'> {
  const given = meta['titles'];
  if (given === undefined) return { titles: {}, problems: [] };
  if (given === null || typeof given !== 'object' || Array.isArray(given)) {
    const english = '"titles" in pack.json holds no object — { "calm": "…" }';
    return { titles: {}, problems: [both(english, '„titles“ in pack.json ist kein Objekt')] };
  }
  const titles: Partial<Record<Slot, string>> = {};
  const problems: string[] = [];
  for (const [key, value] of Object.entries(given)) {
    const slot = SLOTS.find((each) => each === key);
    const title = textOf(value);
    if (slot === undefined) {
      const near = nearestSlot(key);
      problems.push(
        both(
          `"titles" names ${key}, no place of the music — did you mean ${near}?`,
          `„titles“ nennt ${key}, keinen Platz der Musik — war ${near} gemeint?`,
        ),
      );
    } else if (title === null) {
      problems.push(both(`"titles" gives ${key} no text`, `„titles“ gibt ${key} keinen Text`));
    }
    else titles[slot] = title;
  }
  return { titles, problems };
}

/** Whether `imported` says where its pieces come from and on what terms: it may be committed. */
export const licensed = (imported: Imported): boolean =>
  imported.source !== null && imported.licence !== null;

/** The pack.json of the pack `id` as it lies under `packs`; null where there is none. */
function packBefore(packs: string, id: string): PackFile | null {
  const path = join(packs, id, 'pack.json');
  return existsSync(path) ? (JSON.parse(readFileSync(path, 'utf8')) as PackFile) : null;
}

/** What is wrong with the id `id` the folder `folder` leaves, a pack lying under it `before`. */
function idProblems(folder: string, id: string, before: PackFile | null): string[] {
  if (id === '') {
    const german = `„${folder}“ ergibt keinen Namen: den Ordner mit Buchstaben oder Ziffern nennen`;
    return [both(`„${folder}“ leaves no id: name the folder with letters or digits`, german)];
  }
  if (before === null) return [];
  if (before.imported === undefined) {
    return [
      both(
        `${id} is a pack of the game already (${before.title}): name the folder otherwise`,
        `${id} ist schon ein Paket des Spiels: den Ordner anders nennen`,
      ),
    ];
  }
  const from = before.imported.folder;
  if (from === undefined || from === folder) return [];
  return [
    both(
      `the pack ${id} was imported from the folder „${from}“, and „${folder}“ comes to the ` +
        'same id: it would overwrite that pack — rename this folder',
      `das Paket ${id} stammt aus dem Ordner „${from}“, und „${folder}“ ergibt denselben ` +
        'Namen: Es würde jenes Paket überschreiben — diesen Ordner umbenennen',
    ),
  ];
}

/** What is wrong with the terms `imported` states, and with a default asked for under them. */
function termsProblems(imported: Imported, makeDefault: boolean): string[] {
  const half = (imported.source === null) !== (imported.licence === null);
  const local = makeDefault && !licensed(imported);
  return [
    ...(half
      ? [
          both(
            'a source and a licence go together: one of them is missing',
            'Quelle und Lizenz gehören zusammen: eine von beiden fehlt',
          ),
        ]
      : []),
    ...(local
      ? [
          both(
            '--default needs a source and a licence: a default is for everyone, and a pack ' +
              'without them stays on this machine',
            '--default braucht Quelle und Lizenz: ohne sie bleibt das Paket auf diesem Rechner',
          ),
        ]
      : []),
  ];
}

/**
 * The pack the folder `folder` makes, as its pack.json and the flags of `options` name it: its
 * id, its name, its source and licence — and what is wrong: no id left of its name, an id one of
 * the game's own packs has, a source without a licence or the other way round, a default asked
 * for a pack that stays on this machine.
 */
export function namedOf(
  folder: string,
  meta: Folder['meta'],
  options: Options,
  packs: string,
): Named {
  const id = idOf(folder);
  const imported: Imported = {
    source: options.source ?? textOf(meta['source']),
    licence: options.licence ?? textOf(meta['licence']),
  };
  const before = id === '' ? null : packBefore(packs, id);
  const { titles, problems: titled } = titlesOf(meta);
  const problems = [
    ...idProblems(folder, id, before),
    ...termsProblems(imported, options.makeDefault),
    ...titled,
  ];
  return { id, folder, name: textOf(meta['name']) ?? folder, imported, titles, problems };
}

// --- hearing a piece ------------------------------------------------------------------------

/** The 10 ms frames of `pcm`: each one's mean square over every channel. */
function framePowers(pcm: Pcm): Float64Array {
  const frame = Math.max(1, Math.round(pcm.rate / 100));
  const frames = Math.floor(lengthOf(pcm) / frame);
  const powers = new Float64Array(frames);
  for (const channel of pcm.channels) {
    for (let f = 0; f < frames; f++) {
      let sum = 0;
      for (let i = f * frame; i < (f + 1) * frame; i++) sum += (channel[i] ?? 0) ** 2;
      powers[f] = (powers[f] ?? 0) + sum / (frame * pcm.channels.length);
    }
  }
  return powers;
}

/** Where the sound of `powers` starts and ends, frames: the first and the last over SILENCE. */
function soundIn(powers: Float64Array): readonly [from: number, to: number] {
  const heard = (power: number): boolean => Math.sqrt(power) >= SILENCE;
  const first = powers.findIndex(heard);
  if (first < 0) return [0, 0];
  let last = powers.length - 1;
  while (last > first && !heard(powers[last] ?? 0)) last--;
  return [first, last + 1];
}

/**
 * Where the body of the sound from frame `from` to `to` ends, a frame: the end of the last
 * second whose level lies within BODY_DB of the whole's — past it the piece only dies away. It is
 * sought no further than BODY_REACH_S before the end; a piece quiet for longer ends where it ends.
 */
export function bodyEndOf(powers: Float64Array, from: number, to: number): number {
  const second = 100;
  if (to - from <= second) return to;
  const sum = (a: number, b: number): number => powers.subarray(a, b).reduce((x, y) => x + y, 0);
  const least = (sum(from, to) / (to - from)) * 10 ** (BODY_DB / 10) * second;
  const soonest = Math.max(from + second, to - BODY_REACH_S * second);
  let window = sum(to - second, to);
  for (let end = to; end > soonest; end--) {
    if (window >= least) return end;
    window += (powers[end - second - 1] ?? 0) - (powers[end - 1] ?? 0);
  }
  return to;
}

/** The share of `pcm`'s samples that lie in runs of CLIP_RUN and more at CLIP_LEVEL and over. */
export function clippedShare(pcm: Pcm): number {
  let clipped = 0;
  for (const channel of pcm.channels) {
    let run = 0;
    for (let i = 0; i <= channel.length; i++) {
      if (Math.abs(channel[i] ?? 0) >= CLIP_LEVEL) run++;
      else {
        if (run >= CLIP_RUN) clipped += run;
        run = 0;
      }
    }
  }
  const samples = lengthOf(pcm) * pcm.channels.length;
  return samples > 0 ? clipped / samples : 0;
}

/**
 * How far the loudest three seconds of `pcm` lie over its loudness `lufs`, LU, heard a second
 * apart; 0 where it is shorter than that.
 */
export function swellOf(pcm: Pcm, lufs: number): number {
  const [span, hop] = [3 * pcm.rate, pcm.rate];
  let loudest = -Infinity;
  for (let from = 0; from + span <= lengthOf(pcm); from += hop) {
    const channels = pcm.channels.map((channel) => channel.subarray(from, from + span));
    loudest = Math.max(loudest, lufsOf({ rate: pcm.rate, channels }));
  }
  return Number.isFinite(loudest) && Number.isFinite(lufs) ? Math.max(0, loudest - lufs) : 0;
}

/**
 * What a piece keeps of its file, ms: the span from where its sound starts, how it loops in the
 * span's own time — null for a place played once — and how long its end fades.
 */
export interface Cut {
  readonly span: readonly [fromMs: number, toMs: number];
  readonly loop: Crossfade | null;
  readonly fadeOutMs: number;
}

/**
 * What the piece of `slot` keeps of `pcm`: its sound without the silence around it; a place
 * played once the whole of it — the title TITLE_MAX_S of it at most, going out over TITLE_FADE_MS
 * where it is cut; a looped place up to where its body ends and the loop's fade after it, the
 * next pass coming in from MIN_LEAD_MS over LOOP_FADE_MS.
 */
export function cutOf(slot: Slot, pcm: Pcm): Cut {
  const powers = framePowers(pcm);
  const [first, last] = soundIn(powers);
  const [from, to] = [first * 10, last * 10];
  if (playedOnce(slot)) {
    const most = slot === 'title' ? TITLE_MAX_S * 1000 : Infinity;
    const cut = to - from > most;
    return { span: [from, cut ? from + most : to], loop: null, fadeOutMs: cut ? TITLE_FADE_MS : 0 };
  }
  const end = Math.min(to, bodyEndOf(powers, first, last) * 10 + LOOP_FADE_MS);
  const loop = { startMs: MIN_LEAD_MS, endMs: end - from, fadeMs: LOOP_FADE_MS };
  return { span: [from, Math.min(to, end + TAIL_MS)], loop, fadeOutMs: 0 };
}

/** What is wrong with how long the piece of `slot` plays as `cut` has it, a sentence each. */
function lengthFlaws(slot: Slot, cut: Cut): string[] {
  const seconds = (cut.span[1] - cut.span[0]) / 1000;
  const said = seconds.toFixed(1);
  if (seconds > MAX_PIECE_S) {
    return [
      both(
        `it lasts ${said} s, over the ${MAX_PIECE_S} s a piece may`,
        `es dauert ${said} s, mehr als die ${MAX_PIECE_S} s, die ein Stück darf: kürzen`,
      ),
    ];
  }
  if (cut.loop === null) {
    const short = both(
      `it lasts ${said} s, under the ${MIN_ONCE_S} s of a piece played once`,
      `es dauert ${said} s, weniger als die ${MIN_ONCE_S} s eines einmal gespielten Stücks`,
    );
    return seconds < MIN_ONCE_S ? [short] : [];
  }
  const round = crossfadePeriod(cut.loop);
  if (round < MIN_LOOP_S) {
    return [
      both(
        `it goes round in ${round.toFixed(1)} s, under the ${MIN_LOOP_S} s of a loop`,
        `seine Schleife dauert ${round.toFixed(1)} s, weniger als ${MIN_LOOP_S} s: zu kurz`,
      ),
    ];
  }
  return crossfadeFlaws(cut.loop, cut.span[1] - cut.span[0]);
}

/** What a run heard of a piece's file: what it keeps, how loud it is, and what it says of it. */
export interface Heard {
  readonly cut: Cut;
  readonly lufs: number;
  readonly problems: readonly string[];
  readonly warnings: readonly string[];
}

/** A share as a percentage, to a hundredth. */
const percent = (share: number): string => `${(share * 100).toFixed(2)} %`;

/**
 * The piece of `slot` as decoded into `pcm`, heard: its cut, its loudness, what refuses it —
 * silence, a length off its place's, a level that would need more than MAX_GAIN_DB, a master cut
 * off in CLIP_REFUSED of its samples — and what is only said: a lighter clipping, a swell over
 * MAX_SWELL_LU.
 */
export function hear(slot: Slot, pcm: Pcm): Heard {
  const cut = cutOf(slot, pcm);
  const kept = sliceOf(pcm, cut.span[0], cut.span[1], 0);
  const lufs = lufsOf(kept);
  if (!Number.isFinite(lufs)) {
    return { cut, lufs, problems: [both('it is silent', 'es ist still')], warnings: [] };
  }
  const gainDb = TARGET_LUFS - lufs;
  const clipped = clippedShare(kept);
  const swell = swellOf(kept, lufs);
  const problems = [
    ...lengthFlaws(slot, cut),
    gainDb > MAX_GAIN_DB &&
      both(
        `it is nearly silent: ${lufs.toFixed(1)} LUFS would need +${gainDb.toFixed(1)} dB, ` +
          `over the ${MAX_GAIN_DB} a piece is brought up`,
        'es ist fast still: lauter exportieren',
      ),
    clipped >= CLIP_REFUSED &&
      both(
        `it is clipped: ${percent(clipped)} of its samples are cut off at full scale — export ` +
          'it again with headroom, or as the generator made it',
        `es ist übersteuert (${percent(clipped)} der Samples abgeschnitten): mit Luft nach ` +
          'oben neu exportieren, oder so nehmen, wie der Generator es ausgab',
      ),
  ];
  const warnings = [
    clipped >= CLIP_SAID && clipped < CLIP_REFUSED && `${percent(clipped)} of it is clipped`,
    swell > MAX_SWELL_LU &&
      `its loudest three seconds lie ${swell.toFixed(1)} LU over its own level: a line on the ` +
        'radio has less room over it there',
  ];
  const said = (list: readonly (string | false)[]): string[] =>
    list.filter((each): each is string => typeof each === 'string');
  return { cut, lufs, problems: said(problems), warnings: said(warnings) };
}

// --- what a piece is made from --------------------------------------------------------------

/** What the script makes every piece by: when one changes, so may its file. */
export const BUILD_SETTINGS = {
  bitrate: PACK_BITRATE,
  edgeMs: EDGE_MS,
  lufs: TARGET_LUFS,
  leadMs: LEAD_MS,
  tailMs: TAIL_MS,
  loopFadeMs: LOOP_FADE_MS,
  loopLeadMs: MIN_LEAD_MS,
  bodyDb: BODY_DB,
  bodyReachS: BODY_REACH_S,
  titleMaxS: TITLE_MAX_S,
  titleFadeMs: TITLE_FADE_MS,
} as const;

/** The headings between which this file hears, cuts and builds a piece, at the start of a line. */
const HEAR_HEADING = '\n// --- hearing a piece';
const AFTER_HEADING = '\n// --- building the pack';

/** A file of scripts/ by its name, as it is on disk. */
const scriptOf = (file: string): string => readFileSync(join(HERE, file), 'utf8');

/**
 * The code every piece is made by, hashed: the cuts, fades and measures of PCM (pcm.ts) and this
 * file's sections that hear, cut and build a piece — any change to them makes every piece anew.
 * `read` reads a file of scripts/ by its name; fails where this file has lost its headings.
 */
export function codeHashOf(read: (file: string) => string = scriptOf): string {
  const own = read('musicImport.ts');
  const from = own.indexOf(HEAR_HEADING);
  const to = own.indexOf(AFTER_HEADING, from);
  if (from < 0 || to < 0) {
    throw new Error('music-import: musicImport.ts has lost the headings its code is hashed by');
  }
  return createHash('sha1').update(own.slice(from, to)).update(read('pcm.ts')).digest('hex');
}

/**
 * What the file of the piece of `slot` is made from, hashed: its source's bytes, the place — a
 * loop, an ending and the title are cut differently — the settings and the code.
 */
export function buildHashOf(slot: Slot, source: Uint8Array, code: string = codeHashOf()): string {
  const said = JSON.stringify({ slot, settings: BUILD_SETTINGS, code });
  return createHash('sha1').update(said).update(source).digest('hex').slice(0, 16);
}

/**
 * The credit a piece of the pack `named` carries for `slot`: its title — pack.json's for it, else
 * the place's name as a player reads it — and the pack's source and its terms.
 */
export function creditOf(named: Named, slot: Slot): Credit {
  const { source, licence } = named.imported;
  const terms =
    source !== null && licence !== null
      ? `Quelle: ${source} · Lizenz: ${licence}`
      : 'nur auf diesem Gerät eingebaut, ohne Quelle und Lizenz';
  const title = named.titles[slot] ?? SLOT_NAMES[slot];
  return {
    title,
    author: OWN_AUTHOR,
    source: source ?? '',
    licence: 'stated',
    attribution: `„${title}“ – ${named.name} · ${terms} · ${EDITED}`,
  };
}

/** What a piece's file is built with: its part's path, its build hash and its credit. */
interface Making {
  readonly part: string;
  readonly build: string;
  readonly credit: Credit;
}

/**
 * The piece of `slot` built from `pcm` as `heard` cut it: encoded into its part, measured as
 * encoded — its length, its loudness and the gain to the score's, where a piece played once
 * starts — its loop kept within what the encoder made of it.
 */
export function buildPiece(
  slot: Slot,
  pcm: Pcm,
  heard: Heard,
  making: Making,
  bench: Bench,
): FoundPiece {
  const { span, loop, fadeOutMs } = heard.cut;
  bench.encode(fadedOf(sliceOf(pcm, span[0], span[1], EDGE_MS), 0, fadeOutMs), making.part);
  const encoded = bench.decode(making.part);
  const measured = loudnessOf(encoded);
  const loudness = lufsOf(encoded);
  const round = loop === null ? null : { ...loop, endMs: Math.min(loop.endMs, measured.ms) };
  return {
    ...making.credit,
    file: `${slot}.m4a`,
    ms: measured.ms,
    startMs: loop === null && measured.leadMs > LEAD_MS ? Math.floor(measured.leadMs) : 0,
    loudness: Number(loudness.toFixed(2)),
    gain: gainTo(loudness),
    loop: round === null ? null : { crossfade: round },
    build: making.build,
  };
}

/**
 * What a run found of a place: its file in the folder, what that file would be made from
 * (`build`), and either the piece kept as it was — its file made from just that — or what the run
 * heard of it; `problems` where it cannot be read or heard.
 */
export interface Found {
  readonly slot: Slot;
  readonly file: string;
  readonly build: string;
  readonly kept: FoundPiece | null;
  readonly heard: Heard | null;
  readonly problems: readonly string[];
}

/** What a run makes a pack's pieces with. */
interface Job {
  readonly dir: string;
  readonly out: string;
  readonly named: Named;
  readonly before: PackFile | null;
  readonly bench: Bench;
}

/** The found piece the pack held for `slot` before, where its file is still there. */
function keptBefore(job: Job, slot: Slot, build: string): FoundPiece | null {
  const was = job.before?.pieces[slot];
  if (was === undefined || !('file' in was) || was.build !== build) return null;
  return existsSync(join(job.out, was.file)) ? was : null;
}

/**
 * The piece of `slot` in the folder's `file`: kept unheard where the pack's file was made from the
 * same source by the same code, its credit taken anew; else decoded and heard. Nothing is written.
 */
function findPiece(job: Job, slot: Slot, file: string): Found {
  const path = join(job.dir, file);
  const build = buildHashOf(slot, readFileSync(path));
  const was = keptBefore(job, slot, build);
  if (was !== null) {
    const kept = { ...was, ...creditOf(job.named, slot) };
    return { slot, file, build, kept, heard: null, problems: [] };
  }
  try {
    const heard = hear(slot, job.bench.decode(path));
    return { slot, file, build, kept: null, heard, problems: heard.problems };
  } catch (error) {
    const why = error instanceof Error ? error.message : String(error);
    const english = `it cannot be decoded (${why.split('\n')[0]})`;
    const problems = [both(english, 'die Datei lässt sich nicht lesen: neu exportieren')];
    return { slot, file, build, kept: null, heard: null, problems };
  }
}

/** A piece as a run has it: kept as it was, or built into a part that waits to be moved in. */
export interface Built {
  readonly slot: Slot;
  readonly piece: FoundPiece;
  readonly part: string | null;
}

/** The piece `found` as the pack takes it: the one kept, or its file decoded again and built. */
function builtOf(job: Job, found: Found): Built {
  const { slot, file, build, kept, heard } = found;
  if (kept !== null) return { slot, piece: kept, part: null };
  if (heard === null) throw new Error(`music-import: ${file} was not heard`);
  const part = join(job.out, `${slot}.part.m4a`);
  const making = { part, build, credit: creditOf(job.named, slot) };
  const pcm = job.bench.decode(join(job.dir, file));
  return { slot, piece: buildPiece(slot, pcm, heard, making, job.bench), part };
}

// --- building the pack ----------------------------------------------------------------------

/** Megabytes, to a tenth. */
const mb = (bytes: number): string => `${(bytes / 1024 / 1024).toFixed(1)} MB`;

/** The bytes `seconds` of music take as encoded, about. */
const encodedBytes = (ms: number): number => (ms / 1000) * (PACK_BITRATE / 8);

/** The parts among `built`: the files made anew, not yet moved in. */
const partsIn = (built: readonly Built[]): string[] =>
  built.flatMap(({ part }) => (part === null ? [] : [part]));

/** The bytes the pieces `built` take, in `out`: parts where they were made anew. */
const bytesOf = (built: readonly Built[], out: string): number =>
  built.reduce((sum, { part, piece }) => sum + statSync(part ?? join(out, piece.file)).size, 0);

/** The bytes the pieces `found` would take, about: a kept one's file, a heard one's cut. */
function bytesAbout(found: readonly Found[], out: string): number {
  return found.reduce((sum, { kept, heard }) => {
    if (kept !== null) return sum + statSync(join(out, kept.file)).size;
    return sum + (heard === null ? 0 : encodedBytes(heard.cut.span[1] - heard.cut.span[0]));
  }, 0);
}

/** Whether `file` is there and holds the bytes of `part`, every stamped time zeroed in both. */
function sameAudio(part: string, file: string): boolean {
  if (!existsSync(file)) return false;
  const [made, kept] = [part, file].map((path) => Buffer.from(timeless(readFileSync(path))));
  return made !== undefined && kept !== undefined && made.equals(kept);
}

/**
 * Every part of `built` moved into `out` under its piece's name — one that came out as the file
 * there dropped instead — and the file of every place the pack no longer fills taken away.
 */
function moveIn(built: readonly Built[], out: string): void {
  for (const { part, piece } of built) {
    if (part === null) continue;
    const file = join(out, piece.file);
    if (sameAudio(part, file)) rmSync(part, { force: true });
    else renameSync(part, file);
  }
  const filled = new Set(built.map(({ slot }) => slot));
  for (const slot of SLOTS) {
    if (!filled.has(slot)) rmSync(join(out, `${slot}.m4a`), { force: true });
  }
}

/** The score's piece for `slot`, as the game's own pack names it: what an empty place plays. */
function scorePiece(packs: string, slot: Slot): PackPiece {
  const score = packBefore(packs, DEFAULT_PACK)?.pieces[slot];
  if (score === undefined) {
    throw new Error(`music-import: ${join(packs, DEFAULT_PACK)} has no piece for ${slot}`);
  }
  return score;
}

/** The pack.json of `named` with the pieces `built`, the score's own in every other place. */
export function packFileOf(named: Named, built: readonly Built[], packs: string): PackFile {
  const own = new Map(built.map(({ slot, piece }) => [slot, piece]));
  const pieces = Object.fromEntries(
    SLOTS.map((slot) => [slot, own.get(slot) ?? scorePiece(packs, slot)]),
  ) as Record<Slot, PackPiece>;
  return {
    id: named.id,
    title: named.name,
    composers: [OWN_AUTHOR],
    pieces,
    unaligned: true,
    imported: { ...named.imported, folder: named.folder },
  };
}

/** Writes `text` to `path` where it does not hold it already. */
function writeIfChanged(path: string, text: string): void {
  if (existsSync(path) && readFileSync(path, 'utf8') === text) return;
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text);
}

/**
 * Keeps the pack's two folders out of every commit, or lets them in: a .gitignore of `*` in each
 * for a pack without a source and a licence, none for one with them.
 */
function guardFolders(folders: readonly string[], local: boolean): void {
  for (const folder of folders) {
    const guard = join(folder, '.gitignore');
    if (local) writeIfChanged(guard, '*\n');
    else rmSync(guard, { force: true });
  }
}

/** The pack audio/packs.default.json names at `path`; the score where it names none. */
function namedDefault(path: string): string {
  if (!existsSync(path)) return DEFAULT_PACK;
  const read = JSON.parse(readFileSync(path, 'utf8')) as { pack?: unknown };
  return typeof read.pack === 'string' ? read.pack : DEFAULT_PACK;
}

/**
 * The default as the run leaves it: the pack `id` where the run was asked to make it so; the
 * score again where the file named `id` and the run was not asked; else as it was. Says a change.
 */
function setDefault(path: string, id: string, make: boolean): string[] {
  const was = namedDefault(path);
  const now = make ? id : was === id ? DEFAULT_PACK : was;
  if (now === was) return [];
  writeFileSync(path, `${JSON.stringify({ pack: now }, null, 2)}\n`);
  return [
    make
      ? `music-import: ${id} now plays until a player picks another (before: ${was})`
      : `music-import: ${id} is the default no longer — this run had no --default; ${now} is`,
  ];
}

/** A cell of a Markdown table: `text` on one line, its bars escaped. */
const cell = (text: string): string => text.replace(/\s+/g, ' ').replace(/\|/g, '\\|');

/** The row of the pack `id` under `packs` in the table: none unless imported with its terms. */
function rowOf(packs: string, id: string): string[] {
  const pack = packBefore(packs, id);
  const { source = null, licence = null } = pack?.imported ?? {};
  if (pack === null || source === null || licence === null) return [];
  const places = SLOTS.filter((slot) => 'file' in pack.pieces[slot]).join(', ');
  const row = [`\`${id}\``, pack.title, places, source, licence].map(cell);
  return [`| ${row.join(' | ')} |`];
}

/** The table of the imported packs under `packs` that name a source and a licence, by id. */
export function tableOf(packs: string): string[] {
  const ids = existsSync(packs) ? readdirSync(packs).sort() : [];
  const rows = ids.flatMap((id) => rowOf(packs, id));
  return [
    '| Pack | Name | Places it fills | Source | Licence, as its owner states it |',
    '| --- | --- | --- | --- | --- |',
    ...(rows.length === 0 ? ['| — | no imported pack is committed | | | |'] : rows),
  ];
}

/** Where the table of imported packs lies in `text`; null where it has lost its two lines. */
function tableSpan(text: string): readonly [from: number, to: number] | null {
  const from = text.indexOf(TABLE_START);
  const to = text.indexOf(TABLE_END, from);
  return from < 0 || to < 0 ? null : [from, to];
}

/** What is wrong with the document at `doc` as the table's home, a sentence; none where it is. */
function docProblems(doc: string): string[] {
  const text = existsSync(doc) ? readFileSync(doc, 'utf8') : '';
  if (tableSpan(text) !== null) return [];
  return [`${doc} has lost the two lines the table of imported packs lies between`];
}

/** The table of imported packs written anew into the document at `doc`, between its two lines. */
export function writeTable(doc: string, packs: string): void {
  const text = readFileSync(doc, 'utf8');
  const span = tableSpan(text);
  if (span === null) throw new Error(`music-import: ${docProblems(doc).join()}`);
  const table = [TABLE_START, ...tableOf(packs), ''].join('\n');
  writeIfChanged(doc, `${text.slice(0, span[0])}${table}${text.slice(span[1])}`);
}

// --- what a run says ------------------------------------------------------------------------

/** Seconds, to a tenth. */
const seconds = (ms: number): string => `${(ms / 1000).toFixed(1)} s`;

/** A gain as dB, to a tenth, signed. */
const db = (gain: number): string => {
  const level = 20 * Math.log10(gain);
  return `${level >= 0 ? '+' : ''}${level.toFixed(1)} dB`;
};

/** How a loop goes round, in a few words; `once` for none. */
const roundSaid = (loop: Crossfade | null): string =>
  loop === null
    ? 'once'
    : `round every ${seconds(crossfadePeriod(loop) * 1000)} over ${seconds(loop.fadeMs)}`;

/** How a piece built or kept plays, in a few words. */
function pieceSaid(piece: FoundPiece): string {
  const level = `${piece.loudness.toFixed(1)} LUFS, gain ${db(piece.gain)}`;
  const loop = piece.loop !== null && 'crossfade' in piece.loop ? piece.loop.crossfade : null;
  const size = mb(encodedBytes(piece.ms));
  return `${seconds(piece.ms)}, ${level}, ${roundSaid(loop)}, about ${size}`;
}

/** What a run says of a piece it heard: its cut, its level, and its size as encoded. */
function heardSaid({ cut, lufs }: Heard): string {
  const kept = cut.span[1] - cut.span[0];
  const level = Number.isFinite(lufs) ? `${lufs.toFixed(1)} LUFS` : 'silent';
  const from = `${seconds(kept)} from ${seconds(cut.span[0])} of its file`;
  return `${from}, ${level}, ${roundSaid(cut.loop)}, about ${mb(encodedBytes(kept))}`;
}

/** What a run says of the piece `found`, in a few words, and whether it is kept or made. */
function foundSaid({ kept, heard }: Found): string {
  if (kept !== null) return `${pieceSaid(kept)} — kept as it is`;
  return heard === null ? 'not heard' : `${heardSaid(heard)} — to make`;
}

/** The lines a run says of the place `slot`: its piece, or the score's that stands in. */
function placeLines(slot: Slot, found: Found | undefined): string[] {
  if (found === undefined) return [`  ${slot}  no file — the score's piece plays in this place`];
  return [
    `  ${slot}  ${found.file}: ${foundSaid(found)}`,
    ...found.problems.map((problem) => `    problem: ${problem}`),
    ...(found.heard?.warnings ?? []).map((warning) => `    note: ${warning}`),
  ];
}

/** What a run says of where the pack may go: committed, or this machine alone. */
function termsLines(named: Named, bytes: number): string[] {
  const { source, licence } = named.imported;
  if (source === null || licence === null) {
    return [
      'music-import: no source and no licence given — this pack plays on this machine only.',
      '  The website is built from the repository, and a .gitignore in both of the pack\'s',
      '  folders keeps it out of every commit: no other player and no other machine gets it.',
      `  To hear it on the website: say where the pieces come from and on what terms, in`,
      `  ${META_FILE} ("source", "licence") or with --source and --licence, run this again,`,
      '  and commit the two folders.',
      '  Deutsch: Ohne Quelle und Lizenz läuft dieses Paket nur auf diesem Rechner. Die Website',
      '  wird aus dem Repository gebaut — dort ist es erst zu hören, wenn Quelle und Lizenz',
      `  angegeben sind (${META_FILE} oder --source/--licence), der Befehl neu gelaufen ist`,
      '  und die beiden Ordner committet sind.',
    ];
  }
  return [
    `music-import: source „${source}“, licence „${licence}“ — as docs/sound.md lists it.`,
    '  It reaches the website once its two folders are committed and pushed; committed, it',
    `  adds about ${mb(bytes)} to the repository for good, and again for every piece changed.`,
    '  Deutsch: Auf der Website ist das Paket zu hören, sobald seine beiden Ordner committet',
    '  und gepusht sind.',
  ];
}

/** What a run says of the pack: its name, its size against the cap, and every place. */
function packLines(named: Named, found: readonly Found[], bytes: number): string[] {
  const of = new Map(found.map((each) => [each.slot, each]));
  const id = named.id === '' ? '?' : named.id;
  return [
    `music-import: ${id} — „${named.name}“, about ${mb(bytes)} of ${mb(OWN_PACK_CAP)}`,
    ...SLOTS.flatMap((slot) => placeLines(slot, of.get(slot))),
  ];
}

/** What a run came to: the pack built, or nothing changed and how many problems it said. */
export type Outcome =
  | { readonly id: string; readonly built: PackFile; readonly bytes: number }
  | { readonly id: string; readonly problems: number };

/** Says `lines`, each on its own: to the errors where `failed`. */
function say(lines: readonly string[], failed = false): void {
  for (const line of lines) (failed ? console.error : console.log)(line);
}

/** The imported pack lying under `packs` as `id`; null for none, and for a pack of the game's. */
function ownBefore(packs: string, id: string): PackFile | null {
  const before = id === '' ? null : packBefore(packs, id);
  return before?.imported === undefined ? null : before;
}

/**
 * What is wrong where the pack of `job` names no source and licence, yet git tracks files of its
 * folders: it was committed with its terms, and a .gitignore takes nothing out of a repository —
 * the run would call a pack local that every clone has. Refused, with what to do instead.
 */
function committedProblems({ named, out, bench }: Job): string[] {
  if (named.id === '' || licensed(named.imported)) return [];
  const home = join(bench.places.packs, named.id);
  const tracked = bench.tracked([home, out]);
  if (tracked.length === 0) return [];
  const rm = `git rm -r --cached "${home}" "${out}"`;
  return [
    `${tracked.length} file(s) of this pack are committed, and this run names no source and ` +
      'licence: it cannot make a committed pack local again. Give the terms again — or take ' +
      `the pack out of the repository yourself (${rm}, then commit) and run this again. ` +
      `(Deutsch: ${tracked.length} Datei(en) dieses Pakets sind committet, und dieser Lauf ` +
      'nennt keine Quelle und Lizenz: Er kann ein committetes Paket nicht wieder lokal ' +
      'machen. Quelle und Lizenz wieder angeben — oder das Paket selbst aus dem Repository ' +
      'nehmen, mit dem Befehl oben, committen, dann neu ausführen.)',
  ];
}

/** What is wrong where another folder under music-in/ comes to the same id as `folder`'s. */
function twinProblems(folder: string, id: string, drop: string): string[] {
  const twins = foldersIn(drop).filter((other) => other !== folder && idOf(other) === id);
  if (id === '' || twins.length === 0) return [];
  const others = twins.join('“, „');
  return [
    both(
      `the folders „${folder}“ and „${others}“ both make the pack ${id}, and one would ` +
        'overwrite the other: rename one of them',
      `die Ordner „${folder}“ und „${others}“ ergeben beide das Paket ${id}: einen umbenennen`,
    ),
  ];
}

/** What a run reads before it writes: the pack, its folder's pieces, and every problem. */
interface Survey {
  readonly job: Job;
  readonly found: readonly Found[];
  readonly bytes: number;
  readonly problems: readonly string[];
}

/**
 * The folder read and every piece found, nothing written: the pack as it is named, each piece
 * kept or heard — also where its name or its terms are wrong: every problem is said at once —
 * the size it comes to, and every problem: the folder's, the name's, a pack committed that would
 * turn local, the document's, a size over OWN_PACK_CAP.
 */
function survey(options: Options, bench: Bench): Survey {
  const { places } = bench;
  const folder = folderOf(options.pack, places.drop);
  const dir = join(places.drop, folder);
  const read = readFolder(dir);
  const named = namedOf(folder, read.meta, options, places.packs);
  const out = join(places.music, named.id);
  const before = ownBefore(places.packs, named.id);
  const job: Job = { dir, out, named, before, bench };
  const found = [...read.files].map(([slot, file]) => findPiece(job, slot, file));
  const bytes = bytesAbout(found, out);
  const cap = both(
    `about ${mb(bytes)} in all, over the ${mb(OWN_PACK_CAP)} of a pack`,
    `zusammen etwa ${mb(bytes)}, mehr als die ${mb(OWN_PACK_CAP)} eines Pakets: Stücke kürzen`,
  );
  const problems = [
    ...read.problems,
    ...named.problems,
    ...twinProblems(folder, named.id, places.drop),
    ...committedProblems(job),
    ...docProblems(places.doc),
    ...(bytes > OWN_PACK_CAP ? [cap] : []),
  ];
  return { job, found, bytes, problems };
}

/**
 * Every piece of `found` kept or built as a part in the pack's folder, and the bytes they take;
 * every part taken back where one fails or they pass OWN_PACK_CAP as encoded.
 */
function partsOf(job: Job, found: readonly Found[]): { built: Built[]; bytes: number } {
  const built: Built[] = [];
  mkdirSync(job.out, { recursive: true });
  try {
    for (const each of found) built.push(builtOf(job, each));
    const bytes = bytesOf(built, job.out);
    if (bytes <= OWN_PACK_CAP) return { built, bytes };
    throw new Error(`music-import: ${mb(bytes)} as encoded, over the ${mb(OWN_PACK_CAP)}`);
  } catch (error) {
    for (const part of partsIn(built)) rmSync(part, { force: true });
    throw error;
  }
}

/** A pack as a run settled it: its pack.json, its bytes, and what the run says of it. */
interface Settled {
  readonly pack: PackFile;
  readonly bytes: number;
  readonly said: readonly string[];
}

/**
 * The pack of the survey built and moved in: the guard of its two folders before a byte lands in
 * them, its parts (`partsOf`), then its files, its pack.json, the document's table and the
 * default — the guard lifted last, and only for a pack with its terms.
 */
function settle({ job, found }: Survey, makeDefault: boolean): Settled {
  const { named, bench, out } = job;
  const home = join(bench.places.packs, named.id);
  // The guard first: whatever stops the run from here on, nothing of the pack can be committed.
  guardFolders([home, out], true);
  const { built, bytes } = partsOf(job, found);
  moveIn(built, out);
  const pack = packFileOf(named, built, bench.places.packs);
  writeIfChanged(join(home, 'pack.json'), `${JSON.stringify(pack, null, 2)}\n`);
  writeTable(bench.places.doc, bench.places.packs);
  const settled = setDefault(bench.places.named, named.id, makeDefault);
  guardFolders([home, out], !licensed(named.imported));
  const said = [
    `music-import: ${named.id} built, ${mb(bytes)} in ${out}`,
    ...termsLines(named, bytes),
    `music-import: pick it in the game under Einstellungen → Ton → Musik: „${named.name}“.`,
    ...settled,
  ];
  return { pack, bytes, said };
}

/**
 * Runs the import as `options` ask with `bench`: the folder surveyed and said, place by place;
 * with a problem anywhere, all of them said, the exit code set and nothing changed; a dry run
 * changes nothing either; else the pack built and settled (`settle`).
 */
export function runWith(options: Options, bench: Bench): Outcome {
  const read = survey(options, bench);
  const { named } = read.job;
  const inPieces = read.found.reduce((sum, each) => sum + each.problems.length, 0);
  const wrong = read.problems.length + inPieces;
  say(packLines(named, read.found, read.bytes), wrong > 0);
  say(read.problems.map((problem) => `  problem: ${problem}`), true);
  if (wrong > 0) {
    say([`music-import: ${wrong} problem(s) — nothing was changed`], true);
    process.exitCode = 1;
    return { id: named.id, problems: wrong };
  }
  if (options.dryRun) {
    say(['music-import: a dry run — nothing was changed']);
    return { id: named.id, problems: 0 };
  }
  const { pack, bytes, said } = settle(read, options.makeDefault);
  say(said);
  return { id: named.id, built: pack, bytes };
}

function main(options: Options): void {
  requireAfconvert('music-import');
  const scratch = mkdtempSync(join(tmpdir(), 'escapelab-music-import-'));
  try {
    runWith(options, {
      places: PLACES,
      decode: afconvertIn(scratch),
      encode: afconvertOut(scratch, PACK_BITRATE),
      tracked: trackedByGit,
    });
  } finally {
    rmSync(scratch, { recursive: true, force: true });
  }
}

if (process.argv[1] !== undefined && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    main(optionsOf(process.argv.slice(2)));
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  }
}

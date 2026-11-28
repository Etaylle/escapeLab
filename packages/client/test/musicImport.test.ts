import { execFileSync } from 'node:child_process';
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  BODY_REACH_S,
  bodyEndOf,
  BUILD_SETTINGS,
  buildHashOf,
  CLIP_REFUSED,
  clippedShare,
  codeHashOf,
  cutOf,
  editsBetween,
  folderOf,
  hear,
  idOf,
  LOOP_FADE_MS,
  MAX_PIECE_S,
  MAX_SWELL_LU,
  MIN_LOOP_S,
  MIN_ONCE_S,
  nearestSlot,
  optionsOf,
  OWN_AUTHOR,
  OWN_PACK_CAP,
  readFolder,
  runWith,
  TABLE_END,
  TABLE_START,
  tableOf,
  trackedByGit,
  TITLE_FADE_MS,
  TITLE_MAX_S,
  type Bench,
  type Options,
  type Places,
} from '../scripts/musicImport.js';
import { lufsOf, parseWav, wavBytes, type Pcm } from '../scripts/pcm.js';
import {
  crossfadeFlaws,
  DEFAULT_PACK,
  EDITED,
  isScore,
  MIN_LEAD_MS,
  SLOTS,
  type FoundPiece,
  type PackFile,
  type Slot,
} from '../src/world/packFile.js';

/**
 * The import of the owner's own music (scripts/musicImport.ts) run against folders of the test's
 * own: every piece a WAV the test makes — tones of a known level at 4 kHz — decoded as it is and
 * "encoded" as a WAV. Nothing is fetched and nothing leaves the machine.
 */

const RATE = 4000;
/** The game's own pack as the repository has it: what an empty place of an import plays. */
const SCORE = readFileSync(
  new URL(`../audio/packs/${DEFAULT_PACK}/pack.json`, import.meta.url),
  'utf8',
);

/** What a test's song is made of, s: silence, a tone at `level`, a straight fade-out, silence. */
interface Song {
  readonly seconds: number;
  readonly level?: number;
  readonly hz?: number;
  readonly lead?: number;
  readonly fade?: number;
  readonly tail?: number;
}

/** A song as PCM: its tone after `lead` of silence, going out over `fade`, `tail` of silence. */
function songOf({ seconds, level = 0.1, hz = 441, lead = 0, fade = 0, tail = 0 }: Song): Pcm {
  const [before, sound] = [Math.round(lead * RATE), Math.round(seconds * RATE)];
  const out = Math.round(fade * RATE);
  const samples = new Float32Array(before + sound + Math.round(tail * RATE));
  for (let i = 0; i < sound; i++) {
    const left = sound - i;
    const gain = left < out ? left / out : 1;
    samples[before + i] = level * gain * Math.sin((2 * Math.PI * hz * i) / RATE);
  }
  return { rate: RATE, channels: [samples] };
}

let roots: string[] = [];
let said: string[] = [];
let encodes = 0;
/** The files git tracks under a pack's folders, as the test says; and an encode that fails. */
let tracked: string[] = [];
let failAt = Infinity;

/** Folders of a run's own: the game's own pack in place, the document with its table's lines. */
function placesIn(): Places {
  const root = mkdtempSync(join(tmpdir(), 'escapelab-music-import-test-'));
  roots.push(root);
  const places: Places = {
    drop: join(root, 'music-in'),
    packs: join(root, 'audio-packs'),
    music: join(root, 'music-packs'),
    named: join(root, 'packs.default.json'),
    doc: join(root, 'sound.md'),
  };
  mkdirSync(join(places.packs, DEFAULT_PACK), { recursive: true });
  writeFileSync(join(places.packs, DEFAULT_PACK, 'pack.json'), SCORE);
  writeFileSync(places.named, `${JSON.stringify({ pack: DEFAULT_PACK }, null, 2)}\n`);
  writeFileSync(places.doc, `# sound\n\nbefore\n\n${TABLE_START}\nold\n${TABLE_END}\n\nafter\n`);
  return places;
}

/** A run's bench in `places`: WAVs decoded as they are, a piece "encoded" as a WAV. */
function benchOf(places: Places): Bench {
  return {
    places,
    decode: (path) => parseWav(readFileSync(path)),
    encode: (pcm, path) => {
      encodes += 1;
      if (encodes >= failAt) throw new Error('the encoder was stopped');
      writeFileSync(path, wavBytes(pcm));
    },
    tracked: () => tracked,
  };
}

/** Puts `songs` into the folder `pack` under music-in/, each under its file's name. */
function drop(places: Places, pack: string, songs: Readonly<Record<string, Song>>): string {
  const dir = join(places.drop, pack);
  mkdirSync(dir, { recursive: true });
  for (const [file, song] of Object.entries(songs)) {
    writeFileSync(join(dir, file), wavBytes(songOf(song)));
  }
  return dir;
}

const options = (pack: string, over: Partial<Options> = {}): Options => ({
  pack,
  dryRun: false,
  makeDefault: false,
  source: null,
  licence: null,
  ...over,
});

const packOf = (places: Places, id: string): PackFile =>
  JSON.parse(readFileSync(join(places.packs, id, 'pack.json'), 'utf8')) as PackFile;

/** The found piece the pack `id` holds for `slot`; fails where the score's stands there. */
function pieceOf(places: Places, id: string, slot: Slot): FoundPiece {
  const piece = packOf(places, id).pieces[slot];
  if (isScore(piece)) throw new Error(`${id}/${slot} is the score's`);
  return piece;
}

/** Three songs for the run's stems, 40 to 50 s, each at a pitch of its own. */
const STEMS: Readonly<Record<string, Song>> = {
  'calm.wav': { seconds: 50, hz: 220, lead: 0.5, tail: 1 },
  'tense.wav': { seconds: 45, hz: 330 },
  'critical.wav': { seconds: 40, hz: 550 },
};

beforeEach(() => {
  said = [];
  encodes = 0;
  tracked = [];
  failAt = Infinity;
  vi.spyOn(console, 'log').mockImplementation((line: string) => said.push(line));
  vi.spyOn(console, 'error').mockImplementation((line: string) => said.push(line));
  process.exitCode = 0;
});

afterEach(() => {
  vi.restoreAllMocks();
  process.exitCode = 0;
  for (const root of roots) rmSync(root, { recursive: true, force: true });
  roots = [];
});

describe('the command line', () => {
  it('takes a pack, a dry run, the default and the terms, and refuses anything else', () => {
    expect(optionsOf(['nacht'])).toEqual(options('nacht'));
    const all = ['--dry-run', 'nacht', '--default', '--source', 'Suno', '--licence', 'Pro'];
    expect(optionsOf(all)).toEqual({
      pack: 'nacht',
      dryRun: true,
      makeDefault: true,
      source: 'Suno',
      licence: 'Pro',
    });
    expect(optionsOf([]).pack).toBeNull();
    expect(() => optionsOf(['--force'])).toThrow('no such option --force');
    expect(() => optionsOf(['a', 'b'])).toThrow('one pack a run, not a, b');
  });

  it('refuses a flag whose text was forgotten or is blank', () => {
    expect(() => optionsOf(['nacht', '--source'])).toThrow('--source needs a text after it');
    expect(() => optionsOf(['nacht', '--source', '--licence', 'Pro'])).toThrow(
      /--source needs a text after it[^]*--source braucht einen Text/,
    );
    expect(() => optionsOf(['--licence', '--dry-run', 'nacht'])).toThrow('--licence needs');
    // A blank text is a forgotten one.
    expect(() => optionsOf(['nacht', '--source', '   '])).toThrow('--source needs a text');
    expect(() => optionsOf(['nacht', '--licence', ''])).toThrow('--licence needs a text');
    expect(optionsOf(['nacht', '--source', '  Suno  '])).toMatchObject({ source: 'Suno' });
  });

  it('imports the only folder there is, and names the folders where it cannot tell', () => {
    const places = placesIn();
    expect(() => folderOf(null, places.drop)).toThrow('holds no folder yet');
    drop(places, 'nacht', STEMS);
    expect(folderOf(null, places.drop)).toBe('nacht');
    expect(() => folderOf('tag', places.drop)).toThrow(/tag is not there \(nacht\).*calm, tense/);
    drop(places, 'tag', STEMS);
    expect(() => folderOf(null, places.drop)).toThrow('holds nacht, tag');
    expect(folderOf('tag', places.drop)).toBe('tag');
  });

  it('refuses two folders that come to one id: one would overwrite the other', () => {
    const places = placesIn();
    drop(places, 'Mein Pack', STEMS);
    drop(places, 'mein-pack', STEMS);
    runWith(options('Mein Pack'), benchOf(places));
    expect(said.filter((line) => line.includes('problem: '))).toEqual([
      '  problem: the folders „Mein Pack“ and „mein-pack“ both make the pack mein-pack, and one ' +
        'would overwrite the other: rename one of them (Deutsch: die Ordner „Mein Pack“ und ' +
        '„mein-pack“ ergeben beide das Paket mein-pack: einen umbenennen)',
    ]);
    expect([process.exitCode, encodes]).toEqual([1, 0]);
    rmSync(join(places.drop, 'mein-pack'), { recursive: true });
    process.exitCode = 0;
    runWith(options('Mein Pack'), benchOf(places));
    expect([process.exitCode, encodes]).toEqual([0, 3]);
    expect(packOf(places, 'mein-pack').imported?.folder).toBe('Mein Pack');
    // Later another folder comes to the same id, the first one gone: the pack remembers its own.
    rmSync(join(places.drop, 'Mein Pack'), { recursive: true });
    drop(places, 'mein pack!', { 'calm.wav': { seconds: 40 } });
    const before = readFileSync(join(places.packs, 'mein-pack', 'pack.json'), 'utf8');
    said = [];
    runWith(options('mein pack!'), benchOf(places));
    expect(said.filter((line) => line.includes('problem: '))).toEqual([
      expect.stringMatching(
        /the pack mein-pack was imported from the folder „Mein Pack“, and „mein pack!“.*Deutsch: /,
      ),
    ]);
    expect(readFileSync(join(places.packs, 'mein-pack', 'pack.json'), 'utf8')).toBe(before);
    expect([process.exitCode, encodes]).toEqual([1, 3]);
  });

  it('makes a plain id of a folder’s name', () => {
    expect(idOf('Meine Lieder')).toBe('meine-lieder');
    expect(idOf('  Nächte & Straßen 2 ')).toBe('nachte-strassen-2');
    expect(idOf('…')).toBe('');
  });
});

describe('the folder', () => {
  it('names the place a misnamed file was meant for', () => {
    expect(editsBetween('kalm', 'calm')).toBe(1);
    expect(nearestSlot('kalm')).toBe('calm');
    expect(nearestSlot('Menu Theme')).toBe('menu-theme');
    expect(nearestSlot('endlost')).toBe('end-lost');
    expect(nearestSlot('critcal')).toBe('critical');
  });

  it('reads each place’s file whatever its case, and says every problem at once', () => {
    const places = placesIn();
    const dir = drop(places, 'nacht', {
      'Calm.WAV': { seconds: 40 },
      'kalm.wav': { seconds: 40 },
      'tense.wav': { seconds: 40 },
    });
    writeFileSync(join(dir, 'tense.mp3'), 'x');
    writeFileSync(join(dir, 'notes.txt'), 'x');
    writeFileSync(join(dir, '.DS_Store'), 'x');
    writeFileSync(join(dir, 'pack.json'), '{ "name": ');
    const folder = readFolder(dir);
    expect([...folder.files]).toEqual([
      ['calm', 'Calm.WAV'],
      ['tense', 'tense.mp3'],
    ]);
    expect(folder.problems).toEqual([
      expect.stringMatching(/^pack\.json does not read as JSON.*Deutsch: pack\.json ist kein/),
      'kalm.wav names no place of the music — did you mean calm.wav? (Deutsch: kalm.wav nennt ' +
        'keinen Platz der Musik — war calm.wav gemeint?)',
      'notes.txt is no music file — mp3, wav, m4a, flac, ogg are (Deutsch: notes.txt ist keine ' +
        'Musikdatei — erlaubt sind mp3, wav, m4a, flac, ogg)',
      'tense.mp3 and tense.wav both fill tense: keep one (Deutsch: tense.mp3 und tense.wav ' +
        'belegen beide tense: nur eine behalten)',
    ]);
  });

  it('says a folder without a piece, and a pack.json that holds no object', () => {
    const places = placesIn();
    const dir = drop(places, 'leer', {});
    writeFileSync(join(dir, 'pack.json'), '[]');
    expect(readFolder(dir).problems).toEqual([
      'pack.json holds no object — { "name": …, "source": … } (Deutsch: pack.json enthält kein ' +
        'Objekt)',
      expect.stringMatching(/^no piece in the folder — name them menu-theme, lobby.*Deutsch: kein/),
    ]);
  });
});

describe('a piece heard', () => {
  it('loses the silence around it, and loops from its start over its end', () => {
    const cut = cutOf('calm', songOf({ seconds: 50, lead: 0.7, tail: 1.3 }));
    expect(cut.span).toEqual([700, 50_700]);
    expect(cut.loop).toEqual({ startMs: MIN_LEAD_MS, endMs: 50_000, fadeMs: LOOP_FADE_MS });
    expect(crossfadeFlaws(cut.loop ?? { startMs: 0, endMs: 0, fadeMs: 0 }, 50_000)).toEqual([]);
    expect(cut.fadeOutMs).toBe(0);
  });

  it('loops a song that fades out from where its body ends, not through its fade', () => {
    const song = songOf({ seconds: 60, fade: 20 });
    const { loop, span } = cutOf('tense', song);
    // A straight fade of 20 s is 6 dB down halfway, at 50 s: there, to the second the level is
    // heard over, the body ends and the loop's fade starts.
    expect(loop?.endMs).toBeGreaterThan(50_000 + LOOP_FADE_MS - 2000);
    expect(loop?.endMs).toBeLessThan(50_000 + LOOP_FADE_MS + 2000);
    expect(span[1]).toBeLessThan(57_000);
    // A song that ends at full level keeps all of itself.
    expect(cutOf('tense', songOf({ seconds: 60 })).loop?.endMs).toBe(60_000);
  });

  it('finds the body’s end by a second’s level against the whole’s', () => {
    const dropping = (at: number, length = 6000): Float64Array =>
      new Float64Array(length).fill(1).fill(0.01, at);
    // The last second within 6 dB of the whole's level still holds a fifth of a second of the body.
    const within = (end: number, at: number): boolean => end >= at + 70 && end <= at + 90;
    expect(within(bodyEndOf(dropping(5700), 0, 6000), 5700)).toBe(true);
    expect(bodyEndOf(new Float64Array(6000).fill(1), 0, 6000)).toBe(6000);
    expect(bodyEndOf(dropping(5700), 5950, 6000)).toBe(6000);
    // A close quiet for longer than the reach is the piece's own: it ends where it ends.
    expect(BODY_REACH_S).toBe(20);
    expect(within(bodyEndOf(dropping(4100), 0, 6000), 4100)).toBe(true);
    expect(bodyEndOf(dropping(3900), 0, 6000)).toBe(6000);
  });

  it('keeps a quiet close under a loud middle: the piece ends where it ends', () => {
    const pcm = songOf({ seconds: 80, level: 0.02 });
    const samples = pcm.channels[0] as Float32Array;
    for (let i = 20 * RATE; i < 40 * RATE; i++) samples[i] = (samples[i] ?? 0) * 12;
    expect(cutOf('calm', pcm).loop?.endMs).toBe(80_000);
  });

  it('cuts the title to the opening’s length with a fade, and plays an ending whole', () => {
    const long = songOf({ seconds: 80, lead: 1 });
    expect(cutOf('title', long)).toEqual({
      span: [1000, 1000 + TITLE_MAX_S * 1000],
      loop: null,
      fadeOutMs: TITLE_FADE_MS,
    });
    expect(cutOf('title', songOf({ seconds: 30 }))).toMatchObject({ span: [0, 30_000] });
    expect(cutOf('title', songOf({ seconds: 30 })).fadeOutMs).toBe(0);
    expect(cutOf('end-won', long)).toEqual({ span: [1000, 81_000], loop: null, fadeOutMs: 0 });
  });

  it('refuses a piece too short for its place, too long, silent or nearly so', () => {
    expect(hear('calm', songOf({ seconds: MIN_LOOP_S + 4 })).problems).toEqual([
      `it goes round in 29.0 s, under the ${MIN_LOOP_S} s of a loop (Deutsch: seine Schleife ` +
        `dauert 29.0 s, weniger als ${MIN_LOOP_S} s: zu kurz)`,
    ]);
    expect(hear('calm', songOf({ seconds: MIN_LOOP_S + 5 })).problems).toEqual([]);
    expect(hear('end-lost', songOf({ seconds: MIN_ONCE_S - 1 })).problems).toEqual([
      expect.stringMatching(/^it lasts 9\.0 s, under the 10 s of a piece played once \(Deutsch/),
    ]);
    expect(hear('end-lost', songOf({ seconds: MIN_ONCE_S })).problems).toEqual([]);
    expect(hear('lobby', songOf({ seconds: MAX_PIECE_S + 1 })).problems).toEqual([
      expect.stringMatching(/^it lasts 361\.0 s, over the 360 s a piece may \(Deutsch: es dauert/),
    ]);
    expect(hear('lobby', songOf({ seconds: 40, level: 0 })).problems).toEqual([
      'it is silent (Deutsch: es ist still)',
    ]);
    const faint = hear('lobby', songOf({ seconds: 40, level: 0.0015 }));
    expect(faint.problems).toEqual([
      expect.stringMatching(/^it is nearly silent: -\d+\.\d LUFS.*Deutsch: es ist fast still/),
    ]);
  });

  it('refuses a master cut off at full scale, and only says a lighter clipping', () => {
    const square = (share: number): Pcm => {
      const pcm = songOf({ seconds: 40 });
      const samples = pcm.channels[0] as Float32Array;
      const every = Math.round(4 / share);
      for (let i = 0; i + 4 < samples.length; i += every) samples.fill(1, i, i + 4);
      return pcm;
    };
    expect(clippedShare(songOf({ seconds: 40, level: 0.98 }))).toBe(0);
    // A lone sample at full scale is a peak, not a cut-off master.
    const peaks = songOf({ seconds: 40 });
    (peaks.channels[0] as Float32Array)[100] = 1;
    expect(clippedShare(peaks)).toBe(0);
    const heavy = hear('calm', square(CLIP_REFUSED * 2));
    expect(heavy.problems).toEqual([
      expect.stringMatching(/^it is clipped: 0\.2\d % of its.*Deutsch: es ist übersteuert/),
    ]);
    const light = hear('calm', square(CLIP_REFUSED / 4));
    expect(light.problems).toEqual([]);
    expect(light.warnings).toEqual([expect.stringMatching(/^0\.0[23] % of it is clipped$/)]);
  });

  it('says a swell far over the piece’s own level, under which the radio has less room', () => {
    const even = hear('calm', songOf({ seconds: 60 }));
    expect(even.warnings).toEqual([]);
    const pcm = songOf({ seconds: 60, level: 0.02 });
    const samples = pcm.channels[0] as Float32Array;
    // 12 dB up for three and a half seconds: too short to carry the piece's own loudness with it.
    for (let i = 20 * RATE; i < 23.5 * RATE; i++) samples[i] = (samples[i] ?? 0) * 4;
    const swelling = hear('calm', pcm);
    expect(swelling.problems).toEqual([]);
    expect(swelling.warnings).toEqual([
      expect.stringMatching(/^its loudest three seconds lie \d+\.\d LU over its own level/),
    ]);
    expect(MAX_SWELL_LU).toBe(8);
  });
});

describe('a pack imported', () => {
  it('fills the places it has files for, brought to the score’s loudness', () => {
    const places = placesIn();
    drop(places, 'Nacht Lieder', { ...STEMS, 'end-won.wav': { seconds: 20, level: 0.3 } });
    const outcome = runWith(options('Nacht Lieder'), benchOf(places));
    expect(process.exitCode).toBe(0);
    expect(outcome).toMatchObject({ id: 'nacht-lieder' });
    const pack = packOf(places, 'nacht-lieder');
    expect(pack).toMatchObject({
      id: 'nacht-lieder',
      title: 'Nacht Lieder',
      composers: [OWN_AUTHOR],
      unaligned: true,
      imported: { source: null, licence: null },
    });
    const files = readdirSync(join(places.music, 'nacht-lieder')).filter((f) => f.endsWith('.m4a'));
    expect(files.sort()).toEqual(['calm.m4a', 'critical.m4a', 'end-won.m4a', 'tense.m4a']);
    for (const slot of ['calm', 'tense', 'critical', 'end-won'] as const) {
      const piece = pieceOf(places, 'nacht-lieder', slot);
      const encoded = parseWav(readFileSync(join(places.music, 'nacht-lieder', piece.file)));
      expect(lufsOf(encoded) + 20 * Math.log10(piece.gain), slot).toBeCloseTo(-19, 1);
      expect(piece.loudness, slot).toBeCloseTo(lufsOf(encoded), 1);
      expect(piece.licence, slot).toBe('stated');
      expect(piece.build, slot).toMatch(/^[0-9a-f]{16}$/);
    }
    const calm = pieceOf(places, 'nacht-lieder', 'calm');
    // 50 s of sound, the silence around it gone; its loop within what was encoded.
    expect(calm.ms).toBe(50_000);
    expect(calm.loop).toEqual({
      crossfade: { startMs: MIN_LEAD_MS, endMs: 50_000, fadeMs: LOOP_FADE_MS },
    });
    expect(pieceOf(places, 'nacht-lieder', 'end-won').loop).toBeNull();
  });

  it.each(SLOTS)('plays the score’s own piece in %s where the folder has none', (slot) => {
    const places = placesIn();
    const other: Slot = slot === 'calm' ? 'tense' : 'calm';
    drop(places, 'eins', { [`${other}.wav`]: { seconds: 40 } });
    runWith(options('eins'), benchOf(places));
    const pack = packOf(places, 'eins');
    const score = (JSON.parse(SCORE) as PackFile).pieces[slot];
    expect(pack.pieces[slot]).toEqual(score);
    expect(pack.pieces[slot]).toMatchObject({ score: slot, licence: 'own' });
    expect(isScore(pack.pieces[other])).toBe(false);
    expect(Object.keys(pack.pieces)).toEqual([...SLOTS]);
    expect(said.join('\n')).toContain(`  ${slot}  no file — the score's piece plays in this place`);
  });

  it('writes nothing the second time, and makes anew only the piece that changed', () => {
    const places = placesIn();
    const dir = drop(places, 'nacht', STEMS);
    const bench = benchOf(places);
    runWith(options('nacht'), bench);
    expect(encodes).toBe(3);
    const snapshot = (): string[] =>
      [join(places.music, 'nacht'), join(places.packs, 'nacht')].flatMap((folder) =>
        readdirSync(folder).map((file) => `${file}:${readFileSync(join(folder, file), 'hex')}`),
      );
    const first = snapshot();
    const doc = readFileSync(places.doc, 'utf8');
    runWith(options('nacht'), bench);
    expect(encodes).toBe(3);
    expect(snapshot()).toEqual(first);
    expect(readFileSync(places.doc, 'utf8')).toBe(doc);
    expect(said.filter((line) => line.includes('kept as it is'))).toHaveLength(3);
    const calmBefore = pieceOf(places, 'nacht', 'calm').build;
    writeFileSync(join(dir, 'tense.wav'), wavBytes(songOf({ seconds: 47, hz: 300 })));
    runWith(options('nacht'), bench);
    expect(encodes).toBe(4);
    expect(pieceOf(places, 'nacht', 'tense').ms).toBe(47_000);
    expect(pieceOf(places, 'nacht', 'calm').build).toBe(calmBefore);
  });

  it('takes a place out of the pack once its file is gone from the folder', () => {
    const places = placesIn();
    const dir = drop(places, 'nacht', STEMS);
    runWith(options('nacht'), benchOf(places));
    expect(existsSync(join(places.music, 'nacht', 'critical.m4a'))).toBe(true);
    rmSync(join(dir, 'critical.wav'));
    runWith(options('nacht'), benchOf(places));
    expect(existsSync(join(places.music, 'nacht', 'critical.m4a'))).toBe(false);
    expect(packOf(places, 'nacht').pieces.critical).toMatchObject({ score: 'critical' });
    expect(isScore(packOf(places, 'nacht').pieces.calm)).toBe(false);
    expect(encodes).toBe(3);
  });

  it('takes its name from pack.json, and its id from the folder', () => {
    const places = placesIn();
    const dir = drop(places, 'nacht', STEMS);
    writeFileSync(join(dir, 'pack.json'), JSON.stringify({ name: 'Lieder der Nacht' }));
    runWith(options('nacht'), benchOf(places));
    expect(packOf(places, 'nacht')).toMatchObject({ id: 'nacht', title: 'Lieder der Nacht' });
    const calm = pieceOf(places, 'nacht', 'calm');
    expect(calm.attribution).toContain('„Einsatz · ruhig“ – Lieder der Nacht');
  });

  it('calls a piece by its place as a player reads it, or as pack.json titles it', () => {
    const places = placesIn();
    const dir = drop(places, 'nacht', STEMS);
    writeFileSync(join(dir, 'pack.json'), JSON.stringify({ titles: { calm: ' Stille Stunde ' } }));
    runWith(options('nacht'), benchOf(places));
    expect(pieceOf(places, 'nacht', 'calm')).toMatchObject({
      title: 'Stille Stunde',
      attribution: expect.stringContaining('„Stille Stunde“ – nacht'),
    });
    expect(pieceOf(places, 'nacht', 'tense').title).toBe('Einsatz · Druck');
    expect(pieceOf(places, 'nacht', 'critical').title).toBe('Letzte Minute');
    // A title corrected changes pack.json alone: no file is made anew.
    expect(encodes).toBe(3);
    writeFileSync(join(dir, 'pack.json'), JSON.stringify({ titles: { calm: 'Nachtwache' } }));
    runWith(options('nacht'), benchOf(places));
    expect([pieceOf(places, 'nacht', 'calm').title, encodes]).toEqual(['Nachtwache', 3]);
    const wrong = { titles: { kalm: 'x', tense: 3 } };
    writeFileSync(join(dir, 'pack.json'), JSON.stringify(wrong));
    said = [];
    runWith(options('nacht'), benchOf(places));
    expect(said.filter((line) => line.includes('problem: '))).toEqual([
      expect.stringMatching(/"titles" names kalm, no place of the music — did you mean calm\? \(D/),
      '  problem: "titles" gives tense no text (Deutsch: „titles“ gibt tense keinen Text)',
    ]);
    writeFileSync(join(dir, 'pack.json'), JSON.stringify({ titles: ['x'] }));
    said = [];
    runWith(options('nacht'), benchOf(places));
    expect(said.join('\n')).toContain('"titles" in pack.json holds no object');
  });

  it('refuses a folder named as one of the game’s own packs, and one that leaves no id', () => {
    const places = placesIn();
    drop(places, 'Nachtschicht', STEMS);
    drop(places, '…', STEMS);
    runWith(options('Nachtschicht'), benchOf(places));
    expect(said.join('\n')).toContain(
      'problem: nachtschicht is a pack of the game already (Schicht A · Hauspartitur)',
    );
    expect(JSON.parse(readFileSync(join(places.packs, 'nachtschicht/pack.json'), 'utf8'))).toEqual(
      JSON.parse(SCORE),
    );
    expect(process.exitCode).toBe(1);
    said = [];
    runWith(options('…'), benchOf(places));
    expect(said.join('\n')).toContain('problem: „…“ leaves no id');
    expect(encodes).toBe(0);
  });
});

describe('the licence gate', () => {
  const guarded = (places: Places, id: string): boolean[] =>
    [places.packs, places.music].map((home) => existsSync(join(home, id, '.gitignore')));

  it('keeps a pack without source and licence on this machine, and says so plainly', () => {
    const places = placesIn();
    drop(places, 'nacht', STEMS);
    runWith(options('nacht'), benchOf(places));
    expect(guarded(places, 'nacht')).toEqual([true, true]);
    expect(readFileSync(join(places.music, 'nacht', '.gitignore'), 'utf8')).toBe('*\n');
    expect(said.join('\n')).toContain('this pack plays on this machine only');
    expect(said.join('\n')).toMatch(/website is built from the repository.*\n.*no other machine/);
    expect(said.join('\n')).toContain('To hear it on the website');
    expect(said.join('\n')).toMatch(/Deutsch: Ohne Quelle und Lizenz läuft dieses Paket nur auf/);
    expect(pieceOf(places, 'nacht', 'calm').attribution).toBe(
      `„Einsatz · ruhig“ – nacht · nur auf diesem Gerät eingebaut, ohne Quelle und Lizenz` +
        ` · ${EDITED}`,
    );
    expect(tableOf(places.packs)).toContain('| — | no imported pack is committed | | | |');
    expect(readFileSync(places.doc, 'utf8')).not.toContain('`nacht`');
  });

  it('lets a pack with both into the repository and the document’s table', () => {
    const places = placesIn();
    const dir = drop(places, 'nacht', STEMS);
    runWith(options('nacht'), benchOf(places));
    const terms = { source: 'Suno, suno.com', licence: 'Pro-Plan | kommerziell' };
    writeFileSync(join(dir, 'pack.json'), JSON.stringify(terms));
    runWith(options('nacht'), benchOf(places));
    expect(guarded(places, 'nacht')).toEqual([false, false]);
    expect(packOf(places, 'nacht').imported).toEqual({ ...terms, folder: 'nacht' });
    expect(pieceOf(places, 'nacht', 'calm')).toMatchObject({
      source: 'Suno, suno.com',
      attribution:
        `„Einsatz · ruhig“ – nacht · Quelle: ${terms.source} · Lizenz: ${terms.licence}` +
        ` · ${EDITED}`,
    });
    // Only the credit changed: no file was made anew for it.
    expect(encodes).toBe(3);
    const doc = readFileSync(places.doc, 'utf8');
    expect(doc).toContain(
      '| `nacht` | nacht | calm, tense, critical | Suno, suno.com | Pro-Plan \\| kommerziell |',
    );
    expect(doc.startsWith('# sound\n\nbefore\n\n')).toBe(true);
    expect(doc.endsWith(`${TABLE_END}\n\nafter\n`)).toBe(true);
    expect(doc).not.toContain('old');
    expect(said.join('\n')).toMatch(/reaches the website once its two folders are committed/);
    expect(said.join('\n')).toMatch(/adds about \d+\.\d MB to the repository for good/);
  });

  it('takes the terms from the flags over pack.json, and refuses one without the other', () => {
    const places = placesIn();
    const dir = drop(places, 'nacht', STEMS);
    writeFileSync(join(dir, 'pack.json'), JSON.stringify({ source: 'A', licence: 'B' }));
    runWith(options('nacht', { source: 'C' }), benchOf(places));
    expect(packOf(places, 'nacht').imported).toMatchObject({ source: 'C', licence: 'B' });
    writeFileSync(join(dir, 'pack.json'), JSON.stringify({ source: 'A', licence: ' ' }));
    said = [];
    runWith(options('nacht'), benchOf(places));
    expect(said.join('\n')).toContain(
      'a source and a licence go together: one of them is missing (Deutsch: Quelle und Lizenz',
    );
    expect(process.exitCode).toBe(1);
    expect(packOf(places, 'nacht').imported).toMatchObject({ source: 'C', licence: 'B' });
  });

  it('guards both folders before the first byte lands, whatever stops the run', () => {
    const places = placesIn();
    drop(places, 'nacht', STEMS);
    failAt = 2;
    const terms = { source: 'Suno', licence: 'Pro' };
    expect(() => runWith(options('nacht', terms), benchOf(places))).toThrow('was stopped');
    // A run with its terms, stopped at its second piece: nothing of it can be committed.
    expect(guarded(places, 'nacht')).toEqual([true, true]);
    expect(readdirSync(join(places.music, 'nacht'))).toEqual(['.gitignore']);
    expect(existsSync(join(places.packs, 'nacht', 'pack.json'))).toBe(false);
    failAt = Infinity;
    runWith(options('nacht', terms), benchOf(places));
    expect(guarded(places, 'nacht')).toEqual([false, false]);
  });

  it('refuses to call a committed pack local: a .gitignore takes nothing out of git', () => {
    const places = placesIn();
    drop(places, 'nacht', STEMS);
    const terms = { source: 'Suno', licence: 'Pro' };
    runWith(options('nacht', terms), benchOf(places));
    tracked = ['audio-packs/nacht/pack.json', 'music-packs/nacht/calm.m4a'];
    const before = readFileSync(join(places.packs, 'nacht', 'pack.json'), 'utf8');
    said = [];
    runWith(options('nacht'), benchOf(places));
    const problems = said.filter((line) => line.includes('problem: '));
    expect(problems).toHaveLength(1);
    expect(problems[0]).toMatch(/2 file\(s\) of this pack are committed.*git rm -r --cached "/);
    expect(problems[0]).toMatch(/Deutsch: 2 Datei\(en\) dieses Pakets sind committet/);
    expect(process.exitCode).toBe(1);
    expect(readFileSync(join(places.packs, 'nacht', 'pack.json'), 'utf8')).toBe(before);
    expect(guarded(places, 'nacht')).toEqual([false, false]);
    // With its terms a committed pack is imported as ever; untracked, it may turn local.
    process.exitCode = 0;
    runWith(options('nacht', terms), benchOf(places));
    expect(process.exitCode).toBe(0);
    tracked = [];
    runWith(options('nacht'), benchOf(places));
    expect([process.exitCode, guarded(places, 'nacht')]).toEqual([0, [true, true]]);
  });

  it('asks git what it tracks under a folder, in a repository of the test’s own', () => {
    const places = placesIn();
    const git = (...args: string[]): void => {
      execFileSync('git', args, { cwd: places.packs, stdio: 'pipe' });
    };
    // No repository: nothing is committed, and the run says so.
    expect(trackedByGit([join(places.packs, 'gone')])).toEqual([]);
    expect(trackedByGit([join(places.packs, DEFAULT_PACK)])).toEqual([]);
    expect(said.at(-1)).toMatch(/lies in no git repository — nothing of it is committed$/);
    git('init', '-q');
    mkdirSync(join(places.packs, 'nacht'));
    writeFileSync(join(places.packs, 'nacht', 'pack.json'), '{}');
    expect(trackedByGit([join(places.packs, 'nacht')])).toEqual([]);
    git('add', 'nacht/pack.json');
    expect(trackedByGit([join(places.packs, 'nacht')])).toEqual(['pack.json']);
    // A git that fails for any other reason stops the run: the pack is not taken for uncommitted.
    writeFileSync(join(places.packs, '.git', 'index'), 'broken');
    expect(() => trackedByGit([join(places.packs, 'nacht')])).toThrow(
      /git could not say what is committed under .*nacht/,
    );
  });

  it('makes a pack the default only with its terms, and takes that back without the flag', () => {
    const places = placesIn();
    drop(places, 'nacht', STEMS);
    const named = (): unknown => JSON.parse(readFileSync(places.named, 'utf8'));
    runWith(options('nacht', { makeDefault: true }), benchOf(places));
    expect(said.join('\n')).toContain('--default needs a source and a licence');
    expect([process.exitCode, named()]).toEqual([1, { pack: DEFAULT_PACK }]);
    expect(existsSync(join(places.packs, 'nacht'))).toBe(false);
    process.exitCode = 0;
    const terms = { source: 'Suno', licence: 'Pro' };
    runWith(options('nacht', { makeDefault: true, ...terms }), benchOf(places));
    expect([process.exitCode, named()]).toEqual([0, { pack: 'nacht' }]);
    said = [];
    runWith(options('nacht', terms), benchOf(places));
    expect(named()).toEqual({ pack: DEFAULT_PACK });
    expect(said.join('\n')).toContain('nacht is the default no longer');
    // Another pack's default is not this run's to take back.
    writeFileSync(places.named, JSON.stringify({ pack: 'macleod' }));
    runWith(options('nacht', terms), benchOf(places));
    expect(named()).toEqual({ pack: 'macleod' });
  });
});

describe('a run that changes nothing', () => {
  it('says every problem of a dry run at once, with the sizes, and writes nothing', () => {
    const places = placesIn();
    const dir = drop(places, 'nacht', {
      'calm.wav': { seconds: 50 },
      'tense.wav': { seconds: 12 },
      'critical.wav': { seconds: 40, level: 0 },
      'end-won.wav': { seconds: 3 },
      'kritisch.wav': { seconds: 40 },
    });
    writeFileSync(join(dir, 'end-lost.wav'), 'no audio');
    const outcome = runWith(options('nacht', { dryRun: true }), benchOf(places));
    const all = said.join('\n');
    expect(all).toMatch(/calm\.wav: 50\.0 s from 0\.0 s of its file, -\d+\.\d LUFS, round every/);
    expect(all).toMatch(/calm\.wav: .*about 0\.8 MB — to make/);
    expect(all).toContain('  lobby  no file — the score');
    expect(said.filter((line) => line.includes('problem: '))).toEqual([
      expect.stringContaining('it goes round in 7.0 s'),
      '    problem: it is silent (Deutsch: es ist still)',
      expect.stringContaining('it lasts 3.0 s, under'),
      expect.stringMatching(/it cannot be decoded \(.*Deutsch: die Datei lässt sich nicht lesen/),
      expect.stringContaining('kritisch.wav names no place of the music — did you mean critical'),
    ]);
    expect(said.at(-1)).toBe('music-import: 5 problem(s) — nothing was changed');
    expect(outcome).toEqual({ id: 'nacht', problems: 5 });
    // The pieces are heard though the terms are wrong too: every problem at once.
    said = [];
    runWith(options('nacht', { dryRun: true, source: 'Suno' }), benchOf(places));
    expect(said.at(-1)).toBe('music-import: 6 problem(s) — nothing was changed');
    expect(said.join('\n')).toContain('Quelle und Lizenz gehören zusammen');
    expect(said.join('\n')).toContain('    problem: it is silent (Deutsch');
    expect(process.exitCode).toBe(1);
    expect([existsSync(places.music), existsSync(join(places.packs, 'nacht'))]).toEqual([
      false,
      false,
    ]);
    expect(encodes).toBe(0);
  });

  it('leaves a sound folder as it is on a dry run, and on a run with a problem', () => {
    const places = placesIn();
    const dir = drop(places, 'nacht', STEMS);
    runWith(options('nacht', { dryRun: true }), benchOf(places));
    expect(said.at(-1)).toBe('music-import: a dry run — nothing was changed');
    expect([process.exitCode, existsSync(places.music), encodes]).toEqual([0, false, 0]);
    runWith(options('nacht'), benchOf(places));
    const before = readFileSync(join(places.packs, 'nacht', 'pack.json'), 'utf8');
    writeFileSync(join(dir, 'calm.wav'), wavBytes(songOf({ seconds: 5 })));
    writeFileSync(join(dir, 'tense.wav'), wavBytes(songOf({ seconds: 48 })));
    runWith(options('nacht'), benchOf(places));
    // The good piece changed with it is not moved in either: whole or not at all.
    expect(process.exitCode).toBe(1);
    expect(readFileSync(join(places.packs, 'nacht', 'pack.json'), 'utf8')).toBe(before);
    expect(readdirSync(join(places.music, 'nacht')).sort()).toEqual([
      '.gitignore',
      'calm.m4a',
      'critical.m4a',
      'tense.m4a',
    ]);
    expect(encodes).toBe(3);
  });

  it('refuses a pack over its cap, and a document that lost the table’s lines', () => {
    const places = placesIn();
    const long = { seconds: 350, level: 0.05 };
    const songs = Object.fromEntries(
      ['menu-theme', 'lobby', 'calm', 'tense', 'critical', 'end-won'].map((slot) => [
        `${slot}.wav`,
        long,
      ]),
    );
    drop(places, 'lang', songs);
    writeFileSync(places.doc, '# sound\n');
    runWith(options('lang'), benchOf(places));
    expect(OWN_PACK_CAP).toBe(32 * 1024 * 1024);
    expect(said.filter((line) => line.includes('problem: '))).toEqual([
      expect.stringMatching(/sound\.md has lost the two lines the table of imported packs/),
      expect.stringMatching(/about 32\.0 MB in all, over the 32\.0 MB of a pack \(Deutsch: zus/),
    ]);
    expect([existsSync(places.music), encodes]).toEqual([false, 0]);
  });
});

describe('what a piece is made from', () => {
  it('is its source, its place’s kind, the settings and the code that cuts it', () => {
    const source = new Uint8Array([1, 2, 3]);
    const hash = buildHashOf('calm', source, 'code');
    expect(hash).toMatch(/^[0-9a-f]{16}$/);
    expect(buildHashOf('calm', source, 'code')).toBe(hash);
    expect(buildHashOf('title', source, 'code')).not.toBe(hash);
    expect(buildHashOf('calm', new Uint8Array([1, 2, 4]), 'code')).not.toBe(hash);
    expect(buildHashOf('calm', source, 'other')).not.toBe(hash);
    expect(BUILD_SETTINGS).toMatchObject({ bitrate: 128_000, lufs: -19, loopFadeMs: 4000 });
  });

  it('hashes the script’s own sections and pcm.ts, and fails where a heading is lost', () => {
    const own = [
      'head',
      '// --- hearing a piece ---',
      'cut()',
      '// --- building the pack ---',
      'say()',
    ].join('\n');
    const read = (text: string, pcm = 'pcm') => (file: string): string =>
      file === 'musicImport.ts' ? text : pcm;
    const hash = codeHashOf(read(own));
    expect(codeHashOf(read(own.replace('say()', 'tell()')))).toBe(hash);
    expect(codeHashOf(read(own.replace('head', 'top')))).toBe(hash);
    expect(codeHashOf(read(own.replace('cut()', 'slice()')))).not.toBe(hash);
    expect(codeHashOf(read(own, 'pcm2'))).not.toBe(hash);
    expect(() => codeHashOf(read('head\ncut()'))).toThrow('has lost the headings');
    expect(codeHashOf()).toMatch(/^[0-9a-f]{40}$/);
  });
});

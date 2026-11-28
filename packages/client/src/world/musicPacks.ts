import {
  DEFAULT_PACK,
  isScore,
  packFileOf,
  SLOTS,
  type Crossfade,
  type FoundPiece,
  type PackFile,
  type PackPiece,
  type Slot,
} from './packFile.js';
import { DEFAULT_NAMED, PACK_FILES } from './packList.js';
import { MUSIC_BASE, musicEntry, type MusicId, type SampleEntry } from './samples.js';

/**
 * musicPacks.ts: the music the player picks in the settings (screens/Settings.tsx „Musik",
 * docs/sound.md „Musikpakete") — every pack the game ships (packList.ts), and which piece plays in
 * each of the music's eight places: the chosen pack's, or the one the „Feinwahl" names for that
 * place. A piece of the game's own score plays as the music's manifest lists it (samples.ts), a
 * found piece as its pack.json does, from public/music/packs/<pack>/. The choice comes from the
 * settings (settings.ts `music`, kept on this device) and is told to whoever listens; the run's
 * music, the menu's sound, the opening and the end card ask here what plays. A found piece whose
 * file cannot be had — a server that fails it, an installed app without a connection — gives its
 * place to the score's piece for as long as the page lives (`pieceFailed`), said once.
 */

/** What the player chose: a pack, and for some places a piece of another pack, by its pack. */
export interface MusicChoice {
  readonly pack: string;
  readonly pieces: Readonly<Partial<Record<Slot, string>>>;
}

/**
 * A piece as the music plays it: its file under public/music/, how long it lasts and where its
 * sound starts, ms, the gain that brings it to the score's loudness, whether it goes round — on
 * bars (`bpm`, `bars`) or by a crossfade — as the music's manifest lists a recording; and whether
 * its pack's stems are songs of their own (`unaligned`, packFile.ts), which a run's music crosses
 * at once and takes up again where they stopped (music.ts).
 */
export type MusicPiece = Pick<SampleEntry, 'file' | 'ms' | 'gain' | 'startMs' | 'loop'> & {
  readonly bpm?: number;
  readonly bars?: number;
  readonly crossfade?: Crossfade;
  readonly unaligned?: true;
};

/**
 * The piece in play for a place: its pack, its key — pack and place, the same key the same
 * piece — its credit, and how it plays; `entry` is null while the music's manifest is not here,
 * or where a piece of the score awaits its render.
 */
export interface Chosen {
  readonly key: string;
  readonly pack: string;
  readonly piece: PackPiece;
  readonly entry: MusicPiece | null;
}

/** The packs shipped by their ids: the default first, then by title. */
const PACKS: readonly PackFile[] = [...PACK_FILES].sort(
  (a, b) =>
    Number(b.id === DEFAULT_PACK) - Number(a.id === DEFAULT_PACK) ||
    a.title.localeCompare(b.title, 'de'),
);

/**
 * What plays until the player picks: the pack audio/packs.default.json names — the owner's import
 * made the default (scripts/musicImport.ts `--default`) — where the game ships it, else the game's
 * own score; nothing picked besides.
 */
export const DEFAULT_CHOICE: MusicChoice = {
  pack: PACKS.some((pack) => pack.id === DEFAULT_NAMED) ? DEFAULT_NAMED : DEFAULT_PACK,
  pieces: {},
};

/** Every pack shipped: the game's own score first, then by title. */
export function installedPacks(): readonly PackFile[] {
  return PACKS;
}

/** The pack shipped as `id`; null for none. */
export function packById(id: string): PackFile | null {
  return PACKS.find((pack) => pack.id === id) ?? null;
}

let choice: MusicChoice = DEFAULT_CHOICE;
const listeners = new Set<() => void>();
/** The found pieces whose file could not be had on this page, by key: the score plays there. */
const failed = new Set<string>();

/** Tells whoever listens that what plays has changed. */
function tell(): void {
  for (const listener of [...listeners]) listener();
}

/** What the player chose, as the settings last told it. */
export function musicChoice(): MusicChoice {
  return choice;
}

/** The settings tell the choice (settings.ts `apply`); whoever listens hears of a change. */
export function setMusicChoice(next: MusicChoice): void {
  const same =
    next.pack === choice.pack && SLOTS.every((slot) => next.pieces[slot] === choice.pieces[slot]);
  choice = next;
  if (!same) tell();
}

/** Calls `listener` at every change of the choice; returns what stops it. */
export function subscribeMusicChoice(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** The pack whose piece plays in `slot` under `chosen`: the Feinwahl's, else the pack chosen. */
export function packFor(slot: Slot, chosen: MusicChoice = choice): string {
  const picked = chosen.pieces[slot];
  return picked !== undefined && packById(picked) !== null ? picked : chosen.pack;
}

/** How a found piece of the pack `pack` plays: its file in the pack's folder, its loop's kind. */
function foundEntry(pack: string, piece: FoundPiece): MusicPiece {
  const { loop } = piece;
  const base = {
    file: packFileOf(pack, piece.file),
    ms: piece.ms,
    gain: piece.gain,
    startMs: piece.startMs,
    loop: loop !== null,
  };
  if (loop === null) return base;
  return 'bars' in loop
    ? { ...base, bpm: loop.bars.bpm, bars: loop.bars.count }
    : { ...base, crossfade: loop.crossfade };
}

/**
 * How `piece` of the pack `pack` plays: a found piece as its pack.json has it, a piece of the
 * score as the music's manifest lists it — null while that is not here, or the piece awaits its
 * render — and unaligned where its pack is: also the score's piece standing in a place an imported
 * pack left empty, which crosses with that pack's songs as they do.
 */
export function entryOf(pack: string, piece: PackPiece): MusicPiece | null {
  const entry = isScore(piece) ? musicEntry(piece.score as MusicId) : foundEntry(pack, piece);
  if (entry === null || packById(pack)?.unaligned !== true) return entry;
  return { ...entry, unaligned: true };
}

/**
 * The piece of `slot` in the pack `pack`; the default pack's — the score's — where that has none,
 * or its file could not be had (`pieceFailed`).
 */
function pieceIn(pack: string, slot: Slot): { pack: string; piece: PackPiece } {
  const own = failed.has(`${pack}/${slot}`) ? undefined : packById(pack)?.pieces[slot];
  if (own !== undefined) return { pack, piece: own };
  const fallback = packById(DEFAULT_PACK)?.pieces[slot];
  if (fallback === undefined) throw new Error(`music: no pack has a piece for ${slot}`);
  return { pack: DEFAULT_PACK, piece: fallback };
}

/** The piece in play for `slot` under `chosen` — now, by default. */
export function chosenFor(slot: Slot, chosen: MusicChoice = choice): Chosen {
  const { pack, piece } = pieceIn(packFor(slot, chosen), slot);
  return { key: `${pack}/${slot}`, pack, piece, entry: entryOf(pack, piece) };
}

/** How the piece in play for `slot` plays now; null where it cannot yet (`Chosen.entry`). */
export function slotEntry(slot: Slot): MusicPiece | null {
  return chosenFor(slot).entry;
}

/**
 * The file of the found piece `chosen` could not be had: its place plays the score's piece from
 * now on, which is said once and told to whoever listens. Whether it was a found piece newly
 * given up — a piece of the score has none to fall back to, and one given up before is so already.
 */
export function pieceFailed(chosen: Chosen): boolean {
  if (isScore(chosen.piece) || failed.has(chosen.key)) return false;
  failed.add(chosen.key);
  console.warn(`music: ${chosen.key} could not be had — the score's piece plays in its place`);
  tell();
  return true;
}

/**
 * The file of `chosen`, played as `entry`, fetched whole; null where it could not be had — a found
 * piece's place then plays the score's (`pieceFailed`).
 */
export async function fetchPieceFile(chosen: Chosen, entry: MusicPiece): Promise<Blob | null> {
  const res = await fetch(`${MUSIC_BASE}${entry.file}`).catch(() => null);
  const blob = res?.ok === true ? await res.blob().catch(() => null) : null;
  if (blob === null) pieceFailed(chosen);
  return blob;
}

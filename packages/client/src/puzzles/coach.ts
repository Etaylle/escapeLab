import type { PuzzleView } from '@escapelab/core';
import { glyph } from '../input/glyphs.js';
import { secondsText, syncPress } from './syncPress.js';

/** A line for a newcomer; its `id` says which, so that a session shows it once. */
export interface CoachMark {
  id: string;
  text: string;
}

/**
 * The coach marks this page has shown, by id. Each is shown once per session — across runs,
 * so a second run is not cluttered with things you already know: the world's tips
 * (GameWorld) and the devices' lines (the station's frame in Game.tsx) alike.
 */
export const SHOWN_MARKS = new Set<string>();

/** What a newcomer works the devices with: a finger on a touch screen, else a mouse. */
export type Pointer = 'touch' | 'mouse';

/** The pointer this window is worked with, as the stylesheets ask; a mouse without a window. */
export function pointerNow(): Pointer {
  if (typeof window === 'undefined') {
    return 'mouse';
  }
  return window.matchMedia('(pointer: coarse)').matches ? 'touch' : 'mouse';
}

/**
 * A device's line: one for every pointer, or a tap and a click worded apart — a click's naming
 * a key worded as it is shown, the key read from the settings (input/glyphs.ts).
 */
type Line = string | Readonly<Record<Pointer, string | (() => string)>>;

/**
 * Every device's line but the sync button's, which its window words (`syncMark`): by module,
 * or at a station with two consoles by a console's part.
 */
const LINES = {
  lever: {
    touch: 'Ein Hebel je Ausweis, alle zugleich — antippen.',
    mouse: () => `Ein Hebel je Ausweis, alle zugleich — ${glyph('interact')} drücken.`,
  },
  wiring: {
    touch: 'Ein Tipp auf ein Kabel trennt es sofort.',
    mouse: 'Ein Klick auf ein Kabel trennt es sofort.',
  },
  keypad: 'Jeder Druck zählt sofort; eine richtige Taste leuchtet.',
  switches: 'Umlegen ist gefahrlos — erst PRÜFEN zählt.',
  simon: 'Die Lampe blinkt die Folge; ↻ spielt sie noch einmal ab.',
  maze: 'Jeder Pfeil geht ein Feld; die Wände zeigt nur der Plan.',
  memory: 'Nach jedem Druck notieren: Position und Beschriftung.',
  morse: 'Nach der langen Pause mit dem Rauschen beginnt das Wort von vorn.',
  button: {
    touch: 'Kurz tippen drückt, länger halten hält den Knopf.',
    mouse: 'Kurz klicken drückt, länger halten hält den Knopf.',
  },
  'circuit-box': {
    touch: 'Antippen trennt das Kabel sofort.',
    mouse: 'Anklicken trennt das Kabel sofort.',
  },
  'circuit-meter': 'Nummer wählen, Wert ablesen.',
  'signal-sender': 'Zeichen von links nach rechts ansagen.',
  'signal-receiver': 'Tasten in der angesagten Folge drücken.',
  'servers-terminal': {
    touch: 'Tippen oder antippen: start, restart, status — Codes nur hier.',
    mouse: 'Schreiben oder klicken: start, restart, status — Codes nur hier.',
  },
  'access-terminal': {
    touch: 'Tippen oder antippen: login, status, freigeben — Token: Pult B.',
    mouse: 'Schreiben oder klicken: login, status, freigeben — Token: Pult B.',
  },
  'access-token': 'Konto und Token ablesen, solange der Balken läuft.',
  transport: 'Die Fahrt startet, sobald alle vier Pulte offen sind.',
  'startup-terminal': {
    touch: 'Tippen: zeige, setze, start — Leuchten am Gegenpult.',
    mouse: 'Schreiben: zeige, setze, start — Leuchten am Gegenpult.',
  },
  'startup-board': 'Der Schalter zählt nur auf den markierten Stufen der Leiter.',
  'firewall-gate': {
    touch: 'Leitung antippen, SPERREN nimmt deren unterstes Paket heraus.',
    mouse: 'Leitung anklicken, SPERREN nimmt deren unterstes Paket heraus.',
  },
  'firewall-analysis': {
    touch: 'Paket antippen setzt oder löscht den Ring am Sperrpult.',
    mouse: 'Paket anklicken setzt oder löscht den Ring am Sperrpult.',
  },
} as const satisfies Record<string, Line>;

type Device = keyof typeof LINES;

const isDevice = (name: string): name is Device => Object.hasOwn(LINES, name);

/** A console's part of a station with two, as LINES names it — „signal-sender" —; null for none. */
function partOf(kind: string, role: string | null): Device | null {
  const part = `${kind}-${role ?? ''}`;
  return role !== null && isDevice(part) ? part : null;
}

/**
 * The device in front of the player: the module — a sync station drawn as a main switch is
 * one of its own — or at a station with two consoles this console's part. None for the relay,
 * which is no station, nor at a console nobody stands at, nor for the sync button, whose line
 * is its window's, nor for the Serverraum's rack, whose switches and LEDs say it all.
 */
function deviceOf(puzzle: PuzzleView): Device | null {
  if (puzzle.kind === 'button-sync') {
    return puzzle.style === 'lever' ? 'lever' : null;
  }
  if (puzzle.kind === 'relay') {
    return null;
  }
  // A station with two consoles names the part of its console: its view's role.
  return 'role' in puzzle ? partOf(puzzle.kind, puzzle.role) : puzzle.kind;
}

/**
 * The sync button's line, as its window has it: every press within so many seconds, or any
 * order at all — each a mark of its own, since they teach different rules.
 */
function syncMark(puzzle: Extract<PuzzleView, { kind: 'button-sync' }>): CoachMark {
  const { windowMs } = syncPress(puzzle);
  return windowMs === null
    ? { id: 'device:button-sync', text: 'Ein Druck je Ausweis — Reihenfolge egal.' }
    : {
        id: 'device:button-sync:window',
        text: `Ein Druck je Ausweis, alle binnen ${secondsText(windowMs)} s.`,
      };
}

/**
 * The one line a newcomer needs at the device in front of them: what its
 * controls do, since the device itself says nothing. One per device; where
 * it names the gesture, the one `pointer` makes — a tap on a touch screen,
 * a click with a mouse.
 */
export function deviceCoach(puzzle: PuzzleView, pointer: Pointer = pointerNow()): CoachMark | null {
  if (puzzle.kind === 'button-sync' && puzzle.style !== 'lever') {
    return syncMark(puzzle);
  }
  const device = deviceOf(puzzle);
  if (device === null) {
    return null;
  }
  const line: Line = LINES[device];
  const said = typeof line === 'string' ? line : line[pointer];
  return { id: `device:${device}`, text: typeof said === 'string' ? said : said() };
}

/** `next` the first time a session meets it; null once it has been shown, and for no mark. */
export function firstSight(next: CoachMark | null, seen: ReadonlySet<string>): CoachMark | null {
  return next === null || seen.has(next.id) ? null : next;
}

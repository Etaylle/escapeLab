import { achievementsOf, type AchievementId } from './achievements.js';
import { phrasesOf, type ChatPhrase } from './chat.js';
import type { DailyDay } from './daily.js';
import type { Difficulty } from './difficulty.js';
import {
  consoleFind,
  crewFound,
  findKey,
  findOf,
  labLit,
  type Discovery,
  type Find,
} from './discovery.js';
import type { Edgework } from './edgework.js';
import { handsOf, type HandsView } from './hands.js';
import type {
  DecorKind,
  ManualDef,
  ManualKind,
  MapDef,
  Mission,
  RoomKind,
} from './mission.js';
import { castFor, type Cast } from './cast.js';
import { noteKey } from './notes.js';
import { conduitsOnMap, type ConduitView } from './conduits.js';
import { pickLine, shownText } from './radio.js';
import {
  CREW_COLORS,
  type Away,
  type Credits,
  type GameState,
  type MenuPlace,
  type Phase,
  type RunEvent,
} from './state.js';
import { moduleFor, type PuzzleView } from './puzzles/index.js';
import { crewOf, emergencyDef, hasClock, sourceOutOfService } from './actions.js';
import { gradeOf, type Grade } from './grade.js';
import { clockStartOf, runReport } from './report.js';
import type { ConsoleId, ManualSection, Viewer, ViewContext } from './puzzles/module.js';
import { relayModule, type RelayDef, type RelayView } from './puzzles/relay.js';
import {
  consoleOf,
  doorOpen,
  intercomOf,
  operatorsOf,
  outOfService,
  platePressed,
  patrollingDrones,
  readersOf,
  sourceOpen,
  stationArmed,
  stationKey,
  stationsOfRun,
} from './map.js';
import { namesStation } from './rotation.js';

/**
 * What a single player is allowed to see. Asymmetric information is enforced
 * here, on the server side: what a player sees depends on where they stand.
 * The instance at a station, the printed rules at a manual object and the
 * edgework on the sign never reach a client that is not there, so no amount
 * of DevTools digging can leak them.
 */
export interface PlayerView extends RunShape {
  phase: Phase;
  missionId: string;
  missionTitle: string;
  difficulty: Difficulty;
  storyText: string;
  /** how many play the mission; a run starts with any count from min to max */
  crewSize: { min: number; max: number };
  /** the quick chat's eight phrases, in order: the mission's, or the default list (chat.ts) */
  chat: ChatPhrase[];
  you: {
    id: string;
    name: string;
    color: string;
    ready: boolean;
    isHost: boolean;
  };
  players: {
    id: string;
    name: string;
    color: string;
    ready: boolean;
    connected: boolean;
    /**
     * away, and the run went on without them (`continue-without`): it counts them out; left
     * out for everybody it counts
     */
    waived?: true;
    /** the menu they have open: the pause menu, the main menu (`GameState.menus`); or none */
    menu?: MenuPlace;
    isHost: boolean;
  }[];
  /** crew colors and who holds them, for the lobby picker */
  palette: { color: string; takenByName: string | null }[];
  deadlineAt: number | null;
  startedAt: number | null;
  finishedAt: number | null;
  /** seconds on the clock at the start; 0 for a mission without a clock (`clockFrom`) */
  timeLimitSec: number;
  /** whether the lights are out, and since when (epoch ms); see `Lights` */
  lights: Lights;
  /**
   * solved puzzles so far (== index of the current one, in the run's order); independent of
   * station activation
   */
  currentPuzzleIndex: number;
  puzzleCount: number;
  /**
   * the crew members away from the run — their line down, or gone to the main menu, their seat
   * kept — oldest first, each with since when, from when the crew may go on without them
   * (`continue-without`) and whether it has; empty while everybody is on the line, and outside
   * a run. The run goes on meanwhile, but for the server's maintenance (`pausedAt`), which waits
   * for those whose line went down with the server (`maintenance`)
   */
  away: AwayView[];
  /**
   * since when the run stands frozen for the server's maintenance — a deploy or a restart put
   * every seat away — epoch ms; null while it runs, whoever is away. The mission clock stands
   * at it, and the pause moves every deadline on by its length once it is over
   */
  pausedAt: number | null;
  /**
   * seats of the crew a new device asks to take over, each until when the ask waits for the
   * crew on the line to let it in (`takeover-answer`); left out while nobody asks
   */
  takeovers?: TakeoverView[];
  /** the run report, filled in as the mission goes on */
  events: RunEvent[];
  /**
   * why the run was called off, as its end card says it (`GameState.calledOff`); left out for a
   * run that ended any other way, or runs on
   */
  calledOff?: string;
  /** only once the mission is over */
  grade: Grade | null;
  /** increments on every penalty; clients key alarm effects off it */
  penaltySeq: number;
  lastPenaltySec: number | null;
  /**
   * the alarms so far and how many end the run — the one that reaches the
   * limit loses it; null where the mission has none
   */
  alarms: { count: number; limit: number | null };
  /** notes of the last shift bought this run; they weigh on the grade */
  hintsUsed: number;
  /** who did what this run, by player id — for the end screen */
  credits: Record<string, Credits>;
  /** the lab's serial, lamps and cells — only once this player has read the sign */
  edgework: Edgework | null;
  /** where this player stands right now */
  presence: PlayerPresence;
  /**
   * who of the crew is on the armed station's intercom with this player, by player id, this
   * player among them: everyone at one of its consoles or at an open manual object that covers
   * it (map.ts `intercomOf`), whose voices reach each other in full. Left out while this player
   * stands at none of those places
   */
  intercom?: string[];
  /**
   * the hands at the station in front of the crew (hands.ts `handsOf`): the place each of the
   * crew holds there — a console, a source, a plate, a part in hand — and the places nobody holds
   * that the crew knows of. Left out for a crew of two, and while no station is armed
   */
  hands?: HandsView;
  /** the manual objects this player stands at, open or still closed: what can be done there */
  sourcesHere: SourceHere[];
  /** the open manual objects this player stands at, with the rules of every puzzle they cover */
  manualsHere: ManualHere[];
  /** the note of the last shift this player stands at, with its words; null away from every one */
  noteHere: NoteHere | null;
  puzzle: PuzzleView | null;
  /** tile map while a mission is running; null otherwise */
  map: MapView | null;
  /**
   * Only in a room a tester pinned to a seed: that seed, and the one this run
   * plays (null before the first run and back in the lobby), which `?seed=`
   * plays again. A room that rolls its own keeps them to itself: a run's seed
   * gives every instance away.
   */
  seed?: { room: number; run: number | null };
  /**
   * The Tagesschicht, where the mission offers one (`Mission['daily']`): whether the host has
   * it on, and the UTC day whose seed the run plays (daily.ts) once one has started on it —
   * null in the lobby, where the switch names today. Left out where none is offered.
   */
  daily?: { on: boolean; day: DailyDay | null };
  /** the Erfolge the run earned, once it is over (achievements.ts); left out before its end */
  achievements?: AchievementId[];
  /**
   * The mission a won run of this one leads on to, by its catalog id — the
   * end screen offers it; left out where none follows.
   */
  nextMissionId?: string;
  /** the run's opening while the lab still has its power (`IntroView`); left out without one */
  intro?: IntroView;
  /**
   * In the lobby, the operator's Funkprobe the crew hears once every seat is ready and the host
   * can start: one of the mission's `radio.lobby` texts, as shown, the next each time the room
   * comes back to its lobby; said by the operator of `cast`. Left out in a run, and where the
   * mission has none
   */
  radioCheck?: string;
  /**
   * Who speaks on the radio and over the loudspeakers this night, by the persons' ids (cast.ts
   * `castFor`): in the lobby the next run's — whose operator says the Funkprobe — in a run its
   * own, whose plant's voice says the intro's announcement. Never a voice or how it is made.
   */
  cast: Cast;
}

/** A seat whose line is down that a new device asks to take over, by its name. */
export interface TakeoverView {
  id: string;
  name: string;
  /** epoch ms until which the ask waits for an answer */
  until: number;
}

/** A crew member away from the run since their line dropped. */
export interface AwayView {
  id: string;
  name: string;
  /** epoch ms the line dropped */
  since: number;
  /** epoch ms from which the crew may go on without them */
  waivableAt: number;
  /** their line closed on purpose, gone to the main menu, the seat kept; left out for a drop */
  menu?: true;
  /** the crew went on without them (`continue-without`); left out while it misses them */
  waived?: true;
  /**
   * their line went down with the server for its maintenance: a run standing still for it
   * (`pausedAt`) waits for them; left out for a line that dropped on its own
   */
  maintenance?: true;
}

/**
 * A mission's intro as every screen plays it (client world/intro/): the location card's lines,
 * what the plant's loudspeakers say and who says each line, when the lights fail by themselves,
 * and who of the crew has seen enough of it — the skip each screen counts.
 */
export interface IntroView {
  /** the wing of the plant the run plays in; '' where the mission names none */
  place: string;
  /** the card's last line, the shift and the time; '' where the mission names none */
  time: string;
  /**
   * what the lab's loudspeakers say, line by line: the words and the person of the roster who
   * says them, by id — the one the line names, else the plant's voice on duty that night
   */
  pa: { text: string; person: string }[];
  /** seconds from the start until the lights fail by themselves */
  lightsSec: number;
  /** who of the crew has seen enough of it this run, by player id */
  done: string[];
}

/**
 * How a run differs from the usual chain against a clock, as every view tells it — each part
 * left out where it does not.
 */
export interface RunShape {
  /**
   * where the mission has no clock (`timeLimitSec` 0) and its lights are out: the moment its
   * clock counts up from, epoch ms — the lights going out, moved on by every pause since —
   * which the screens show the time run against, standing still while the run is paused
   */
  clockFrom?: number;
  /**
   * the stations are taken in any order (`Mission['order']` 'free'): every one still to solve is
   * armed until the crew switches one on, which is theirs until solved
   */
  freeOrder?: true;
  /** the mission has no hatch (`map.exit` left out): the solve of its last station wins the run */
  noHatch?: true;
}

/** The run's shape (`RunShape`) as the views tell it. */
function runShapeOf(state: GameState): RunShape {
  const from = hasClock(state.mission) ? null : state.clockFrom;
  return {
    ...(from === null ? {} : { clockFrom: from }),
    ...(state.mission.order === 'free' ? { freeOrder: true } : {}),
    ...(state.mission.map.exit === undefined ? { noHatch: true } : {}),
  };
}

/**
 * The lab's power. A mission with an intro starts with it on — lit, the
 * clock standing still, no station armed — until the lights fail; one
 * without is out from the start. Out stays out for the rest of the run.
 */
export interface Lights {
  out: boolean;
  /** epoch ms the lights went out; null while they are on */
  outAt: number | null;
}

export interface PlayerPresence {
  /** puzzle id of the station this player stands at */
  stationId: string | null;
  /** the console of that station they stand at: 'a' where it has one; null with no station */
  console: ConsoleId | null;
  /** id of the open manual object this player reads at */
  manualId: string | null;
  /** has walked up to the edgework sign this run */
  signSeen: boolean;
}

/** A manual object where the player stands: a locker still to search, a cabinet to unlock. */
export interface SourceHere {
  id: string;
  kind: ManualKind;
  label: string;
  /** readable: books, terminals, charts and clipboards always, lockers and cabinets once opened */
  opened: boolean;
  /** the item that unlocks it, by id — a cabinet's key; null for everything else */
  needsKey: string | null;
  /**
   * it prints only the rules of stations out of service this run (rotation.ts): there is
   * nothing to read, search or unlock at it; left out for every other
   */
  outOfService?: true;
}

/**
 * An open manual object as read on the spot. Printed rules are no secret —
 * the Handbuch screen prints them all — so they come whole, in mission
 * order. Beside the open station's rules lie the notes of the last shift.
 */
export interface ManualHere {
  id: string;
  label: string;
  kind: ManualKind;
  sections: {
    puzzleId: string;
    /** position in the mission from 0, like `currentPuzzleIndex` */
    index: number;
    title: string;
    manual: ManualSection[];
    /** the notes asked for so far — for the open station only, empty for every other */
    notes: string[];
    /** epoch ms from when the next note may be asked for; null when there is none to ask for */
    noteReadyAt: number | null;
    /** how many more notes there are; 0 unless this is the open station */
    notesLeft: number;
    /** seconds the next note costs, already scaled to the difficulty; 0 without a clock */
    costSec: number;
  }[];
}

/** A note of the last shift as read on the spot: which of the map's it is, and what it says. */
export interface NoteHere {
  /** its index among the map's notes: what a read names */
  index: number;
  text: string;
}

/**
 * A thing the crew knows of, as a view tells it whole (discovery.ts): somebody of the crew has
 * found it — or, a station's spot, it is the armed one, the objective every view shares. The
 * audience knows everything.
 */
export interface Known {
  /** this player has found it */
  found: boolean;
  known: true;
}

/**
 * A thing nobody has found, in this player's sight — or anywhere, while the power lights the
 * whole lab (discovery.ts `labLit`): the view tells what it is and where, no more.
 */
export interface Glimpse {
  seen: true;
  found: false;
  known: false;
}

/** Which console a station spot is, and how it looks. */
export interface StationSpotLook {
  /** which console the spot is; left out where the station has one */
  console?: ConsoleId;
  /**
   * a main switch with a lever for each of the crew, or a fuse box — where
   * a wrong cut shorts it out, the world's sparks fly; left out for a console
   */
  look?: 'lever' | 'fusebox';
}

/** A part's look: a fuse cartridge, a key, or a crate for anything else. */
export type PartKind = 'fuse' | 'key' | 'crate';

/** A part's look, told from its label: a „Sicherung" is a fuse, a „Schlüssel" a key. */
export function partKind(label: string): PartKind {
  if (/sicherung/i.test(label)) {
    return 'fuse';
  }
  return /schl(?:ü|ue)ssel/i.test(label) ? 'key' : 'crate';
}

/**
 * Static world + authoritative door/plate/station state. Live avatar
 * positions travel separately (client-authoritative, streamed as
 * `positions` messages) and are not part of this view.
 */
export interface MapView {
  /** Live camera overlay, private to the operator holding Blackout's camera plate. */
  cameraPatrols?: { id: string; waypoints: { x: number; y: number }[]; speed: number }[];
  width: number;
  height: number;
  tiles: string[];
  /** the spawn this player drew — the client simulates movement from here */
  yourSpawn: { x: number; y: number };
  doors: { id: string; x: number; y: number; open: boolean }[];
  plates: {
    id: string;
    x: number;
    y: number;
    label: string;
    pressed: boolean;
    /** holding it freezes a drone: a camera plate */
    freezesDrone: boolean;
  }[];
  /**
   * one entry per spot — a station with two consoles has two, the same puzzle at both: whole
   * for the armed station, the objective every view shares, and for a spot the crew has found;
   * of any other only which station's spot it is, its console and look, and where, while it is
   * in sight
   */
  stations: (
    | ({
        puzzleId: string;
        x: number;
        y: number;
        title: string;
        /**
         * 'out' for a station out of service this run, another of its pool drawn in its place
         * (rotation.ts): dark for the whole run, with nothing to switch on
         */
        status: 'done' | 'armed' | 'locked' | 'out';
        /**
         * the station was switched on and rests through the emergency that runs (state.ts
         * `resting`): its consoles take nothing until it is over, then it goes on from where
         * it stood — nothing of its instance comes with it
         */
        resting?: true;
      } & StationSpotLook &
        Known)
    | ({
        puzzleId: string;
        x: number;
        y: number;
        /** a tag hangs on it: out of service this run, as its status says once it is known */
        out?: true;
      } & StationSpotLook &
        Glimpse)
  )[];
  /**
   * the manual objects of the run this player can make out: whole where the crew has come
   * across them (`known`) — where this run placed them, the puzzles whose printed rules lie
   * there —, and of one nobody has found, only what it is and where, while it is in sight
   * (`seen`). Named once this player has found it (`found`); the minimap and the arrows show
   * only what the crew knows of
   */
  manuals: (
    | ({
        id: string;
        kind: ManualKind;
        x: number;
        y: number;
        label: string;
        /** the stations of the run whose rules it prints; none where it is out of service */
        puzzleIds: string[];
        /** readable: always, for a locker or cabinet once opened */
        opened: boolean;
        /** a cabinet's key, by item id; null for everything else */
        needsKey: string | null;
        /** it prints only the rules of stations out of service this run; left out otherwise */
        outOfService?: true;
      } & Known)
    | ({ id: string; kind: ManualKind; x: number; y: number } & Glimpse)
  )[];
  /**
   * the notes of the last shift this player can make out, where each lies — on a wall or the
   * floor: whether somebody has read it, where the crew has come across it, and of one nobody
   * has found, only where it is, while it is in sight; never what it says
   */
  notes: (
    | ({ index: number; x: number; y: number; read: boolean } & Known)
    | ({ index: number; x: number; y: number } & Glimpse)
  )[];
  /**
   * the wall sign with the Laborkennung, on every map as a landmark: whether this player has
   * found it, whether anybody of the crew has; null for none
   */
  edgeworkSign: { x: number; y: number; found: boolean; known: boolean } | null;
  /**
   * this player's finds that matter, oldest first (discovery.ts `discover`): their screen
   * answers each once with its caption, and with the chime where it chimes; none for the
   * audience
   */
  discoveries: Discovery[];
  /** the emergency lamps, on the floor or on a wall beside it; they glow once the lights are out */
  lamps: { x: number; y: number }[];
  /**
   * room names, each with the kind of room it names and how brightly its floor's ceiling lights
   * burn once lit (`Mission` labels' `brightness`), where the mission gives them
   */
  labels: { text: string; x: number; y: number; kind?: RoomKind; brightness?: number }[];
  /**
   * the cable ducts in the floor, each with the start pulse running in it now — a light of the
   * world, seen where a figure has sight of it, as the doors are (conduits.ts)
   */
  conduits: ConduitView[];
  /** the furniture on the floor: solid for every step, as walls are */
  decor: { kind: DecorKind; x: number; y: number; variant?: number }[];
  /**
   * labels of the rooms whose lights are on, first lit first: every room of a mission whose
   * lights stay on (`Mission['lit']`), then those the solved stations have switched on
   */
  litRooms: string[];
  /** escape hatch; open once every puzzle is solved */
  exit: {
    x: number;
    y: number;
    open: boolean;
    /** epoch ms the hatch was unlocked, with the last station's solve; null while locked */
    openedAt: number | null;
    /** who stands on the open hatch right now, by player id; the run is won once it is everybody */
    atExit: string[];
  } | null;
  /**
   * the parts this player can make out and where they have to go: whole once somebody has
   * found one or taken it up (`known`), and of a part lying where nobody has found it, only what
   * it is and where, while it is in sight (`seen`)
   */
  items: (
    | ({
        id: string;
        kind: PartKind;
        label: string;
        x: number;
        y: number;
        carriedBy: string | null;
        delivered: boolean;
        /** a key's is the cabinet it unlocks, once that has been come across; null until then */
        deliverTo: { x: number; y: number } | null;
        /**
         * the station waiting for it, if any: its title, and how many stations after the one in
         * front of the crew it comes — 0 for that one, whether or not the map shows it yet
         */
        requiredFor: { title: string; ahead: number } | null;
      } & Known)
    | ({ id: string; kind: PartKind; x: number; y: number } & Glimpse)
  )[];
  /** emergency panels; `active` only while an emergency is running */
  sabotage: {
    label: string;
    hint: string;
    endsAt: number;
    panels: { id: string; x: number; y: number; occupied: boolean }[];
    /** relay mode only: this player's console and instruction, and the drill as printed */
    relay?: RelayView & { manual: ManualSection[] };
  } | null;
}

/** A station's spot on a map: whole when the crew knows of it or it is armed, else glimpsed. */
export type MapStation = MapView['stations'][number];
/** A station's spot told whole: its title and status. */
export type KnownStation = Extract<MapStation, { known: true }>;
/** A manual object on a map: known to the crew and whole, or glimpsed. */
export type MapSource = MapView['manuals'][number];
/** A manual object the crew knows of: where it lies, what it covers, how it opens. */
export type KnownSource = Extract<MapSource, { known: true }>;
/** A note of the last shift on a map: known to the crew, or glimpsed. */
export type MapNote = MapView['notes'][number];
/** A part on a map: known to the crew and whole, or glimpsed lying about. */
export type MapPart = MapView['items'][number];
/** A part somebody of the crew has found or taken up: who carries it, where it goes. */
export type KnownPart = Extract<MapPart, { known: true }>;

/**
 * The grade of a run won (grade.ts `gradeOf`): its time is the clock's, from the lights going
 * out, the intro left out; null for a run not won.
 */
function gradeFor(state: GameState): Grade | null {
  if (state.phase !== 'won' || state.startedAt === null || state.finishedAt === null) {
    return null;
  }
  const { startedAt, lightsOutAt } = state;
  return gradeOf({
    usedMs: state.finishedAt - clockStartOf({ startedAt, lightsOutAt }),
    budgetMs: state.mission.timeLimitSec * 1000,
    alarms: state.penaltySeq,
    hints: state.hintsUsed,
    hatch: state.mission.map.exit !== undefined,
  });
}

/** The alarms so far against the mission's limit; every viewer sees the same. */
function alarmsOf(state: GameState): PlayerView['alarms'] {
  return { count: state.penaltySeq, limit: state.mission.maxAlarms ?? null };
}

function storyText(state: GameState): string {
  switch (state.phase) {
    case 'won':
      return state.mission.story.win;
    case 'lost':
      return state.mission.story.lose;
    default:
      return state.mission.story.intro;
  }
}

/**
 * Views are rebuilt on every change; this is what a module's view may read
 * — about the open station `puzzleId`, or about none for an emergency.
 */
function viewContext(state: GameState, puzzleId: string | null): ViewContext {
  if (state.edgework === null) {
    throw new Error('view: this run has no edgework — was start-mission skipped?');
  }
  return {
    edgework: state.edgework,
    alarms: state.penaltySeq,
    crew: crewOf(state).map((p) => p.id),
    operators: puzzleId === null ? [] : operatorsOf(state, puzzleId),
  };
}

/** The lab's power as every viewer sees it. */
function lightsOf(state: GameState): Lights {
  return { out: state.lightsOutAt !== null, outAt: state.lightsOutAt };
}

/** The mission's intro as the crew's screens play it; none for a mission without one. */
function introOf(state: GameState): Pick<PlayerView, 'intro'> {
  const intro = state.mission.intro;
  if (intro === undefined) {
    return {};
  }
  const { place = '', time = '', pa, lightsSec } = intro;
  const plant = castFor(state).pa;
  const shown = pa.map(({ text, by }) => ({ text: shownText(text), person: by ?? plant }));
  return { intro: { place, time, pa: shown, lightsSec, done: [...state.introDone] } };
}

/** The manual objects `playerId` stands at, in map order. */
function sourcesAt(state: GameState, playerId: string): ManualDef[] {
  return state.mission.map.manuals.filter(
    (m) => state.presence.manuals[m.id]?.includes(playerId) === true,
  );
}

/**
 * Where one player stands. Next to two stations or manual objects at once,
 * the one of the current puzzle wins. A station or a source out of service this run is no
 * place to stand at: there is nothing to work or read.
 */
function presenceOf(state: GameState, playerId: string): PlayerPresence {
  const current = state.mission.puzzles[state.currentPuzzleIndex]?.id;
  const resting = outOfService(state);
  const stations = [...new Set(state.mission.map.stations.map((s) => s.puzzleId))].filter(
    (id) => !resting.has(id) && consoleOf(state, id, playerId) !== null,
  );
  const stationId = stations.find((id) => id === current) ?? stations[0] ?? null;
  const manuals = sourcesAt(state, playerId).filter(
    (m) => sourceOpen(state, m) && !sourceOutOfService(state, m),
  );
  const manual =
    manuals.find((m) => current !== undefined && m.puzzleIds.includes(current)) ?? manuals[0];
  return {
    stationId,
    console: stationId === null ? null : consoleOf(state, stationId, playerId),
    manualId: manual?.id ?? null,
    signSeen: state.presence.signSeen.includes(playerId),
  };
}

function sourcesHereFor(state: GameState, playerId: string): SourceHere[] {
  if (state.phase !== 'playing') {
    return [];
  }
  return sourcesAt(state, playerId).map((m) => ({
    id: m.id,
    kind: m.kind,
    label: m.label,
    opened: sourceOpen(state, m),
    needsKey: m.needsKey ?? null,
    ...(sourceOutOfService(state, m) ? { outOfService: true as const } : {}),
  }));
}

/**
 * The rules of every station of the run a manual object covers; the open station's with its
 * notes. A station out of service has no page in it.
 */
function sectionsOf(state: GameState, manual: ManualDef): ManualHere['sections'] {
  const open = state.puzzleState === null ? undefined : state.currentPuzzleIndex;
  return state.mission.puzzles.slice(0, stationsOfRun(state)).flatMap((def, index) => {
    if (!manual.puzzleIds.includes(def.id)) {
      return [];
    }
    const notesLeft = index === open ? def.hints.length - state.hintsRevealed : 0;
    return [
      {
        puzzleId: def.id,
        index,
        title: def.title,
        manual: moduleFor(def.type).manual(def),
        notes: index === open ? def.hints.slice(0, state.hintsRevealed) : [],
        noteReadyAt: notesLeft > 0 ? state.hintReadyAt : null,
        notesLeft,
        costSec: hasClock(state.mission) ? state.mission.hintCostSec : 0,
      },
    ];
  });
}

function manualsHereFor(state: GameState, playerId: string): ManualHere[] {
  if (state.phase !== 'playing') {
    return [];
  }
  return sourcesAt(state, playerId)
    .filter((m) => sourceOpen(state, m) && !sourceOutOfService(state, m))
    .map((m) => ({ id: m.id, label: m.label, kind: m.kind, sections: sectionsOf(state, m) }));
}

/**
 * The first note of the map, in map order, that `playerId` stands at; null at none. The server
 * counts a player at a note only once they have found it: round a pillar or through a wall, a
 * note nobody could see from there gives its words to nobody.
 */
function noteHereFor(state: GameState, playerId: string): NoteHere | null {
  if (state.phase !== 'playing') {
    return null;
  }
  const index = state.mission.map.notes.findIndex(
    (_, i) => state.presence.notes[noteKey(i)]?.includes(playerId) === true,
  );
  const note = state.mission.map.notes[index];
  return note === undefined ? null : { index, text: note.text };
}

/**
 * The open puzzle as one player sees it from where they stand, or as the
 * audience sees it (`playerId` null): instance, rules and the reader's side.
 */
function puzzleViewFor(state: GameState, playerId: string | null): PuzzleView | null {
  if (state.phase !== 'playing' || state.puzzleState === null) {
    return null;
  }
  const def = state.mission.puzzles[state.currentPuzzleIndex];
  if (def === undefined) {
    return null;
  }
  const puzzleModule = moduleFor(def.type);
  const viewer = viewerOf(state, def.id, playerId);
  return {
    ...puzzleModule.view(def, state.puzzleState, viewer, viewContext(state, def.id)),
    index: state.currentPuzzleIndex,
    total: stationsOfRun(state),
    title: def.title,
    manual: viewer.reading ? puzzleModule.manual(def) : null,
    console: viewer.console,
    plate: viewer.console === null ? null : puzzleModule.plate(def, viewer.console),
    atOtherConsole:
      puzzleModule.consoles === 2 ? atOtherConsole(state, def.id, viewer.console) : null,
  };
}

/**
 * Who of the crew stands at the console of the open station of `puzzleId` other than `at`, the
 * viewer's, by id and name — the first of them; null for a viewer at neither console.
 */
function atOtherConsole(
  state: GameState,
  puzzleId: string,
  at: ConsoleId | null,
): PuzzleView['atOtherConsole'] {
  if (at === null) {
    return null;
  }
  const other: ConsoleId = at === 'a' ? 'b' : 'a';
  const there = state.presence.stations[stationKey({ puzzleId, console: other })] ?? [];
  const first = state.players.find((p) => p.id === there[0]);
  return first === undefined ? null : { playerId: first.id, name: first.name };
}

/** Who looks at the open puzzle `puzzleId` from where; the audience sees it from everywhere. */
function viewerOf(state: GameState, puzzleId: string, playerId: string | null): Viewer {
  if (playerId === null) {
    return { playerId: null, operating: true, reading: true, console: null };
  }
  const at = consoleOf(state, puzzleId, playerId);
  return {
    playerId,
    operating: at !== null,
    reading: readersOf(state, puzzleId).includes(playerId),
    console: at,
  };
}

/**
 * The running relay emergency as one player sees it, with the def it runs on — a console for
 * each of the crew it was rolled for (actions.ts `emergencyDef`), none for whoever is away
 * longer than a page takes to load anew; null outside a running run, whose crew the emergency
 * no longer matches once somebody left, in valves mode and between emergencies.
 */
function relayViewFor(
  state: GameState,
  playerId: string | null,
): { def: RelayDef; view: RelayView } | null {
  const emergency = state.sabotage?.emergency;
  if (state.phase !== 'playing' || emergency === undefined) {
    return null;
  }
  const def = emergencyDef(state, emergency);
  return { def, view: relayModule.view(def, emergency, playerId, viewContext(state, null)) };
}

/** Relay mode adds the player's console and the printed drill to the sabotage view. */
function relayPartFor(
  state: GameState,
  playerId: string | null,
): Pick<NonNullable<MapView['sabotage']>, 'relay'> {
  const relay = relayViewFor(state, playerId);
  return relay === null ? {} : { relay: { ...relay.view, manual: relayModule.manual(relay.def) } };
}

/** Who a map view is for: a player, or the audience (null), which has everything in sight. */
type MapViewer = string | null;

/**
 * A station's state on the map: solved, armed — up now once the lights are out, or any still to
 * solve while a free-order run waits for its pick (map.ts `stationArmed`) —, still to come, or
 * out of service for the whole run, standing after the run's own (rotation.ts `runOrder`).
 */
function stationStatus(state: GameState, index: number): KnownStation['status'] {
  if (index >= stationsOfRun(state)) {
    return 'out';
  }
  if (index < state.currentPuzzleIndex) {
    return 'done';
  }
  return stationArmed(state, index) ? 'armed' : 'locked';
}

/** A station spot's look: a main switch, a fuse box, or a plain console (null). */
function stationLook(
  def: Mission['puzzles'][number] | undefined,
  spot: MapDef['stations'][number],
): 'lever' | 'fusebox' | null {
  if (def?.type === 'button-sync' && def.style === 'lever') {
    return 'lever';
  }
  // The fuse box is where the wires are cut: console a, the meter stands at b.
  return def?.type === 'circuit' && spot.console !== 'b' ? 'fusebox' : null;
}

/**
 * Every station spot this viewer can make out: whole the armed station's, the objective every
 * view shares, and a spot the crew has found; of any other only what it is and where, while it
 * is in sight — and the tag on it, where it is out of service.
 */
function stationsOnMap(state: GameState, viewer: MapViewer): MapView['stations'] {
  const sighting = sightingFor(state, viewer);
  return state.mission.map.stations.flatMap((s): MapView['stations'] => {
    const index = state.mission.puzzles.findIndex((p) => p.id === s.puzzleId);
    const def = state.mission.puzzles[index];
    const status = stationStatus(state, index);
    const { seen, found, known } = sighting(consoleFind(s));
    const look = stationLook(def, s);
    const spot = {
      puzzleId: s.puzzleId,
      x: s.x,
      y: s.y,
      ...(s.console === undefined ? {} : { console: s.console }),
      ...(look === null ? {} : { look }),
    };
    if (known || status === 'armed') {
      const title = def?.title ?? s.puzzleId;
      return [{ ...spot, title, status, ...restingAt(state, index), found, known: true }];
    }
    return seen ? [{ ...spot, ...tagOf(status), ...GLIMPSE }] : [];
  });
}

/** What a map says of the station `index` where it rests through the emergency that runs. */
const restingAt = (state: GameState, index: number): { resting?: true } =>
  state.resting !== null && index === state.currentPuzzleIndex ? { resting: true } : {};

/** What a glimpse tells of a station's status: the tag on one out of service, else nothing. */
const tagOf = (status: KnownStation['status']): { out?: true } =>
  status === 'out' ? { out: true } : {};

/** What a map view says of a thing as far as its viewer is concerned. */
interface Sighted {
  /** in the viewer's sight right now — anything is while the power lights the whole lab */
  seen: boolean;
  /** found by the viewer */
  found: boolean;
  /** found by somebody of the crew */
  known: boolean;
}

/** The sign where it hangs, as `viewer` and their crew have come across it. */
function signOnMap(
  state: GameState,
  viewer: MapViewer,
  at: { x: number; y: number },
): NonNullable<MapView['edgeworkSign']> {
  const { found, known } = sightingFor(state, viewer)({ of: 'sign' });
  return { x: at.x, y: at.y, found, known };
}

/** A thing nobody has found, as a view in sight of it tells it: what and where, no more. */
const GLIMPSE = { seen: true, found: false, known: false } as const;

/**
 * What a map view says of a thing as far as its viewer is concerned: in their sight right now
 * (anything is while the power lights the whole lab, discovery.ts `labLit`), found by them,
 * known to the crew. The audience has it all.
 */
function sightingFor(state: GameState, viewer: MapViewer): (find: Find) => Sighted {
  const mine = new Set(viewer === null ? [] : (state.found[viewer] ?? []));
  const sight = new Set(viewer === null ? [] : (state.presence.sight[viewer] ?? []));
  const lit = labLit(state);
  return (find) => {
    if (viewer === null) {
      return { seen: true, found: true, known: true };
    }
    const key = findKey(find);
    return { seen: lit || sight.has(key), found: mine.has(key), known: crewFound(state, key) };
  };
}

/**
 * The manual objects this viewer can make out: whole where the crew knows of them, and of one
 * nobody has found only what it is and where, while it is in sight.
 */
function manualsOnMap(state: GameState, viewer: MapViewer): MapView['manuals'] {
  const sighting = sightingFor(state, viewer);
  const resting = outOfService(state);
  return state.mission.map.manuals.flatMap((m): MapView['manuals'] => {
    const place = state.places[m.id];
    if (place === undefined) {
      return [];
    }
    const where = { id: m.id, kind: m.kind, x: place.x, y: place.y };
    const { seen, found, known } = sighting({ of: 'source', id: m.id });
    if (known) {
      const puzzleIds = m.puzzleIds.filter((id) => !resting.has(id));
      const rules = { label: m.label, puzzleIds, needsKey: m.needsKey ?? null };
      const out = puzzleIds.length === 0 ? { outOfService: true as const } : {};
      return [{ ...where, ...rules, opened: sourceOpen(state, m), ...out, found, known }];
    }
    return seen ? [{ ...where, ...GLIMPSE }] : [];
  });
}

/**
 * The notes this viewer can make out: where, and whether read, where the crew knows of them;
 * of one nobody has found only where it is, while it is in sight.
 */
function notesOnMap(state: GameState, viewer: MapViewer): MapView['notes'] {
  const sighting = sightingFor(state, viewer);
  return state.mission.map.notes.flatMap((note, index): MapView['notes'] => {
    const where = { index, x: note.x, y: note.y };
    const { seen, found, known } = sighting({ of: 'note', index });
    if (known) {
      return [{ ...where, read: state.notesRead.includes(index), found, known }];
    }
    return seen ? [{ ...where, ...GLIMPSE }] : [];
  });
}

/** This viewer's finds that matter, oldest first; none for the audience. */
function discoveriesFor(state: GameState, viewer: MapViewer): Discovery[] {
  const own = viewer === null ? [] : (state.discoveries[viewer] ?? []);
  return own.flatMap(({ key, at, chime }) => {
    const find = findOf(state.mission.map, key);
    return find === null ? [] : [{ find, at, chime }];
  });
}

type PartDef = MapDef['items'][number];

/** Where a part has to go: its drop-off, or a key's cabinet once the crew knows the cabinet. */
function dropOffOf(
  state: GameState,
  def: PartDef,
  sighting: (find: Find) => Sighted,
): { x: number; y: number } | null {
  if (def.deliverTo !== undefined) {
    return { x: def.deliverTo.x, y: def.deliverTo.y };
  }
  const lock = state.mission.map.manuals.find((m) => m.needsKey === def.id);
  const known = lock !== undefined && sighting({ of: 'source', id: lock.id }).known;
  const at = known ? state.places[lock.id] : undefined;
  return at === undefined ? null : { x: at.x, y: at.y };
}

/** The station a part is for, and how many stations come before it; null for none. */
function stationFor(state: GameState, def: PartDef): { title: string; ahead: number } | null {
  const ofRun = state.mission.puzzles.slice(0, stationsOfRun(state));
  const index = ofRun.findIndex((p) => namesStation(def.requiredFor, p));
  const station = ofRun[index];
  return station === undefined
    ? null
    : { title: station.title, ahead: index - state.currentPuzzleIndex };
}

/**
 * What there is to tell of a part known to this viewer: its label, who carries it, whether it
 * is in its place, and where it has to go — a key's cabinet once the cabinet is known.
 */
function partWhereabouts(state: GameState, def: PartDef, sighting: (find: Find) => Sighted) {
  const live = state.items[def.id];
  return {
    label: def.label,
    carriedBy: live?.carriedBy ?? null,
    delivered: live?.delivered ?? false,
    deliverTo: dropOffOf(state, def, sighting),
    requiredFor: stationFor(state, def),
  };
}

/** What a part is and where it lies now: where it was put down or is carried, else its spot. */
function partSpot(state: GameState, def: PartDef) {
  const live = state.items[def.id];
  return {
    id: def.id,
    kind: partKind(def.label),
    x: live?.x ?? def.x + 0.5,
    y: live?.y ?? def.y + 0.5,
  };
}

/** Whether somebody has taken a part up, or put it in its place. */
function taken(state: GameState, def: PartDef): boolean {
  const live = state.items[def.id];
  return live !== undefined && (live.carriedBy !== null || live.delivered);
}

/**
 * The parts this viewer can make out: whole once somebody has found one, taken it up or put it
 * in its place; of a part nobody has found, lying about, only what it is and where, while it is
 * in sight.
 */
function itemsOnMap(state: GameState, viewer: MapViewer): MapView['items'] {
  const sighting = sightingFor(state, viewer);
  return state.mission.map.items.flatMap((def): MapView['items'] => {
    if (state.items[def.id] === undefined) {
      return []; // not put out this run: the part of a station out of service
    }
    const where = partSpot(state, def);
    const { seen, found, known } = sighting({ of: 'item', id: def.id });
    if (known || taken(state, def)) {
      return [{ ...where, ...partWhereabouts(state, def, sighting), found, known: true }];
    }
    return seen ? [{ ...where, ...GLIMPSE }] : [];
  });
}

/**
 * The hatch as every viewer sees it: open once the last station is solved,
 * since the moment the run report logged it unlocked, and who of the crew
 * stands on it — as the server counts them from their positions.
 */
function exitOf(state: GameState): MapView['exit'] {
  const exit = state.mission.map.exit;
  if (exit === undefined) {
    return null;
  }
  const open = state.currentPuzzleIndex >= stationsOfRun(state);
  const unlocked = state.events.find((event) => event.kind === 'escape');
  return {
    x: exit.x,
    y: exit.y,
    open,
    openedAt: open ? (unlocked?.at ?? null) : null,
    atExit: open ? [...state.presence.exit] : [],
  };
}

/**
 * The rooms lit, each once, in the order they lit up: in a mission whose lights stay on
 * (`Mission['lit']`) every room the map names, from the start; then those the solved stations
 * have lit.
 */
function litRoomsOf(state: GameState): string[] {
  const named = state.mission.lit ? state.mission.map.labels.map((label) => label.text) : [];
  const solved = state.mission.puzzles.slice(0, state.currentPuzzleIndex);
  return [...new Set([...named, ...solved.flatMap((puzzle) => puzzle.lights)])];
}

function mapViewFor(state: GameState, viewer: MapViewer): MapView | null {
  const map = state.mission.map;
  if (state.phase !== 'playing') {
    return null;
  }
  const seat = viewer === null ? state.players[0] : state.players.find((p) => p.id === viewer);
  const spawn = seat?.spawn;
  const monitoring =
    state.mission.id === 'blackout' &&
    viewer !== null &&
    state.presence.plates.kameraplatte?.includes(viewer) &&
    platePressed(state, 'kameraplatte');
  const feeds = monitoring ? patrollingDrones(map, state) : [];
  return {
    ...(feeds.length ? {
      cameraPatrols: feeds.map(({ id, speed, waypoints }) => ({
        id,
        speed,
        waypoints: waypoints.map(({ x, y }) => ({ x: x + 0.5, y: y + 0.5 })),
      })),
    } : {}),
    width: map.tiles[0]?.length ?? 0,
    height: map.tiles.length,
    tiles: [...map.tiles],
    yourSpawn: { x: spawn?.x ?? 1, y: spawn?.y ?? 1 },
    doors: map.doors.map((d) => ({ id: d.id, x: d.x, y: d.y, open: doorOpen(map, state, d.id) })),
    plates: map.plates.map((p) => ({
      id: p.id,
      x: p.x,
      y: p.y,
      label: p.label,
      pressed: platePressed(state, p.id),
      freezesDrone: map.drones.some((d) => d.frozenByPlate === p.id),
    })),
    stations: stationsOnMap(state, viewer),
    manuals: manualsOnMap(state, viewer),
    notes: notesOnMap(state, viewer),
    edgeworkSign:
      map.edgeworkSign === undefined ? null : signOnMap(state, viewer, map.edgeworkSign),
    discoveries: discoveriesFor(state, viewer),
    lamps: map.lamps.map((lamp) => ({ x: lamp.x, y: lamp.y })),
    labels: map.labels.map((l) => ({
      text: l.text,
      x: l.x,
      y: l.y,
      ...(l.kind === undefined ? {} : { kind: l.kind }),
      ...(l.brightness === undefined ? {} : { brightness: l.brightness }),
    })),
    conduits: conduitsOnMap(state),
    decor: map.decor.map((piece) => ({
      kind: piece.kind,
      x: piece.x,
      y: piece.y,
      ...(piece.variant === undefined ? {} : { variant: piece.variant }),
    })),
    litRooms: litRoomsOf(state),
    exit: exitOf(state),
    items: itemsOnMap(state, viewer),
    sabotage:
      map.sabotage === undefined || state.sabotage === null
        ? null
        : {
            label: map.sabotage.label,
            hint: map.sabotage.hint,
            endsAt: state.sabotage.endsAt,
            panels: map.sabotage.panels.map((p) => ({
              id: p.id,
              x: p.x,
              y: p.y,
              occupied: state.occupiedPanels.includes(p.id),
            })),
            ...relayPartFor(state, viewer),
          },
  };
}

/**
 * What an audience sees: the whole lab at once, the open puzzle with every
 * side of it and where everybody stands. Spectators cannot act, so
 * revealing everything is the point — watching the halves fail to line up
 * is the fun part.
 */
export interface SpectatorView extends RunShape {
  phase: Phase;
  /** the mission's catalog id: its booklet opens by it from the audience's menu */
  missionId: string;
  missionTitle: string;
  difficulty: Difficulty;
  storyText: string;
  deadlineAt: number | null;
  startedAt: number | null;
  finishedAt: number | null;
  timeLimitSec: number;
  /** the lab's power, as the players see it */
  lights: Lights;
  currentPuzzleIndex: number;
  puzzleCount: number;
  penaltySeq: number;
  /** the alarms so far and how many end the run, as the players see them */
  alarms: PlayerView['alarms'];
  hintsUsed: number;
  /** the crew members away from the run, as the players see them */
  away: AwayView[];
  /** since when the run stands frozen for the server's maintenance, as the players see it */
  pausedAt: number | null;
  events: RunEvent[];
  /** who speaks on the radio this night, as the players' views name them */
  cast: Cast;
  /** why the run was called off, as the players see it; left out for any other run */
  calledOff?: string;
  grade: Grade | null;
  players: {
    id: string;
    name: string;
    color: string;
    connected: boolean;
    /** away, and the run went on without them; left out for everybody it counts */
    waived?: true;
    /** the menu they have open: the pause menu, the main menu; left out for none */
    menu?: MenuPlace;
    presence: PlayerPresence;
  }[];
  /** who did what this run, by player id */
  credits: Record<string, Credits>;
  map: MapView | null;
  /** the open puzzle from everywhere at once: instance, printed rules and the reader's side */
  puzzle: PuzzleView | null;
  /** the lab's serial, lamps and cells, whether or not anybody has read the sign yet */
  edgework: Edgework | null;
  /** one entry per player; during a relay emergency with that player's console and instruction */
  panels: {
    playerId: string;
    name: string;
    emergency?: RelayView;
  }[];
}

/**
 * The crew members away from the run, oldest drop first, each with its marks (`awayMarks`);
 * none outside a run.
 */
function awayOf(state: GameState): AwayView[] {
  if (state.phase !== 'playing') {
    return [];
  }
  return Object.entries(state.away)
    .flatMap(([id, away]) => {
      const name = state.players.find((p) => p.id === id)?.name;
      const at = { since: away.since, waivableAt: away.waivableAt };
      return name === undefined ? [] : [{ id, name, ...at, ...awayMarks(state, id, away) }];
    })
    .sort((a, b) => a.since - b.since);
}

/**
 * What marks a crew member away: gone to the main menu, gone on without, gone with the server
 * for its maintenance; nothing for a line that dropped.
 */
function awayMarks(
  state: GameState,
  id: string,
  away: Away,
): Pick<AwayView, 'menu' | 'waived' | 'maintenance'> {
  return {
    ...(state.menus[id] === 'main' ? { menu: true as const } : {}),
    ...(away.waived ? { waived: true as const } : {}),
    ...(away.maintenance === true ? { maintenance: true as const } : {}),
  };
}

/** The seats a new device asks to take over in the run on, for its crew; nothing while none. */
function takeoversOf(state: GameState): { takeovers?: TakeoverView[] } {
  const takeovers = Object.entries(state.away).flatMap(([id, away]) => {
    const name = state.players.find((p) => p.id === id)?.name;
    return away.claimUntil === undefined || name === undefined
      ? []
      : [{ id, name, until: away.claimUntil }];
  });
  return state.phase === 'playing' && takeovers.length > 0 ? { takeovers } : {};
}

/** That the run went on without `playerId` (`continue-without`); nothing for whom it counts. */
function waivedOf(state: GameState, playerId: string): { waived?: true } {
  return state.away[playerId]?.waived === true ? { waived: true } : {};
}

/**
 * The menu `playerId` has open (`GameState.menus`): the pause menu over the run, the main menu
 * they went to from a run or a lobby; nothing once the run is over.
 */
function menuOf(state: GameState, playerId: string): { menu?: MenuPlace } {
  const menu = state.menus[playerId];
  const over = state.phase === 'won' || state.phase === 'lost';
  return menu === undefined || over ? {} : { menu };
}

/** Why the run was called off, for its end card; nothing for a run that ended any other way. */
function calledOffOf(state: GameState): { calledOff?: string } {
  return state.calledOff === null ? {} : { calledOff: state.calledOff };
}

export function viewForSpectator(state: GameState): SpectatorView {
  return {
    phase: state.phase,
    missionId: state.mission.id,
    missionTitle: state.mission.title,
    difficulty: state.difficulty,
    storyText: storyText(state),
    deadlineAt: state.deadlineAt,
    startedAt: state.startedAt,
    finishedAt: state.finishedAt,
    timeLimitSec: state.mission.timeLimitSec,
    ...runShapeOf(state),
    lights: lightsOf(state),
    currentPuzzleIndex: state.currentPuzzleIndex,
    puzzleCount: stationsOfRun(state),
    penaltySeq: state.penaltySeq,
    alarms: alarmsOf(state),
    hintsUsed: state.hintsUsed,
    away: awayOf(state),
    pausedAt: state.paused?.since ?? null,
    events: [...state.events],
    cast: castFor(state),
    ...calledOffOf(state),
    grade: gradeFor(state),
    players: state.players.map((p) => ({
      id: p.id,
      name: p.name,
      color: p.color,
      connected: p.connected,
      ...waivedOf(state, p.id),
      ...menuOf(state, p.id),
      presence: presenceOf(state, p.id),
    })),
    credits: { ...state.credits },
    map: mapViewFor(state, null),
    puzzle: puzzleViewFor(state, null),
    edgework: state.edgework,
    panels: state.players.map((player) => {
      const relay = relayViewFor(state, player.id);
      return {
        playerId: player.id,
        name: player.name,
        ...(relay === null ? {} : { emergency: relay.view }),
      };
    }),
  };
}

export function viewFor(state: GameState, playerId: string): PlayerView {
  const you = state.players.find((p) => p.id === playerId);
  if (you === undefined) {
    throw new Error(`viewFor: player "${playerId}" is not in this game`);
  }
  const presence = presenceOf(state, playerId);

  return {
    phase: state.phase,
    missionId: state.mission.id,
    missionTitle: state.mission.title,
    difficulty: state.difficulty,
    storyText: storyText(state),
    crewSize: { min: state.mission.players.min, max: state.mission.players.max },
    chat: phrasesOf(state.mission.chat),
    you: {
      id: you.id,
      name: you.name,
      color: you.color,
      ready: you.ready,
      isHost: you.isHost,
    },
    players: state.players.map((p) => ({
      id: p.id,
      name: p.name,
      color: p.color,
      ready: p.ready,
      connected: p.connected,
      ...waivedOf(state, p.id),
      ...menuOf(state, p.id),
      isHost: p.isHost,
    })),
    palette: CREW_COLORS.map((color) => ({
      color,
      takenByName: state.players.find((p) => p.color === color)?.name ?? null,
    })),
    deadlineAt: state.deadlineAt,
    startedAt: state.startedAt,
    finishedAt: state.finishedAt,
    timeLimitSec: state.mission.timeLimitSec,
    ...runShapeOf(state),
    lights: lightsOf(state),
    currentPuzzleIndex: state.currentPuzzleIndex,
    puzzleCount: stationsOfRun(state),
    away: awayOf(state),
    pausedAt: state.paused?.since ?? null,
    ...takeoversOf(state),
    events: [...state.events],
    ...calledOffOf(state),
    grade: gradeFor(state),
    penaltySeq: state.penaltySeq,
    lastPenaltySec: state.lastPenaltySec,
    alarms: alarmsOf(state),
    hintsUsed: state.hintsUsed,
    credits: { ...state.credits },
    edgework: presence.signSeen ? state.edgework : null,
    presence,
    ...intercomFor(state, playerId),
    ...handsFor(state),
    sourcesHere: sourcesHereFor(state, playerId),
    manualsHere: manualsHereFor(state, playerId),
    noteHere: noteHereFor(state, playerId),
    puzzle: puzzleViewFor(state, playerId),
    map: mapViewFor(state, playerId),
    ...(state.roomSeed === null ? {} : { seed: { room: state.roomSeed, run: state.seed } }),
    ...(state.mission.daily ? { daily: { on: state.dailyOn, day: state.daily } } : {}),
    ...achievementsOfRun(state),
    ...(state.mission.next === undefined ? {} : { nextMissionId: state.mission.next }),
    ...introOf(state),
    ...radioCheckOf(state),
    cast: castFor(state),
  };
}

/**
 * The lobby's Funkprobe (`radio.lobby`), as shown: before the room's first run its first text by
 * the line's place, and each time the room comes back to its lobby the next — no run's seed is
 * drawn yet, the runs so far turn it (radio.ts `pickLine`). Left out in a run, and where the
 * mission has none.
 */
function radioCheckOf(state: GameState): Pick<PlayerView, 'radioCheck'> {
  const line = state.mission.radio.lobby;
  if (state.phase !== 'lobby' || line === undefined) {
    return {};
  }
  return { radioCheck: shownText(pickLine(line, 0, 'lobby', state.runs)) };
}

/**
 * The armed station's intercom as `playerId` is on it: who of the crew stands at its places,
 * this player among them (map.ts `intercomOf`); left out while this player stands at none.
 */
function intercomFor(state: GameState, playerId: string): Pick<PlayerView, 'intercom'> {
  const on = intercomOf(state);
  return on.includes(playerId) ? { intercom: on } : {};
}

/** The hands at the armed station (hands.ts `handsOf`); nothing for a crew of two, or none armed. */
function handsFor(state: GameState): Pick<PlayerView, 'hands'> {
  const hands = handsOf(state);
  return hands === null ? {} : { hands };
}

/** The Erfolge of a run that is over, read off its report; none while it runs or before it. */
function achievementsOfRun(state: GameState): Pick<PlayerView, 'achievements'> {
  return state.phase === 'won' || state.phase === 'lost'
    ? { achievements: achievementsOf(runReport(state, '')) }
    : {};
}

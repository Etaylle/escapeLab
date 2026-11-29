import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
  type RefObject,
} from 'react';
import {
  FEEDERS,
  LAMP_WORDS,
  LOAD_NAMES,
  SHOWN_PREFIX,
  type ConsoleId,
  type LampColour,
  type StartupBoard,
  type StartupClosed,
  type StartupGap,
  type StartupLogLine,
  type StartupOutcome,
  type StartupPulse,
  type StartupScriptLine,
  type StartupTerminal,
} from '@escapelab/core';
import { serverNow } from '../clock.js';
import { TalkButton } from '../screens/Voice.js';
import { consoleName } from '../world/consoles.js';
import type { Refusal } from '../ws.js';
import { cssVars, reject, type Change } from './feel.js';
import type { PanelProps } from './index.js';
import { holdKeys, keepFocus } from './prompt.js';
import { Link, promptKeyDown } from './ServersPanel.js';
import {
  okChime,
  rejectBuzz,
  relayClick,
  stageChime,
  typeBlip,
  voltageHum,
} from './sounds.js';
import { completed, lineOf } from './startupPrompt.js';
import { useNowUntil } from './syncPress.js';
import './startup.css';

/**
 * StartupPanel.tsx: the Anlaufsteuerung at its two consoles, the same device at both — a
 * terminal of the Serverraum's make (styles/servers.css) beside a Schaltfeld of four feeders,
 * each two control lamps over a breaker, and an LED ladder that fills as a pulse comes in. In
 * each stage one console's terminal runs the script and the other's Schaltfeld takes the pulse:
 * the live part works, the other stands idle and shows nothing of the instance. A status strip
 * over both says in the device's words what the stage and the last pulse came to, and under it
 * the guide says in plain words what this console does next (`guideOf`). The audience sees both
 * live parts side by side, and no guide.
 */

type StartupPuzzle = PanelProps<'startup'>['puzzle'];
type StartupChange = Change<StartupPuzzle>;
type Send = PanelProps<'startup'>['send'];

/** A log line's tag as the terminal prints it. */
const TAGS: Readonly<Record<StartupLogLine['tag'], string>> = {
  ok: '[ OK ]',
  fail: '[FEHL]',
  info: '[INFO]',
};

/** What became of the last pulse, as the status strip says it. */
const OUTCOME_WORDS: Readonly<Record<StartupOutcome, string>> = {
  angelaufen: 'Stufe angelaufen',
  verfallen: 'Impuls verfallen',
  verworfen: 'Impuls verworfen: Schalter vor dem Fenster',
  falsch: 'Impuls erloschen: falscher Leistungsschalter',
};

/** What the terminal answers a line that asks for npm: a 1986 machine knows no such thing. */
export const NPM_REPLY = '? npm: unbekannter Befehl — AS-86, Baujahr 1986';

const other = (side: ConsoleId): ConsoleId => (side === 'a' ? 'b' : 'a');

// --- the ladder ----------------------------------------------------------------------------

/**
 * One step of the ladder a second: how many are lit at `now`, from the pulse's sending on — none
 * once its last step's second is over, the window's end, whatever grace the server still allows.
 */
export function ladderLit(pulse: Pick<StartupPulse, 'sentAt'> | null, now: number, steps: number) {
  const elapsed = pulse === null ? -1 : Math.max(0, now - pulse.sentAt);
  return elapsed < 0 || elapsed >= steps * 1000 ? 0 : Math.floor(elapsed / 1000) + 1;
}

/** The moment the ladder changes next — a step lighting, or all going dark —; null once dark. */
export function nextStepAt(
  pulse: Pick<StartupPulse, 'sentAt'> | null,
  now: number,
  steps: number,
): number | null {
  const lit = ladderLit(pulse, now, steps);
  return pulse === null || lit === 0 ? null : pulse.sentAt + lit * 1000;
}

/** The pitch, as a meter's volts, the pulse's hum takes on the ladder's `lit`-th step. */
export const humVolts = (lit: number): number => 40 + lit * 14;

/**
 * The hint line under the prompt once `zeige` has answered last: the typed steps the stage
 * still takes, as the device prints them — `setze <lücke> <nr>` for every gap still open, then
 * `start`; null while the log's newest line is another.
 */
export function promptHint(terminal: StartupTerminal): string | null {
  const newest = terminal.log.at(-1);
  if (newest === undefined || !newest.text.startsWith(SHOWN_PREFIX)) {
    return null;
  }
  const open = terminal.gaps.filter((gap) => (terminal.values[gap] ?? null) === null);
  return open.length === 0 ? 'Eingabe: start' : `Eingabe: setze ${open.join('|')} <nr> · start`;
}

/**
 * Whether the log's last verdict — its newest line that is no mere information — is a refusal:
 * the status strip keeps it in view until the next `start`, after which a pulse or another
 * verdict stands there.
 */
export function refusedLast(log: readonly StartupLogLine[]): boolean {
  return [...log].reverse().find((line) => line.tag !== 'info')?.tag === 'fail';
}

/** The console whose Schaltfeld takes this stage's pulse. */
const armedConsole = (puzzle: StartupPuzzle): ConsoleId => other(puzzle.types);

/**
 * The status strip's words for `puzzle`: the stage, what is live at this console, and what the
 * pulse is doing or came to last.
 */
export function statusOf(puzzle: StartupPuzzle): string {
  const head = `Stufe ${puzzle.stage}/${puzzle.stages}`;
  const { board } = puzzle;
  const words =
    puzzle.role === 'board' && board !== null ? boardWords(puzzle, board) : terminalWords(puzzle);
  return `${head} · ${words}`;
}

/** What the strip says past the stage of the pulse it last sent, or of the last outcome. */
const lastWords = ({ last }: StartupPuzzle): string =>
  last === null ? 'Bereit' : OUTCOME_WORDS[last];

/** The strip at the live Schaltfeld: the pulse coming in, on the window, or the last outcome. */
function boardWords(puzzle: StartupPuzzle, board: StartupBoard): string {
  const { pulse } = board;
  if (pulse === null) {
    const armed = armedConsole(puzzle).toUpperCase();
    return `Schaltfeld ${armed} aufgeschaltet · ${lastWords(puzzle)}`;
  }
  return pulse.arrived ? 'Impuls auf den markierten Stufen' : 'Impuls kommt';
}

/** The strip at the terminal: a pulse off, a start refused, or where the script runs. */
function terminalWords(puzzle: StartupPuzzle): string {
  const { terminal, types } = puzzle;
  if (terminal?.sent === true) {
    return `Impuls unterwegs zu Schaltfeld ${other(types).toUpperCase()}`;
  }
  const refused = terminal !== null && refusedLast(terminal.log);
  return `Skript an ${consoleName(types)} · ${refused ? 'Anlauf verweigert' : lastWords(puzzle)}`;
}

// --- the guide -----------------------------------------------------------------------------

/**
 * What the last pulse came to, said before the step that follows it: why the stage stands where
 * it does. A stage run up swaps the sides, so each console's part is new to whoever stands there.
 */
const BEFORE: Readonly<Record<StartupOutcome, string>> = {
  angelaufen: 'Stufe angelaufen, die Seiten tauschen. ',
  verfallen: 'Zu spät: Der Impuls ist verfallen. ',
  verworfen: 'Zu früh geschaltet: Impuls verworfen. ',
  falsch: 'Falscher Schalter: Impuls erloschen. ',
};

const before = ({ last }: StartupPuzzle): string => (last === null ? '' : BEFORE[last]);

/** A line of the log that sets a gap: `abgang = 2`. */
const SET_LINE = /^(sperre|abgang) = \d+$/;

/**
 * Whether the start refused last still stands as it was refused: no gap set since. Once a
 * value has changed, the next step is to start again, not to look for the wrong value.
 */
export function refusalStands(log: readonly StartupLogLine[]): boolean {
  const at = log.map((line) => line.tag !== 'info').lastIndexOf(true);
  return log[at]?.tag === 'fail' && !log.slice(at + 1).some((line) => SET_LINE.test(line.text));
}

/** The guide for a gap still open: where its number comes from, and where it goes. */
function gapGuide(gap: StartupGap, terminal: StartupTerminal, there: string): string {
  if (gap === 'sperre') {
    return `${there} fragen, welcher Abgang die rote Leuchte hat — seine Nummer bei SPERRE wählen.`;
  }
  const load = LOAD_NAMES[terminal.load];
  return (
    `Betriebsbuch, Tabelle 2: Leuchtbild „${load}". ${there} fragen, welcher Abgang es zeigt — ` +
    'Nummer bei ABGANG wählen.'
  );
}

/** The guide at the live terminal: the gap to fill, the start, or what to tell the other side. */
function terminalGuide(puzzle: StartupPuzzle, terminal: StartupTerminal): string {
  const there = consoleName(other(puzzle.types));
  const feeder = terminal.values.abgang ?? '?';
  const close = `Schalter ${feeder} umlegen, sobald die Leiter im FENSTER steht`;
  if (terminal.sent) {
    return `Impuls läuft. ${there} ansagen: ${close}.`;
  }
  const open = terminal.gaps.find((gap) => (terminal.values[gap] ?? null) === null);
  if (open !== undefined) {
    return `${before(puzzle)}${gapGuide(open, terminal, there)}`;
  }
  if (puzzle.atOtherConsole === null) {
    return `${there} ist unbesetzt: Ohne Gegenseite geht kein Impuls ab.`;
  }
  if (refusalStands(terminal.log)) {
    return (
      `Ein Wert passt nicht. Leuchten von ${there} neu ansagen lassen, ` +
      'mit Tabelle 2 vergleichen.'
    );
  }
  return `${before(puzzle)}START drücken, dann ${there} ansagen: ${close}.`;
}

/**
 * The guide at the live Schaltfeld: the lamps to call out, the pulse to wait for, the moment to
 * close the breaker. It never names the breaker: the script's value stands at the terminal only.
 */
function boardGuide(puzzle: StartupPuzzle, board: StartupBoard): string {
  const there = consoleName(puzzle.types);
  if (board.pulse === null) {
    return (
      `${before(puzzle)}${there} die Leuchten ansagen, Abgang für Abgang: oben, dann unten. ` +
      'Dann auf den Impuls warten.'
    );
  }
  if (board.pulse.arrived) {
    return `JETZT den Schalter umlegen, den ${there} genannt hat.`;
  }
  return (
    'Impuls kommt — noch warten. Erst im FENSTER der Leiter den Schalter umlegen, ' +
    `den ${there} nennt.`
  );
}

/**
 * What this console does next, in plain words: the device says of itself what the crew would
 * otherwise have to work out from the script, the lamps and the ladder. None for the audience,
 * which works nothing.
 */
export function guideOf(puzzle: StartupPuzzle): string | null {
  const { role, terminal, board } = puzzle;
  if (role === 'terminal' && terminal !== null) {
    return terminalGuide(puzzle, terminal);
  }
  return role === 'board' && board !== null ? boardGuide(puzzle, board) : null;
}

/** Whether the guide's step is due this moment: the pulse stands on the ladder's window. */
const dueNow = (puzzle: StartupPuzzle): boolean =>
  puzzle.role === 'board' && puzzle.board?.pulse?.arrived === true;

// --- what a change sounds like -------------------------------------------------------------

/** The log lines a change brought: those numbered past the last one before it. */
function linesWith(change: StartupChange): StartupLogLine[] {
  const after = change.after.terminal?.log ?? [];
  const last = Math.max(0, ...(change.before.terminal?.log ?? []).map((line) => line.n));
  return after.filter((line) => line.n > last);
}

/**
 * What a change sounds like: a stage run up with the breaker's relay clacking home and the
 * stage's chime; a failed line or a wrong breaker with the buzz — the alarm's klaxon after
 * it —; a pulse sent with the terminal's two beeps.
 */
export function startupSounds(change: StartupChange): void {
  if (ranUpWith(change)) {
    relayClick();
    stageChime();
  } else if (failedWith(change)) {
    rejectBuzz();
  } else if (sentWith(change)) {
    okChime();
  }
}

/** Whether a change ran a stage up: a breaker more stands closed. */
const ranUpWith = ({ before, after }: StartupChange): boolean =>
  (after.closed?.length ?? 0) > (before.closed?.length ?? 0);

/** Whether a change failed: a line of the log in FEHL, or the pulse killed by a wrong breaker. */
function failedWith(change: StartupChange): boolean {
  const { before, after } = change;
  const wrong = after.last === 'falsch' && before.last !== 'falsch';
  return wrong || linesWith(change).some((line) => line.tag === 'fail');
}

/** Whether a change sent a pulse: the terminal says one is off where it did not. */
const sentWith = ({ before, after }: StartupChange): boolean =>
  after.terminal?.sent === true && before.terminal?.sent !== true;

// --- the terminal --------------------------------------------------------------------------

/** A gap's value as the script shows it: the number set, in brackets, or „?" while open. */
const valueWord = (value: number | null): string => (value === null ? '?' : `[${value}]`);

/**
 * The script's lines as the terminal lists them: every comment on a line of its own, over the
 * command or the gap it explains, so that no line runs much past sixty characters.
 */
export function listed(script: readonly StartupScriptLine[]): ListedLine[] {
  return script.flatMap((line): ListedLine[] => {
    if (line.kind === 'comment') {
      return [{ ...line, clue: false }];
    }
    const own: ListedLine =
      line.kind === 'gap'
        ? { kind: 'gap', gap: line.gap }
        : { kind: 'code', text: line.text, clue: line.comment !== null };
    const comment: ListedLine | null =
      line.comment === null ? null : { kind: 'comment', text: line.comment, clue: true };
    return comment === null ? [own] : [comment, own];
  });
}

/** A line of the script as listed: a comment, a command or a gap, each on a line of its own. */
export type ListedLine =
  /** `clue`: it explains the line under it; the script's heading does not */
  | { kind: 'comment'; text: string; clue: boolean }
  /** `clue`: it carries a comment; `lade anlauf.cfg` does not */
  | { kind: 'code'; text: string; clue: boolean }
  | { kind: 'gap'; gap: StartupGap };

/**
 * A line's classes: a comment's, and — for the heading and a command without a comment, which
 * tell nothing to look up — the plain one a phone held sideways leaves out for room.
 */
function lineClass(line: Exclude<ListedLine, { kind: 'gap' }>): string {
  const comment = line.kind === 'comment' ? ' startup-line--comment' : '';
  return `startup-line${comment}${line.clue ? '' : ' startup-line--plain'}`;
}

/** One line of the script: a comment, a command, or a gap with what it holds. */
function ScriptLine({ line, terminal }: { line: ListedLine; terminal: StartupTerminal }) {
  if (line.kind === 'comment') {
    return <li className={lineClass(line)}>{`# ${line.text}`}</li>;
  }
  if (line.kind === 'code') {
    return <li className={lineClass(line)}>{line.text}</li>;
  }
  const value = terminal.values[line.gap] ?? null;
  return (
    <li className="startup-line" data-gap={line.gap}>
      {`${line.gap} = `}
      <span className={`startup-value startup-value--${value === null ? 'open' : 'set'}`}>
        {valueWord(value)}
      </span>
    </li>
  );
}

/** The script of the stage, line by line, the gaps with what they hold. */
function Script({ terminal }: { terminal: StartupTerminal }) {
  return (
    <ol className="startup-script" aria-label="Anlaufskript">
      {listed(terminal.script).map((line, i) => (
        <ScriptLine key={i} line={line} terminal={terminal} />
      ))}
    </ol>
  );
}

/** How many of the log's last lines the glass shows: the newest always whole at the foot. */
const LOG_SHOWN = 3;

/** The log's last lines, the newest at the foot. */
function Log({ log }: { log: StartupLogLine[] }) {
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const box = list.current;
    if (box !== null) {
      box.scrollTop = box.scrollHeight;
    }
  }, [log]);
  return (
    <ol ref={list} className="servers-log startup-log" aria-label="Protokoll" aria-live="polite">
      {log.slice(-LOG_SHOWN).map((line, i) => (
        <li
          key={line.n}
          className={`servers-line servers-line--${line.tag}`}
          data-n={line.n}
          style={cssVars({ '--i': 4 + i })}
        >
          <span className="servers-tag">{TAGS[line.tag]}</span> {line.text}
        </li>
      ))}
    </ol>
  );
}

/** A gap as its row of keys names it. */
const GAP_NAMES: Readonly<Record<StartupGap, string>> = { sperre: 'SPERRE', abgang: 'ABGANG' };

/**
 * The terminal's keys: for every gap of the stage's script a row of the feeders' numbers — a
 * press sets that number into the gap, the one set standing lit — and START, which sends the
 * pulse once every gap holds a number. All of them rest while a pulse is on its way.
 */
function Keys(props: { terminal: StartupTerminal; send: (input: StartupSetting) => void }) {
  const { terminal, send } = props;
  const feeders = Array.from({ length: FEEDERS }, (_, i) => i + 1);
  const open = terminal.gaps.some((gap) => (terminal.values[gap] ?? null) === null);
  return (
    <div className="servers-keyboard startup-keys">
      {terminal.gaps.map((gap) => (
        <div key={gap} className="startup-pick" role="group" aria-label={GAP_NAMES[gap]}>
          <span className="startup-pick-name">{GAP_NAMES[gap]}</span>
          {feeders.map((feeder) => (
            <button
              key={feeder}
              type="button"
              className="servers-key startup-key"
              data-feel="blip"
              data-gap={gap}
              data-feeder={feeder}
              aria-pressed={terminal.values[gap] === feeder}
              disabled={terminal.sent}
              onClick={() => send({ cmd: 'setze', gap, value: feeder })}
            >
              {feeder}
            </button>
          ))}
        </div>
      ))}
      <button
        type="button"
        className="servers-key servers-key--enter startup-start"
        data-feel="blip"
        disabled={terminal.sent || open}
        onClick={() => send({ cmd: 'start' })}
      >
        START
      </button>
    </div>
  );
}

/** What the terminal's keys send: a number into a gap, or the start. */
type StartupSetting = Extract<Parameters<Send>[0], { cmd: 'setze' | 'start' }>;

/** The prompt's line and what holds the keyboard for it, each key typed elsewhere blipping. */
function usePromptLine() {
  const [line, setLine] = useState('');
  const [reply, setReply] = useState<string | null>(null);
  const field = useRef<HTMLInputElement | null>(null);
  const hold = useCallback((input: HTMLInputElement | null) => {
    if (input === null) {
      return undefined;
    }
    field.current = input;
    const release = holdKeys(input, (text) => {
      setLine((now) => now + text);
      setReply(null);
      typeBlip();
    });
    return () => {
      release();
      field.current = null;
    };
  }, []);
  return { line, setLine, reply, setReply, field, hold };
}

/** The prompt at the foot of the glass, holding the keyboard while the terminal is live. */
function Prompt(props: {
  line: string;
  gaps: readonly StartupGap[];
  setLine: (update: (line: string) => string) => void;
  onEdit: (line: string) => void;
  label: RefObject<HTMLLabelElement | null>;
  hold: (input: HTMLInputElement | null) => (() => void) | undefined;
}) {
  const { line, gaps, setLine, onEdit, label, hold } = props;
  return (
    <label className="servers-prompt startup-prompt" ref={label}>
      <span className="servers-ps" aria-hidden="true">
        {'>'}
      </span>
      <span className="servers-field">
        <input
          ref={hold}
          className="servers-input"
          value={line}
          aria-label="Befehl"
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          onChange={(event) => onEdit(event.target.value)}
          onKeyDown={(event) => promptKeyDown(event, setLine, (now) => completed(now, gaps))}
        />
        <span className="servers-echo" aria-hidden="true">
          {line}
          <span className="servers-cursor" />
        </span>
      </span>
    </label>
  );
}

/** Under the prompt: the terminal's own answer to npm or to a line it cannot read, a refusal. */
function Reply(props: { reply: string | null; refused: Refusal | null; hint: string | null }) {
  const { reply, refused, hint } = props;
  if (reply === null && refused === null && hint !== null) {
    return <p className="servers-reply startup-hint">{hint}</p>;
  }
  if (reply !== null) {
    return (
      <p className="servers-reply" role="status">
        {reply}
      </p>
    );
  }
  return refused === null ? null : (
    <p className="servers-reply servers-reply--refused" aria-hidden="true">
      {`! ${refused.message}`}
    </p>
  );
}

/** The terminal's glass: its head, the script, the pulse's word, the log; then the prompt. */
function Glass(props: { terminal: StartupTerminal; children?: ReactNode }) {
  const { terminal, children } = props;
  return (
    <div className="servers-crt startup-crt">
      <Script terminal={terminal} />
      {terminal.sent && <p className="startup-sent">IMPULS UNTERWEGS</p>}
      <Log log={terminal.log} />
      {children}
    </div>
  );
}

/**
 * The live terminal: the glass with the stage's script, its keys beside it — a number into a
 * gap and the start, each a press — and the prompt, which takes the same as typed lines (`zeige`,
 * `setze`, `start`, Enter sending). A line it cannot read, or one asking for npm, it answers at
 * the prompt — which shakes — and sends nothing.
 */
function Terminal(props: {
  puzzle: StartupPuzzle;
  terminal: StartupTerminal;
  send: Send;
  refused: Refusal | null;
}) {
  const { puzzle, terminal, send, refused } = props;
  const { line, setLine, reply, setReply, field, hold } = usePromptLine();
  const label = useRef<HTMLLabelElement>(null);
  const submit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    keepFocus(field.current);
    if (line.trim() === '') {
      return;
    }
    const read = lineOf(line);
    if (read === null || 'npm' in read) {
      setReply(read === null ? '? Befehl unbekannt' : NPM_REPLY);
      if (label.current !== null) {
        reject(label.current, true);
      }
      return;
    }
    setReply(null);
    send(read.input);
    setLine(() => '');
  };
  const press = (input: StartupSetting): void => {
    setReply(null);
    send(input);
    keepFocus(field.current);
  };
  const edit = (next: string): void => {
    setLine(() => next);
    setReply(null);
  };
  return (
    <form className="servers servers--terminal startup-terminal" onSubmit={submit}>
      <Glass terminal={terminal}>
        <Prompt
          line={line}
          gaps={terminal.gaps}
          setLine={setLine}
          onEdit={edit}
          label={label}
          hold={hold}
        />
        <Reply reply={reply} refused={refused} hint={promptHint(terminal)} />
      </Glass>
      <div className="servers-bezel">
        <Keys terminal={terminal} send={press} />
        <Link
          name={`SCHALTFELD ${other(puzzle.types).toUpperCase()}`}
          manned={puzzle.atOtherConsole !== null}
        />
        <TalkButton className="servers-talk">FUNK</TalkButton>
      </div>
    </form>
  );
}

/** The terminal of a console whose Schaltfeld is live: its glass dark but for one line. */
function IdleTerminal({ puzzle }: { puzzle: StartupPuzzle }) {
  const here = (puzzle.console ?? armedConsole(puzzle)).toUpperCase();
  return (
    <p className="startup-armed startup-idle">
      {`TERMINAL ${here} · IN RUHE · SKRIPT AN ${consoleName(puzzle.types).toUpperCase()}`}
    </p>
  );
}

// --- the Schaltfeld ------------------------------------------------------------------------

/** A control lamp: its lens in its colour, or dark, and the colour's word under it. */
function Lamp({ colour, place }: { colour: LampColour; place: 'oben' | 'unten' }) {
  return (
    <span className="startup-lamp-cell">
      <span
        className={`startup-lamp startup-lamp--${colour}`}
        role="img"
        aria-label={`${place} ${LAMP_WORDS[colour]}`}
      />
      <span className="startup-lamp-word" aria-hidden="true">
        {LAMP_WORDS[colour]}
      </span>
    </span>
  );
}

/** The LED ladder: a step a second from its foot, the window's steps marked at its top. */
function Ladder(props: {
  steps: number;
  marked: number;
  pulse: StartupPulse | null;
  audible: boolean;
}) {
  const { steps, marked, pulse, audible } = props;
  const now = useNowUntil(nextStepAt(pulse, serverNow(), steps));
  const lit = ladderLit(pulse, now, steps);
  const heard = useRef(0);
  useEffect(() => {
    if (audible && lit > heard.current) {
      voltageHum(humVolts(lit));
    }
    heard.current = lit;
  }, [lit, audible]);
  const from = steps - marked;
  return (
    <div className="startup-ladder-box" style={cssVars({ '--marked': marked })}>
      <span className="startup-window-word" aria-hidden="true">
        FENSTER
      </span>
      <div className="startup-ladder-row">
        <ol className="startup-ladder" aria-label={`LED-Leiter: ${lit} von ${steps} Stufen`}>
          {Array.from({ length: steps }, (_, i) => steps - 1 - i).map((step) => (
            <li key={step} className={stepClass(step, from, lit)} />
          ))}
        </ol>
        <span className="startup-window" aria-hidden="true" />
      </div>
    </div>
  );
}

/** A step's classes: marked where it lies in the window, lit where the pulse has reached it. */
function stepClass(step: number, from: number, lit: number): string {
  const marked = step >= from ? ' startup-step--marked' : '';
  return `startup-step${marked}${step < lit ? ' startup-step--lit' : ''}`;
}

/** A breaker: a lever thrown up to close, its feeder's number under it. */
function Breaker(props: { feeder: number; closed: boolean; onClose: (() => void) | null }) {
  const { feeder, closed, onClose } = props;
  return (
    <button
      type="button"
      className={`startup-breaker${closed ? ' startup-breaker--closed' : ''}`}
      data-breaker={feeder}
      data-feel="pull"
      aria-label={`Leistungsschalter ${feeder}${closed ? ', geschlossen' : ''}`}
      disabled={onClose === null}
      onClick={onClose ?? undefined}
    >
      <span className="startup-bat" aria-hidden="true" />
      <span className="startup-feeder-no">{feeder}</span>
    </button>
  );
}

/**
 * The live Schaltfeld: each feeder's two lamps over its breaker, the ladder beside them filling
 * as the pulse comes in; a breaker closes with a press.
 */
function Board(props: {
  puzzle: StartupPuzzle;
  board: StartupBoard;
  send: Send | null;
  audible: boolean;
}) {
  const { puzzle, board, send, audible } = props;
  const armed = armedConsole(puzzle).toUpperCase();
  const closed = closedAt(puzzle.closed, armedConsole(puzzle));
  return (
    <div className="startup-board">
      <p className="startup-armed startup-armed--live">{`SCHALTFELD ${armed} · AUFGESCHALTET`}</p>
      <div className="startup-feeders" role="group" aria-label="Abgänge">
        {board.feeders.map(({ feeder, lamps }) => (
          <div key={feeder} className="startup-feeder" data-feeder={feeder}>
            <Lamp colour={lamps[0]} place="oben" />
            <Lamp colour={lamps[1]} place="unten" />
            <Breaker
              feeder={feeder}
              closed={closed.includes(feeder)}
              onClose={send === null ? null : () => send({ breaker: feeder })}
            />
          </div>
        ))}
      </div>
      <Ladder {...puzzle.ladder} pulse={board.pulse} audible={audible} />
    </div>
  );
}

/** The feeders a console's Schaltfeld closed in earlier stages. */
const closedAt = (closed: readonly StartupClosed[] | null, side: ConsoleId | null): number[] =>
  (closed ?? []).filter((entry) => entry.console === side).map((entry) => entry.feeder);

/**
 * The plate over an idle Schaltfeld: this one rests, and which one the stage's pulse goes to
 * instead — „SCHALTFELD A · IN RUHE · AUFGESCHALTET: B".
 */
export function idlePlate(puzzle: StartupPuzzle): string {
  const here = puzzle.types.toUpperCase();
  return `SCHALTFELD ${here} · IN RUHE · AUFGESCHALTET: ${armedConsole(puzzle).toUpperCase()}`;
}

/** The Schaltfeld of a console whose terminal is live: its lamps dark, its breakers at rest. */
function IdleBoard({ puzzle }: { puzzle: StartupPuzzle }) {
  return <p className="startup-armed startup-idle">{idlePlate(puzzle)}</p>;
}

/** The device's status strip: the stage, what is live here and what the pulse came to. */
function Status({ puzzle }: { puzzle: StartupPuzzle }) {
  return (
    <p className="startup-status" role="status">
      <span className="startup-make">ANLAUFSTEUERUNG AS-86</span> {statusOf(puzzle)}
    </p>
  );
}

/**
 * The guide under the status strip: what this console does next; lit while its step is due. It
 * carries the stage too, for a phone held sideways, where the status strip gives way to it.
 */
function Guide({ puzzle }: { puzzle: StartupPuzzle }) {
  const guide = guideOf(puzzle);
  return guide === null ? null : (
    <p className={`startup-guide${dueNow(puzzle) ? ' startup-guide--now' : ''}`} role="status">
      <span className="startup-guide-stage">{`Stufe ${puzzle.stage}/${puzzle.stages} · `}</span>
      {guide}
    </p>
  );
}

/** The live Schaltfeld's console: its idle terminal over the Schaltfeld, the bezel's lamp. */
function BoardConsole(props: { puzzle: StartupPuzzle; board: StartupBoard; send: Send }) {
  const { puzzle, board, send } = props;
  return (
    <div className="startup startup--board servers">
      <Status puzzle={puzzle} />
      <Guide puzzle={puzzle} />
      <div className="startup-device">
        <IdleTerminal puzzle={puzzle} />
        <Board puzzle={puzzle} board={board} send={send} audible />
      </div>
      <div className="servers-bezel startup-bezel">
        <Link
          name={`TERMINAL ${puzzle.types.toUpperCase()}`}
          manned={puzzle.atOtherConsole !== null}
        />
      </div>
    </div>
  );
}

/** Both live parts as the audience sees them, side by side. */
function Watched(props: { puzzle: StartupPuzzle; terminal: StartupTerminal; board: StartupBoard }) {
  const { puzzle, terminal, board } = props;
  return (
    <div className="startup startup--watched servers">
      <Status puzzle={puzzle} />
      <div className="startup-device startup-device--watched">
        <section className="servers-console" aria-label={consoleName(puzzle.types)}>
          <h4 className="servers-console-name">{consoleName(puzzle.types)}</h4>
          <Glass terminal={terminal} />
        </section>
        <section className="servers-console" aria-label={consoleName(other(puzzle.types))}>
          <h4 className="servers-console-name">{consoleName(other(puzzle.types))}</h4>
          <Board puzzle={puzzle} board={board} send={null} audible={false} />
        </section>
      </div>
    </div>
  );
}

/**
 * Anlaufsteuerung at one console. Where its terminal is live, the terminal takes the script's
 * commands beside the idle Schaltfeld; where its Schaltfeld is live, the lamps burn and the
 * breakers close beside the idle terminal. The audience sees both live parts.
 */
export function StartupPanel({ puzzle, send, refused = null }: PanelProps<'startup'>) {
  const { role, terminal, board } = puzzle;
  if (role === 'terminal' && terminal !== null) {
    return (
      <div className="startup startup--terminal servers">
        <Status puzzle={puzzle} />
        <Guide puzzle={puzzle} />
        <div className="startup-device">
          <Terminal puzzle={puzzle} terminal={terminal} send={send} refused={refused} />
          <IdleBoard puzzle={puzzle} />
        </div>
      </div>
    );
  }
  if (role === 'board' && board !== null) {
    return <BoardConsole puzzle={puzzle} board={board} send={send} />;
  }
  if (terminal !== null && board !== null) {
    return <Watched puzzle={puzzle} terminal={terminal} board={board} />;
  }
  return <p className="muted">Dieses Pult ist nicht angeschlossen.</p>;
}

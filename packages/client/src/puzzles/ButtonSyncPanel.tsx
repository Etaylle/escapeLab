import { ReactorPanel } from './ReactorPanel.js';
import { stageChime, spinUp, relayClick } from './sounds.js';
import { Icon } from '../screens/Icon.js';
import { DeviceLamp } from './Device.js';
import type { Change } from './feel.js';
import type { PanelProps } from './index.js';
import { LeverPanel } from './LeverPanel.js';
import { lampPop, mushroomStomp, rejectBuzz } from './sounds.js';
import { SyncCountDisplay, useSyncCount } from './SyncCount.js';
import { ownPressAt, secondsText, syncPress } from './syncPress.js';

type SyncPuzzle = PanelProps<'button-sync'>['puzzle'];
type SyncChange = Change<SyncPuzzle>;

/** Whether a change told this player that their press ran out: dropped, to be made again. */
export function expiredWith(change: SyncChange | null): boolean {
  return (
    change !== null &&
    change.after.lastResult === 'expired' &&
    change.before.lastResult !== 'expired'
  );
}

/**
 * What the device says once this player's press ran out, its window again: „Druck verfallen —
 * alle Ausweise binnen 3,5 s". Without a window no press runs out.
 */
export function missedLine(windowMs: number | null): string {
  return windowMs === null
    ? 'Druck verfallen'
    : `Druck verfallen — alle Ausweise binnen ${secondsText(windowMs)} s`;
}

/** How many partners' presses a change brought in — this player's own is not among them. */
export function partnersPressedWith(change: SyncChange): number {
  const own = change.after.youPressed && !change.before.youPressed ? 1 : 0;
  return Math.max(0, change.after.pressedCount - change.before.pressedCount - own);
}

/**
 * What a change sounds like at the mushroom button: a partner's press stamped down, a lamp
 * popping on for every press that counts, a dull buzz for an own press that ran out — a
 * refusal, no alarm. The main switch stays as built: it has its own sounds (LeverPanel).
 */
export function syncSounds(change: SyncChange): void {
  const a = change.before.cooling,
    b = change.after.cooling;
  if (a && b) {
    if (b.done.length > a.done.length) (b.done.length === 2 ? spinUp : stageChime)();
    else if (b.fault && !a.fault) rejectBuzz();
    else if (a.selected !== b.selected || a.message !== b.message) relayClick();
  }
  if (change.after.style === 'lever') {
    return;
  }
  if (partnersPressedWith(change) > 0) {
    mushroomStomp();
  }
  if (change.after.pressedCount > change.before.pressedCount) {
    lampPop();
  }
  if (expiredWith(change)) {
    rejectBuzz();
  }
}

/**
 * A sync station's panel, by its look: the main switch where its mission draws it as one
 * (LeverPanel), else the mushroom button.
 */
export function ButtonSyncPanel(props: PanelProps<'button-sync'>) {
  if (props.puzzle.cooling) return <ReactorPanel {...props} cooling={props.puzzle.cooling} />;
  return props.puzzle.style === 'lever' ? <LeverPanel {...props} /> : <MushroomPanel {...props} />;
}

/**
 * The Synchronschaltung, as the printed figure draws it: one mushroom
 * button in a steel collar for the whole crew, under a lamp for each crew
 * member that pops on as their press comes in and goes dark again where it
 * expired. Every press stomps; pressed, the button stays down until the
 * press runs out of its window — then it is up again, and an own press that
 * ran out shakes the collar. Beside the collar every page shows the same
 * count from the first press of the window (SyncCount.tsx). `.big-button`
 * is what the screenshot harness presses.
 */
function MushroomPanel({ puzzle, change, send, crew }: PanelProps<'button-sync'>) {
  const sync = syncPress(puzzle);
  const moment = useSyncCount(puzzle, puzzle.console !== null);
  const { pressedCount, requiredCount } = puzzle;
  const own = ownPressAt(puzzle, sync, moment.now);
  const before = change === null ? pressedCount : change.before.pressedCount;
  return (
    <div className="sync">
      <div
        className="sync-lamps"
        role="img"
        aria-label={`${pressedCount} von ${requiredCount} gedrückt`}
      >
        {Array.from({ length: requiredCount }, (_, i) => (
          <DeviceLamp
            key={i}
            tone={i < pressedCount ? 'green' : 'off'}
            fresh={i < pressedCount && i >= before}
          />
        ))}
      </div>
      <div className="sync-stage">
        <div className={expiredWith(change) ? 'sync-collar sync-collar--missed' : 'sync-collar'}>
          <button
            className="big-button sync-button"
            disabled={own.down}
            data-feel="stomp"
            aria-label={own.down ? 'Gedrückt' : 'Drücken'}
            onClick={() => send({ press: true })}
          />
        </div>
        <SyncCountDisplay moment={moment} style="button" crew={crew ?? null} />
      </div>
      {own.expired && (
        <p className="warn" role="status">
          <Icon name="warning" /> {missedLine(sync.windowMs)}
        </p>
      )}
    </div>
  );
}

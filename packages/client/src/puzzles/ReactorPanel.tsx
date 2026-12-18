import { SceneCanvas } from './SceneCanvas.js';
import { paintReactor } from './ReactorScene.js';
import type { PanelProps } from './index.js';
import { SyncCountDisplay, useSyncCount } from './SyncCount.js';
import { ownPressAt, secondsText, syncPress } from './syncPress.js';
import './reactor.css';

type Props = PanelProps<'button-sync'>;
type Cooling = NonNullable<Props['puzzle']['cooling']>;
const direction = (d: string) => (d === 'left' ? '← Links' : 'Rechts →');

function Meter({ side }: { side: string }) {
  return (
    <svg viewBox="0 0 170 100" aria-hidden="true">
      <path d="M12 85 A73 73 0 0 1 158 85" fill="none" stroke="#010e19" strokeWidth="19" />
      {Array.from({ length: 25 }, (_, i) => (
        <path
          key={i}
          d={i % 4 ? 'M85 8v7' : 'M85 8v15'}
          transform={'rotate(' + (i * 7.5 - 90) + ' 85 85)'}
          stroke={i % 4 ? '#5e7b90' : '#dcebf7'}
          strokeWidth={i % 4 ? 2 : 3}
        />
      ))}
      <path
        d="M80 89 L85 17 L90 89Z"
        transform={'rotate(' + (side === 'left' ? -52 : 52) + ' 85 85)'}
        fill="currentColor"
      />
      <circle cx="85" cy="85" r="10" fill="#627d93" stroke="#112939" strokeWidth="4" />
    </svg>
  );
}

export function ReactorPanel({
  puzzle,
  crew,
  send,
  cooling: s,
  solved = false,
}: Props & { cooling: Cooling }) {
  const moment = useSyncCount(puzzle, puzzle.console !== null);
  const own = ownPressAt(puzzle, syncPress(puzzle), moment.now);
  const name = (id: string) => crew?.mates.find((m) => m.id === id)?.name ?? 'Gegenstelle';
  const round = s.done.length,
    ready = round === 2,
    choice = s.selected;
  const dial = choice === null ? null : s.gauges?.[choice - 1];
  const answer =
    typeof s.message === 'number'
      ? 'Ventil 0' + s.message
      : s.message
        ? direction(s.message)
        : null;
  const role = ready
    ? 'Zündung'
    : s.gauges
      ? 'Messpult'
      : s.leak
        ? 'Lecksuche'
        : s.canTurn
          ? 'Handrad'
          : 'Kühlung';
  const radio = choice === null && s.leak ? 'number' : dial ? 'direction' : null;
  const hint = () => {
    if (solved) return 'Reaktor läuft. Alle zur Luke im Archiv!';
    if (ready) {
      if (own.down)
        return 'Gedrückt. Noch ' + (puzzle.requiredCount - puzzle.pressedCount) + ' ausstehend.';
      return (
        (own.expired ? 'Zeitfenster vorbei. ' : 'Kühlung stabil. ') +
        (puzzle.windowMs
          ? 'Alle binnen ' + secondsText(puzzle.windowMs) + ' s drücken!'
          : 'Alle gemeinsam drücken!')
      );
    }
    if (choice === null) {
      if (s.leak) return 'Wo dampft es? Ventilnummer an ' + name(s.meter) + ' durchgeben.';
      if (s.gauges) return 'Ventil nach Ansage von ' + name(s.scout) + ' wählen.';
      return name(s.scout) + ' sucht das Leck. ' + name(s.meter) + ' wählt das Ventil.';
    }
    if (dial) return 'Richtung für Ventil 0' + choice + ' an ' + name(s.wheel) + ' durchgeben.';
    if (s.canTurn) return 'Ventil 0' + choice + ' • Nach Ansage von ' + name(s.meter) + ' drehen.';
    return name(s.wheel) + ' dreht Ventil 0' + choice + ' nach Ansage von ' + name(s.meter) + '.';
  };
  return (
    <div className="kalt">
      <div className="kalt-scene">
        <SceneCanvas
          paint={(c, w, h, t, reduced) => paintReactor(c, w, h, t, reduced, s, crew, solved)}
        />
        <div className="kalt-id">
          KALTSTART <b>{round} / 2</b>
        </div>
        {s.gauges && (
          <div className="kalt-bank">
            {s.gauges.map((d, i) => (
              <button
                type="button"
                key={i}
                data-valve={i + 1}
                data-selected={choice === i + 1}
                data-side={d}
                disabled={choice !== null || s.done.includes(i + 1)}
                onClick={() => send({ round, valve: i + 1 })}
              >
                <b>0{i + 1}</b>
                <Meter side={d} />
                <span>{s.done.includes(i + 1) ? 'Stabil' : direction(d)}</span>
              </button>
            ))}
          </div>
        )}
        {ready && <SyncCountDisplay moment={moment} style="button" crew={crew ?? null} />}
      </div>
      <div className="kalt-bar">
        <div role="status">
          <strong>
            {role} · {puzzle.here}/{puzzle.requiredCount} am Pult
          </strong>
          {s.fault && <em>Kein Durchfluss. Nochmal! </em>}
          {hint()}
          {answer && (
            <mark>
              {name(choice === null ? s.scout : s.meter)} ▸ {answer}
            </mark>
          )}
        </div>
        <div className="kalt-controls">
          {radio && (
            <button disabled={!!answer} onClick={() => send({ round, radio })}>
              {answer ? 'Gefunkt ✓' : 'Durchfunken'}
            </button>
          )}
          {choice !== null &&
            s.canTurn &&
            (['left', 'right'] as const).map((turn) => (
              <button key={turn} data-turn={turn} onClick={() => send({ round, turn })}>
                {direction(turn)}
              </button>
            ))}
          {ready && puzzle.console !== null && (
            <button
              className="big-button"
              data-feel="stomp"
              disabled={own.down}
              onClick={() => send({ press: true })}
            >
              {own.down ? 'Gedrückt' : 'Starten'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import { CONSOLE_IDS, TRANSPORT_TIMING } from '@escapelab/core';
import { useKeys, useServerNow } from '../hooks.js';
import type { ChangeSoundsOf, PanelProps, ViewOf } from './index.js';
import { rejectBuzz, spinUp, stageChime, toggleClack, typeBlip } from './sounds.js';
import { TransportScene, travel } from './TransportScene.js';
import './transport.css';

type Puzzle = ViewOf<'transport'>;
type Live = NonNullable<Puzzle['live']>;
type Send = PanelProps<'transport'>['send'];
const { approach, passage, sync } = TRANSPORT_TIMING;
const digits = ['1', '2', '3'];

export const transportSounds: ChangeSoundsOf<'transport'> = ({ before, after }) => {
  const a = before.live;
  const b = after.live;
  if (!a || !b) return;
  if (b.retry && !a.retry) rejectBuzz();
  else if (b.confirmed.length === 4 && a.confirmed.length < 4) stageChime();
  else if ((a.vacant.length && !b.vacant.length) || a.stage !== b.stage) spinUp();
  else if (
    a.confirmed.length < b.confirmed.length ||
    (!before.task?.received && after.task?.received)
  )
    toggleClack();
};

function Codes({
  stage,
  task,
  send,
  done,
}: {
  stage: 0 | 1;
  task: NonNullable<Puzzle['task']>;
  send: Send;
  done: boolean;
}) {
  const [entry, setEntry] = useState('');
  function press(key: string) {
    if (done) return;
    typeBlip();
    const next = entry + key;
    if (next.length === 3) send({ action: 'code', stage, value: next });
    setEntry(next.length === 3 ? '' : next);
  }
  useKeys(digits, press);
  return (
    <>
      {stage === 1 && (
        <div className="kt-prompt">
          <span>An {task.to.toUpperCase()}</span>
          <strong>{task.code}</strong>
          <button type="button" disabled={task.sent} onClick={() => send({ action: 'radio' })}>
            {task.sent ? 'Gefunkt ✓' : 'Funken'}
          </button>
        </div>
      )}
      {done ? (
        <span>✓ Freigabe erteilt</span>
      ) : (
        <div className="kt-prompt">
          {stage === 0 ? (
            <>
              Tippe <strong>{task.code}</strong>
            </>
          ) : (
            <span>
              Von {task.from.toUpperCase()} {task.received && <strong>{task.received}</strong>}
            </span>
          )}
          <div className="kt-keys">
            <output>{entry.padEnd(3, '_')}</output>
            {digits.map((d) => (
              <button type="button" key={d} onClick={() => press(d)}>
                {d}
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

function controls(p: Puzzle, s: Live, send: Send, now: number, solved: boolean) {
  if (solved) return 'Kern angedockt · Zum Südausgang';
  if (s.vacant.length)
    return `Warte auf Pult ${s.vacant.join(' · ').toUpperCase()} – dann geht’s los`;
  if (s.confirmed.length === 4)
    return s.stage === 2 ? 'Kern wird eingesetzt …' : 'Alle bereit · Durchfahrt frei';
  if (!p.console) return 'Übertragung aus dem Leitstand';
  const done = s.confirmed.includes(p.console);
  if (s.stage !== 2 && p.task)
    return (
      <Codes key={s.stage + p.console} stage={s.stage} task={p.task} done={done} send={send} />
    );
  if (s.elapsed < approach)
    return (
      <>
        Gleich alle zusammen andocken{' '}
        <strong>{Math.max(1, Math.ceil((approach - travel(s, now)) / 1000))}</strong>
      </>
    );
  return (
    <>
      <span>{s.retry ? 'Nochmal zusammen!' : 'Alle zusammen drücken'}</span>
      <button
        className="kt-dock"
        type="button"
        disabled={done}
        onClick={() => send({ action: 'dock' })}
      >
        {done ? 'Bereit ✓' : 'Andocken'}
      </button>
      <strong>
        {Math.ceil((s.expires === null ? sync : Math.max(0, s.expires - now)) / 1000)} s
      </strong>
    </>
  );
}

export function TransportPanel({ puzzle: p, send, solved }: PanelProps<'transport'>) {
  const s = p.live;
  const side = p.console;
  const now = useServerNow(100);
  const join = useRef(send);
  join.current = send;
  const vacant = side && s?.vacant.includes(side);
  useEffect(() => {
    if (vacant && !solved) join.current({ action: 'join' });
  }, [side, vacant, solved]);
  if (!s) return null;
  const progress = (s.stage + travel(s, now) / (approach + passage)) / 3;
  const label = ['Schott 01', 'Schott 02', 'Andockstation'][s.stage];
  return (
    <div className="kt" data-side={side} data-stage={s.stage}>
      <div className="kt-view">
        <TransportScene live={s} />
        <header>
          <div>
            <small>KT–04 · Kerntransport</small>
            <b>{label}</b>
          </div>
          <div className="kt-crew">
            {CONSOLE_IDS.map((id) => {
              const status = s.vacant.includes(id)
                ? 'frei'
                : s.confirmed.includes(id)
                  ? 'bereit'
                  : 'besetzt';
              return (
                <span
                  key={id}
                  aria-label={`Pult ${id.toUpperCase()} ${status}`}
                  data-status={status}
                  data-me={id === side}
                >
                  {id.toUpperCase()}
                </span>
              );
            })}
          </div>
        </header>
        <div className="kt-route">
          <span>
            {s.vacant.length ? 'Halt' : s.since === null ? 'Warte auf Freigabe' : 'In Fahrt'}
          </span>
          <div>
            <i style={{ width: progress * 100 + '%' }} />
          </div>
          <span>{Math.floor(progress * 100)} %</span>
        </div>
      </div>
      <div className="kt-guide" aria-live="polite">
        {side && <b>Pult {side.toUpperCase()}</b>}
        {controls(p, s, send, now, !!solved)}
      </div>
    </div>
  );
}

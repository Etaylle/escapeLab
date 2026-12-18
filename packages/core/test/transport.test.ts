import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  applyAction,
  CONSOLE_IDS,
  parseMission,
  puzzleDueAt,
  viewFor,
  type GameState,
  type PuzzleInputOf,
} from '../src/index.js';
import { lightsOut, standing, started, T0 } from './lab.js';

const file = new URL('../../../missions/kerntransport.json', import.meta.url);
const mission = parseMission(JSON.parse(readFileSync(file, 'utf8')));
const stations = {
  traeger: ['p1'],
  'traeger/b': ['p2'],
  'traeger/c': ['p3'],
  'traeger/d': ['p4'],
};
function begin() {
  const here = standing(lightsOut(started(mission)), { stations });
  return applyAction(here, { type: 'interact', playerId: 'p4', at: T0 });
}
function live(s: GameState, id = 'p1') {
  const p = viewFor(s, id).puzzle;
  if (p?.kind !== 'transport' || !p.live) throw new Error('No transport telemetry');
  return p.live;
}

function task(s: GameState, id: string) {
  const p = viewFor(s, id).puzzle;
  if (p?.kind !== 'transport' || !p.task) throw new Error('Missing private code');
  return p.task;
}
function command(s: GameState, playerId: string, input: PuzzleInputOf<'transport'>, time = 0) {
  return applyAction(s, { type: 'puzzle-input', playerId, input, at: T0 + time });
}
const tick = (s: GameState, time: number) => applyAction(s, { type: 'puzzle-tick', at: T0 + time });
const crew = CONSOLE_IDS.map((_, i) => 'p' + (i + 1));
const depart = () => crew.reduce((s, id) => command(s, id, { action: 'join' }), begin());
function openFirst() {
  const ready = crew.reduce(
    (s, id) => command(s, id, { action: 'code', stage: 0, value: task(s, id).code }),
    depart(),
  );
  expect(puzzleDueAt(ready)).toBe(T0 + 13400);
  return tick(ready, 13400);
}
describe('Kerntransport', () => {
  it('requires four separately reachable consoles and four crew members', () => {
    expect(() => parseMission({ ...mission, players: { min: 3, max: 4 } })).toThrow(
      /four distinct/,
    );
    const broken = mission.map.stations.map((spot) =>
      spot.console === 'd' ? { ...spot, console: 'c' } : spot,
    );
    expect(() => parseMission({ ...mission, map: { ...mission.map, stations: broken } })).toThrow(
      /four consoles/,
    );
  });

  it('waits for four open panels and pauses on closing even if the player is still there', () => {
    const here = begin();
    expect(live(here).vacant).toEqual(CONSOLE_IDS);
    expect(puzzleDueAt(here)).toBeNull();
    const s = depart();
    expect(live(s).since).toBe(T0);
    const held = command(s, 'p2', { action: 'leave' }, 2100);
    expect(live(held)).toMatchObject({ since: null, elapsed: 2100, vacant: ['b'] });
    expect(puzzleDueAt(held)).toBeNull();
    expect(() => command(held, 'p3', { action: 'code', stage: 0, value: '123' }, 3000)).toThrow(
      /vier Pulte/,
    );
    const back = command(held, 'p2', { action: 'join' }, 3100);
    expect(puzzleDueAt(back)).toBe(T0 + 11000);
    expect(live(tick(back, 11000)).elapsed).toBe(10000);
  });
  it('keeps four different codes private and accepts only the right one', () => {
    const s = depart();
    const codes = crew.map((id) => task(s, id).code);
    expect(new Set(codes).size).toBe(4);
    const away = standing(s, { stations: { ...stations, 'traeger/d': [] } });
    expect(viewFor(away, 'p4').puzzle).toMatchObject({ live: null, task: null });
    expect(() => command(s, 'p1', { action: 'code', stage: 0, value: task(s, 'p2').code })).toThrow(
      /Falscher Code/,
    );
    expect(() => command(s, 'p1', { action: 'dock' })).toThrow(/unterwegs/);
    expect(live(openFirst()).stage).toBe(1);
  });
  it('freezes when one operator drops and waits for the terminal to reopen', () => {
    const dropped = applyAction(depart(), {
      type: 'player-disconnected',
      playerId: 'p3',
      at: T0 + 3000,
    });
    expect(live(dropped).vacant).toEqual(['c']);
    expect(puzzleDueAt(dropped)).toBeNull();
    const back = applyAction(dropped, { type: 'player-connected', playerId: 'p3', at: T0 + 93000 });
    expect(puzzleDueAt(back)).toBeNull();
    expect(puzzleDueAt(command(back, 'p3', { action: 'join' }, 94000))).toBe(T0 + 101000);
  });
  it('relays one code per seat, then allows a fresh five-second docking attempt', () => {
    let s = openFirst();
    expect(task(s, 'p1')).toMatchObject({ received: null, from: 'd', to: 'b' });
    s = command(s, 'p4', { action: 'radio' }, 14000);
    expect(task(s, 'p1').received).toBe(task(s, 'p4').code);
    expect(task(s, 'p2').received).toBeNull();
    expect(() =>
      command(s, 'p1', { action: 'code', stage: 1, value: task(s, 'p1').code }, 14500),
    ).toThrow(/Falscher Code/);
    s = tick(s, 23400);
    for (const [i, id] of crew.entries()) {
      const value = task(s, crew[(i + 3) % 4]!).code;
      s = command(s, id, { action: 'code', stage: 1, value }, 24000);
    }
    expect(puzzleDueAt(s)).toBe(T0 + 27400);
    s = tick(s, 27400);
    expect(live(s).stage).toBe(2);
    s = tick(s, 37400);
    s = command(s, 'p1', { action: 'dock' }, 38000);
    expect(puzzleDueAt(s)).toBe(T0 + 43000);
    s = tick(s, 43000);
    expect(live(s)).toMatchObject({ confirmed: [], retry: true });
    for (const [i, id] of crew.entries()) s = command(s, id, { action: 'dock' }, 44000 + i * 1500);
    expect(puzzleDueAt(s)).toBe(T0 + 51900);
    expect(tick(s, 51900).currentPuzzleIndex).toBe(1);
  });
});

import { z } from 'zod';
import { fail } from '../errors.js';
import { shuffle, type Rng } from '../rng.js';
import type { Move, Viewer } from './module.js';

const direction = z.enum(['left', 'right']);
const round = z.number().int().min(0).max(1);
export const coolingInput = z.union([
  z.strictObject({ round, valve: z.number().int().min(1).max(3) }),
  z.strictObject({ round, radio: z.enum(['number', 'direction']) }),
  z.strictObject({ round, turn: direction }),
]);
type Input = z.infer<typeof coolingInput>;
type Direction = z.infer<typeof direction>;
export interface Cooling {
  leaks: number[];
  gauges: Direction[][];
  done: number[];
  selected: number | null;
  fault: boolean;
  sent: boolean;
}

export function startCooling(rng: Rng): Cooling {
  const bank = () => shuffle<Direction>(['left', 'right', rng() < 0.5 ? 'left' : 'right'], rng);
  return {
    leaks: shuffle([1, 2, 3], rng).slice(0, 2),
    gauges: [bank(), bank()],
    selected: null,
    done: [],
    fault: false,
    sent: false,
  };
}

// Rotate the job after the first repair. Recompute from the current crew so
// continuing after a departure never leaves a control permanently unstaffed.
function jobs(crew: string[], n: number) {
  const seat = (i: number) => crew[(i + n) % crew.length]!;
  return { scout: seat(0), meter: seat(1), wheel: crew.length > 2 ? seat(2) : seat(0) };
}

export function coolingView(s: Cooling, viewer: Viewer, crew: string[]) {
  const n = s.done.length;
  const roles = jobs(crew, n);
  const id = viewer.operating ? viewer.playerId : null;
  return {
    ...roles,
    done: s.done,
    selected: s.selected,
    fault: s.fault,
    message:
      s.sent && id !== null
        ? ((s.selected === null ? s.leaks[n] : s.gauges[n]?.[s.selected - 1]) ?? null)
        : null,
    leak: id === roles.scout ? (s.leaks[n] ?? null) : null,
    gauges: id === roles.meter ? (s.gauges[n] ?? null) : null,
    canTurn: id === roles.wheel,
  };
}
export type CoolingView = ReturnType<typeof coolingView>;

export function adjust(s: Cooling, input: Input, id: string, crew: string[]): Cooling {
  const n = s.done.length;
  if (input.round !== n) fail('Dieser Kühlkreis ist schon stabil.');
  const { scout, meter, wheel } = jobs(crew, n);
  if ('radio' in input) {
    const valid =
      s.selected === null
        ? input.radio === 'number' && id === scout
        : input.radio === 'direction' && id === meter;
    if (!valid) fail('Diese Ansage ist gerade nicht dran.');
    return { ...s, sent: true };
  }
  if ('valve' in input) {
    if (id !== meter || s.selected !== null) fail('Nur das Messpult kann die Leitung wählen.');
    return { ...s, selected: input.valve, sent: false, fault: false };
  }
  if (id !== wheel || s.selected === null) fail('Erst am Messpult die Leitung wählen.');
  const ok = s.selected === s.leaks[n] && s.gauges[n]?.[s.selected - 1] === input.turn;
  return {
    ...s,
    done: ok ? [...s.done, s.selected] : s.done,
    selected: null,
    sent: false,
    fault: !ok,
  };
}

/** The solver combines only the private screens of crew at the station. */
export function solveCooling(seats: (CoolingView | undefined)[]): Move<Input>[] {
  const call = seats.find((s) => s?.leak);
  const meter = seats.find((s) => s?.gauges);
  if (!call?.leak || !meter?.gauges) throw new Error('Missing cooling station views');
  const round = call.done.length;
  const by = (i: number) => (['operator', 'partner', 'c'] as const)[i]!;
  if (call.selected === null) {
    return [{ by: by(seats.indexOf(meter)), input: { round, valve: call.leak } }];
  }
  return [
    {
      by: by(seats.findIndex((s) => s?.canTurn)),
      input: { round, turn: meter.gauges[call.leak - 1]! },
    },
  ];
}

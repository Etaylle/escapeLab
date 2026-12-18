import { z } from 'zod';
import { fail } from '../errors.js';
import { shuffle, type Rng } from '../rng.js';
import {
  commonDefShape,
  CONSOLE_IDS,
  type ConsoleId,
  type PuzzleContext,
  type PuzzleModule,
  type Move,
} from './module.js';
import { labDocument } from './printed.js';

const defSchema = z.strictObject({
  type: z.literal('transport'),
  ...commonDefShape,
  penaltySec: z.number().int().positive().default(15),
});
type Def = z.infer<typeof defSchema>;
const inputSchema = z.discriminatedUnion('action', [
  z.strictObject({ action: z.enum(['join', 'leave', 'radio', 'dock']) }),
  z.strictObject({
    action: z.literal('code'),
    stage: z.union([z.literal(0), z.literal(1)]),
    value: z.string().regex(/^[123]{3}$/),
  }),
]);
type Input = z.infer<typeof inputSchema>;

// The approach, gate opening and passage are shared across clients. A closed
// gate can wait indefinitely. Only the docking handshakes have a deadline.
export const TRANSPORT_TIMING = { approach: 10000, passage: 3400, sync: 5000 } as const;
const { approach, passage, sync } = TRANSPORT_TIMING;
type Stage = 0 | 1 | 2;
const next: Record<ConsoleId, ConsoleId> = { a: 'b', b: 'c', c: 'd', d: 'a' };
const previous: Record<ConsoleId, ConsoleId> = { a: 'd', b: 'a', c: 'b', d: 'c' };
const by = { a: 'operator', b: 'partner', c: 'c', d: 'd' } as const;
type Codes = Record<ConsoleId, string>;

interface Journey {
  stage: Stage;
  elapsed: number;
  since: number | null;
  vacant: ConsoleId[];
  confirmed: ConsoleId[];
  retry: boolean;
  expires: number | null;
}
interface State extends Journey {
  type: 'transport';
  links: Partial<Record<ConsoleId, string>>;
  codes: [Codes, Codes];
  sent: ConsoleId[];
}
interface View {
  kind: 'transport';
  live: Journey | null;
  task: {
    code: string;
    to: ConsoleId;
    from: ConsoleId;
    sent: boolean;
    received: string | null;
  } | null;
}

function deal(rng: Rng): Codes {
  const values = shuffle(
    Array.from({ length: 27 }, (_, i) =>
      [9, 3, 1].map((n) => (Math.floor(i / n) % 3) + 1).join(''),
    ),
    rng,
  );
  const [a, b, c, d] = values as [string, string, string, string, ...string[]];
  return { a, b, c, d };
}

const cleared = (s: Journey) => s.confirmed.length === 4;
const end = (s: Journey) => approach + (cleared(s) ? passage : 0);

// Carry elapsed travel across a pause without charging the crew for time offline.
function reconcile(s: State, ctx: PuzzleContext): State {
  let links = s.links;
  for (const id of CONSOLE_IDS) {
    const player = links[id];
    if (player && (!ctx.atConsoles[id]?.includes(player) || !ctx.crew.includes(player))) {
      links = { ...links };
      delete links[id];
    }
  }
  const vacant = CONSOLE_IDS.filter((id) => !links[id]);
  const changed = vacant.join() !== s.vacant.join();
  if (vacant.length) {
    if (!changed && s.since === null && links === s.links) return s;
    const elapsed =
      s.since === null ? s.elapsed : Math.min(end(s), s.elapsed + Math.max(0, ctx.at - s.since));
    return {
      ...s,
      links,
      vacant,
      elapsed,
      since: null,
      expires: null,
      confirmed: s.expires === null ? s.confirmed : [],
    };
  }
  if (s.since === null && s.elapsed < end(s)) return { ...s, links, vacant, since: ctx.at };
  return changed || links !== s.links ? { ...s, links, vacant } : s;
}

function deadline(s: State): number | null {
  const arrival = s.since === null ? null : s.since + end(s) - s.elapsed;
  return s.expires === null ? arrival : arrival === null ? s.expires : Math.min(arrival, s.expires);
}
function tick(s: State, at: number): State {
  if (s.expires !== null && at >= s.expires)
    return { ...s, confirmed: [], expires: null, retry: true };
  if (s.since === null || at - s.since + s.elapsed < end(s)) return s;
  if (!cleared(s) || s.stage === 2) return { ...s, elapsed: end(s), since: null };
  return {
    ...s,
    stage: s.stage === 0 ? 1 : 2,
    elapsed: 0,
    since: at,
    confirmed: [],
    sent: [],
    retry: false,
  };
}

function operate(s: State, cmd: Input, side: ConsoleId, player: string, ctx: PuzzleContext): State {
  if (cmd.action === 'join') {
    if (s.links[side] === player) return s;
    if (s.links[side] || Object.values(s.links).includes(player)) fail('Pult bereits besetzt.');
    return reconcile({ ...s, links: { ...s.links, [side]: player } }, ctx);
  }
  if (cmd.action === 'leave') {
    if (s.links[side] !== player) return s;
    const links = { ...s.links };
    delete links[side];
    return reconcile({ ...s, links }, ctx);
  }
  if (s.vacant.length || s.links[side] !== player) fail('Wartet, bis alle vier Pulte offen sind.');
  if (cmd.action === 'radio') {
    if (s.stage !== 1) fail('Funk nur am zweiten Schott.');
    return s.sent.includes(side) ? s : { ...s, sent: [...s.sent, side] };
  }
  if (s.confirmed.includes(side)) return s;
  const confirmed = [...s.confirmed, side];
  if (cmd.action === 'dock') {
    if (s.stage !== 2 || s.elapsed < approach) fail('Der Kern ist noch unterwegs.');
    return reconcile(
      {
        ...s,
        confirmed,
        retry: false,
        expires: confirmed.length === 4 ? null : (s.expires ?? ctx.at + sync),
      },
      ctx,
    );
  }
  if (cmd.action !== 'code' || cmd.stage !== s.stage) fail('Dieses Schott ist nicht aktiv.');
  const source = s.stage === 0 ? side : previous[side];
  if (cmd.value !== s.codes[s.stage][source]) fail('Falscher Code. Noch einmal.');
  return reconcile({ ...s, confirmed }, ctx);
}

const plates = {
  a: 'Das Fahrpult steuert den Träger',
  b: 'Der Feldregler hält den Kern in der Schwebe',
  c: 'Der Verteiler versorgt die Schiene',
  d: 'Die Schleuse sichert den Zugang zum Reaktor',
};

export const transportModule: PuzzleModule<Def, State, Input, View> = {
  type: 'transport',
  defSchema,
  inputSchema,
  fields: [],
  consoles: 4,
  wholeCrew: false,
  usesEdgework: false,
  plate: (_, side) => plates[side],
  init: (_, rng) => ({
    type: 'transport',
    stage: 0,
    elapsed: 0,
    since: null,
    links: {},
    codes: [deal(rng), deal(rng)],
    vacant: [...CONSOLE_IDS],
    confirmed: [],
    sent: [],
    expires: null,
    retry: false,
  }),
  dueAt: (_, s) => deadline(s),
  elapse(_, s, ctx) {
    const state = reconcile(tick(s, ctx.at), ctx);
    return {
      state,
      solved: state.stage === 2 && state.elapsed >= approach + passage,
      penalty: null,
    };
  },
  resume: (_, s) => ({
    ...s,
    links: {},
    vacant: [...CONSOLE_IDS],
    since: null,
    expires: null,
    confirmed: s.expires === null ? s.confirmed : [],
  }),
  apply(_, s, input, player, ctx) {
    const side = ctx.console;
    if (!side || !ctx.atConsoles[side]?.includes(player)) fail('Eingabe nur am eigenen Pult.');
    return { state: operate(s, input, side, player, ctx), solved: false, penalty: null };
  },
  view(_, s, viewer) {
    const { stage, elapsed, since, vacant, confirmed, expires, retry } = s;
    const side = viewer.operating ? viewer.console : null;
    return {
      kind: 'transport',
      live:
        side || viewer.playerId === null
          ? { stage, elapsed, since, vacant, confirmed, expires, retry }
          : null,
      task:
        side && stage !== 2
          ? {
              code: s.codes[stage][side],
              to: next[side],
              from: previous[side],
              sent: s.sent.includes(side),
              received:
                stage === 1 && s.sent.includes(previous[side]) ? s.codes[1][previous[side]] : null,
            }
          : null,
    };
  },
  manual: () =>
    labDocument({
      plate: { name: 'Kerntransport', type: 'KT-04', year: 1989 },
      purpose: 'Vier Pulte begleiten den schwebenden Kern durch zwei Schotte bis zur Aufnahme.',
      figure: { of: 'transport', device: 'Transportstrecke mit Schotten' },
      build:
        'Die Fahrt beginnt, sobald alle vier Pulte offen sind. Vier Lampen zeigen die Freigaben.',
      operation:
        'Am ersten Schott zählt der eigene Code, am zweiten der vom Nachbarpult. Der Funk überträgt ihn auf Knopfdruck. Am Ziel haben alle vier zum Andocken gemeinsam fünf Sekunden. Ein Fehlversuch kostet keine Einsatzzeit.',
      law: [],
      log: ['12:03 Alle Pulte besetzt.', '12:04 Beide Schotte offen.', '12:05 Kern angedockt.'],
      workshop: [
        'Ein freies Pult hält den Transport an. Die Fahrt geht bei voller Besetzung weiter.',
      ],
    }),
  solve(_, views) {
    const s = views.operator.live;
    if (!s) return [];
    const moves: Move<Input>[] = [];
    if (s.vacant.length)
      return s.vacant.map((side) => ({ by: by[side], input: { action: 'join' } }));
    for (const side of CONSOLE_IDS) {
      const task = views[by[side]]?.task;
      if (s.stage === 1 && task && !task.sent)
        moves.push({ by: by[side], input: { action: 'radio' } });
      if (s.confirmed.includes(side)) continue;
      if (s.stage === 2) {
        if (s.elapsed >= approach) moves.push({ by: by[side], input: { action: 'dock' } });
      } else {
        const value = s.stage === 0 ? task?.code : task?.received;
        if (value) moves.push({ by: by[side], input: { action: 'code', stage: s.stage, value } });
      }
    }
    return moves;
  },
};

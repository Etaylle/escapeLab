import { readFileSync } from 'node:fs';
import { expect, it, vi } from 'vitest';
import { CONSOLE_IDS, moduleFor, parseMission, type PuzzleView } from '@escapelab/core';
import { Room } from '../src/room.js';
import { connect, lastView, type Member } from './blackout.js';
import { passFor } from './passes.js';
import { pressE, walkTo } from './walk.js';

const file = new URL('../../../missions/kerntransport.json', import.meta.url);
const mission = parseMission(JSON.parse(readFileSync(file, 'utf8')));

it('runs Kerntransport on the room clock and admits all four through the south hatch', () => {
  vi.useFakeTimers();
  const room = new Room('KERN', mission, undefined, 31);
  try {
    const crew = ['Anna', 'Ben', 'Cleo', 'Dan'].map((name) =>
      connect(room, room.join(name, passFor(name)).playerId, name),
    ) as [Member, Member, Member, Member];
    const [host, ...guests] = crew;
    for (const guest of guests) room.setReady(guest.playerId, true);
    room.act(host.playerId, { kind: 'start-mission' });
    for (const member of crew) room.act(member.playerId, { kind: 'intro-done' });
    pressE(room, host);

    const seat = (id: string) => {
      const member = crew.find((m) => lastView(m).puzzle?.console === id);
      if (!member) throw new Error(`No operator at ${id}`);
      return member;
    };
    const [operator, partner, c, d] = CONSOLE_IDS.map(seat) as typeof crew;
    const sender = { operator, partner, c, d };
    const seen = (member: Member): PuzzleView => {
      const puzzle = lastView(member).puzzle;
      if (!puzzle) throw new Error('Station disappeared before docking');
      return puzzle;
    };
    const def = mission.puzzles[0];
    if (!def) throw new Error('Missing carrier');
    for (let second = 0; second < 120 && lastView(host).currentPuzzleIndex === 0; second++) {
      const moves = moduleFor(def.type).solve(
        def,
        {
          operator: seen(operator),
          partner: seen(partner),
          c: seen(c),
          d: seen(d),
          reader: seen(operator),
        },
        null,
      );
      for (const move of moves) {
        if (move.by === 'everyone') throw new Error('Expected an individual command');
        room.act(sender[move.by].playerId, { kind: 'puzzle-input', input: move.input });
      }
      vi.advanceTimersByTime(1000);
    }
    expect(lastView(host).currentPuzzleIndex).toBe(1);
    for (const member of crew) {
      expect(lastView(host).phase).toBe('playing');
      walkTo(room, member, 10.5, 11.5);
    }
    for (const member of crew) expect(lastView(member).phase).toBe('won');
  } finally {
    room.dispose();
    vi.useRealTimers();
  }
});

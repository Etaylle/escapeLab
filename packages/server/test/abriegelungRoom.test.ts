import { readFileSync } from 'node:fs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { drawPools, everyDraw, parseMission, type Mission } from '@escapelab/core';
import { Room } from '../src/room.js';
import type { FinishedRun } from '../src/store/store.js';
import { connect, lastView, switchOn, work, type Member } from './blackout.js';
import { passFor } from './passes.js';
import { walkTo } from './walk.js';

/**
 * „Abriegelung" for four in a real room, played as a crew plays it — walking, E, every station
 * by its module's solver on the views at its places, the Zugangskontrolle's tokens on the room's
 * own timers — in every draw of its two Wechselplätze, and not in the file's order: the east
 * wing first, then the west, then the Technik, each card carried from its Ausgabefach to the
 * Freigabepult, the whole shift pressing there and leaving through the Schleuse.
 */

const file = new URL('../../../missions/abriegelung.json', import.meta.url);
const mission: Mission = parseMission(JSON.parse(readFileSync(file, 'utf8')));

/** The first seed that draws each pair of stations the Wechselplätze can have. */
const draws = everyDraw(mission.puzzles).map((draw) => {
  const seeds = Array.from({ length: 500 }, (_, seed) => seed + 1);
  const seed = seeds.find((s) => {
    const drawn = drawPools(mission.puzzles, s);
    return drawn['technik'] === draw['technik'] && drawn['funk'] === draw['funk'];
  });
  if (seed === undefined) {
    throw new Error(`no seed draws ${JSON.stringify(draw)}`);
  }
  return [`${draw['technik']} and ${draw['funk']}`, seed, draw] as const;
});

interface Crew {
  room: Room;
  anna: Member;
  ben: Member;
  cleo: Member;
  dan: Member;
}

/** Anna, Ben, Cleo and Dan in the Abriegelung on `seed`, the opening skipped: the lights out. */
function shift(seed: number, onRunFinished: (run: FinishedRun) => void): Crew {
  const room = new Room('ABRG', mission, onRunFinished, seed);
  const [anna, ben, cleo, dan] = ['Anna', 'Ben', 'Cleo', 'Dan'].map((name) =>
    connect(room, room.join(name, passFor(name)).playerId, name),
  ) as [Member, Member, Member, Member];
  for (const member of [ben, cleo, dan]) {
    room.setReady(member.playerId, true);
  }
  room.act(anna.playerId, { kind: 'start-mission' });
  for (const member of [anna, ben, cleo, dan]) {
    room.act(member.playerId, { kind: 'intro-done' });
  }
  if (!lastView(anna).lights.out) {
    throw new Error('the lights stayed on after all four skipped the opening');
  }
  return { room, anna, ben, cleo, dan };
}

/** `member` walks to the middle of tile (x, y). */
const walk = (room: Room, member: Member, x: number, y: number): void =>
  walkTo(room, member, x + 0.5, y + 0.5);

/** Where this run laid the manual object `id`. */
function placeOf(room: Room, id: string): { x: number; y: number } {
  const place = room.snapshot().state.places[id];
  if (place === undefined) {
    throw new Error(`the run laid no "${id}"`);
  }
  return place;
}

/** Whether the door `id` stands open on `member`'s view. */
const open = (member: Member, id: string): boolean | undefined =>
  lastView(member).map?.doors.find((door) => door.id === id)?.open;

/** `runner` takes the card up in its Ausgabefach at (x, y) and sets it into its slot. */
function carry(room: Room, runner: Member, from: [number, number], slot: [number, number]): void {
  walk(room, runner, ...from);
  switchOn(room, runner);
  walk(room, runner, ...slot);
  switchOn(room, runner);
}

/**
 * The east wing: the Signalkette with Anna at Pult A in the Labor, Ben at Pult B in the
 * Funkraum and Cleo at the Klemmbrett; or the Funkfeuer with Anna at the desk and Cleo at the
 * cabinet she unlocked with the key from the Probenlager. Dan carries the card.
 */
function ostfluegel({ room, anna, ben, cleo, dan }: Crew, drawn: string): void {
  if (drawn === 'signalkette') {
    const board = placeOf(room, 'klemmbrett');
    walk(room, cleo, board.x, board.y);
    walk(room, anna, 28, 12);
    walk(room, ben, 35, 17);
    switchOn(room, anna);
    work(room, anna, ben, cleo);
  } else {
    const cabinet = placeOf(room, 'aktenschrank');
    walk(room, cleo, 36, 1);
    switchOn(room, cleo);
    walk(room, cleo, cabinet.x, cabinet.y);
    switchOn(room, cleo);
    walk(room, anna, 29, 20);
    switchOn(room, anna);
    work(room, anna, cleo);
  }
  carry(room, dan, [37, 21], [21, 11]);
}

/** The west wing: Anna at the terminal, Ben at the token device, Cleo at the list; Dan carries. */
function westfluegel({ room, anna, ben, cleo, dan }: Crew): void {
  const list = placeOf(room, 'benutzerliste');
  walk(room, cleo, list.x, list.y);
  walk(room, anna, 2, 11);
  walk(room, ben, 9, 17);
  switchOn(room, anna);
  work(room, anna, ben, cleo);
  carry(room, dan, [1, 21], [17, 11]);
}

/**
 * The Technik: Dan on the plate that holds the Schaltzelle's door for Anna; then the
 * Sicherungskasten with Ben at the Prüfpult and Cleo at the Wartungsbuch, or the Kühlkreislauf
 * with Cleo at the locker she searched. Dan carries the card.
 */
function technik({ room, anna, ben, cleo, dan }: Crew, drawn: string): void {
  walk(room, dan, 18, 4);
  walk(room, anna, 17, 1);
  if (drawn === 'sicherung') {
    const book = placeOf(room, 'wartungsbuch');
    walk(room, cleo, book.x, book.y);
    walk(room, ben, 35, 4);
    switchOn(room, anna);
    work(room, anna, ben, cleo);
  } else {
    const locker = placeOf(room, 'spind');
    walk(room, cleo, locker.x, locker.y);
    room.act(cleo.playerId, { kind: 'open-source', manualId: 'spind' });
    switchOn(room, anna);
    work(room, anna, cleo);
  }
  carry(room, dan, [25, 1], [19, 10]);
}

/**
 * All four at the Freigabepult in the middle of the hall, Anna past the Laborkennung on the
 * Schleusentor, which the Technik's rules read from.
 */
function gather({ room, anna, ben, cleo, dan }: Crew): void {
  walk(room, anna, 19, 13);
  walk(room, anna, 19, 12);
  walk(room, ben, 18, 12);
  walk(room, cleo, 20, 12);
  walk(room, dan, 19, 10);
}

describe('Abriegelung in a room, whichever stations its wings have', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(1_700_000_000_000);
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  const played = '%s (seed %i): three wings in the crew’s order, the cards, the Schleuse';
  it.each(draws)(played, (_name, seed, draw) => {
    const reports: FinishedRun[] = [];
    const crew = shift(seed, (run) => reports.push(run));
    const { room, anna, dan } = crew;
    expect(room.snapshot().state.drawn).toEqual(draw);
    // No card before its wing is solved: its Ausgabefach is shut, and no way leads in.
    expect(open(dan, 'fach-ost')).toBe(false);
    expect(() => walk(room, dan, 37, 21)).toThrow(/no way/);
    // Nor a Freigabe without the cards: the Freigabepult names what it waits for.
    gather(crew);
    expect(() => switchOn(room, anna)).toThrow(
      'Der Station fehlt noch: KARTE WEST, KARTE NORD, KARTE OST.',
    );

    ostfluegel(crew, draw['funk'] ?? '');
    expect([open(dan, 'fach-ost'), open(dan, 'ostschott')]).toEqual([true, true]);
    expect([open(dan, 'fach-west'), open(dan, 'westschott')]).toEqual([false, false]);
    westfluegel(crew);
    expect([open(dan, 'fach-west'), open(dan, 'westschott')]).toEqual([true, true]);
    expect(open(dan, 'kuehltuer')).toBe(false);
    technik(crew, draw['technik'] ?? '');
    expect([open(dan, 'fach-nord'), open(dan, 'kuehltuer')]).toEqual([true, true]);

    expect(open(dan, 'schleusentor')).toBe(false);
    gather(crew);
    switchOn(room, anna);
    const everyone = [anna, crew.ben, crew.cleo, dan];
    for (const member of everyone) {
      room.act(member.playerId, { kind: 'puzzle-input', input: { press: true } });
    }
    expect(open(dan, 'schleusentor')).toBe(true);
    for (const member of everyone) {
      walk(room, member, 19, 20);
    }

    const view = lastView(anna);
    expect(view.phase).toBe('won');
    expect(view.puzzleCount).toBe(4);
    expect(reports).toHaveLength(1);
    const report = reports[0]?.report;
    expect(report?.drawn).toEqual(draw);
    expect(report?.stations.map((station) => station.puzzleId)).toEqual([
      draw['funk'],
      'zugang',
      draw['technik'],
      'freigabe',
    ]);
    room.dispose();
  });
});

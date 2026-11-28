import { describe, expect, it } from 'vitest';
import { checkMission } from '../src/index.js';

/**
 * Two rooms joined by a door that the solve of Eins opens, the crew starting in the west one;
 * Eins stands there, Zwei's box in the east — or, in free order, beside it in the west.
 *
 *   01234567890
 * 0 ###########
 * 1 #.1..D..2.#   spawns (1,1) and (1,2); the door (5,1)
 * 2 #.SB.#....#   the sign (2,2), the book (3,2)
 * 3 ###########
 */
function twoRooms(order: 'chain' | 'free', items: object[], zweiAt = { x: 8, y: 1 }) {
  return {
    id: 'zwei-raeume',
    title: 'Zwei Räume',
    order,
    players: { min: 2, max: 2 },
    story: { intro: 'i', win: 'w', lose: 'l' },
    timeLimitSec: 600,
    puzzles: [
      { type: 'button-sync', id: 'eins', title: 'Eins' },
      { type: 'wiring', id: 'zwei', title: 'Zwei' },
    ],
    map: {
      tiles: ['###########', '#.........#', '#....#....#', '###########'],
      spawns: [
        { x: 1, y: 1 },
        { x: 1, y: 2 },
      ],
      doors: [{ id: 'tuer', x: 5, y: 1, opensBy: { kind: 'puzzle', puzzleId: 'eins' } }],
      stations: [
        { puzzleId: 'eins', x: 2, y: 1 },
        { puzzleId: 'zwei', ...zweiAt },
      ],
      manuals: [
        {
          id: 'buch',
          kind: 'book',
          label: 'HANDBUCH',
          puzzleIds: ['zwei'],
          spots: [{ x: 3, y: 2 }],
        },
      ],
      edgeworkSign: { x: 2, y: 2 },
      items,
    },
  };
}

/** A part lying at (x, y) that the station of `requiredFor` waits for at `deliverTo`. */
const part = (x: number, y: number, requiredFor: string, deliverTo = { x: 4, y: 2 }) => ({
  id: 'karte',
  label: 'KARTE',
  x,
  y,
  deliverTo,
  requiredFor,
});

/** What validation says of a mission file: its issues, one a line; none for a sound one. */
function issuesOf(data: unknown): string {
  const checked = checkMission(data);
  return checked.ok ? '' : checked.issues.join('\n');
}

describe('a part a station waits for: the chain', () => {
  it('takes a part lying where the crew walks as its station comes up', () => {
    expect(issuesOf(twoRooms('chain', [part(4, 1, 'eins')]))).toBe('');
  });

  it('takes a part behind the door an earlier solve opens', () => {
    expect(issuesOf(twoRooms('chain', [part(8, 2, 'zwei')]))).toBe('');
  });

  it('refuses a part behind a door that only a later solve opens', () => {
    expect(issuesOf(twoRooms('chain', [part(8, 2, 'eins')]))).toContain(
      'map: nobody can carry "karte" from 8,2 to its drop-off at 4,2 once the puzzles before ' +
        'it are solved — station "eins" waits for it',
    );
  });

  it('refuses a drop-off behind a door that only a later solve opens', () => {
    expect(issuesOf(twoRooms('chain', [part(4, 1, 'eins', { x: 8, y: 2 })]))).toContain(
      'map: nobody can carry "karte" from 4,1 to its drop-off at 8,2',
    );
  });
});

describe('a part a station waits for: free order', () => {
  const west = { x: 3, y: 1 };

  it('takes a part that another station’s solve gives out, behind the door it opens', () => {
    expect(issuesOf(twoRooms('free', [part(8, 2, 'zwei')], west))).toBe('');
  });

  it('lets the station that waits stand behind that door as well: it cannot come first', () => {
    expect(issuesOf(twoRooms('free', [part(4, 1, 'zwei')]))).toBe('');
  });

  it('still needs a station that waits for nothing in reach from the start', () => {
    expect(issuesOf(twoRooms('free', []))).toContain(
      'map: nobody can reach station "zwei" with nothing solved yet, as any station may come first',
    );
  });

  it('holds a station the whole crew presses to the start too, whatever stands before it', () => {
    const lab = twoRooms('free', []);
    const puzzles = [lab.puzzles[0], { type: 'button-sync', id: 'zwei', title: 'Zwei' }];
    expect(issuesOf({ ...lab, puzzles, map: { ...lab.map, manuals: [] } })).toContain(
      'map: the whole crew cannot stand at station "zwei" together',
    );
  });

  it('refuses a part behind the door its own station opens: nothing would ever give it out', () => {
    expect(issuesOf(twoRooms('free', [part(8, 2, 'eins')], west))).toContain(
      'map: nobody can carry "karte" from 8,2 to its drop-off at 4,2 once every station that ' +
        'can be solved before it is — station "eins" waits for it',
    );
  });

  it('takes a chain of them: a part given out by a station that waited for one itself', () => {
    // Eins opens the door; Zwei, east of it, waits for a part in the west; Drei waits for one
    // that lies behind a second door, which only Zwei's solve opens.
    const lab = twoRooms('free', []);
    const puzzles = [...lab.puzzles, { type: 'button-sync', id: 'drei', title: 'Drei' }];
    const tiles = ['###########', '#.........#', '#....#..#.#', '###########'];
    const doors = [
      ...lab.map.doors,
      { id: 'fach', x: 9, y: 1, opensBy: { kind: 'puzzle', puzzleId: 'zwei' } },
    ];
    const stations = [
      { puzzleId: 'eins', x: 2, y: 1 },
      { puzzleId: 'zwei', x: 7, y: 1 },
      { puzzleId: 'drei', x: 4, y: 1 },
    ];
    const items = [
      { ...part(1, 1, 'zwei', { x: 6, y: 2 }), id: 'erste' },
      { ...part(9, 2, 'drei'), id: 'zweite' },
    ];
    const chained = { ...lab, puzzles, map: { ...lab.map, tiles, doors, stations, items } };
    expect(issuesOf(chained)).toBe('');
    const never = doors.map((door) =>
      door.id === 'fach' ? { ...door, opensBy: { kind: 'puzzle', puzzleId: 'drei' } } : door,
    );
    expect(issuesOf({ ...chained, map: { ...chained.map, doors: never } })).toContain(
      'map: nobody can carry "zweite" from 9,2 to its drop-off at 4,2',
    );
  });

  it('names a station that waits for a part and is never reached either', () => {
    const walled = twoRooms('free', [part(4, 1, 'zwei')]);
    const doors = [{ id: 'tuer', x: 5, y: 1, opensBy: { kind: 'puzzle', puzzleId: 'zwei' } }];
    expect(issuesOf({ ...walled, map: { ...walled.map, doors } })).toContain(
      'map: nobody can reach station "zwei" once every station that can be solved before it is',
    );
  });
});

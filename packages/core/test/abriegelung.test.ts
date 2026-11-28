import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  canSee,
  DIFFICULTIES,
  parseMission,
  placesOf,
  poolsOf,
  scaleMission,
  stationCount,
} from '../src/index.js';
import type { MapDef, Mission } from '../src/index.js';
import { reachability, tileKey, type Spot } from '../src/reach.js';
import { everyDraw, stationsIn } from '../src/rotation.js';

/**
 * „Abriegelung" by design: stations in any order under the clock, each wing's solve giving out a
 * Freigabekarte from its Ausgabefach, the three of them carried to the Freigabepult in the
 * middle of the hall, which the whole shift then presses — the validation proves the mission
 * can be won (mission.ts `walkFree`, `walkWaiting`), these hold what makes it this mission.
 */

const url = new URL('../../../missions/abriegelung.json', import.meta.url);
const mission: Mission = parseMission(JSON.parse(readFileSync(url, 'utf8')));
const { map } = mission;

/** How near a part's centre a hand has to be to take it up, in tiles (server room.ts). */
const ITEM_RADIUS = 0.95;

/** The middle of the tile at `spot`, as positions count. */
const centre = ({ x, y }: Spot): Spot => ({ x: x + 0.5, y: y + 0.5 });

/** Every tile anybody of a crew on every spawn can walk with `solved` done, by key. */
function walked(solved: readonly string[]): Set<string> {
  return new Set(reachability(map, map.spawns, new Set(solved)).flatMap((tiles) => [...tiles]));
}

/** The nearest a body on the tile `key` can come to the point `to`: the tile's nearest point. */
function nearest(key: string, to: Spot): number {
  const [x = 0, y = 0] = key.split(',').map(Number);
  const dx = Math.max(x - to.x, 0, to.x - (x + 1));
  const dy = Math.max(y - to.y, 0, to.y - (y + 1));
  return Math.hypot(dx, dy);
}

/** The Freigabekarten: the parts the Freigabepult waits for. */
const cards = map.items.filter((item) => item.requiredFor === 'freigabe');

/** The door of the Ausgabefach a card lies in: the one beside its tile; throws without one. */
function hatchOf(card: Spot): MapDef['doors'][number] {
  const door = map.doors.find((d) => Math.abs(d.x - card.x) + Math.abs(d.y - card.y) === 1);
  if (door === undefined) {
    throw new Error(`no door beside the card at ${card.x},${card.y}`);
  }
  return door;
}

/** What opens `door` for good: the station, or the pool, its solve is; '' for a plate alone. */
const openedBy = ({ opensBy }: MapDef['doors'][number]): string =>
  opensBy.kind === 'puzzle' ? opensBy.puzzleId : (opensBy.untilSolved ?? '');

describe('Abriegelung: the mission', () => {
  it('takes two to four in any order, under the clock, with a hatch and a day of its own', () => {
    expect(mission.players).toEqual({ min: 2, max: 4 });
    expect([mission.order, mission.daily]).toEqual(['free', true]);
    expect(mission.timeLimitSec).toBeGreaterThan(0);
    expect(map.exit).toBeDefined();
    expect(mission.stage).toBeUndefined();
  });

  it('has four stations a run: three wings, two of them taking turns, and the Freigabepult', () => {
    expect(stationCount(mission.puzzles)).toBe(4);
    expect(Object.fromEntries(poolsOf(mission.puzzles))).toEqual({
      technik: ['sicherung', 'kuehlung'],
      funk: ['signalkette', 'funkfeuer'],
    });
    const runs = everyDraw(mission.puzzles).map((draw) =>
      stationsIn(mission.puzzles, draw).map((puzzle) => puzzle.id),
    );
    expect(runs).toHaveLength(4);
    for (const run of runs) {
      expect([run[0], run.at(-1)]).toEqual(['zugang', 'freigabe']);
    }
  });

  it('starts the whole shift in the hall, the Freigabepult and the Laborkennung in reach', () => {
    const pult = map.stations.find((station) => station.puzzleId === 'freigabe');
    const sign = map.edgeworkSign;
    if (pult === undefined || sign === undefined) {
      throw new Error('the Freigabepult or the sign is missing');
    }
    for (const spawn of map.spawns) {
      const [alone = new Set<string>()] = reachability(map, [spawn], new Set());
      expect(alone.has(tileKey(sign.x, sign.y)), `${spawn.x},${spawn.y}: the sign`).toBe(true);
      expect(Math.hypot(spawn.x - pult.x, spawn.y - pult.y)).toBeLessThanOrEqual(3);
    }
  });

  it('gives every station three places at least: a third hand has one at each', () => {
    const places = mission.puzzles.map((p) => [p.id, placesOf(mission, p.id).length]);
    expect(Object.fromEntries(places)).toEqual({
      zugang: 3,
      sicherung: 4,
      kuehlung: 3,
      signalkette: 3,
      funkfeuer: 3,
      freigabe: 4,
    });
  });
});

describe('Abriegelung: the Freigabekarten', () => {
  it('are three, one from each wing, and the Freigabepult waits for every one', () => {
    expect(cards.map((card) => card.label)).toEqual(['KARTE WEST', 'KARTE NORD', 'KARTE OST']);
    expect(cards.map((card) => openedBy(hatchOf(card)))).toEqual(['zugang', 'technik', 'funk']);
    const slots = cards.map((card) => tileKey(card.deliverTo?.x ?? -1, card.deliverTo?.y ?? -1));
    expect(new Set(slots).size).toBe(3);
  });

  it.each(cards.map((card) => [card.label, card] as const))(
    '%s stays in its Ausgabefach until its wing is solved: out of every hand’s reach',
    (_label, card) => {
      const wing = openedBy(hatchOf(card));
      const others = ['zugang', 'technik', 'funk'].filter((ref) => ref !== wing);
      // Everything else solved, the fach still shut: nobody walks in, nobody reaches in.
      const outside = walked(others);
      expect(outside.has(tileKey(card.x, card.y))).toBe(false);
      const closest = Math.min(...[...outside].map((key) => nearest(key, centre(card))));
      expect(closest).toBeGreaterThan(ITEM_RADIUS);
      // Its wing solved and nothing else: somebody walks in and carries it to its slot.
      const reach = reachability(map, map.spawns, new Set([wing]));
      const slot = card.deliverTo ?? { x: -1, y: -1 };
      const carried = reach.some(
        (tiles) => tiles.has(tileKey(card.x, card.y)) && tiles.has(tileKey(slot.x, slot.y)),
      );
      expect(carried).toBe(true);
    },
  );

  it('keeps the Schleuse shut until the Freigabe: nobody stands on the hatch before', () => {
    const exit = map.exit ?? { x: -1, y: -1 };
    expect(walked(['zugang', 'technik', 'funk']).has(tileKey(exit.x, exit.y))).toBe(false);
    expect(walked(['zugang', 'technik', 'funk', 'freigabe']).has(tileKey(exit.x, exit.y))).toBe(
      true,
    );
  });
});

describe('Abriegelung: the ways', () => {
  it('opens each bulkhead to the Technik with the wing before it', () => {
    const by = Object.fromEntries(map.doors.map((door) => [door.id, openedBy(door)]));
    expect(by).toMatchObject({ westschott: 'zugang', ostschott: 'funk', schleusentor: 'freigabe' });
  });

  it('keeps the Schaltzelle shut but for its plate, until the Technik is solved', () => {
    const cell = map.stations.filter((s) => ['sicherung', 'kuehlung'].includes(s.puzzleId));
    const inside = cell.filter((s) => s.console !== 'b');
    expect(inside).toHaveLength(2);
    for (const spot of inside) {
      const [alone = new Set<string>()] = reachability(map, [map.spawns[0] ?? spot], new Set());
      expect(alone.has(tileKey(spot.x, spot.y)), `${spot.puzzleId} alone`).toBe(false);
      expect(walked([]).has(tileKey(spot.x, spot.y)), `${spot.puzzleId} with the plate`).toBe(true);
      const [after = new Set<string>()] = reachability(
        map,
        [map.spawns[0] ?? spot],
        new Set(['technik']),
      );
      expect(after.has(tileKey(spot.x, spot.y)), `${spot.puzzleId} once solved`).toBe(true);
    }
  });
});

/** How finely a patrol's legs are walked for the cone's proof, in tiles. */
const STEP = 0.05;
/** As near as the cone is blind at the drone itself (server drones.ts). */
const MIN_SPOT_DISTANCE = 0.4;

type Drone = MapDef['drones'][number];

/** Every place `drone` is at on its loop with the way it looks there, `STEP` apart. */
function patrolOf(drone: Drone): { at: Spot; facing: number }[] {
  return drone.waypoints.flatMap((from, i) => {
    const to = drone.waypoints[(i + 1) % drone.waypoints.length] ?? from;
    const length = Math.hypot(to.x - from.x, to.y - from.y);
    const facing = Math.atan2(to.y - from.y, to.x - from.x);
    return Array.from({ length: Math.ceil(length / STEP) + 1 }, (_, n) => {
      const t = Math.min(1, (n * STEP) / length);
      return {
        at: { x: from.x + 0.5 + (to.x - from.x) * t, y: from.y + 0.5 + (to.y - from.y) * t },
        facing,
      };
    });
  });
}

/** Whether `drone` sees `point` from anywhere on its loop, every door standing open. */
function seenBy(drone: Drone, point: Spot): boolean {
  const half = (drone.halfAngleDeg * Math.PI) / 180;
  return patrolOf(drone).some(({ at, facing }) => {
    const dist = Math.hypot(point.x - at.x, point.y - at.y);
    if (dist > drone.range || dist < MIN_SPOT_DISTANCE) {
      return false;
    }
    const turn = Math.abs(Math.atan2(point.y - at.y, point.x - at.x) - facing) % (Math.PI * 2);
    return Math.min(turn, Math.PI * 2 - turn) <= half && canSee(map, at, point, new Set());
  });
}

/** The corners of a tile a body stands on, pulled in by a third of a tile, and its middle. */
function standingOn({ x, y }: Spot): Spot[] {
  const inset = [0.3, 0.5, 0.7];
  return inset.flatMap((dx) => inset.map((dy) => ({ x: x + dx, y: y + dy })));
}

describe('Abriegelung: the patrols', () => {
  it('wakes the Hallenwache with the first solve, the Laborwache with the second', () => {
    expect(map.drones.map((drone) => [drone.id, drone.activeAfterSolved])).toEqual([
      ['hallenwache', 1],
      ['laborwache', 2],
    ]);
    expect(map.sabotage?.afterSolved).toBe(2);
  });

  it.each(DIFFICULTIES)(
    'never sees the Freigabepult or a slot on „%s": the hall’s middle is its blind spot',
    (difficulty) => {
      const scaled = scaleMission(mission, difficulty).map;
      const pult = scaled.stations.find((station) => station.puzzleId === 'freigabe');
      const slots = cards.flatMap((card) => (card.deliverTo === undefined ? [] : [card.deliverTo]));
      const spots = pult === undefined ? [] : [pult, ...slots];
      expect(spots).toHaveLength(4);
      for (const drone of scaled.drones) {
        for (const spot of spots) {
          const seen = standingOn(spot).filter((point) => seenBy(drone, point));
          expect(seen, `${drone.id} sees ${spot.x},${spot.y}`).toEqual([]);
        }
      }
    },
  );

  it('sees the hall’s three ways in: crossing its loop takes timing, or the camera plate', () => {
    const [hall] = map.drones;
    if (hall === undefined) {
      throw new Error('the Hallenwache is missing');
    }
    // Where each wing's way meets the loop: north, west and east of the Freigabepult.
    for (const way of [
      { x: 19, y: 8 },
      { x: 14, y: 11 },
      { x: 24, y: 11 },
    ]) {
      expect(seenBy(hall, centre(way)), `${way.x},${way.y}`).toBe(true);
    }
    expect(hall.frozenByPlate).toBe('kameraplatte');
    const plate = map.plates.find((p) => p.id === hall.frozenByPlate) ?? { x: -1, y: -1 };
    expect(standingOn(plate).filter((point) => seenBy(hall, point))).toEqual([]);
  });
});

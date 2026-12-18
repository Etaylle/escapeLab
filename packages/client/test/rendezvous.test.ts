import { describe, expect, it } from 'vitest';
import { mapPoint, routeTo } from '../src/world/render/beacon.js';
import { mapWith } from './fixtures.js';
import { TILES } from './frames.js';

const lab = mapWith({ width: 10, height: 6, tiles: TILES });
const from = { x: 2.2, y: 1.8 };
const goal = { x: 7.5, y: 2.5 };

describe('Blackout rendezvous', () => {
  it('uses the minimap in device pixels, excluding its frame', () => {
    const layout = { ox: 700, oy: 108, mw: 90, mh: 54, cell: 9 };
    expect(mapPoint(layout, 765, 127)).toEqual(goal);
    expect(mapPoint(layout, 790, 127)).toBeNull();
    expect(mapPoint(layout, 699, 127)).toBeNull();
    expect(mapPoint(layout, 765, 162)).toBeNull();
  });
  it('uses the doorway only while open, with different routes for different people', () => {
    const door = { id: 'flur', x: 5, y: 2, open: false };
    const map = { ...lab, doors: [door] };
    expect(routeTo(map, from, goal)).toEqual([]);
    expect(routeTo(map, { x: 6.5, y: 2.5 }, goal)).toEqual([goal]);
    door.open = true;
    const route = routeTo(map, from, goal);
    expect(route).toHaveLength(6);
    expect(route).toContainEqual({ x: 5.5, y: 2.5 });
    expect(route.at(-1)).toEqual(goal);
  });
  it('walks around equipment and never through walls or across the map edge', () => {
    const map = mapWith({ ...lab, decor: [{ kind: 'rack', x: 3, y: 2 }] });
    const path = routeTo(map, { x: 2.5, y: 2.5 }, goal);
    expect(path).toHaveLength(7);
    expect(path).not.toContainEqual({ x: 3.5, y: 2.5 });
    expect(routeTo(map, from, { x: 5, y: 1 })).toEqual([]);
    expect(routeTo(map, from, { x: -3, y: 3 })).toEqual([]);
    expect(routeTo(map, goal, goal)).toEqual([]);
  });
});

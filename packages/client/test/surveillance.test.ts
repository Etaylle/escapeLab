import { expect, it } from 'vitest';
import { ahead } from '../src/world/render/surveillance.js';

it('follows a bend and distinguishes the two directions of a shared rail', () => {
  const route = {
    id: 'a',
    speed: 1,
    waypoints: [
      { x: 1, y: 0 },
      { x: 1, y: 4 },
      { x: 4, y: 4 },
      { x: 1, y: 4 },
    ],
  };
  const drone = {
    x: 1,
    y: 3,
    facing: Math.PI / 2,
    range: 4,
    halfAngleDeg: 26,
    alerted: false,
    frozen: false,
  };
  expect(ahead(route, drone, 3)).toEqual([
    { x: 1, y: 4 },
    { x: 3, y: 4 },
  ]);
  expect(ahead(route, { ...drone, facing: -Math.PI / 2 }, 3)).toEqual([{ x: 1, y: 0 }]);
  expect(ahead(route, { ...drone, frozen: true }, 3)).toEqual([]);
});

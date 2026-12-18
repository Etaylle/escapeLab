import { walkable } from '@escapelab/core';
import { industrial as paint } from '../palette.js';
import { FALLBACK_COLOR, toScreen, type Frame, type MapPing, type MinimapLayout, type WorldMap } from './frame.js';

export const BEACON_MS = 10000;
type Floor = Pick<WorldMap, 'width' | 'height' | 'tiles' | 'decor' | 'doors'>;
type Point = { x: number; y: number };
type Context = CanvasRenderingContext2D;

export function mapPoint({ ox, oy, mw, mh, cell }: MinimapLayout, px: number, py: number) {
  if (px < ox || py < oy || px >= ox + mw || py >= oy + mh) return null;
  return { x: Math.floor((px - ox) / cell) + 0.5, y: Math.floor((py - oy) / cell) + 0.5 };
}

// A closed door never counts as a shortcut. Keep the original marker even
// when there is no route, so the plate holder can see which door is needed.
export function routeTo(map: Floor, from: Point, target: Point): Point[] {
  const { width, height } = map;
  const inside = (p: Point) => p.x >= 0 && p.y >= 0 && p.x < width && p.y < height;
  if (!inside(from) || !inside(target)) return [];
  const key = (p: Point) => Math.floor(p.y) * width + Math.floor(p.x);
  const start = key(from);
  const end = key(target);
  const shut = new Set(map.doors.filter(d => !d.open).map(key));
  const parent = new Int32Array(width * height).fill(-1);
  parent[start] = start;
  const queue = [start];
  for (const i of queue) {
    if (i === end) {
      const path = [];
      for (let at = end; at !== start; at = parent[at]!) {
        path.push({ x: at % width + 0.5, y: Math.floor(at / width) + 0.5 });
      }
      return path.reverse();
    }
    const x = i % width, y = Math.floor(i / width);
    for (const n of [i - 1, i + 1, i - width, i + width]) {
      if (parent[n] !== -1 || shut.has(n)) continue;
      const nx = n % width, ny = Math.floor(n / width);
      if (Math.abs(nx - x) + Math.abs(ny - y) !== 1 || !walkable(map, nx, ny)) continue;
      parent[n] = i;
      queue.push(n);
    }
  }
  return [];
}

// The floor plan is static throughout a run. Recompute only on crossing a
// tile or a door changing state, and share the result with the minimap.
const routes = new WeakMap<MapPing, { key: string; path: Point[] }>();
function signal(f: Frame) {
  const ping = f.pings.at(-1);
  if (!ping || f.missionId !== 'blackout' || f.ending || f.spectator) return null;
  const age = f.perf - ping.at;
  if (age >= BEACON_MS) return null;
  const { map, self } = f;
  const key = [Math.floor(self.x), Math.floor(self.y), ...map.doors.map(d => d.open)].join('/');
  let hit = routes.get(ping);
  if (hit?.key !== key) {
    hit = { key, path: routeTo(map, self, ping) };
    routes.set(ping, hit);
  }
  const near = (p: Point) => Math.hypot(p.x - ping.x, p.y - ping.y) < 0.95;
  const arrived = (ping.playerId !== f.youId && near(self)) ||
    [...f.others].some(([id, p]) => id !== ping.playerId && near(p));
  const color = f.players.find(p => p.id === ping.playerId)?.color ?? FALLBACK_COLOR;
  return { ping, color, arrived, path: hit.path, opacity: f.hud * Math.min(1, (BEACON_MS - age) / 800) };
}

function marker(c: Context, x: number, y: number, r: number, color: string, arrived: boolean) {
  c.save();
  c.translate(x, y);
  c.scale(r, r);
  c.strokeStyle = color;
  c.lineWidth = 0.14;
  c.fillStyle = paint.night;
  c.beginPath();
  c.moveTo(0, -1);
  c.lineTo(1, 0);
  c.lineTo(0, 1);
  c.lineTo(-1, 0);
  c.closePath();
  c.fill();
  c.stroke();
  c.strokeStyle = arrived ? paint.mint : color;
  c.lineWidth = 0.2;
  c.beginPath();
  if (arrived) {
    c.moveTo(-0.49, 0);
    c.lineTo(-0.13, 0.34);
    c.lineTo(0.48, -0.37);
  } else c.arc(0, 0, 0.19, 0, 2 * Math.PI);
  c.stroke();
  c.restore();
}

export function mapBeacon(c: Context, f: Frame, { ox, oy, cell }: MinimapLayout) {
  const s = signal(f);
  if (!s) return;
  c.save();
  c.globalAlpha = s.opacity;
  c.translate(ox, oy);
  c.scale(cell, cell);
  c.strokeStyle = s.color;
  c.lineWidth = 0.32;
  c.beginPath();
  c.moveTo(f.self.x, f.self.y);
  for (const p of s.path) c.lineTo(p.x, p.y);
  c.stroke();
  marker(c, s.ping.x, s.ping.y, Math.max(0.88, 6 * f.viewport.dpr / cell), s.color, s.arrived);
  c.restore();
}

export function worldBeacon(c: Context, f: Frame) {
  const s = signal(f);
  if (!s) return;
  const { dpr, w, h } = f.viewport;
  const scale = f.camera.scale;
  c.save();
  c.globalAlpha = s.opacity;
  // Short illuminated chevrons leave the floor, avatars and drone cones visible.
  let prev: Point = f.self;
  for (const [i, p] of s.path.entries()) {
    const angle = Math.atan2(p.y - prev.y, p.x - prev.x);
    prev = p;
    const [x, y] = toScreen(f, p.x, p.y);
    if (x < -scale || y < -scale || x > w + scale || y > h + scale) continue;
    if (i === s.path.length - 1) break;
    const pulse = f.reduced ? 0.65 : (1 + Math.cos(i * 1.15 - f.perf * 0.006)) / 2;
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.scale(scale, scale);
    c.globalAlpha *= 0.62 + pulse * 0.38;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.beginPath();
    c.moveTo(-0.09, -0.16);
    c.lineTo(0.08, 0);
    c.lineTo(-0.09, 0.16);
    c.strokeStyle = paint.night;
    c.lineWidth = 0.14;
    c.stroke();
    c.strokeStyle = s.color;
    c.lineWidth = 0.078;
    c.stroke();
    c.restore();
  }
  const [x, y] = toScreen(f, s.ping.x, s.ping.y);
  const r = Math.max(10 * dpr, scale * 0.26);
  marker(c, x, y - 0.71 * scale, r, s.color, s.arrived);
  c.restore();
}

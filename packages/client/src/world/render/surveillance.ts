import { industrial as paint } from '../palette.js';
import type { DronePosition } from '@escapelab/core';
import type { Frame, MinimapLayout, WorldMap } from './frame.js';

type Route = NonNullable<WorldMap['cameraPatrols']>[number];

/** The same rail can carry a drone both ways. Match by bearing too. */
export function ahead(route: Route, d: DronePosition, seconds: number) {
  const way = route.waypoints;
  if (d.frozen || way.length < 2) return [];
  let target = -1;
  for (let i = 0; i < way.length; i++) {
    const a = way[i]!,
      b = way[(i + 1) % way.length]!;
    const dx = b.x - a.x,
      dy = b.y - a.y,
      len = Math.hypot(dx, dy);
    if (!len || (dx * Math.cos(d.facing) + dy * Math.sin(d.facing)) / len < 0.999) continue;
    if (Math.hypot(d.x - a.x, d.y - a.y) + Math.hypot(d.x - b.x, d.y - b.y) <= len + 0.03) {
      target = (i + 1) % way.length;
      break;
    }
  }
  if (target < 0) return [];
  const out = [];
  let { x, y } = d;
  let left = seconds * route.speed;
  for (let n = 0; n < way.length && left > 0; n++) {
    const to = way[(target + n) % way.length]!;
    const dx = to.x - x,
      dy = to.y - y,
      len = Math.hypot(dx, dy);
    if (!len) continue;
    const k = Math.min(1, left / len);
    x += dx * k;
    y += dy * k;
    left -= len;
    out.push({ x, y });
  }
  return out;
}

/** A spotter sees the current sightline and the next three seconds of travel. */
export function surveillance(
  c: CanvasRenderingContext2D,
  f: Frame,
  { ox, oy, mw, cell }: MinimapLayout,
) {
  c.save();
  c.translate(ox, oy);
  c.scale(cell, cell);
  for (const route of f.map.cameraPatrols ?? []) {
    const d = f.drones[route.id];
    if (!d) continue;
    const eye = f.light.eyes.get(route.id);
    if (!d.frozen && eye) {
      c.save();
      c.clip(eye.clip);
      c.beginPath();
      c.moveTo(d.x, d.y);
      const angle = (d.halfAngleDeg * Math.PI) / 180;
      c.arc(d.x, d.y, d.range, d.facing - angle, d.facing + angle);
      c.closePath();
      c.fillStyle = paint.ember + 'ae';
      c.fill();
      c.restore();
    }
    if (d.frozen) {
      c.strokeStyle = paint.neon;
      c.lineWidth = 0.25;
      c.beginPath();
      c.arc(d.x, d.y, 0.92, 0, Math.PI * 2);
      c.stroke();
    }
    const path = ahead(route, d, 3);
    if (!path.length) continue;
    c.save();
    c.strokeStyle = paint.lamp;
    c.lineWidth = 0.25;
    c.setLineDash([0.38, 0.23]);
    c.beginPath();
    c.moveTo(d.x, d.y);
    for (const p of path) c.lineTo(p.x, p.y);
    c.stroke();
    c.restore();
    const last = path.at(-1)!;
    c.strokeStyle = paint.lamp;
    c.lineWidth = 0.18;
    c.beginPath();
    c.arc(last.x, last.y, 0.44, 0, Math.PI * 2);
    c.stroke();
  }
  c.restore();
  const dp = f.viewport.dpr;
  c.save();
  c.fillStyle = paint.mint;
  c.textAlign = 'right';
  c.textBaseline = 'top';
  c.font = 'bold ' + Math.min(14 * dp, mw / 16) + 'px monospace';
  c.fillText('KAMERA  •  +3 s', ox + mw, oy + dp);
  c.textAlign = 'left';
  c.fillText('TIPP → PING', ox + dp, oy + dp);
  c.restore();
}

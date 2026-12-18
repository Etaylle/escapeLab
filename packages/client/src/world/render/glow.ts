import { animTime, propSeed } from '../anim.js';
import { dressedFor } from '../artKit.js';
import { bakeBox } from '../baked.js';
import { decorGlows, decorVariant, drawDecorGlow } from '../decor.js';
import { strengthAt } from '../gl/pack.js';
import { AMBER, lift, rgba } from '../palette.js';
import {
  glowSources,
  lightShown,
  powerAt,
  pulseSources,
  type LightSource,
} from '../sources.js';
import { drawWallPropGlow, glows } from '../wallProps.js';
import * as atmosphere from './atmosphere.js';
import { layBake } from './bakes.js';
import { clipNeeded, clipOf, shutKey } from './clips.js';
import { inTiles, profiled, toScreen, type Frame } from './frame.js';
import { glowsWithLight, onLayer } from './light.js';
import { fillPool, poolStops, steadyOf, steadyPart } from './pools.js';
import { drawRadial } from './radial.js';

/**
 * What glows and moves in the lab — the glowing marks on the walls and the
 * furniture, the beacon's beams, the particles — drawn as the world's light
 * takes its way (light.ts `onLayer`). On the WebGL light layer `under` draws
 * it before the light, so that the layer's light map shades it like
 * everything else; the layer lights the coloured lights of sources.ts
 * itself, glow, shadows and bloom. On the Canvas pass `draw` lays it over
 * the darkness after the light pass, which draws the emergency lamps — and,
 * in the dark, the coloured lights' glow that holds still (pools.ts) — and
 * the other coloured lights' glow under it. Tile space.
 */
export function under(ctx: CanvasRenderingContext2D, frame: Frame): void {
  if (onLayer(ctx, frame)) {
    drawGlowing(ctx, frame, null);
  }
}

/** Over the Canvas pass's darkness: the coloured lights' glow, then what glows and moves. */
export function draw(ctx: CanvasRenderingContext2D, frame: Frame): void {
  if (!onLayer(ctx, frame)) {
    const steady = !glowsWithLight(ctx, frame);
    drawGlowing(ctx, frame, { sources: glowSources(frame), steady });
  }
}

/** The coloured lights whose glow the glow pass lays, and whether it lays the steady ones too. */
interface Pools {
  sources: readonly LightSource[];
  /** false where the light pass laid the steady ones already (light.ts `glowsWithLight`) */
  steady: boolean;
}

/**
 * The glow of `pools` where given — each where its light can see: the faint
 * screens and racks baked together for the doors as they stand, unless the
 * light pass laid them; the pulsing core, the beacon and a screen striking up
 * each baked once at full strength and laid on at the strength of the moment
 * — then the beacon's beams, the glowing marks and the particles.
 */
function drawGlowing(ctx: CanvasRenderingContext2D, frame: Frame, pools: Pools | null): void {
  ctx.save();
  inTiles(ctx, frame);
  ctx.globalCompositeOperation = 'lighter';
  if (pools !== null) {
    drawPools(ctx, frame, pools);
  }
  drawBeacon(ctx, frame);
  drawPulseCores(ctx, frame);
  ctx.globalCompositeOperation = 'source-over';
  drawEmissive(ctx, frame);
  profiled(frame.kit, 'atmosphere', ctx, () => atmosphere.draw(ctx, frame));
  ctx.restore();
}

/** A light's glow at full strength where it can see, from its bake for the doors as they stand. */
function layLive(ctx: CanvasRenderingContext2D, frame: Frame, source: LightSource, shut: string) {
  const of = `${source.x},${source.y},${source.reach},${source.colour.join(',')},${shut}`;
  const box = bakeBox(frame.map, [], [{ x: source.x, y: source.y, r: source.reach }]);
  layBake(ctx, frame, { name: `pool:${source.x},${source.y}`, of, box }, (g) => {
    g.clip(clipOf(frame, source, shut));
    fillPool(g, { ...source, strength: 1 }, 1);
  });
}

/** The lights' glow: the steady ones in one go where the pass lays them, the rest each as now. */
function drawPools(ctx: CanvasRenderingContext2D, frame: Frame, pools: Pools): void {
  const shut = shutKey(frame);
  const steady = steadyOf(pools.sources);
  if (pools.steady) {
    // The steady faint lights, from one bake for them all and the doors as they stand.
    const part = steadyPart(frame, steady, shut);
    layBake(ctx, frame, part.bake, part.draw);
  }
  for (const source of pools.sources.filter((s) => !steady.includes(s))) {
    ctx.globalAlpha = strengthAt(source, frame.time * 1000);
    if (source.moving === true) {
      layMoving(ctx, frame, source, shut);
    } else {
      layLive(ctx, frame, source, shut);
    }
  }
  ctx.globalAlpha = 1;
}

/**
 * A moving light's glow where it stands this frame, from one radial sprite of its reach and
 * colour at whole pixels (radial.ts), under the clip of what it sees from there (clips.ts, kept
 * a spot) where a wall or a shut door lies within its reach: no bake for each spot it passes,
 * and no light through a wall or a shut door.
 */
function layMoving(
  ctx: CanvasRenderingContext2D,
  frame: Frame,
  source: LightSource,
  shut: string,
): void {
  const [sx, sy] = toScreen(frame, source.x, source.y);
  const reach = source.reach * frame.camera.scale;
  ctx.save();
  if (clipNeeded(frame, source, shut)) {
    inTiles(ctx, frame);
    ctx.clip(clipOf(frame, source, shut));
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  drawRadial(ctx, frame.kit.radials, poolStops(source.colour), [sx, sy, reach], frame);
  ctx.restore();
}

/** One turn of the beacon over the hatch, s: its two beams sweep slower than anybody walks. */
const BEACON_TURN = 4;
/** How bright a beam starts at the beacon: amber that never outshines the open hatch. */
export const BEAM_ALPHA = 0.28;

/** The beacon's two amber beams sweeping round the open hatch while the crew runs for it. */
function drawBeacon(ctx: CanvasRenderingContext2D, frame: Frame): void {
  const exit = frame.map.exit;
  if (exit === null || !exit.open || frame.escapeSince === null || frame.red <= 0) {
    return;
  }
  const x = exit.x + 0.88;
  const y = exit.y + 0.12;
  const turn = frame.reduced ? 0 : (animTime(frame.time) / BEACON_TURN) * Math.PI * 2;
  for (const side of [0, Math.PI]) {
    const a = turn + side;
    const beam = ctx.createRadialGradient(x, y, 0, x, y, 2.2);
    beam.addColorStop(0, rgba(AMBER, BEAM_ALPHA));
    beam.addColorStop(1, rgba(AMBER, 0));
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.arc(x, y, 2.2, a - 0.22, a + 0.22);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = rgba(lift(AMBER, 0.4), 0.95);
  ctx.beginPath();
  ctx.arc(x, y, 0.06, 0, Math.PI * 2);
  ctx.fill();
}

/** How large and bright the start pulse's core shows over its glow, tiles. */
const PULSE_CORE = { r: 0.09, alpha: 0.9 } as const;

/** The bright core of every start pulse running in a duct, where its glow shows (sources.ts). */
function drawPulseCores(ctx: CanvasRenderingContext2D, frame: Frame): void {
  for (const source of pulseSources(frame)) {
    ctx.fillStyle = rgba(lift(AMBER, 0.5), PULSE_CORE.alpha);
    ctx.beginPath();
    ctx.arc(source.x, source.y, PULSE_CORE.r, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** Whether the tile (x, y) lies in the camera's view, a tile's margin kept. */
function inView(frame: Frame, x: number, y: number): boolean {
  const { camera, viewport } = frame;
  const halfW = viewport.w / 2 / camera.scale + 1;
  const halfH = viewport.h / 2 / camera.scale + 1;
  return Math.abs(x + 0.5 - camera.x) <= halfW && Math.abs(y + 0.5 - camera.y) <= halfH;
}

/**
 * What glows on the walls and the furniture in view, where the world shows it: each thing's
 * tube and LEDs out of step with the others' (its seed, from its tile), a lab's screens
 * showing an oscilloscope's trace.
 */
function drawEmissive(ctx: CanvasRenderingContext2D, frame: Frame): void {
  const { dressing } = dressedFor(frame.kit.art, frame.map, frame.missionId);
  const t = animTime(frame.time);
  const base = { t, now: frame.now, reduced: frame.reduced, lit: true };
  for (const prop of dressing.props) {
    if (!glows(prop.kind) || !inView(frame, prop.x, prop.y)) continue;
    if (!lightShown(frame, prop.x, prop.y + 1)) continue;
    const on = powerAt(frame, prop.x, prop.y + 1, prop.room);
    const below = (prop.y + 1) * dressing.width + prop.x;
    const scope = dressing.kinds[below] === 'lab';
    const seed = propSeed(prop.x, prop.y);
    ctx.save();
    ctx.translate(prop.x, prop.y);
    drawWallPropGlow(ctx, prop.kind, prop.variant, { ...base, on, seed, scope });
    ctx.restore();
  }
  for (const piece of frame.map.decor) {
    if (frame.missionId === 'blackout' && (piece.kind === 'core' || piece.kind === 'rack')) continue;
    const variant = decorVariant(piece);
    if (!decorGlows(piece.kind, variant) || !inView(frame, piece.x, piece.y)) continue;
    if (!lightShown(frame, piece.x, piece.y)) continue;
    const room = dressing.rooms[piece.y * dressing.width + piece.x] ?? null;
    const on = powerAt(frame, piece.x, piece.y, room);
    const seed = propSeed(piece.x, piece.y);
    ctx.save();
    ctx.translate(piece.x + 0.5, piece.y + 0.5);
    drawDecorGlow(ctx, piece.kind, variant, { ...base, on, seed });
    ctx.restore();
  }
}

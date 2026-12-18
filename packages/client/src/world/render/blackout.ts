import { atlasLevel, sprite } from '../atlas.js';
import { decorVariant } from '../decor.js';
import { industrial as paint } from '../palette.js';
import type { Frame } from './frame.js';
import type { TileRange } from '../tileCache.js';
import { powerAt } from '../sources.js';
import { blue, brass, clamp, core, cyan, noise, steel } from './steel.js';

// Bounds follow the actual floor of Trakt C. Artwork uses 100 units per tile.
// All large moving parts are recessed under glass or mounted on solid decor.
type Context = CanvasRenderingContext2D;
type Studio = ReturnType<typeof steel>;
type Zone = [string, number, number, number, number, string, string];
const zones: Zone[] = [
  ['ARCHIV', 1, 1, 9, 7, paint.archive, paint.gold],
  ['SERVERRAUM', 11, 1, 11, 7, paint.indigo, blue],
  ['FLUR', 1, 9, 29, 4, paint.rim, cyan],
  ['FLUR', 23, 4, 12, 4, paint.slate, cyan],
  ['FLUR', 31, 8, 4, 5, paint.slate, cyan],
  ['MASCHINENRAUM', 1, 14, 9, 7, paint.mahogany, paint.ember],
  ['LABOR', 11, 14, 9, 7, paint.silo, paint.mint],
  ['LABOR', 21, 14, 4, 7, paint.slate, blue],
  ['REAKTOR', 26, 14, 9, 7, paint.rim, brass],
];
const tau = 2 * Math.PI;

// Composite the static deck once. Its alpha keeps the tile texture, shadows,
// signs of wear and existing furniture visible underneath the local lighting.
function bake(zone: Zone, art: Frame['kit']['art']) {
  const key = zone.join('/');
  const prior = art.decks.get(key);
  if (prior) return prior;
  const [name, x, , w, h, tint, ink] = zone;
  const el = art.atlas.make(w * 72, h * 72);
  const c = el.getContext('2d')!;
  c.scale(0.72, 0.72);
  const s = steel(c),
    { box, grad, metal, glow, line, screw, grate, hatch, disc, label } = s;
  const W = w * 100,
    H = h * 100;
  box(0, 0, W, H, tint + 'cb');
  for (let i = 0; i < w; i++)
    for (let j = 0; j < h; j++) {
      const X = i * 100,
        Y = j * 100;
      box(
        X + 1,
        Y + 1,
        98,
        98,
        metal(Y, 100, paint.silver + '1f', paint.night + '21', paint.night + '38'),
      );
      line([X + 1, Y + 99, X + 99, Y + 99, X + 99, Y + 1], paint.night + '75', 1.8);
      box(X + 4, Y + 3, 91, 1, paint.spark + '33');
      for (const a of [7, 93]) disc(X + a, Y + 7, 1.8, paint.night + '85');
    }
  for (const i of [0, 1]) {
    const X = i * W,
      Y = i * H,
      dir = i ? -1 : 1;
    box(0, Y, W, dir * 95, metal(Y, dir * 95, paint.night + 'b5', paint.panel + '00'));
    box(X, 0, dir * 78, H, grad(X, 0, X + dir * 78, 0, paint.night + 'bc', paint.panel + '00'));
  }
  for (let i = 0; i < w; i++) {
    const X = i * 100;
    box(X + 1, 0, 98, 15, metal(0, 15, paint.night, paint.steel, paint.rim));
    screw(X + 8, 7);
    if (i % 3 === 1) grate(X + 20, 0, 62, 12);
  }
  if (name === 'ARCHIV') {
    for (const Y of [100, 400])
      for (const X of [100, 500]) {
        box(X - 7, Y - 20, 214, 129, paint.night + 'b0', 9);
        box(X, Y - 24, 200, 119, metal(Y - 24, 119, paint.bronze, paint.archive, paint.panel), 7);
        for (let row = 0; row < 3; row++) {
          const yy = Y - 13 + row * 34;
          box(X + 6, yy, 188, 30, paint.panel);
          for (let j = 0; j < 20; j++) {
            const seed = X + Y * 2 + j * 13 + row * 87;
            const a = X + 10 + j * 9,
              b = yy + noise(seed) * 7;
            box(
              a,
              b,
              8,
              yy + 29 - b,
              [paint.copper, paint.tan, paint.steel, paint.leather, paint.bronze][
                Math.floor(noise(seed + 2) * 5)
              ]!,
            );
            box(a + 1, b + 4, 6, 3, paint.gold + 'a8');
            box(a + 1, yy + 23, 6, 1, paint.gold);
          }
          box(X + 4, yy + 29, 192, 3, paint.bronze);
        }
        for (const a of [X + 6, X + 98, X + 188]) box(a, Y - 17, 6, 110, paint.ash);
        box(X + 54, Y + 75, 92, 19, paint.archive, 3);
        label(
          X + 100,
          Y + 85,
          Y === 100 ? (X === 100 ? 'A · 01' : 'A · 02') : X === 100 ? 'B · 01' : 'B · 02',
          14,
          paint.bulb,
        );
      }
    // Brass rails and a compass rose at the crossing of the aisles.
    for (const i of [-1, 1]) {
      line([450 + 126 * i, 0, 450 + 126 * i, 598], paint.gold + '61', 3);
      line([0, 300 + 83 * i, W, 300 + 83 * i], paint.gold + '61', 3);
    }
    for (const r of [62, 72, 100]) disc(450, 300, r, paint.bulb + '70', 3);
    for (let i = 0; i < 32; i++) {
      s.xy(450, 300);
      c.rotate((i * tau) / 32);
      box(-2, -95, 4, i % 4 ? 7 : 16, paint.gold + '80');
      if (i % 8 === 0) line([-10, -25, 0, -59, 10, -25], paint.gold + '80', 5);
      c.restore();
    }
  } else if (name === 'SERVERRAUM') {
    for (const X of [100, 700])
      for (const Y of [100, 500]) {
        for (let i = 0; i < 3; i++) rack(s, X + i * 100, Y);
        for (let j = 0; j < 4; j++) {
          const xx = X + 42 + j * 13,
            d = Y === 100 ? 1 : -1;
          const yy = Y + (d > 0 ? 100 : 0);
          const p = [xx, yy, xx, yy + 27 * d, xx + 46 * d, yy + 73 * d, xx + 46 * d, 350];
          line(p, paint.night, 11);
          line(p, j % 2 ? paint.fibre : paint.steel, 5);
        }
      }
  } else if (name === 'MASCHINENRAUM') {
    for (let j = 0; j < 4; j++) {
      const X = 651 + j * 48;
      const path = [X, 0, X, 118 + j * 22, 530 + j * 36, 232 + j * 22, 530 + j * 36, 439];
      line(path, paint.night, 32);
      line(path, paint.copper, 24);
      line(path, paint.tan, 10);
      line(path, paint.gold, 3);
    }
    for (const X of [251, 602]) {
      disc(X, 405, 141, paint.night);
      disc(X, 405, 132, paint.copper, 8);
      disc(X, 405, 118, paint.ash, 8);
      for (let i = 0; i < 16; i++)
        screw(X + 128 * Math.sin((i * tau) / 16), 405 + 128 * Math.cos((i * tau) / 16));
      hatch(X - 74, 552, 148, 15);
    }
  } else if (name === 'LABOR' && x === 11) {
    for (const X of [106, 512]) {
      box(X, 13, 185, 84, metal(13, 84, paint.silver, paint.steel, paint.deck), 10);
      box(X + 6, 21, 173, 66, paint.indigo, 8);
      for (let j = 0; j < 4; j++) {
        const a = X + 18 + j * 41;
        box(
          a,
          27,
          34,
          52,
          grad(a, 0, a + 34, 0, paint.glass, paint.specimen, paint.glass, paint.silo),
          8,
        );
        box(a + 6, 38, 19, 32, j === 1 ? paint.rack : paint.turquoise, 6);
        box(a + 8, 30, 3, 36, paint.snow + 'ab');
        box(a - 1, 24, 36, 7, paint.glass);
      }
    }
    for (const X of [327, 657]) {
      const Y = X === 327 ? 211 : 369;
      disc(X, Y, 107, paint.panel);
      disc(X, Y, 103, paint.silver, 5);
      disc(X, Y, 95, paint.glass, 7);
      for (let j = 0; j < 8; j++)
        screw(X + 98 * Math.cos((j * tau) / 8), Y + 98 * Math.sin((j * tau) / 8));
    }
  } else if (name === 'REAKTOR') {
    for (const p of tubes) {
      line(p, paint.night, 32);
      line(p, paint.steel, 24);
      line(p, paint.slate, 18);
    }
    for (const X of [132, 648])
      for (let i = 0; i < 3; i++) {
        const a = X + i * 33;
        box(a - 2, 10, 35, 111, paint.night, 9);
        box(
          a,
          14,
          29,
          100,
          grad(a, 0, a + 29, 0, paint.slate, paint.nickel, paint.deck, paint.panel),
          10,
        );
        box(a, 38, 29, 11, i === 1 ? paint.bronze : paint.glass);
        box(a - 1, 88, 31, 9, paint.rim);
      }
    hatch(308, 345, 284, 14);
  } else {
    const vertical = w <= 4;
    for (const i of [-1, 1]) {
      const a = 200 + 127 * i;
      const p = vertical ? [a, 0, a, H] : [0, a, W, a];
      line(p, paint.panel, 21);
      line(p, paint.steel, 13);
      line(p, paint.panel, 7);
      for (let n = 0; n < (vertical ? h : w); n++) {
        const b = n * 100;
        if (vertical) box(a - 12, b + 14, 24, 7, paint.edge);
        else box(b + 14, a - 12, 7, 24, paint.edge);
      }
    }
    if (w > 12) {
      for (const X of [285, 921, 1675, 2310]) {
        for (const Y of [89, 287]) grate(X, Y, 122, 23);
      }
      for (const X of [484, 1825]) hatch(X, 353, 132, 22);
    } else {
      const count = vertical ? 1 : 3;
      for (let i = 0; i < count; i++) {
        const X = vertical ? 200 : 200 + i * 400,
          Y = vertical ? H / 2 : 200;
        disc(X, Y, 113, paint.panel);
        disc(X, Y, 107, paint.edge, 6);
        disc(X, Y, 91, paint.slate, 9);
      }
    }
  }
  for (let X = 110; X < W; X += 330) glow(X, 30, 175, ink, 0.12, 1.5);
  art.decks.set(key, el);
  return el;
}

function rack(s: Studio, X: number, Y: number) {
  const { box, metal, disc, grate } = s;
  box(X, Y - 34, 99, 137, paint.panel, 6);
  box(
    X + 3,
    Y - 31,
    93,
    127,
    metal(Y - 31, 127, paint.edge, paint.slate, paint.rack, paint.panel),
    6,
  );
  for (let j = 0; j < 5; j++) {
    const y = Y - 25 + 23 * j;
    box(X + 9, y, 81, 20, paint.panel, 2);
    grate(X + 15, y + 4, 38, 10);
    for (let n = 0; n < 3; n++) disc(X + 63 + n * 9, y + 10, 2.4, paint.glass);
  }
}
const tubes = [
  [62, 197, 208, 197, 268, 137, 449, 137],
  [93, 508, 93, 410, 264, 410, 450, 190],
  [776, 508, 776, 403, 661, 403, 450, 190],
];

function impeller(
  c: Context,
  s: Studio,
  X: number,
  Y: number,
  r: number,
  t: number,
  ink: string,
  on: number,
) {
  const { xy, disc, box, glow, metal } = s;
  xy(X, Y, r / 100);
  glow(0, 0, 119, ink, 0.42 * on);
  xy(0, 0);
  c.rotate(t);
  for (let i = 0; i < 12; i++) {
    c.rotate(tau / 12);
    c.fillStyle = metal(-87, 93, paint.edge, paint.silo, paint.panel);
    c.beginPath();
    c.moveTo(-2, 0);
    c.quadraticCurveTo(-40, -31, -36, -78);
    c.lineTo(-2, -88);
    c.lineTo(14, -20);
    c.fill();
    box(-24, -77, 14, 5, on ? ink : paint.edge);
  }
  c.restore();
  disc(0, 0, 36, paint.panel);
  disc(0, 0, 30, paint.edge, 5);
  disc(0, 0, 20, on ? ink : paint.steel);
  for (let i = -3; i <= 3; i++) {
    const y = i * 24,
      half = Math.sqrt(92 ** 2 - y * y);
    box(-half, y, half * 2, 7, paint.night + 'd6');
    box(-half, y, half * 2, 1.5, paint.nickel);
  }
  disc(-16, -35, 65, paint.specimen + '13', 0, 33);
  c.restore();
}

function equipment(
  c: Context,
  s: Studio,
  z: Zone,
  t: number,
  on: number,
  age: number,
  escape: number,
  step: number,
) {
  const [name, x, , w, h, , ink] = z;
  const { xy, box, line, disc, glow, lamp, label, metal } = s;
  const W = w * 100,
    H = h * 100;
  // Packets move along the conduit when a room comes back on.
  function current(p: number[], color: string, lit: number) {
    line(p, lit ? color + '77' : paint.deck, 5);
    if (!lit) return;
    c.save();
    c.globalAlpha *= lit;
    c.setLineDash([35, 229]);
    c.lineDashOffset = -t * 183;
    line(p, color, 7);
    c.restore();
  }
  if (name === 'ARCHIV') {
    for (const Y of [100, 400])
      for (const X of [100, 500]) {
        const a = clamp(on * (age * 2 - X / 450 - Y / 800));
        if (a) {
          lamp(X + 100, Y - 17, 148, ink, a);
          glow(X + 100, Y + 72, 206, ink, 0.12 * a, 1.15);
        }
      }
  } else if (name === 'SERVERRAUM') {
    for (const Y of [100, 500])
      for (const X of [100, 700]) {
        for (let i = 0; i < 3; i++) {
          const a = X + i * 100;
          const live = clamp((age - i * 0.18 - Y / 910 - X / 700) * 3) * on;
          if (!live) continue;
          glow(a + 50, Y + 28, 126, ink, 0.19 * live, 1.7);
          for (let j = 0; j < 5; j++)
            for (let k = 0; k < 3; k++) {
              const bit = noise(j * 15 + a + Y + k * 64 + Math.floor(t * 4));
              box(
                a + 60 + k * 9,
                Y - 18 + j * 23,
                6,
                6,
                bit < 0.28 ? paint.rack : k === 2 ? cyan : blue,
              );
            }
          lamp(a + 50, Y + 92, 63, ink, live);
        }
        current([X + 18, 350, X + 282, 350], cyan, on);
      }
  } else if (name === 'MASCHINENRAUM') {
    for (const X of [251, 602]) {
      impeller(c, s, X, 405, 119, t * (X === 251 ? 1 : -1) * on * 2.7, ink, on);
      if (on) {
        glow(X, 404, 217, ink, 0.25 * on);
        lamp(X, 276, 96, brass);
        for (let i = 0; i < 15; i++) {
          const u = (noise(i) + t * 0.34) % 1;
          glow(
            X - 89 + 31 * Math.sin(i + u * 5),
            391 - u * 167,
            14 + 46 * u,
            paint.snow,
            0.12 * (1 - u) * on,
          );
        }
      }
    }
    current([51, 160, 119, 160, 264, 305], ink, on);
  } else if (name === 'LABOR' && x === 11) {
    for (const X of [327, 657]) {
      const Y = X === 327 ? 211 : 369;
      xy(X, Y);
      glow(0, 0, 151, ink, 0.35 * on);
      disc(0, 0, 83, metal(-82, 164, paint.rack, paint.panel, paint.rack));
      xy(0, 0);
      c.rotate(t * on * 1.1);
      for (let i = 0; i < 10; i++) {
        c.rotate(tau / 10);
        box(-12, -79, 24, 46, paint.panel, 9);
        box(-8, -76, 16, 36, on ? (i === 4 ? paint.scarlet : ink) : paint.steel, 7);
        box(-9, -47, 18, 6, paint.silver);
      }
      c.restore();
      disc(0, 0, 34, paint.night);
      disc(0, 0, 26, paint.nickel, 4);
      disc(0, 0, 15, on ? blue : paint.steel);
      disc(-7, -44, 59, paint.snow + '22', 0, 24);
      c.restore();
    }
    for (const a of [106, 512]) {
      if (on) {
        lamp(a + 92, 93, 145, ink);
        for (let i = 0; i < 4; i++) {
          const X = a + 33 + 41 * i;
          glow(X, 56, 35, ink, 0.45, 1.6);
          for (let j = 0; j < 5; j++)
            disc(X + 6 * Math.cos(j + t), 69 - ((j * 7 + t * 16) % 30), 2, paint.spark);
        }
      }
    }
  } else if (name === 'REAKTOR') {
    for (const [i, p] of tubes.entries()) {
      const X = p[0]!,
        Y = p[1]!,
        color = escape ? cyan : brass;
      current(p, color, escape || on * 0.5);
      disc(X, Y, 48, paint.panel);
      disc(X, Y, 41, paint.steel, 5);
      xy(X, Y);
      for (let j = 0; j < 6; j++) {
        c.rotate(tau / 6);
        box(-4, -30, 8, 31, color);
      }
      disc(0, 0, 31, color, 7);
      disc(0, 0, 13, paint.slate);
      disc(0, 0, 7, paint.silver);
      c.restore();
      const b = Y + (i === 0 ? -68 : 68);
      box(X - 27, b - 17, 54, 34, paint.panel, 6);
      label(X, b + 1, '0' + (i + 1), 26, color);
    }
    xy(450, 154, 0.91);
    core(c, t, escape, t * (0.12 + on * 0.16 + escape * 0.72));
    c.restore();
    if (escape > 0 && escape < 1) {
      c.save();
      c.globalAlpha *= Math.sin(escape * Math.PI);
      disc(450, 154, 60 + 560 * escape, paint.spark, 8, 40 + 480 * escape);
      c.restore();
    }
  } else {
    const vertical = w <= 4;
    if (w > 12) {
      for (const X of [285, 921, 1675, 2310]) {
        for (const Y of [122, 279]) if (on) lamp(X + 60, Y, 85, ink);
      }
      for (let i = 0; i < 6; i++) {
        const X = 1255 + i * 58;
        box(X, 165, 51, 70, paint.panel + '95', 7);
        const a = i < step;
        label(X + 26, 194, '0' + (i + 1), 24, a ? cyan : paint.nickel);
        box(X + 9, 216, 33, 5, a ? cyan : i === step ? brass : paint.steel);
        if (a) glow(X + 25, 217, 62, cyan, 0.42);
      }
    } else {
      for (let i = 0; i < (vertical ? 1 : 3); i++) {
        impeller(
          c,
          s,
          vertical ? 200 : 200 + i * 400,
          vertical ? H / 2 : 200,
          95,
          t * on * 1.5,
          ink,
          on,
        );
      }
    }
    for (const i of [-1, 1]) {
      const a = 200 + 127 * i;
      current(
        vertical ? [a, 0, a, H] : i === 1 ? [0, a, W, a] : [W, a, 0, a],
        escape ? cyan : ink,
        on,
      );
    }
  }
  if (!on) return;
  for (let a = 136; a < W; a += 330) {
    lamp(a, 17, 82, ink, on);
    glow(a, 24, 219, ink, 0.18 * on);
  }
}

// Recessed chevrons at each decision point. Both routes remain viable.
// Their direction describes the way out, never a promise of a safe crossing.
type Arrow = [number, number, number];
const north = -Math.PI / 2,
  west = Math.PI,
  south = Math.PI / 2;
const wayOut: Record<string, Arrow[]> = {
  '26,14': [
    [627, 192, north],
    [627, 86, north],
    [275, 350, west],
    [109, 350, west],
  ],
  '21,14': [
    [327, 350, west],
    [71, 350, west],
  ],
  '11,14': [
    [814, 350, west],
    [654, 520, west],
    [411, 520, west],
    [252, 520, west],
    [54, 350, west],
  ],
  '1,14': [
    [825, 349, west],
    [736, 201, west],
    [451, 198, north],
    [451, 73, north],
  ],
  '31,8': [
    [150, 420, north],
    [150, 260, north],
    [150, 82, north],
  ],
  '23,4': [
    [964, 339, west],
    [674, 339, west],
    [271, 339, west],
    [59, 339, west],
  ],
  '11,1': [
    [1054, 574, south],
    [970, 662, west],
    [850, 668, south],
  ],
  '1,9': [
    [1788, 175, west],
    [1151, 175, west],
    [826, 175, west],
    [450, 245, north],
    [450, 134, north],
  ],
  '1,1': [
    [450, 655, north],
    [450, 542, north],
    [450, 416, north],
    [331, 300, west],
    [188, 300, west],
    [57, 261, north],
    [57, 141, north],
  ],
};

function guidance(c: Context, s: Studio, z: Zone, t: number, escape: number, f: Frame) {
  const key = z[1] + ',' + z[2];
  if (key === '1,9' && !escape) {
    // The door release is momentary until the generators are running.
    const door = f.map.doors.find((d) => d.id === 'maschinentuer');
    const wire = [650, 350, 650, 309, 450, 309, 450, 400];
    const ink = door?.open ? cyan : brass;
    s.line(wire, paint.panel, 18);
    s.line(wire, ink, 5);
    if (door?.open) {
      c.save();
      c.setLineDash([12, 36]);
      c.lineDashOffset = -t * 108;
      s.line(wire, paint.white, 8);
      c.restore();
    }
    if (f.drones.flurwache) {
      s.box(1874, 86, 151, 35, paint.panel, 6);
      s.label(
        1949,
        104,
        f.drones.flurwache.frozen ? 'KAMERA AN' : 'KAMERA +3s',
        20,
        f.drones.flurwache.frozen ? cyan : brass,
      );
    }
  }
  if (!escape) return;
  for (const [i, [x, y, angle]] of (wayOut[key] ?? []).entries()) {
    s.xy(x, y);
    c.rotate(angle);
    c.globalAlpha *= escape * (0.87 + 0.13 * Math.cos(t * 4 - i));
    s.line([-9, -20, 7, 0, -9, 20], paint.panel, 15);
    s.line([-9, -20, 7, 0, -9, 20], cyan, 8);
    s.glow(0, 0, 66, cyan, 0.28);
    c.restore();
  }
}

/** Draw only discovered floor in the camera, before any interactables or actors. */
export function blackout(c: Context, f: Frame, view: TileRange) {
  const time = f.reduced ? 0 : f.time;
  const escape = f.escapeSince === null ? 0 : f.reduced ? 1 : clamp((f.now - f.escapeSince) / 1650);
  const s = steel(c);
  const step = escape
    ? 6
    : f.lit.has('REAKTOR')
      ? 5
      : f.lit.has('LABOR')
        ? 4
        : f.lit.has('SERVERRAUM')
          ? 3
          : f.lit.has('MASCHINENRAUM')
            ? 2
            : f.lit.has('FLUR')
              ? 1
              : 0;
  c.save();
  c.scale(0.01, 0.01);
  for (const z of zones) {
    const [name, x, y, w, h] = z;
    if (x > view.x1 || x + w <= view.x0 || y > view.y1 || y + h <= view.y0) continue;
    c.save();
    c.beginPath();
    let visible = false;
    for (let j = y; j < y + h; j++) {
      let start = -1;
      for (let i = x; i <= x + w; i++) {
        const show = i < x + w && f.map.tiles[j]?.[i] === '.' && f.light.shown(i, j);
        if (show && start < 0) start = i;
        if (!show && start >= 0) {
          c.rect(start * 100, j * 100, (i - start) * 100, 100);
          visible = true;
          start = -1;
        }
      }
    }
    if (visible) {
      c.clip();
      c.translate(x * 100, y * 100);
      c.drawImage(bake(z, f.kit.art), 0, 0, w * 100, h * 100);
      const on = powerAt(f, x, y, name);
      const lit = f.lit.get(name);
      const age = !lit || f.reduced ? 20 : f.time - lit.since;
      equipment(c, s, z, time, on, age, escape, step);
      guidance(c, s, z, time, escape, f);
      if (!on && !f.whole) s.box(0, 0, w * 100, h * 100, paint.night + '44');
    }
    c.restore();
  }
  c.restore();

  // Bring the solid furniture back above the tinted floor. The large
  // assemblies above replace just the matching pieces of the original set.
  const level = atlasLevel(f.camera.scale);
  for (const piece of f.map.decor) {
    const { x, y, kind } = piece;
    if (x < view.x0 || x > view.x1 || y < view.y0 || y > view.y1 || !f.light.shown(x, y)) continue;
    if (
      kind === 'rack' ||
      kind === 'cables' ||
      kind === 'core' ||
      (kind === 'bench' && y === 14) ||
      (kind === 'shelf' && x !== 9) ||
      (kind === 'pipes' && y === 14)
    )
      continue;
    const lit = f.light.powered(x, y) || f.litTiles.has(x + ',' + y);
    const drawn = sprite(f.kit.art.atlas, level, {
      decor: kind,
      variant: decorVariant(piece),
      lit,
    });
    c.drawImage(drawn.canvas, x, y - drawn.lift, 1, drawn.tall);
  }
}

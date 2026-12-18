import { steel, core, noise, clamp, brass, cyan, blue, red } from '../world/render/steel.js';
import { drawScientist } from '../world/art.js';
import { figurePose } from '../world/figure.js';
import type { DeviceCrew } from './Device.js';
import type { ViewOf } from './index.js';

type Cooling = NonNullable<ViewOf<'button-sync'>['cooling']>;
const { sin, cos, PI } = Math,
  tau = 2 * PI;
const valves = [
  { x: 163, y: 205, px: 250, py: 285 },
  { x: 171, y: 545, px: 269, py: 548 },
  { x: 1016, y: 552, px: 925, py: 545 },
];
const pipes = [
  [163, 205, 282, 205, 346, 269, 491, 269],
  [171, 545, 171, 462, 294, 462, 442, 314, 510, 314],
  [1016, 552, 1016, 474, 866, 474, 711, 319],
];

let base: HTMLCanvasElement | undefined;
function deck() {
  if (base) return base;
  base = document.createElement('canvas');
  base.width = 1440;
  base.height = 880;
  const c = base.getContext('2d')!;
  c.scale(1.2, 1.2);
  const { xy, box, metal, grad, disc, line, grate, hatch, label, screw } = steel(c);
  function consoleAt(x: number, y: number, w = 100) {
    xy(x, y);
    box(-w / 2 - 9, 1, w + 18, 100, '#0006119c', 9);
    box(-w / 2, -8, w, 96, '#08101b', 9);
    box(-w / 2, -10, w, 85, metal(-10, 86, '#647888', '#243545', '#536576', '#192632'), 7);
    box(-w / 2 + 6, -6, w - 12, 54, '#07101b', 5);
    box(-w / 2 + 9, -3, w - 18, 47, metal(-3, 47, '#104455', '#021f2b'), 4);
    for (let i = 0; i < 5; i++) {
      box(-w / 2 + 18, 6 + i * 7, 10 + noise(i + x) * (w - 50), 2, '#46bcbe99');
    }
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 8; j++) box(-w / 2 + 10 + j * 6, 54 + i * 5, 5, 4, '#0e1a29');
    }
    for (let j = 0; j < 3; j++) disc(w / 2 - 12, 56 + j * 6, 2, j ? cyan : brass);
    c.restore();
  }
  function stack(x: number, y: number, n: number) {
    xy(x, y);
    for (let i = 0; i < n; i++) {
      const xx = i * 33;
      box(xx - 2, -1, 35, 131, '#020815', 8);
      box(xx, 0, 29, 116, grad(xx, 0, xx + 29, 0, '#1c3039', '#76848c', '#273440', '#081420'), 12);
      for (const yy of [15, 86]) {
        box(xx - 2, yy, 33, 10, '#152633');
        box(xx - 2, yy + 1, 33, 2, '#506670');
      }
      box(xx, 25, 29, 9, i % 2 ? '#b27130' : '#257c88');
      box(xx + 5, 45, 19, 21, '#142733');
      label(xx + 14, 55, 'N₂', 10, '#bfc9bf');
    }
    c.restore();
  }
  function background() {
    box(0, 0, 1200, 733, '#07101b');
    // Riveted steel floor, drainage and service lanes.
    for (let j = 0; j < 7; j++)
      for (let i = 0; i < 13; i++) {
        const x = i * 90 + 15,
          y = j * 84 + 83,
          n = i + j * 13;
        box(x, y, 89, 83, metal(y, 83, '#344552', '#253844', '#243642'));
        box(x + 1, y + 1, 87, 1, '#93b7c940');
        box(x + 1, y + 1, 1, 80, '#8badc529');
        box(x, y, 89, 83, 'rgba(3,10,24,' + noise(n) * 0.32 + ')');
        for (let k = 0; k < 8; k++) {
          const a = x + noise(n * 8 + k) * 71,
            b = y + noise(n * 3 + k * 4) * 71;
          line([a, b, a + 14, b + 5], '#04111f45', 1);
        }
        for (const q of [6, 81]) for (const s of [6, 75]) disc(x + q, y + s, 1.35, '#0f2231');
        if (n % 7 === 1) grate(x + 27, y + 29, 36, 22);
      }
    for (let i = 0; i < 12000; i++)
      box(noise(3 * i) * 1200, noise(7 * i) * 733, 1.4, 1.4, i % 2 ? '#01062133' : '#ffffff0d');
    c.lineJoin = 'round';
    for (const i of [0, 1]) {
      const y = 106 + 507 * i;
      box(46, y, 1102, 3, '#89989170');
      for (let x = 93; x < 1124; x += 33) box(x, y - 8, 20, 3, '#e1aa5374');
    }
    // The old lab's two access points, left and north.
    for (let x = 0; x < 1200; x += 110) {
      box(
        x,
        0,
        109,
        91,
        metal(0, 91, '#152232', '#0c1825', '#425465', '#091622', '#182938', '#071020'),
      );
      box(x + 7, 31, 96, 23, '#0c1828', 3);
      grate(x + 13, 32, 84, 20);
      for (const dx of [6, 102]) screw(x + dx, 75);
      box(x, 645, 109, 88, metal(645, 85, '#020813', '#364856', '#112032', '#050f1b'));
    }
    for (const i of [0, 1]) {
      const x = i * 1145;
      box(x, 77, 55, 576, grad(x, 0, x + 55, 0, '#071424', '#233747', '#122135', '#05101d'));
      for (let j = 0; j < 7; j++) {
        grate(x + 11, 97 + j * 78, 33, 63);
        screw(x + 4, 98 + j * 78);
      }
    }
    for (const x of [51, 317, 662, 966]) {
      for (const y of [665, 691]) {
        box(x, y, 208, 23, metal(y, 23, '#101b25', '#627182', '#273346', '#04111a'));
        for (let i = 0; i < 4; i++) {
          box(x + 15 + i * 58, y - 2, 9, 27, '#111a22');
          box(x + 15 + i * 58, y, 3, 23, '#61727d');
        }
      }
    }
    for (const x of [272, 585, 914]) {
      disc(x, 688, 46, '#50687c');
      disc(x, 688, 42, '#0c1821');
      disc(x, 688, 38, '#030914');
    }
    for (let i = 0; i < 8; i++) {
      const y = 113 + i * 8;
      line([65, y, 160, y, 212, y, 261, y + 46, 381, y + 46], '#040a13', 7);
      line(
        [65, y - 1, 160, y - 1, 212, y - 1, 261, y + 45, 381, y + 45],
        i < 3 ? '#834a39' : '#395366',
        3,
      );
    }
    stack(295, 94, 3);
    stack(1043, 112, 2);
    consoleAt(987, 107, 79);
    consoleAt(1060, 295, 110);
    for (const x of [439, 534, 629, 724]) consoleAt(x, 561, 86);
    for (const x of [290, 792]) {
      grate(x, 565, 100, 47);
      hatch(x, 617, 100, 9);
    }
    for (const y of [88, 581]) for (const x of [55, 1110]) hatch(x, y, 36, 48);
    for (let i = 0; i < 16; i++) {
      const a = 180 + noise(i) * 761,
        b = 382 + noise(i * 8) * 159;
      if (i % 3 === 0) {
        xy(a, b);
        c.rotate(noise(i + 1) * 1.8);
        box(0, 0, 13, 20, '#8995987d');
        for (let k = 1; k < 5; k++) box(3, 3 * k, 8, 1, '#1017209a');
        c.restore();
      }
    }
    c.save();
    c.globalAlpha = 0.37;
    label(604, 495, 'C   /   0 6', 42, '#abc3c6', 900);
    label(604, 529, 'REAKTORHALLE', 16, '#c7d7de');
    c.restore();
    // Shadows across the walkable deck.
    for (const y of [73, 646]) {
      const a = y > 200 ? -1 : 1;
      box(0, y, 1200, 100 * a, metal(y, 100 * a, '#010710c7', '#020b1600'));
    }
    for (const i of [0, 1]) {
      const x = i * 1200,
        w = i ? -155 : 155;
      box(x, 0, w, 733, grad(x, 0, x + w, 0, '#010810d1', '#06142200'));
    }
  }

  background();
  return base;
}

// Keep movement local to each screen. Only a public selection can move a
// figure, so the position of a worker never gives away an unreported leak.
interface Motion {
  selected: number | null;
  done: number;
  walkAt: number;
  flowAt: number;
}
const motions = new WeakMap<CanvasRenderingContext2D, Motion>();

export function paintReactor(
  c: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  reduced: boolean,
  s: Cooling,
  crew: DeviceCrew | undefined,
  solved: boolean,
) {
  const { xy, box, disc, metal, glow, line, hatch, label, lamp, grad } = steel(c);
  const { done, selected } = s;
  const motion = motions.get(c) ?? { selected, done: done.length, walkAt: t - 2, flowAt: t - 2 };
  if (motion.selected !== selected) motion.walkAt = t;
  if (motion.done !== done.length) motion.flowAt = t;
  motion.selected = selected;
  motion.done = done.length;
  motions.set(c, motion);
  const flow = reduced ? 1 : clamp((t - motion.flowAt) / 1.1);
  const power = solved ? 1 : done.length === 2 ? 0.82 * flow : 0;
  const target = selected === null ? null : valves[selected - 1];
  const solo = s.wheel === s.scout;
  const origin = solo ? 407 : 774;
  const travel = reduced ? 1 : clamp((t - motion.walkAt) / 0.92);
  const progress = travel * travel * (3 - 2 * travel);
  // Approach the upper valve from the clear aisle to the vessel's left.
  const shift = selected === 1 ? clamp(progress * 1.7) : progress;
  const rise = selected === 1 ? clamp((progress - 0.58) / 0.42) : progress;
  const x = origin + ((target?.px ?? origin) - origin) * shift;
  const y = 550 + ((target?.py ?? 550) - 550) * rise;
  const angle = target ? Math.atan2(target.y - y, target.x - x) : solo ? -0.88 : -2.14;
  c.setTransform(w / 1200, 0, 0, h / 733, 0, 0);
  function fan(x: number, y: number, t: number) {
    xy(x, y);
    c.rotate(t);
    for (let i = 0; i < 9; i++) {
      c.rotate(tau / 9);
      c.fillStyle = '#334a5d';
      c.beginPath();
      c.moveTo(5, 3);
      c.quadraticCurveTo(14, -16, 27, -23);
      c.lineTo(36, -3);
      c.lineTo(8, 7);
      c.fill();
    }
    disc(0, 0, 11, '#091624');
    disc(0, 0, 6, '#4d6374');
    c.restore();
    for (let i = 0; i < 4; i++) disc(x, y, 10 + i * 8, '#091622', 2);
  }
  function drawDoor(x: number, y: number, a: number) {
    xy(x, y);
    c.rotate(a);
    box(-83, -47, 166, 113, '#020913');
    for (const side of [-1, 1]) {
      xy(0, 0);
      c.scale(side, 1);
      const gap = power * 47;
      box(1 + gap, -33, 63 - gap, 81, metal(-33, 81, '#4a5861', '#243448', '#152433', '#334552'));
      box(6 + gap, -31, 5, 74, '#adb5b8');
      box(16 + gap, -30, 4, 73, '#060e1a');
      if (gap < 10) for (const y of [-20, 28]) box(11, y, 46, 3, '#ab743b');
      box(64, -43, 26, 109, '#0c1828');
      hatch(68, -21, 16, 56);
      c.restore();
    }
    lamp(0, 54, 93, power > 0.55 ? cyan : red);
    if (power > 0.3) {
      glow(0, 29, 186, cyan, 0.52 * power);
      for (let i = 0; i < 3; i++)
        line([-14, i * 24 + 51, 0, i * 24 + 41, 14, i * 24 + 51], cyan, 4);
    }
    c.restore();
  }

  function tube(i: number) {
    const p = pipes[i]!,
      flowing = done.includes(i + 1);
    line(p, '#020813', 32);
    line(p, '#556673', 23);
    line(p, '#102637', 18);
    line(p, flowing ? cyan : '#354e57', 8);
    c.save();
    c.setLineDash([2, 26]);
    line(p, '#020b15', 25);
    c.restore();
    if (flowing) {
      c.save();
      c.setLineDash([5, 38]);
      c.lineDashOffset = -t * 154;
      line(p, '#eaffff', 6);
      c.restore();
    }
  }
  function valve(i: number) {
    const v = valves[i]!,
      open = done.includes(i + 1),
      active = selected === i + 1;
    const ink = open ? cyan : active ? '#ffffff' : brass;
    xy(v.x, v.y);
    disc(0, 8, 56, '#020611a6');
    disc(0, 0, 54, '#07111d');
    disc(0, 0, 50, metal(-50, 100, '#567788', '#1c3240', '#4c6575'));
    disc(0, 0, 44, '#041323');
    if (active) disc(0, 0, 58 + 3 * sin(6 * t), ink, 2.7);
    xy(0, 0);
    if (open) c.rotate(done.at(-1) === i + 1 ? 2.45 * flow : 0.44);
    for (let j = 0; j < 6; j++) {
      c.rotate(tau / 6);
      box(-5, -36, 10, 37, ink, 2);
      disc(0, -48, 3, '#151e23');
    }
    disc(0, 0, 35, ink, 8);
    disc(0, 0, 17, '#112435');
    disc(0, 0, 10, '#b4c5c6');
    c.restore();
    glow(0, 0, 84, ink, 0.19);
    const yy = i === 0 ? -79 : 75;
    box(-40, yy - 18, 80, 40, '#06101a', 8);
    label(0, yy + 1, open ? '✓' : '0' + (i + 1), 31, ink);
    c.restore();
  }
  function cloud(x: number, y: number, age: number, scale: number, dir: number, ink: string) {
    for (let k = 0; k < 52; k++) {
      const u = (noise(k) + age * (0.64 + noise(k + 8) * 0.09)) % 1;
      const xx = x + dir * scale * (76 * u + sin(11 * k + age) * 49 * u);
      const yy = y - scale * (162 * u + (noise(k + 79) - 0.5) * u * 105);
      glow(xx, yy, (9 + u * 50) * scale, ink, 0.24 * (1 - u), 0.88);
    }
  }

  function worker(x: number, y: number, id: string, angle: number, moving = false) {
    const mate = crew?.mates.find((m) => m.id === id);
    if (!mate) return;
    const { name, color } = mate;
    const me = id === crew?.you;
    xy(x, y);
    glow(0, -28, 96, color, 0.2);
    disc(2, 3, 37, '#00061488', 0, 12);
    xy(0, 0, 81);
    const pose = figurePose({
      moving,
      facing: angle,
      carrying: null,
      speaking: false,
      alarmAgoMs: null,
      readyAgoMs: null,
      mood: solved ? 'celebrate' : 'play',
      t: t * 1000,
      idleMs: 0,
      phase: me ? 0.16 : 0.81,
      walk: (t * 3.4) % 1,
      task: id === s.meter ? 'console' : null,
      reduced,
    });
    drawScientist(c, {
      color,
      name,
      facing: angle,
      moving,
      walkPhase: (t * 3.4) % 1,
      isYou: me,
      connected: true,
      named: false,
      pose,
    });
    c.restore();
    const text = name.slice(0, 13),
      width = text.length * 12 + 20;
    box(-width / 2, -112, width, 30, '#000b14de', 5);
    label(0, -96, text, 21, '#f1ffff');
    c.restore();
  }
  function beam(x: number, y: number, a: number) {
    xy(x, y - 48);
    c.rotate(a);
    c.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 7; i++) {
      c.beginPath();
      c.moveTo(6, 0);
      c.lineTo(269, -103 + i * 12);
      c.lineTo(269, 103 - i * 12);
      c.closePath();
      c.fillStyle = grad(5, 0, 260, 0, '#fffae61e', '#b3dcff00');
      c.fill();
    }
    c.restore();
  }
  c.drawImage(deck(), 0, 0, 1200, 733);
  for (const x of [272, 585, 914]) fan(x, 688, t * (1 + power * 4));
  for (let i = 0; i < 3; i++) tube(i);
  drawDoor(811, 35, 0);
  drawDoor(31, 377, -PI / 2);
  // Colour the concrete by the closest practical light.
  box(0, 0, 1200, 733, 'rgba(0,6,18,' + (0.34 - 0.14 * power) + ')');
  glow(600, 294, 418, power > 0.45 ? cyan : '#ff761f', 0.28, 0.86);
  for (const x of [120, 1117]) {
    glow(x, 360, 360, blue, 0.11);
    lamp(x, 98, 95, power > 0.6 ? cyan : red);
    lamp(x, 643, 102, power > 0.6 ? cyan : blue);
  }
  for (const x of [453, 730]) {
    lamp(x, 636, 58, cyan);
    glow(x, 611, 118, cyan, 0.18);
  }
  for (const i of [0, 1]) {
    const x = i ? 933 : 38,
      y = i ? 76 : 297;
    const a = 0.5 + 0.4 * cos(t * 3);
    if (power < 0.8) {
      glow(x, y, 164, red, a * 0.6);
      glow(x, y, 86, red, a, 0.12);
    }
  }
  for (let i = 0; i < 3; i++) valve(i);
  xy(600, 265);
  core(c, t, power, t * (0.19 + done.length * 0.19 + power * 0.6));
  c.restore();
  glow(986, 323, 149, cyan, 0.16);
  box(1024, 292, 74, 45, '#011520', 5);

  label(1061, 314, '∿', 37, cyan);
  for (let i = 0; i < 6; i++) box(1028 + i * 12, 357, 7, 5, i < done.length * 3 ? cyan : '#31434b');
  beam(x, y, angle);
  for (let i = 0; i < 95; i++) {
    const u = (noise(i * 2) + t * 0.19) % 1,
      a = noise(i + 1) * tau;
    const d = 68 + 155 * u;
    const x = 600 + cos(a) * d,
      y = 254 + sin(a) * d * 0.67 - u * 62;
    c.globalAlpha = clamp(sin(u * PI) * 0.87);
    line(
      [x, y, x + sin(a) * 4, y + cos(a) * 5],
      power > 0.45 ? '#d8ffff' : '#ffd691',
      1 + noise(i),
    );
  }
  c.globalAlpha = 1;

  if (s.leak !== null) {
    const v = valves[s.leak - 1]!,
      k = s.leak === 3 ? -1 : 1;
    glow(v.x + 42 * k, v.y - 33, 136, '#ff6436', 0.4);
    cloud(v.x + 41 * k, v.y - 21, t, s.leak === 1 ? 0.73 : 1, k, '#cce8ff');
    const xx = v.x + 96 * k;
    box(xx - 48, v.y - 94, 96, 39, '#401f18', 6);
    label(xx, v.y - 74, 'LECK', 27, '#ffcb8d');
  }
  worker(954, 396, s.meter, -0.49);
  if (!solo) worker(418, 486, s.scout, -0.98);
  worker(x, y, s.wheel, angle, !!target && travel < 1);
  if (power > 0) {
    glow(600, 271, 595, cyan, 0.19 * power);
    if (flow < 1) {
      c.save();
      c.globalAlpha = 0.52 * sin(flow * PI);
      disc(600, 265, 90 + 708 * flow, '#aefff5', 6 * (1 - flow), 78 + 630 * flow);
      c.restore();
    }
  }
}

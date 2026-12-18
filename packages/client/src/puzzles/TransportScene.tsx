import { useEffect, useRef } from 'react';
import { TRANSPORT_TIMING } from '@escapelab/core';
import { serverNow } from '../clock.js';
import type { ViewOf } from './index.js';

type Live = NonNullable<ViewOf<'transport'>['live']>;
type Brush = string | CanvasGradient;
type Context = CanvasRenderingContext2D;
const { sin, cos, PI } = Math;
const tau = 2 * PI;
const { approach, passage } = TRANSPORT_TIMING;
const clamp = (x: number) => Math.max(0, Math.min(1, x));
function ease(x: number) {
  const t = clamp(x);
  return t * t * (3 - 2 * t);
}
export function travel(s: Live, now: number) {
  const ms = s.elapsed + (s.since === null ? 0 : Math.max(0, now - s.since));
  return Math.min(ms, approach + (s.confirmed.length === 4 ? passage : 0));
}

function halo(
  c: Context,
  x: number,
  y: number,
  r: number,
  color: string,
  strength = 1,
  aspect = 1,
) {
  c.save();
  c.translate(x, y);
  c.scale(1, aspect);
  c.globalAlpha *= strength;
  c.globalCompositeOperation = 'lighter';
  const g = c.createRadialGradient(0, 0, 0, 0, 0, r);
  g.addColorStop(0, color);
  g.addColorStop(1, color + '00');
  c.fillStyle = g;
  c.fillRect(-r, -r, 2 * r, 2 * r);
  c.restore();
}
function polygon(c: Context, fill: Brush, ...xy: number[]) {
  c.beginPath();
  for (let i = 0; i < xy.length; i += 2) c.lineTo(xy[i]!, xy[i + 1]!);
  c.closePath();
  c.fillStyle = fill;
  c.fill();
}
function metal(c: Context, y: number, h: number, ...colors: string[]) {
  const g = c.createLinearGradient(0, y, 0, y + h);
  colors.forEach((v, i) => g.addColorStop(i / (colors.length - 1), v));
  return g;
}
function ellipse(c: Context, x: number, y: number, r: number, h: number, color: Brush, width = 0) {
  c.beginPath();
  c.ellipse(x, y, r, h, 0, 0, tau);
  if (width) {
    c.strokeStyle = color;
    c.lineWidth = width;
    c.stroke();
  } else {
    c.fillStyle = color;
    c.fill();
  }
}

function bulkhead(c: Context, stage: number, z: number, open: number, lights: number) {
  if (z < 0.24) return;
  c.save();
  c.scale(1 / z, 1 / z);
  if (stage === 2) {
    c.fillStyle = '#061425';
    c.fillRect(-520, -330, 1040, 660);
    for (let i = 0; i < 64; i++) {
      c.rotate(tau / 64);
      c.fillStyle = i % 4 ? '#233856' : '#456887';
      c.fillRect(-11, 177, 22, 420);
      c.fillStyle = i % 4 ? '#63dcff' : '#fff4cd';
      c.fillRect(-6, 204, 12, i % 4 ? 27 : 78);
    }
    for (const r of [145, 157, 187, 248, 303]) {
      ellipse(c, 0, 0, r, r, '#090e1b', 14);
      ellipse(c, 0, 0, r, r, r === 187 ? '#c2fff9' : '#499ace', 3);
    }
    halo(c, 0, 0, 315, '#168aff', 0.65);
  } else {
    const hue = stage === 0 ? '#ff9b37' : '#ff623d';
    for (const side of [-1, 1]) {
      c.save();
      c.scale(side, 1);
      c.translate(504 * open, 0);
      c.fillStyle = metal(c, -328, 656, '#0d1e30', '#475566', '#1d2b39', '#090f19');
      c.fillRect(0, -328, 507, 656);
      c.fillStyle = '#091420';
      for (let y = -310; y < 320; y += 80) c.fillRect(0, y, 500, 4);
      polygon(c, '#060f18', 34, -315, 320, -315, 471, -164, 471, 160, 320, 316, 34, 316);
      polygon(c, '#5b7182', 47, -279, 311, -279, 442, -148, 442, 150, 310, 282, 47, 282);
      polygon(
        c,
        metal(c, -270, 540, '#344659', '#122230', '#324357', '#111b26'),
        50,
        -274,
        308,
        -274,
        437,
        -145,
        437,
        148,
        308,
        278,
        50,
        278,
      );
      for (const dir of [-1, 1]) {
        c.save();
        c.scale(1, dir);
        polygon(c, '#101924', 68, 75, 232, 75, 388, 219, 377, 230, 220, 93, 68, 93);
        for (let i = 0; i < 6; i++) {
          c.fillStyle = '#0a1523';
          c.fillRect(73, 121 + i * 15, 120, 9);
          c.fillStyle = '#586273';
          c.fillRect(73, 130 + i * 15, 120, 2);
        }
        polygon(c, hue, 340, 245, 449, 136, 456, 143, 347, 252);
        c.restore();
      }
      c.fillStyle = '#0b121a';
      c.fillRect(0, -330, 28, 660);
      c.fillStyle = hue;
      for (let i = -320; i < 330; i += 36) polygon(c, hue, 8, i, 23, i + 12, 23, i + 30, 8, i + 18);
      c.fillRect(1, -310, 3, 620);
      c.translate(308, 0);
      c.scale(side, 1);
      c.textAlign = 'center';
      c.font = '900 110px monospace';
      c.fillStyle = '#c2d0d5';
      c.fillText('0' + (stage + 1), 35, 38);
      for (let i = 0; i < 2; i++) {
        c.fillStyle = lights >= i * 2 + (side === 1 ? 2 : 1) ? '#55ffe3' : hue;
        c.fillRect(-34 + i * 75, -90, 64, 10);
      }
      halo(c, 0, -94, 135, lights === 4 ? '#44ffda' : hue, 0.45, 0.4);
      c.restore();
    }
  }
  c.restore();
}

// One bay of the octagonal shaft, projected from the camera on the sled.
// Each strip joins two points on a cross-section at near and far depth.
function bay(c: Context, near: number, far: number, index: number, stage: number) {
  const n = 1 / Math.max(0.18, near),
    f = 1 / far;
  const strip = (x: number, y: number, u: number, v: number, fill: Brush, a = n, b = f) =>
    polygon(c, fill, x * a, y * a, x * b, y * b, u * b, v * b, u * a, v * a);
  const lamp = stage === 0 ? '#ff9f38' : stage === 1 ? '#ff653a' : '#8188ff';
  const k = 1 / (far - 0.068);
  for (const sign of [-1, 1]) {
    c.save();
    c.scale(sign, 1);
    strip(-1, -320, 312, -320, '#0d1b29');
    strip(310, -321, 501, -150, '#142436');
    strip(500, -151, 500, 156, index % 2 ? '#172739' : '#1c3348');
    strip(501, 155, 310, 321, '#0e2032');
    strip(312, 320, -1, 320, '#182c3f');
    // Box girders and service pipes
    for (const y of [-125, -88, 64, 103, 127]) {
      strip(494, y, 494, y + 25, '#060e19');
      strip(486, y + 3, 486, y + 17, '#24374a');
      strip(485, y + 5, 485, y + 7, '#617c92');
    }
    strip(474, -59, 474, 45, '#070d17');
    strip(472, -48, 472, -39, lamp);
    strip(472, -42, 472, -40, '#fffada');
    strip(472, -10, 472, 24, '#243748');
    strip(461, 67, 461, 72, '#95c9d8');
    strip(449, 121, 449, 140, '#354759');
    strip(339, 278, 442, 178, '#162739');
    strip(386, 228, 417, 198, '#050d18');
    strip(300, -307, 444, -174, '#08101b');
    strip(324, -283, 407, -206, '#2c4151');
    strip(350, -256, 369, -239, '#badceb', 0.78 * n + 0.22 * f, 0.25 * n + 0.75 * f);
    strip(15, -317, 55, -317, '#344c62');
    strip(70, -317, 128, -317, '#060f17');
    strip(152, -317, 188, -317, '#263848');
    strip(200, -317, 228, -317, '#73c2ea');
    strip(210, -317, 220, -317, '#f3ffff');
    // Floor panels, paired guide rails, luminous sleepers
    strip(4, 319, 87, 319, '#112131');
    strip(95, 319, 157, 319, '#030910');
    strip(99, 312, 124, 312, '#50718a');
    strip(116, 309, 120, 309, '#bbfdff');
    strip(133, 315, 144, 315, '#14dffb');
    strip(156, 319, 160, 319, '#517992');
    strip(168, 318, 249, 318, '#0b1722');
    strip(223, 318, 240, 318, lamp, 0.8 * n + 0.2 * f, 0.28 * n + 0.72 * f);
    strip(271, 318, 280, 318, '#5b7685');
    strip(0, 318, 320, 318, '#050d17', k);
    // Three layers on the arch give its flange actual thickness.
    for (const [scale, color] of [
      [1, '#040a13'],
      [0.98, '#3b5567'],
      [0.969, '#132134'],
    ] as const) {
      const a = scale * k,
        b = scale * f * 0.93;
      strip(0, -322, 312, -322, color, a, b);
      strip(310, -323, 503, -150, color, a, b);
      strip(500, -152, 500, 152, color, a, b);
      strip(503, 151, 310, 324, color, a, b);
    }
    strip(500, -113, 500, -70, '#ffe7ba', k * 0.954, k * 0.93);
    strip(500, 62, 500, 114, '#a8eeff', k * 0.954, k * 0.93);
    if (far < 4) {
      // Service hatches, recessed running lights and rivets on the nearest ribs.
      c.save();
      c.scale(f, f);
      c.fillStyle = '#060e18';
      c.fillRect(471, -55, 13, 105);
      c.fillRect(321, -265, 9, 16);
      for (let j = 0; j < 7; j++) {
        c.fillStyle = j < 4 ? lamp : '#3e4e63';
        c.fillRect(474, -46 + 14 * j, 7, 7);
      }
      for (const y of [-131, 129]) {
        ellipse(c, 478, y, 5, 5, '#020917');
        ellipse(c, 478, y - 1, 2.4, 2.4, '#74889b');
      }
      c.restore();
      halo(c, 469 * f, -45 * f, 153 * f, lamp, 0.49);
      halo(c, 356 * f, -247 * f, 99 * f, '#91dfff', 0.45);
      halo(c, 140 * f, 300 * f, 83 * f, '#00cbff', 0.4);
    }
    c.restore();
  }
}

function tunnel(c: Context, s: Live, distance: number, open: number) {
  // Gates occupy fixed bays. The next one comes into view through the split.
  for (let i = open > 0 && s.stage !== 2 ? 12 : 0; i >= -11; i--) {
    const far = distance + i * 0.6;
    if (far <= 0.18) break;
    if (far > 8) continue;
    if (i === 0) bulkhead(c, s.stage, far, open, s.confirmed.length);
    if (i === 12 && s.stage < 2) bulkhead(c, s.stage + 1, far, 0, 0);
    bay(c, far - 0.6, far, i, i > 0 ? Math.min(2, s.stage + 1) : s.stage);
  }
}

function sled(c: Context) {
  c.save();
  c.translate(0, 217);
  halo(c, 0, 48, 330, '#00d7ff', 0.4, 0.34);
  polygon(c, '#040d17', -135, -39, 135, -39, 231, 53, 179, 93, -179, 93, -231, 53);
  polygon(c, '#547087', -135, -43, 135, -43, 231, 47, 179, 81, -179, 81, -231, 47);
  polygon(c, '#192634', -135, -41, 135, -41, 226, 46, 175, 76, -175, 76, -226, 46);
  for (const side of [-1, 1]) {
    c.save();
    c.scale(side, 1);
    polygon(c, '#f3a338', 139, -28, 154, -17, 214, 44, 204, 50);
    polygon(c, '#060d18', 84, 46, 196, 46, 168, 69, 69, 69);
    for (let j = 0; j < 7; j++) {
      const x = 86 + 14 * j;
      polygon(c, '#94faff', x, 53, x + 10, 53, x + 4, 62, x - 6, 62);
    }
    halo(c, 130, 59, 80, '#3cddff', 0.6, 0.24);
    c.restore();
  }
  for (let y = 19; y >= -4; y -= 2) ellipse(c, 0, y, 157, 42, y === 7 ? '#08faff' : '#0a1422');
  ellipse(c, 0, -6, 157, 42, '#7898a4', 4);
  ellipse(c, 0, -8, 136, 35, '#03cdeb', 7);
  ellipse(c, 0, -8, 106, 28, '#aaffff', 3);
  halo(c, 0, -8, 179, '#00deff', 0.87, 0.31);
  halo(c, 0, -59, 67, '#22bfff', 0.65, 1.98);
  c.restore();
}

// Rotate the cage in 3D. Splitting each hoop at z=0 lets the plasma
// occlude the rear arcs while the nearer segments pass in front of it.
function cage(c: Context, t: number, front: boolean) {
  for (const band of [0, 1]) {
    const tilt = (band ? -0.91 : 0.66) + 0.28 * sin(t * 0.58 + band);
    const yaw = band ? 1.12 + 0.19 * sin(t * 0.71) : 0.82 + 0.25 * cos(t * 0.62);
    const radius = band ? 161 : 139;
    const point = (angle: number, r: number) => {
      const x = r * cos(angle),
        y = r * sin(angle) * cos(yaw),
        z = r * sin(angle) * sin(yaw);
      const scale = 770 / (770 - z);
      return [
        (x * cos(tilt) - y * sin(tilt)) * scale,
        (x * sin(tilt) + y * cos(tilt)) * scale,
      ] as const;
    };
    const segment = (a: number, b: number, r: number, w: number, color: string) => {
      polygon(c, color, ...point(a, r), ...point(b, r), ...point(b, r + w), ...point(a, r + w));
    };
    for (let i = 0; i < 80; i++) {
      const a = (i * tau) / 80 + t * (band ? -0.32 : 0.42),
        b = a + tau / 80;
      if (sin(a + 0.04) > 0 !== front) continue;
      const light = 0.5 + 0.5 * cos(a * 3 + tilt * 2);
      const base = 34 + Math.floor(light * 75);
      segment(a, b + 0.009, radius - 7, 17, '#020a13');
      segment(a, b + 0.009, radius - 4, 10, `rgb(${base} ${base + 23} ${base + 42})`);
      segment(a, b + 0.009, radius - 6, 2, '#acffff');
      if (i % 10 < 7) segment(a, b + 0.002, radius + 4, 3, band ? '#f0aa53' : '#66e7ff');
      if (i % 10 === 8) {
        segment(a - 0.038, b + 0.038, radius - 10, 23, '#0c1821');
        segment(a - 0.021, b + 0.021, radius - 8, 20, band ? '#d57f35' : '#578197');
        const [x, y] = point(a + 0.04, radius);
        ellipse(c, x, y, 4, 4, '#06131e');
        ellipse(c, x, y, 2, 2, '#fffbd9');
        halo(c, x, y, 17, band ? '#ff8c35' : '#00ecff', 0.8);
      }
    }
  }
}

function plasma(c: Context, t: number) {
  const r = 94 + sin(t * 3) * 2;
  halo(c, 0, 0, 238, '#00aaff', 0.52);
  halo(c, 0, 0, 146, '#00ffeb', 0.81);
  const g = c.createRadialGradient(-12, -16, 10, 0, 0, r);
  g.addColorStop(0, '#ffffff');
  g.addColorStop(0.41, '#caffff');
  g.addColorStop(0.67, '#18faff');
  g.addColorStop(0.9, '#0076d6');
  g.addColorStop(1, '#67fffa');
  ellipse(c, 0, 0, r, r, g);
  c.save();
  c.globalCompositeOperation = 'lighter';
  // A turbulent shell of filaments, each with a soft corona and a hot centre.
  for (let i = 0; i < 24; i++) {
    const seed = i * 17.53;
    c.beginPath();
    for (let j = 0; j <= 42; j++) {
      const u = j / 42,
        a = seed + t * (i % 2 ? 0.54 : -0.41) + u * 2.7;
      const noise =
        sin(a * 8 + seed + t) * 5 + sin(a * 19 + t * 3) * 2 + sin(a * 42 + seed + t * 5) * 1.6;
      const d = (i % 3 === 0 ? r : 62 + 26 * sin(seed + a * 1.6 + t)) + noise * sin(u * PI);
      c.lineTo(d * cos(a), d * sin(a));
    }
    c.strokeStyle = '#00689c44';
    c.lineWidth = 7;
    c.stroke();
    c.strokeStyle = i % 3 ? '#3efaff90' : '#cfffffcd';
    c.lineWidth = 1.5;
    c.stroke();
  }
  c.restore();
  halo(c, -7, -9, 74, '#b1fffe', 0.68);
  halo(c, 0, 0, 343, '#00e7ff', 0.36, 0.017);
  for (let i = 1; i <= 88; i++) {
    const a = 81 * i + t * (i % 2 ? 1 : -1) * 0.34;
    const d = 95 + ((i * 61 + t * 39) % 115);
    const x = cos(a) * d,
      y = sin(a) * d;
    c.globalAlpha = clamp((210 - d) / 100);
    c.fillStyle = i % 5 ? '#71fdff' : '#fff1c0';
    c.fillRect(x, y, 1 + (i % 3), 1 + (i % 3));
  }
  c.globalAlpha = 1;
}

function draw(
  c: Context,
  width: number,
  height: number,
  s: Live,
  ms: number,
  t: number,
  reduced: boolean,
) {
  // The trip is entirely a function of server time. Idle animation uses
  // local time so waiting at a gate doesn't freeze the containment field.
  const approachRatio = clamp(ms / approach),
    pass = clamp((ms - approach) / passage);
  const approachTravel = approachRatio * (2 - approachRatio);
  const dock = s.stage === 2 ? ease(pass * 1.28) : 0;
  const distance = 6.45 - 5.3 * approachTravel - (s.stage === 2 ? 0 : 1.9 * pass * pass);
  const scale = Math.min(height / 640, width / 570);
  c.setTransform(scale, 0, 0, scale, width / 2, height * 0.42);
  const w = width / scale,
    h = height / scale;
  c.fillStyle = '#06101b';
  c.fillRect(-w / 2, -h, w, h * 2);
  tunnel(c, s, reduced ? 1.65 : distance, ease(pass * 2.35));
  halo(c, 0, 0, 370, s.stage === 2 ? '#3075ff' : '#448dbe', 0.25);
  const vignette = c.createRadialGradient(0, 0, h * 0.23, 0, 0, Math.max(w * 0.6, h * 0.7));
  vignette.addColorStop(0, '#00061100');
  vignette.addColorStop(1, '#000511cf');
  c.fillStyle = vignette;
  c.fillRect(-w / 2, -h, w, h * 2);
  c.save();
  c.translate(0, 42);
  sled(c);
  c.translate(0, -42 * dock);
  if (dock > 0) {
    // Magnetic tethers pull the capsule off the carrier into the socket.
    for (let i = 0; i < 8; i++) {
      c.rotate(PI / 4);
      const pulse = sin(t * 4 + i);
      polygon(c, '#2bfaff47', -7, 65, 7, 65, 2, 188, -2, 188);
      c.beginPath();
      c.moveTo(0, 180);
      for (let j = 0; j < 12; j++) c.lineTo(5 * sin(j * 6.8 + i + t * 6), 175 - j * 9);
      c.strokeStyle = '#98ffff';
      c.lineWidth = 1.6;
      c.stroke();
      halo(c, 0, 180, 51, '#04fcff', 0.6 + 0.3 * pulse);
    }
  }
  c.scale(1 - dock * 0.45, 1 - dock * 0.45);
  c.translate(0, 6 * sin(t * 1.45));
  cage(c, t, false);
  plasma(c, t);
  cage(c, t, true);
  c.restore();
  if (dock) halo(c, 0, 0, 480, '#6fffee', ease((dock - 0.76) * 4) * 0.85);
  else if (pass > 0 && !reduced) halo(c, 0, 0, 800, '#00adfd', 0.37 * sin(PI * pass));
}

export function TransportScene({ live }: { live: Live }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const state = useRef(live);
  state.current = live;
  useEffect(() => {
    const el = canvas.current;
    const c = el?.getContext('2d', { alpha: false });
    if (!el || !c) return;
    const resize = () => {
      const scale = Math.min(window.devicePixelRatio, 1.5, 1600 / Math.max(1, el.clientWidth));
      el.width = Math.max(1, Math.round(el.clientWidth * scale));
      el.height = Math.max(1, Math.round(el.clientHeight * scale));
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    let frame = 0,
      last = -Infinity;
    function paint(now: number) {
      frame = requestAnimationFrame(paint);
      const reduced = document.documentElement.dataset.motion === 'reduce';
      if (now - last < (reduced ? 180 : 30)) return;
      last = now;
      const s = state.current;
      draw(c!, el!.width, el!.height, s, travel(s, serverNow()), reduced ? 0 : now / 1000, reduced);
    }
    frame = requestAnimationFrame(paint);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);
  return <canvas ref={canvas} aria-hidden="true" />;
}

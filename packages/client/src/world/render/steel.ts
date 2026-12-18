import { industrial as paint } from '../palette.js';
// Artwork in local drawing units. The same vessel is visible on the floor and at the controls.
type Ink = string | CanvasGradient;
const { sin, PI, min, max } = Math,
  tau = 2 * PI;
export const clamp = (a: number) => max(0, min(1, a));
export const noise = (n: number) => Math.abs(sin(n * 947.31) * 583.77) % 1;
export const cyan = paint.neon,
  brass = paint.brass,
  red = paint.signal,
  blue = paint.ice;
export function steel(c: CanvasRenderingContext2D) {
  function xy(x: number, y: number, scale = 1) {
    c.save();
    c.translate(x, y);
    c.scale(scale, scale);
  }
  function box(x: number, y: number, w: number, h: number, ink: Ink, r = 0) {
    c.fillStyle = ink;
    if (r) {
      c.beginPath();
      c.roundRect(x, y, w, h, r);
      c.fill();
    } else c.fillRect(x, y, w, h);
  }
  function stroke(ink: Ink, width: number) {
    c.strokeStyle = ink;
    c.lineWidth = width;
    c.stroke();
  }
  function line(points: number[], ink: Ink, w: number) {
    c.beginPath();
    for (let i = 0; i < points.length; i += 2) c.lineTo(points[i]!, points[i + 1]!);
    stroke(ink, w);
  }
  function disc(x: number, y: number, r: number, ink: Ink, w = 0, h = r) {
    c.beginPath();
    c.ellipse(x, y, r, h, 0, 0, tau);
    if (w) stroke(ink, w);
    else {
      c.fillStyle = ink;
      c.fill();
    }
  }
  function grad(x: number, y: number, z: number, q: number, ...colors: string[]) {
    const g = c.createLinearGradient(x, y, z, q);
    colors.forEach((v, i) => g.addColorStop(i / (colors.length - 1), v));
    return g;
  }
  function metal(y: number, h: number, ...colors: string[]) {
    return grad(0, y, 0, y + h, ...colors);
  }
  function glow(x: number, y: number, r: number, ink: string, f = 1, aspect = 1) {
    xy(x, y);
    c.scale(1, aspect);
    c.globalCompositeOperation = 'lighter';
    c.globalAlpha *= clamp(f);
    const g = c.createRadialGradient(0, 0, 0, 0, 0, r);
    g.addColorStop(0, ink);
    g.addColorStop(0.4, ink + '5f');
    g.addColorStop(1, ink + '00');
    box(-r, -r, r * 2, r * 2, g);
    c.restore();
  }
  function label(x: number, y: number, s: string, size: number, col: string, weight = 750) {
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = weight + ' ' + size + 'px ui-monospace,Menlo,monospace';
    c.fillStyle = col;
    c.fillText(s, x, y);
  }
  function lamp(x: number, y: number, w: number, ink: string, f = 1) {
    box(x - w / 2 - 4, y - 5, w + 8, 11, paint.night, 3);
    box(x - w / 2, y - 2, w, 5, ink, 1);
    glow(x, y, w * 0.84 + 24, ink, 0.42 * f, 0.56);
  }
  function hatch(x: number, y: number, w: number, h: number) {
    box(x, y, w, h, paint.panel);
    c.save();
    c.beginPath();
    c.rect(x, y, w, h);
    c.clip();
    for (let i = -h; i < w + h; i += 23) line([x + i, y + h, x + i + h, y], paint.tan, 10);
    c.restore();
  }
  function screw(x: number, y: number) {
    disc(x, y + 1, 3.8, paint.night);
    disc(x, y, 2.7, paint.edge);
    line([x - 1.6, y + 1, x + 1.6, y - 1], paint.slate, 1);
  }
  function grate(x: number, y: number, w: number, h: number) {
    box(x - 3, y - 3, w + 6, h + 7, paint.night, 4);
    box(x, y, w, h, paint.deck);
    for (let i = 4; i < w - 3; i += 7) box(x + i, y, 4, h, paint.night);
    for (let i = 9; i < h; i += 15) box(x, y + i, w, 3, paint.deck);
  }

  return { xy, box, stroke, line, disc, grad, metal, glow, label, lamp, hatch, screw, grate };
}
export function core(c: CanvasRenderingContext2D, t: number, power: number, ring: number) {
  const { xy, box, disc, screw, metal, glow, stroke, grad, lamp } = steel(c);
  const hot = power < 0.52,
    ink = hot ? brass : cyan;
  const pulse = 0.83 + 0.17 * sin(t * 3);
  xy(0, 0);
  c.scale(1, 0.79);
  disc(2, 38, 206, paint.night + '99');
  disc(0, 22, 195, paint.night);
  disc(0, 9, 194, paint.steel);
  disc(0, 2, 193, paint.panel);
  for (let j = 0; j < 48; j++) {
    xy(0, 0);
    c.rotate((j * tau) / 48);
    box(-10, -189, 20, 24, j % 2 ? paint.rim : paint.deck, 3);
    box(-8, -188, 16, 3, paint.edge);
    if (j % 4 === 0) box(-6, -181, 12, 10, j % 8 ? ink : paint.bronze);
    else screw(0, -176);
    c.restore();
  }
  disc(0, 0, 164, paint.night);
  disc(0, 0, 161, paint.edge, 3);
  for (let j = 0; j < 12; j++) {
    xy(0, 0);
    c.rotate((j * tau) / 12);
    box(-33, -150, 66, 59, metal(-150, 59, paint.steel, paint.rim, paint.panel), 8);
    for (let k = -2; k <= 2; k++) box(11 * k - 3, -141, 6, 34, paint.panel);
    box(-21, -157, 42, 7, j % 3 === 0 ? cyan : ink, 3);
    glow(0, -152, 55, j % 3 === 0 ? cyan : ink, 0.26, 0.84);
    c.restore();
  }
  disc(0, 0, 124, paint.panel);
  disc(0, 0, 119, paint.nickel, 3);
  glow(0, 0, 225, ink, 0.33 * pulse);
  for (let j = 0; j < 3; j++) {
    xy(0, 0);
    c.rotate((j % 2 ? -1 : 1) * ring * (1 + j * 0.35));
    const r = 108 - j * 14;
    disc(0, 0, r, paint.night, 11);
    for (let k = 0; k < 6; k++) {
      c.beginPath();
      c.arc(0, 0, r, (k * tau) / 6, (k * tau) / 6 + 0.82);
      stroke(j === 1 ? paint.tan : paint.nickel, 8);
      c.beginPath();
      c.arc(0, 0, r, (k * tau) / 6, (k * tau) / 6 + 0.36);
      stroke(j === 1 ? paint.hot : ink, 3);
    }
    c.restore();
  }
  // Containment glass and the plasma inside.
  const plasma = c.createRadialGradient(-13, -23, 0, 0, 0, 73);
  (hot
    ? [paint.hot, paint.plasma, paint.brass, paint.ruby, paint.plum, paint.night]
    : [paint.white, paint.snow, paint.neon, paint.laser, paint.silo, paint.indigo]
  ).forEach((col, i) => plasma.addColorStop(i / 5, col));
  disc(0, 0, 71, plasma);
  for (let j = 0; j < 16; j++) {
    xy(0, 0);
    c.rotate((j * tau) / 16 + ring);
    c.beginPath();
    c.moveTo(-2, 5);
    for (let k = 1; k <= 10; k++) c.lineTo(sin(j + k * 3 + t * 4) * 6, k * 6 + 5);
    stroke(paint.hot + '75', 1.3);
    c.restore();
  }
  glow(0, 0, 79, ink, pulse * 0.63);
  glow(0, 0, 260, ink, pulse * (0.29 + power * 0.54));
  glow(0, 0, 360, ink, 0.32, 0.075);
  disc(-14, -18, 33, paint.hot + '3c', 0, 13);
  for (let j = 0; j < 4; j++) {
    xy(0, 0);
    c.rotate(((j + 0.5) * PI) / 2);
    box(-20, -213, 40, 104, paint.night, 9);
    box(-16, -211, 32, 92, grad(-16, 0, 16, 0, paint.deck, paint.edge, paint.slate), 5);
    for (let k = 0; k < 4; k++) box(-10, -202 + k * 11, 20, 6, paint.panel);
    lamp(0, -139, 19, ink);
    c.restore();
  }
  c.restore();
}

import { useEffect, useRef } from 'react';
type Brush = string | CanvasGradient;
type Context = CanvasRenderingContext2D;
export function halo(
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
export function polygon(c: Context, fill: Brush, ...xy: number[]) {
  c.beginPath();
  for (let i = 0; i < xy.length; i += 2) c.lineTo(xy[i]!, xy[i + 1]!);
  c.closePath();
  c.fillStyle = fill;
  c.fill();
}
export function metal(c: Context, y: number, h: number, ...colors: string[]) {
  const g = c.createLinearGradient(0, y, 0, y + h);
  colors.forEach((v, i) => g.addColorStop(i / (colors.length - 1), v));
  return g;
}
export function ellipse(
  c: Context,
  x: number,
  y: number,
  r: number,
  h: number,
  color: Brush,
  width = 0,
) {
  c.beginPath();
  c.ellipse(x, y, r, h, 0, 0, Math.PI * 2);
  if (width) {
    c.strokeStyle = color;
    c.lineWidth = width;
    c.stroke();
  } else {
    c.fillStyle = color;
    c.fill();
  }
}

type Render = (c: Context, width: number, height: number, time: number, reduced: boolean) => void;
export function SceneCanvas({ paint: render }: { paint: Render }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const state = useRef(render);
  state.current = render;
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
      state.current(c!, el!.width, el!.height, reduced ? 0 : now / 1000, reduced);
    }
    frame = requestAnimationFrame(paint);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);
  return <canvas ref={canvas} aria-hidden="true" />;
}

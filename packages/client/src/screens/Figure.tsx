import type { ReactNode } from 'react';
import {
  LADDER_FIGURE,
  LEVER_FIGURE,
  LINES_FIGURE,
  PATTERN_FIGURE,
  SIGNAL_PATTERNS,
  TOKEN_FIGURE,
  type PuzzleDef,
  type SignalPattern,
} from '@escapelab/core';
import { ServicesGraph } from '../puzzles/RackDiagram.js';

/**
 * Line drawings of the devices for the printed rules, one per module type,
 * the Signalkette's key of colours and patterns (PATTERN_FIGURE) and the
 * Zugangskontrolle's token device with its bar (TOKEN_FIGURE).
 * Thin strokes in the colour of the text around them; a surface is only ever
 * hatched or lightly tinted, so a drawing reads the same on paper, on the
 * terminal's glass and from a printer. Drawn 376 units across and 140 down:
 * on a book's page it is set 18.8 em wide (pages.ts FIGURE_WIDTH), centred
 * in the text column, so 7 em tall, as pages.ts counts it.
 */

/** The drawing's size in its own units. */
export const FIGURE_VIEW = { width: 376, height: 140 } as const;

/** A lit or raised surface: the ink, thinned out. */
const TINT = { fill: 'currentColor', fillOpacity: 0.2 } as const;
/** A lit LED, too small to read as lit when only tinted. */
const GLOW = { fill: 'currentColor', fillOpacity: 0.7 } as const;

/** To a tenth of a unit, which keeps computed paths short. */
function round(value: number): number {
  return Math.round(value * 10) / 10;
}

/** Diagonal hatching across a rectangle, `step` units apart, as one path. */
function hatch(x: number, y: number, w: number, h: number, step = 4): string {
  let d = '';
  for (let k = step; k < w + h; k += step) {
    const top = Math.min(k, w);
    const side = Math.min(k, h);
    d += `M${x + top} ${y + k - top}L${x + k - side} ${y + side}`;
  }
  return d;
}

/** Lettering printed on the device itself, set in mono; `y` is its baseline. */
function Mark({
  x,
  y,
  size = 10,
  anchor = 'middle',
  children,
}: {
  x: number;
  y: number;
  size?: number;
  anchor?: 'start' | 'middle' | 'end';
  children: ReactNode;
}) {
  return (
    <text x={x} y={y} fontSize={size} textAnchor={anchor} fill="currentColor" stroke="none">
      {children}
    </text>
  );
}

/** Lettering that differs from one device to the next, drawn as blocks of strokes. */
function Lettering({ x, y, width }: { x: number; y: number; width: number }) {
  return (
    <path
      d={`M${x} ${y}h${width}`}
      strokeWidth={2.4}
      strokeDasharray="6 2.5"
      strokeLinecap="butt"
    />
  );
}

/** A round lamp; a lit one is tinted and throws eight short rays. */
function Lamp({ x, y, r, lit = false }: { x: number; y: number; r: number; lit?: boolean }) {
  const rays = Array.from({ length: 8 }, (_, i) => {
    const cos = Math.cos((i * Math.PI) / 4);
    const sin = Math.sin((i * Math.PI) / 4);
    const out = (d: number): string => `${round(x + cos * d)} ${round(y + sin * d)}`;
    return `M${out(r + 2.5)}L${out(r + 6)}`;
  });
  return (
    <>
      <circle cx={x} cy={y} r={r} {...(lit ? TINT : {})} />
      {lit && <path d={rays.join('')} strokeWidth={1} />}
    </>
  );
}

/** The front plate every device sits on. */
function Housing({ x, width }: { x: number; width: number }) {
  return <rect x={x} y={6} width={width} height={128} rx={6} strokeWidth={1.6} />;
}

/** Four wires numbered from the top as the rules count them; the third one is cut. */
function Wiring() {
  return (
    <>
      <Housing x={104} width={168} />
      <Lamp x={188} y={17} r={4} lit />
      <rect x={118} y={28} width={12} height={92} rx={2} />
      <rect x={246} y={28} width={12} height={92} rx={2} />
      {[38, 62, 86, 110].map((y, i) => (
        <g key={y}>
          <Mark x={98} y={y + 3.5} anchor="end">
            {i + 1}
          </Mark>
          <circle cx={124} cy={y} r={3} />
          <circle cx={252} cy={y} r={3} />
          <path
            d={
              i === 2
                ? `M127 ${y}Q158 ${y + 3} 179 ${y + 8}M197 ${y + 8}Q218 ${y + 3} 249 ${y}`
                : `M127 ${y}Q188 ${y + 8} 249 ${y}`
            }
            strokeWidth={2.2}
          />
        </g>
      ))}
      {/* the cutter, open over the cut */}
      <circle cx={183} cy={73} r={3.2} />
      <circle cx={193} cy={73} r={3.2} />
      <path d="M185 76L193 89M191 76L183 89" />
    </>
  );
}

/** Marks that stand for a symbol: no letter, and none the keypad really shows. */
const GLYPHS = [
  'M0 -10L9 0L0 10L-9 0ZM2 0A2 2 0 1 1 -2 0A2 2 0 1 1 2 0',
  'M-6 -9L5 -2L-5 3L6 9',
  'M-8 -7H4M-4 0H8M-8 7H4',
  'M-7 -7L7 7M7 -7L-7 7M-9 0H9',
];

/** Four keys with a symbol each and a lamp over it; the second key is lit. */
function Keypad() {
  return (
    <>
      <Housing x={122} width={132} />
      {GLYPHS.map((glyph, i) => {
        const x = 137 + (i % 2) * 56;
        const y = 19 + Math.floor(i / 2) * 56;
        const lit = i === 1;
        return (
          <g key={glyph}>
            <rect x={x} y={y} width={46} height={46} rx={3} {...(lit ? TINT : {})} />
            <circle cx={x + 23} cy={y + 7} r={2.5} {...(lit ? GLOW : {})} />
            <path d={glyph} transform={`translate(${x + 23} ${y + 28})`} />
          </g>
        );
      })}
    </>
  );
}

/** A five-pointed star around (x, y). */
function star(x: number, y: number, outer: number, inner: number): string {
  const points = Array.from({ length: 10 }, (_, k) => {
    const angle = -Math.PI / 2 + (k * Math.PI) / 5;
    const r = k % 2 === 0 ? outer : inner;
    return `${round(x + r * Math.cos(angle))} ${round(y + r * Math.sin(angle))}`;
  });
  return `M${points.join('L')}Z`;
}

/** The bank's six levers: whether the lamp is on, a marking band is there, the lever is up. */
const BANK = [
  { lit: true, band: false, up: true },
  { lit: false, band: true, up: false },
  { lit: true, band: true, up: false },
  { lit: true, band: false, up: true },
  { lit: false, band: false, up: true },
  { lit: false, band: true, up: false },
];

/** Six levers in a row, each under its number, lamp and marking; the fourth has the star. */
function Switches() {
  return (
    <>
      <Housing x={60} width={256} />
      {BANK.map(({ lit, band, up }, i) => {
        const x = 88 + i * 40;
        return (
          <g key={x}>
            <Mark x={x} y={20} size={9}>
              {i + 1}
            </Mark>
            <circle cx={x} cy={30} r={3.5} {...(lit ? GLOW : {})} />
            {band ? (
              <path d={`M${x - 9} 39h18v7h-18z${hatch(x - 9, 39, 18, 7, 3)}`} strokeWidth={0.8} />
            ) : (
              <rect
                x={x - 9}
                y={39}
                width={18}
                height={7}
                strokeDasharray="2 2"
                strokeWidth={0.8}
              />
            )}
            <rect x={x - 4.5} y={64} width={9} height={56} rx={4.5} />
            <rect x={x - 8} y={up ? 66 : 106} width={16} height={12} rx={2} {...TINT} />
          </g>
        );
      })}
      <path d={star(208, 54, 5.5, 2.3)} {...TINT} />
    </>
  );
}

/** Four pads in a square, the second lit, and the alarm counter beside them. */
function Simon() {
  return (
    <>
      <Housing x={96} width={184} />
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={i}
          x={114 + (i % 2) * 52}
          y={22 + Math.floor(i / 2) * 52}
          width={44}
          height={44}
          rx={6}
          {...(i === 1 ? TINT : {})}
        />
      ))}
      <Mark x={248} y={58} size={9}>
        ALARME
      </Mark>
      <rect x={232} y={64} width={32} height={22} rx={2} />
      <Mark x={248} y={80} size={14}>
        0
      </Mark>
    </>
  );
}

/** The big button with its label across it, the colour strip beside it. */
function Button() {
  return (
    <>
      <Housing x={100} width={176} />
      <circle cx={166} cy={70} r={52} />
      <circle cx={166} cy={70} r={44} />
      <rect x={126} y={61} width={80} height={18} rx={2} />
      <Lettering x={134} y={70} width={64} />
      <path d={`M238 22h18v96h-18z${hatch(238, 22, 18, 96)}`} strokeWidth={0.8} />
    </>
  );
}

/** The display's digit over four labelled buttons; the stage lamps at the side. */
function Memory() {
  return (
    <>
      <Housing x={100} width={176} />
      <rect x={120} y={16} width={112} height={50} rx={3} />
      <Mark x={176} y={54} size={34}>
        3
      </Mark>
      {['2', '4', '1', '3'].map((label, j) => (
        <g key={j}>
          <rect x={120 + j * 30} y={76} width={22} height={44} rx={2} />
          <Mark x={131 + j * 30} y={103} size={13}>
            {label}
          </Mark>
        </g>
      ))}
      {[0, 1, 2, 3, 4].map((k) => (
        <rect
          key={k}
          x={248}
          y={18 + k * 21}
          width={14}
          height={14}
          rx={2}
          {...(k > 2 ? TINT : {})}
        />
      ))}
    </>
  );
}

/** The 16 steps of the frequency dial, every fifth one longer. */
const MORSE_SCALE = Array.from(
  { length: 16 },
  (_, i) => `M${150 + i * 10} ${i % 5 === 0 ? 36 : 40}V48`,
).join('');

/** The signal lamp over the send key; the frequency dial with its scale and read-out. */
function Morse() {
  return (
    <>
      <Housing x={40} width={296} />
      <Lamp x={88} y={46} r={14} lit />
      <rect x={56} y={92} width={64} height={28} rx={4} />
      <Mark x={88} y={110} size={11}>
        SENDEN
      </Mark>
      <path d={`M146 48H304${MORSE_SCALE}`} />
      <path d="M210 52l-5 8h10z" {...TINT} />
      <Mark x={304} y={32} size={9} anchor="end">
        MHz
      </Mark>
      <rect x={150} y={80} width={26} height={22} rx={3} />
      <path d="M167 85l-8 6 8 6z" />
      <rect x={184} y={80} width={82} height={22} rx={3} />
      <Lettering x={196} y={91} width={58} />
      <rect x={274} y={80} width={26} height={22} rx={3} />
      <path d="M283 85l8 6-8 6z" />
    </>
  );
}

/** The field's top left corner, the side of a cell and the cells a side. */
const MAZE = { x: 137, y: 24, cell: 17, size: 6 };

/**
 * The navigation console: the 6 × 6 field with its letters and numbers, the
 * marker and the goal — and no walls, which only the Schaltplan shows.
 */
function Maze() {
  const { x, y, cell, size } = MAZE;
  const span = size * cell;
  const lines = Array.from({ length: size - 1 }, (_, i) => {
    const at = (i + 1) * cell;
    return `M${x + at} ${y}V${y + span}M${x} ${y + at}H${x + span}`;
  });
  return (
    <>
      {Array.from({ length: size }, (_, i) => (
        <g key={i}>
          <Mark x={x + i * cell + cell / 2} y={y - 6} size={9}>
            {'ABCDEF'[i]}
          </Mark>
          <Mark x={x - 6} y={y + i * cell + 12} size={9} anchor="end">
            {i + 1}
          </Mark>
        </g>
      ))}
      <path d={lines.join('')} strokeWidth={0.6} strokeOpacity={0.4} />
      <rect x={x} y={y} width={span} height={span} strokeWidth={1.6} />
      <circle cx={x + cell / 2} cy={y + 5.5 * cell} r={5} {...TINT} />
      <path d={`M${x + 5.5 * cell} ${y + 2}l6.5 11h-13z`} {...TINT} />
    </>
  );
}

/** One big button under two lamps, one for each press. */
function ButtonSync() {
  return (
    <>
      <Housing x={124} width={128} />
      <Lamp x={168} y={24} r={4.5} lit />
      <Lamp x={208} y={24} r={4.5} />
      <circle cx={188} cy={84} r={40} />
      <circle cx={188} cy={84} r={32} />
    </>
  );
}

/** Where the main switch's two levers stand, across. */
const LEVERS = [158, 218] as const;

/**
 * The main switch a sync station is drawn as where its style says lever: a
 * plate over two levers side by side, each in its slot between AUS at the
 * top and EIN at the foot, a lamp over each — the first lit, its partner
 * there. Both stand at AUS.
 */
function LeverSwitch() {
  return (
    <>
      <Housing x={108} width={160} />
      <rect x={124} y={14} width={128} height={18} rx={2} {...TINT} />
      <Lettering x={138} y={23} width={100} />
      {LEVERS.map((x, i) => (
        <g key={x}>
          <Lamp x={x} y={45} r={4} lit={i === 0} />
          <rect x={x - 6} y={58} width={12} height={66} rx={6} />
          <Mark x={x + 21} y={68} size={7} anchor="start">
            AUS
          </Mark>
          <Mark x={x + 21} y={122} size={7} anchor="start">
            EIN
          </Mark>
          <path d={`M${x} 66V78`} strokeWidth={3} />
          <rect x={x - 17} y={60} width={34} height={10} rx={3} {...TINT} />
        </g>
      ))}
    </>
  );
}

/** A Schalter on its plate around (x, 72): the lever up for AN, down for AUS. */
function ToggleSwitch({ x, on }: { x: number; on: boolean }) {
  return (
    <>
      <rect x={x - 9} y={48} width={18} height={48} rx={3} />
      <path d={`M${x} 72V${on ? 58 : 86}`} strokeWidth={2.2} />
      <circle cx={x} cy={72} r={3} />
      <circle cx={x} cy={on ? 56 : 88} r={4.5} {...TINT} />
    </>
  );
}

/** A Drehregler around (x, 72): the knob, a tick for each of its 5 levels, the pointer on one. */
function Dial({ x, level }: { x: number; level: number }) {
  // The levels run from the lower left over the top to the lower right, 60° apart.
  const towards = (step: number, r: number): string => {
    const angle = ((150 + step * 60) * Math.PI) / 180;
    return `${round(x + r * Math.cos(angle))} ${round(72 + r * Math.sin(angle))}`;
  };
  const ticks = [0, 1, 2, 3, 4].map((step) => `M${towards(step, 16)}L${towards(step, 20)}`);
  return (
    <>
      <path d={ticks.join('')} strokeWidth={1} />
      <circle cx={x} cy={72} r={12} {...TINT} />
      <path d={`M${x} 72L${towards(level - 1, 9)}`} strokeWidth={2} />
    </>
  );
}

/** A Taster around (x, 72): a round cap in its square bezel. */
function PushButton({ x }: { x: number }) {
  return (
    <>
      <rect x={x - 13} y={59} width={26} height={26} rx={4} />
      <circle cx={x} cy={72} r={8} {...TINT} />
    </>
  );
}

/**
 * A relay console: a Schalter at AN, a Drehregler, a Taster and a Schalter
 * at AUS, each over its name plate, under a strip of lamps.
 */
function Relay() {
  return (
    <>
      <Housing x={70} width={236} />
      <rect x={94} y={14} width={188} height={16} rx={8} />
      {Array.from({ length: 8 }, (_, k) => (
        <circle key={k} cx={106 + k * 24} cy={22} r={4} {...(k < 3 ? GLOW : {})} />
      ))}
      <ToggleSwitch x={119} on />
      <Dial x={165} level={4} />
      <PushButton x={211} />
      <ToggleSwitch x={257} on={false} />
      {[119, 165, 211, 257].map((x) => (
        <g key={x}>
          <rect x={x - 17} y={112} width={34} height={14} rx={2} />
          <Lettering x={x - 10} y={119} width={20} />
        </g>
      ))}
    </>
  );
}

type Shape = 'circle' | 'triangle' | 'square';
const SHAPES: readonly Shape[] = ['circle', 'triangle', 'square'];
/** Four colours told apart in one ink: from bare to nearly solid. */
const TONES = [0, 0.25, 0.5, 0.8];

/** One coloured token of the Signalkette, its colour drawn as a tone of the ink. */
function Token({ shape, x, y, tone }: { shape: Shape; x: number; y: number; tone: number }) {
  const fill = { fill: 'currentColor', fillOpacity: TONES[tone] ?? 0 };
  switch (shape) {
    case 'circle':
      return <circle cx={x} cy={y} r={8} {...fill} />;
    case 'triangle':
      return <path d={`M${x} ${y - 8.5}L${x + 8.5} ${y + 6.5}H${x - 8.5}Z`} {...fill} />;
    case 'square':
      return <rect x={x - 7} y={y - 7} width={14} height={14} {...fill} />;
  }
}

/** The sending console's row of four tokens, an arrow, the receiving console's 3 × 4 keys. */
function Signal() {
  const sent: [Shape, number][] = [
    ['circle', 1],
    ['triangle', 3],
    ['square', 0],
    ['triangle', 2],
  ];
  return (
    <>
      <rect x={10} y={30} width={150} height={80} rx={6} strokeWidth={1.6} />
      <Mark x={85} y={45} size={9}>
        PULT A
      </Mark>
      <rect x={22} y={52} width={126} height={44} rx={3} />
      {sent.map(([shape, tone], i) => (
        <Token key={i} shape={shape} x={40 + i * 30} y={75} tone={tone} />
      ))}
      <path d="M170 70H204M197 64l7 6-7 6" />
      <rect x={214} y={6} width={152} height={128} rx={6} strokeWidth={1.6} />
      <Mark x={290} y={20} size={9}>
        PULT B
      </Mark>
      {Array.from({ length: 12 }, (_, k) => {
        const [col, row] = [k % 4, Math.floor(k / 4)];
        const [x, y] = [225 + col * 34, 28 + row * 34];
        return (
          <g key={k}>
            <rect x={x} y={y} width={28} height={28} rx={3} />
            <Token shape={SHAPES[(row + col) % 3] ?? 'circle'} x={x + 14} y={y + 14} tone={col} />
          </g>
        );
      })}
    </>
  );
}

/** The Signalkette's colours as the legend names them, left to right, each with its pattern. */
const PATTERN_KEY = [
  { colour: 'rot', name: 'ROT', pattern: 'glatt' },
  { colour: 'blau', name: 'BLAU', pattern: 'Punkte' },
  { colour: 'gruen', name: 'GRÜN', pattern: 'Streifen' },
  { colour: 'gelb', name: 'GELB', pattern: 'Ring' },
] as const;

/** Where the key's discs stand: the first one's centre, the step between them, their radius. */
const DISC = { x: 59, y: 52, step: 86, r: 21 };
/** How far in from a disc's edge its pattern stays. */
const PATTERN_MARGIN = 4;

/** A staggered grid of dot centres, 6 units apart, that keeps clear of the disc's edge. */
function dotsOn(cx: number, cy: number): [number, number][] {
  const dots: [number, number][] = [];
  for (let row = -3; row <= 3; row++) {
    for (let col = -3; col <= 3; col++) {
      const x = cx + col * 6 + (row % 2 === 0 ? 0 : 3);
      const y = cy + row * 5.2;
      if (Math.hypot(x - cx, y - cy) <= DISC.r - PATTERN_MARGIN - 1.5) {
        dots.push([round(x), round(y)]);
      }
    }
  }
  return dots;
}

/** Stripes rising to the right, 7 units apart, cut off short of the disc's edge, as one path. */
function stripesOn(cx: number, cy: number): string {
  const inner = DISC.r - PATTERN_MARGIN;
  const half = Math.SQRT1_2;
  return [-2, -1, 0, 1, 2]
    .map((k) => {
      const offset = k * 7;
      const reach = Math.sqrt(inner * inner - offset * offset);
      const [mx, my] = [cx + offset * half, cy + offset * half];
      return (
        `M${round(mx - reach * half)} ${round(my + reach * half)}` +
        `L${round(mx + reach * half)} ${round(my - reach * half)}`
      );
    })
    .join('');
}

/** The pattern a colour carries, over its disc around (cx, cy); a plain one has none. */
function PatternMarks({ pattern, cx, cy }: { pattern: SignalPattern; cx: number; cy: number }) {
  switch (pattern) {
    case 'plain':
      return null;
    case 'dots':
      return (
        <g fill="currentColor" stroke="none">
          {dotsOn(cx, cy).map(([x, y]) => (
            <circle key={`${x} ${y}`} cx={x} cy={y} r={1.5} />
          ))}
        </g>
      );
    case 'stripes':
      return <path d={stripesOn(cx, cy)} strokeWidth={1.8} />;
    case 'ring':
      return <circle cx={cx} cy={cy} r={8} strokeWidth={2.6} />;
  }
}

/**
 * The Signalkette's four colours as round signs side by side, each in the
 * pattern it carries at the consoles, with the colour and the pattern
 * lettered under it: the legend's key for whoever cannot tell the colours.
 */
function SignalPatterns() {
  return (
    <>
      {PATTERN_KEY.map(({ colour, name, pattern }, i) => {
        const cx = DISC.x + i * DISC.step;
        return (
          <g key={colour}>
            <circle cx={cx} cy={DISC.y} r={DISC.r} strokeWidth={1.6} {...TINT} />
            <PatternMarks pattern={SIGNAL_PATTERNS[colour]} cx={cx} cy={DISC.y} />
            <Mark x={cx} y={96} size={11}>
              {name}
            </Mark>
            <Mark x={cx} y={112} size={10}>
              {pattern}
            </Mark>
          </g>
        );
      })}
    </>
  );
}

/** The meter's pivot and the radius of its scale. */
const DIAL = { x: 281, y: 76, r: 44 };

/** The point at `angle` degrees (clockwise from east) and `r` units out from the meter's pivot. */
function onDial(angle: number, r: number): string {
  const rad = (angle * Math.PI) / 180;
  return `${round(DIAL.x + r * Math.cos(rad))} ${round(DIAL.y + r * Math.sin(rad))}`;
}

/**
 * Two consoles side by side: at A the box with five wires numbered from the
 * top, the third cut; at B the meter — a needle over a scale, under it a key
 * for each wire's number.
 */
function Circuit() {
  const ticks = Array.from({ length: 7 }, (_, k) => {
    const angle = 205 + (k * 130) / 6;
    return `M${onDial(angle, k % 2 === 0 ? 35 : 38)}L${onDial(angle, DIAL.r)}`;
  });
  const arc = `M${onDial(205, DIAL.r)}A${DIAL.r} ${DIAL.r} 0 0 1 ${onDial(335, DIAL.r)}`;
  return (
    <>
      <rect x={28} y={6} width={150} height={128} rx={6} strokeWidth={1.6} />
      <Mark x={103} y={18} size={9}>
        PULT A
      </Mark>
      <rect x={40} y={22} width={10} height={102} rx={2} />
      <rect x={156} y={22} width={10} height={102} rx={2} />
      {[32, 52, 72, 92, 112].map((y, i) => (
        <g key={y}>
          <Mark x={22} y={y + 3.5} anchor="end">
            {i + 1}
          </Mark>
          <circle cx={45} cy={y} r={2.6} />
          <circle cx={161} cy={y} r={2.6} />
          <path
            d={
              i === 2
                ? `M48 ${y}Q72 ${y + 3} 93 ${y + 8}M113 ${y + 8}Q134 ${y + 3} 158 ${y}`
                : `M48 ${y}Q103 ${y + 7} 158 ${y}`
            }
            strokeWidth={2.2}
          />
        </g>
      ))}
      <rect x={206} y={6} width={150} height={128} rx={6} strokeWidth={1.6} />
      <Mark x={281} y={18} size={9}>
        PULT B
      </Mark>
      <rect x={220} y={24} width={122} height={60} rx={3} />
      <path d={`${arc}${ticks.join('')}`} />
      <Mark x={262} y={74} size={9}>
        V
      </Mark>
      <path d={`M${DIAL.x} ${DIAL.y}L${onDial(300, 38)}`} strokeWidth={1.6} />
      <circle cx={DIAL.x} cy={DIAL.y} r={3} {...TINT} />
      {[1, 2, 3, 4, 5].map((key, k) => (
        <g key={key}>
          <rect x={224 + k * 24} y={96} width={18} height={22} rx={2} />
          <Mark x={233 + k * 24} y={111} size={10}>
            {key}
          </Mark>
        </g>
      ))}
    </>
  );
}

/** The rack's six units, top to bottom: its name, whether its LED burns and its switch is up. */
const RACK_UNITS = [
  { name: 'NETZ', lit: true, on: true },
  { name: 'DNS', lit: true, on: true },
  { name: 'DB', lit: true, on: true },
  { name: 'AUTH', lit: false, on: false },
  { name: 'WEB', lit: false, on: false },
  { name: 'MAIL', lit: true, on: true },
] as const;

/**
 * The Serverraum: on the left its six services as the rack's cabling diagram draws them —
 * derived from the plan's dependencies (puzzles/RackDiagram.tsx), every LED dark on paper — an
 * arrow from every dependency to the service that needs it, NETZ first; on the right a small
 * rack of six units, each with its name, an LED and a power switch.
 */
function Servers() {
  return (
    <>
      <g transform="translate(4 0)">
        <ServicesGraph leds={{}} />
      </g>
      <rect x={268} y={6} width={102} height={128} rx={5} strokeWidth={1.6} />
      <rect x={274} y={12} width={6} height={116} rx={1} />
      <rect x={358} y={12} width={6} height={116} rx={1} />
      {RACK_UNITS.map(({ name, lit, on }, k) => {
        const y = 15 + k * 19;
        return (
          <g key={name}>
            <rect x={284} y={y} width={70} height={16} rx={1.5} />
            <Mark x={288} y={y + 11} size={7} anchor="start">
              {name}
            </Mark>
            <circle cx={326} cy={y + 8} r={2.4} {...(lit ? GLOW : {})} />
            <rect x={335} y={y + 3} width={13} height={10} rx={2} />
            <path d={`M341.5 ${y + 8}V${on ? y + 2 : y + 14}`} strokeWidth={2} />
          </g>
        );
      })}
    </>
  );
}

/**
 * A token device's display, as both drawings of the Zugangskontrolle letter it: the account the
 * printed log logs in, its token in two groups of three, and a bar of `segments` segments, `lit`
 * of them left — 17 of a period's 30 seconds.
 */
function TokenDisplay(props: {
  x: number;
  y: number;
  width: number;
  scale: number;
  segments: number;
  lit: number;
}) {
  const { x, y, width, scale, segments, lit } = props;
  const inner = width - 20 * scale;
  const step = (inner - 24 * scale) / segments;
  const bar = { x: x + 10 * scale, y: y + 46 * scale, h: 7 * scale };
  return (
    <>
      <rect x={x} y={y} width={width} height={62 * scale} rx={4 * scale} {...TINT} />
      <Mark x={x + 10 * scale} y={y + 14 * scale} size={8 * scale} anchor="start">
        KONTO meier
      </Mark>
      <Mark x={x + width / 2} y={y + 36 * scale} size={18 * scale}>
        405 217
      </Mark>
      {Array.from({ length: segments }, (_, i) => (
        <rect
          key={i}
          x={round(bar.x + i * step)}
          y={bar.y}
          width={round(step - 1.5 * scale)}
          height={bar.h}
          {...(i < lit ? GLOW : {})}
        />
      ))}
      <Mark x={x + width - 8 * scale} y={bar.y + bar.h} size={7 * scale} anchor="end">
        17 s
      </Mark>
    </>
  );
}

/**
 * The Zugangskontrolle: on the left the terminal — its glass with the doors it asks for, the
 * session and a prompt with its cursor, over a row of keys — and on the right the token device,
 * a rounded fob round its display.
 */
function Access() {
  return (
    <>
      <rect x={12} y={6} width={200} height={100} rx={6} strokeWidth={1.6} />
      <rect x={22} y={14} width={180} height={84} rx={4} {...TINT} />
      <Lettering x={32} y={27} width={84} />
      {[41, 53].map((y) => (
        <g key={y}>
          <Lettering x={32} y={y} width={52} />
          <Lettering x={112} y={y} width={62} />
        </g>
      ))}
      <Lettering x={32} y={66} width={70} />
      <Mark x={32} y={88} anchor="start">
        {'> login meier'}
      </Mark>
      <rect x={113} y={79} width={6} height={11} {...GLOW} />
      {Array.from({ length: 9 }, (_, i) => (
        <rect key={i} x={22 + i * 20.3} y={114} width={16} height={16} rx={2} />
      ))}
      <rect x={238} y={14} width={132} height={112} rx={20} strokeWidth={1.6} />
      <Mark x={304} y={30} size={7}>
        ZK-2 TOKEN
      </Mark>
      <TokenDisplay x={248} y={40} width={112} scale={1} segments={10} lit={6} />
    </>
  );
}

/**
 * The token device close up, as the rules' second drawing shows it: the fob, its make over the
 * display, and on the display the account, the token and the bar draining to the period's end.
 */
function AccessToken() {
  return (
    <>
      <rect x={68} y={4} width={240} height={132} rx={28} strokeWidth={1.6} />
      <Mark x={188} y={22} size={9}>
        ZK-2 TOKEN
      </Mark>
      <TokenDisplay x={88} y={32} width={200} scale={1.5} segments={15} lit={9} />
    </>
  );
}

/**
 * The steps of the ladder the drawings show — a default run's six seconds of travel and three
 * of window — and how many of them are lit.
 */
const LADDER = { steps: 9, marked: 3, lit: 7 } as const;

/**
 * An LED ladder of LADDER.steps steps from its foot at `bottom` up, `step` units a step and
 * `width` wide, the lowest LADDER.lit glowing, a bracket beside its LADDER.marked marked steps
 * at the top.
 */
function Ladder(props: { x: number; bottom: number; width: number; step: number }) {
  const { x, bottom, width, step } = props;
  const top = bottom - LADDER.steps * step;
  const mark = top + LADDER.marked * step;
  return (
    <>
      {Array.from({ length: LADDER.steps }, (_, i) => (
        <rect
          key={i}
          x={x}
          y={round(bottom - (i + 1) * step + 1)}
          width={width}
          height={round(step - 2)}
          rx={1}
          {...(i < LADDER.lit ? GLOW : {})}
        />
      ))}
      <path d={`M${x + width + 4} ${top}h4V${mark}h-4`} strokeWidth={1.4} />
    </>
  );
}

/** A feeder of the Schaltfeld as the drawing of the device shows it: lamps, breaker, number. */
function Feeder({ x, lit }: { x: number; lit: readonly [boolean, boolean] }) {
  return (
    <g>
      <Lamp x={x} y={30} r={6} lit={lit[0]} />
      <Lamp x={x} y={52} r={6} lit={lit[1]} />
      <rect x={x - 9} y={70} width={18} height={30} rx={2} />
      <path d={`M${x} 92V76`} strokeWidth={3} />
      <Mark x={x} y={118} size={9}>
        {String((x - 202) / 30 + 1)}
      </Mark>
    </g>
  );
}

/** The feeders' lamps as the drawing shows them, from feeder 1: which of each pair burns. */
const FEEDER_LAMPS: readonly (readonly [boolean, boolean])[] = [
  [true, false],
  [true, true],
  [false, true],
  [true, false],
];

/**
 * The Anlaufsteuerung, one console of the two: on the left the terminal — its glass with the
 * script's lines, a gap set, and a prompt with its cursor —, on the right the Schaltfeld of four
 * feeders, each two control lamps over a breaker and its number, and the LED ladder beside them
 * with its marked steps at the top.
 */
function Startup() {
  return (
    <>
      <rect x={8} y={6} width={168} height={128} rx={6} strokeWidth={1.6} />
      <rect x={16} y={14} width={152} height={112} rx={4} {...TINT} />
      {[28, 42, 56, 70].map((y, i) => (
        <Lettering key={y} x={24} y={y} width={[96, 60, 110, 84][i] ?? 60} />
      ))}
      <Mark x={24} y={88} anchor="start">
        abgang = 2
      </Mark>
      <Mark x={24} y={114} anchor="start">
        {'> start'}
      </Mark>
      <rect x={70} y={105} width={6} height={11} {...GLOW} />
      <rect x={184} y={6} width={186} height={128} rx={6} strokeWidth={1.6} />
      {FEEDER_LAMPS.map((lit, i) => (
        <Feeder key={i} x={202 + i * 30} lit={lit} />
      ))}
      <Ladder x={326} bottom={126} width={22} step={12.4} />
    </>
  );
}

/**
 * The LED ladder close up, as the rules' second drawing shows it: its steps from the foot, the
 * pulse lit to the first marked step, and the marked steps at the top bracketed as the window.
 */
function StartupLadder() {
  return (
    <>
      <rect x={140} y={4} width={96} height={132} rx={6} strokeWidth={1.6} />
      <Ladder x={160} bottom={130} width={48} step={13.6} />
      <Mark x={250} y={34} size={9} anchor="start">
        FENSTER
      </Mark>
      <Mark x={250} y={126} size={9} anchor="start">
        IMPULS
      </Mark>
      <path d="M126 128V20m-4 6l4-6 4 6" strokeWidth={1.4} />
    </>
  );
}

/** The x of line `i` (0–4) of the Paketfilter's five, from `left`, `gap` units apart. */
const lineX = (left: number, gap: number, i: number): number => left + i * gap;

/**
 * Five lines running down into the Kern, `gap` apart from `left`, between `top` and `kern`:
 * the Kern a bar across their feet, lettered KERN.
 */
function PacketLines(props: { left: number; gap: number; top: number; kern: number }) {
  const { left, gap, top, kern } = props;
  const right = lineX(left, gap, 4);
  return (
    <>
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M${lineX(left, gap, i)} ${top}V${kern}`} strokeDasharray="2 3" />
      ))}
      <rect x={left - 10} y={kern} width={right - left + 20} height={10} rx={2} {...TINT} />
      <Mark x={(left + right) / 2} y={kern + 8} size={7}>
        KERN
      </Mark>
    </>
  );
}

/**
 * The Paketfilter's two consoles: the Sperrpult with its five lines, a few plain points on them
 * and the gate over the Kern; the Analysepult with the same lines, each packet a card of three
 * lines of print.
 */
function Firewall() {
  const cards: [number, number][] = [
    [0, 30],
    [2, 64],
    [3, 40],
  ];
  return (
    <>
      <Housing x={8} width={150} />
      <PacketLines left={30} gap={26} top={18} kern={112} />
      {cards.map(([line, y]) => (
        <circle key={line} cx={lineX(30, 26, line)} cy={y + 10} r={4} {...GLOW} />
      ))}
      <rect x={lineX(30, 26, 2) - 9} y={98} width={18} height={8} rx={1.5} strokeWidth={1.6} />
      <Housing x={176} width={192} />
      <PacketLines left={196} gap={38} top={18} kern={112} />
      {cards.map(([line, y]) => (
        <g key={line}>
          <rect x={lineX(196, 38, line) - 16} y={y} width={32} height={22} rx={2} />
          {[6, 11, 16].map((dy) => (
            <Lettering key={dy} x={lineX(196, 38, line) - 12} y={y + dy} width={22} />
          ))}
        </g>
      ))}
    </>
  );
}

/**
 * The Sperrpult's lines close up, as the policy's drawing shows them: five lines numbered from
 * the left, two points coming down, one of them ringed and ticked as a mark makes it, and the
 * gate standing over the Kern under the ringed one's line.
 */
function FirewallLines() {
  const left = 98;
  const gap = 45;
  return (
    <>
      {[0, 1, 2, 3, 4].map((i) => (
        <Mark key={i} x={lineX(left, gap, i)} y={14} size={9}>
          {i + 1}
        </Mark>
      ))}
      <PacketLines left={left} gap={gap} top={20} kern={118} />
      <circle cx={lineX(left, gap, 1)} cy={44} r={5} {...GLOW} />
      <circle cx={lineX(left, gap, 3)} cy={76} r={5} {...GLOW} />
      <circle cx={lineX(left, gap, 3)} cy={76} r={10} strokeWidth={1.6} />
      <path d={`M${lineX(left, gap, 3) + 12} ${70}l3 4l6 -8`} strokeWidth={1.6} />
      <rect x={lineX(left, gap, 3) - 14} y={102} width={28} height={10} rx={2} strokeWidth={1.8} />
      <Mark x={lineX(left, gap, 3) + 22} y={110} size={7} anchor="start">
        SPERRE
      </Mark>
    </>
  );
}

/** A device without a drawing: an empty frame naming its type, so its pages still print. */
function Frame({ of }: { of: string }) {
  return (
    <>
      <rect x={6} y={6} width={364} height={128} rx={4} strokeDasharray="5 4" />
      <Mark x={188} y={75} size={14}>
        {of}
      </Mark>
    </>
  );
}

interface Drawing {
  /** what the drawing shows, in words */
  label: string;
  draw: () => ReactNode;
}

/**
 * Every module the core knows has its drawing, and so have the Signalkette's
 * key of patterns, the main switch a sync station may be built as, the
 * Zugangskontrolle's token device and the Anlaufsteuerung's LED ladder close up, and the
 * Paketfilter's lines.
 */
const DRAWINGS: Record<
  | PuzzleDef['type']
  | typeof PATTERN_FIGURE
  | typeof LEVER_FIGURE
  | typeof TOKEN_FIGURE
  | typeof LADDER_FIGURE
  | typeof LINES_FIGURE,
  Drawing
> = {
  wiring: {
    label: 'Sicherungskasten: 4 Kabel übereinander, oben eine Kontrolllampe, ein Kabel durchtrennt',
    draw: Wiring,
  },
  keypad: {
    label: 'Tastenfeld: 4 quadratische Tasten mit je einem Zeichen, eine Taste leuchtet',
    draw: Keypad,
  },
  switches: {
    label:
      'Schalterbank: 6 Hebel nebeneinander, über jedem eine LED und eine Markierung, ' +
      'ein Schalter mit Stern',
    draw: Switches,
  },
  simon: {
    label: 'Farbtasten: 4 Tasten im Quadrat, eine leuchtet, daneben der Alarmzähler',
    draw: Simon,
  },
  button: {
    label: 'Großer runder Knopf mit Aufschrift, daneben ein senkrechter Farbstreifen',
    draw: Button,
  },
  memory: {
    label:
      'Speicherfeld: Display mit einer Ziffer über 4 beschrifteten Tasten, ' +
      'daneben 5 Stufenlampen',
    draw: Memory,
  },
  morse: {
    label: 'Funkgerät: Signallampe, Taste SENDEN und Frequenzregler mit Skala',
    draw: Morse,
  },
  maze: {
    label:
      'Navigationspult: Raster aus 6 × 6 Feldern ohne Wände, ' +
      'Kreis als Markierung, Dreieck als Ziel',
    draw: Maze,
  },
  'button-sync': {
    label: 'Großer Knopf unter 2 Lampen, eine je Druck',
    draw: ButtonSync,
  },
  [LEVER_FIGURE]: {
    label: 'Hauptschalter: ein Schild über 2 Hebeln nebeneinander, über jedem Hebel eine Lampe',
    draw: LeverSwitch,
  },
  relay: {
    label:
      'Schaltpult: 2 Schalter, ein Drehregler und ein Taster, beschriftet, ' +
      'unter einer Lampenleiste',
    draw: Relay,
  },
  signal: {
    label:
      'Zwei Pulte nebeneinander: links eine Reihe aus 4 Formen, rechts ein Raster aus 3 × 4 ' +
      'Formen, dazwischen ein Pfeil',
    draw: Signal,
  },
  [PATTERN_FIGURE]: {
    label:
      'Vier runde Zeichen nebeneinander, jedes im Muster seiner Farbe: rot glatt, ' +
      'blau mit Punkten, grün mit Streifen, gelb mit Ring',
    draw: SignalPatterns,
  },
  circuit: {
    label:
      'Sicherungskasten und Prüfpult: links 5 Kabel übereinander, eines durchtrennt, ' +
      'rechts ein Zeigerinstrument über 5 Zifferntasten',
    draw: Circuit,
  },
  servers: {
    label:
      'Dienste und Rack: 6 Kästen NETZ, DNS, DB, AUTH, MAIL und WEB, ein Pfeil von jeder ' +
      'Abhängigkeit zum Dienst, der sie braucht; rechts ein Rack mit 6 Einschüben, je ' +
      'Name, LED und Schalter',
    draw: Servers,
  },
  access: {
    label:
      'Terminal und Tokengerät: links ein Bildschirm mit Türliste und Eingabezeile über einer ' +
      'Tastenreihe, rechts ein Tokengerät mit Kontozeile, Token und Balken',
    draw: Access,
  },
  transport: {
    label: 'Kern auf einer Schiene mit zwei Schotten und einer Zielaufnahme',
    draw: () => (
      <g strokeWidth={2}>
        <path d="M32 110H180V30H342 M32 100H170V20H342" />
        <path d="M140 90V120H150V90Z M212 10V40H222V10Z" {...TINT} />
        <circle cx="32" cy="105" r="15" {...TINT} />
        <circle cx="32" cy="105" r="6" {...GLOW} />
        <circle cx="342" cy="25" r="17" />
      </g>
    ),
  },
  firewall: {
    label:
      'Sperrpult und Analysepult: links 5 Leitungen mit Punkten zum Kern und einer Sperre ' +
      'darüber, rechts dieselben 5 Leitungen, jedes Paket eine Karte mit 3 Zeilen',
    draw: Firewall,
  },
  [LINES_FIGURE]: {
    label:
      'Leitungen 1 bis 5 bis hinunter zum Kern, 2 Pakete als Punkte, eines mit Ring und ' +
      'Haken, darunter die Sperre auf seiner Leitung',
    draw: FirewallLines,
  },
  [TOKEN_FIGURE]: {
    label:
      'Tokengerät: Anzeige mit der Zeile KONTO meier, dem Token 405 217 in zwei ' +
      'Dreiergruppen und einem Balken aus Segmenten, der bis zum Wechsel abläuft, daneben 17 s',
    draw: AccessToken,
  },
  startup: {
    label:
      'Terminal und Schaltfeld: links ein Bildschirm mit Skriptzeilen, abgang = 2 und der ' +
      'Eingabe start, rechts 4 Abgänge mit je 2 Kontrollleuchten über einem Leistungsschalter ' +
      'und eine LED-Leiter, ihre obersten Stufen markiert',
    draw: Startup,
  },
  [LADDER_FIGURE]: {
    label:
      'LED-Leiter: 9 Stufen übereinander, die unteren 7 leuchten, die obersten 3 als FENSTER ' +
      'markiert, unten der Eingang des Impulses',
    draw: StartupLadder,
  },
};

function isDrawn(of: string): of is keyof typeof DRAWINGS {
  return Object.hasOwn(DRAWINGS, of);
}

/** The drawing of the device of type `of`; one the book has no drawing for gets a frame. */
export function Figure({ of }: { of: string }) {
  const drawing = isDrawn(of) ? DRAWINGS[of] : null;
  return (
    <svg
      className="figure"
      viewBox={`0 0 ${FIGURE_VIEW.width} ${FIGURE_VIEW.height}`}
      role="img"
      aria-label={drawing?.label ?? `Gerät „${of}“, ohne Zeichnung`}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {drawing === null ? <Frame of={of} /> : drawing.draw()}
    </svg>
  );
}

import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import {
  DEPENDS_ON,
  LADDER_FIGURE,
  LEVER_FIGURE,
  LINES_FIGURE,
  MODULES,
  moduleFor,
  PATTERN_FIGURE,
  puzzleDefSchema,
  SERVICES,
  serviceName,
  SIGNAL_PATTERNS,
  TOKEN_FIGURE,
  type ManualBlock,
} from '@escapelab/core';
import { Figure } from '../src/screens/Figure.js';

/** What each drawing says it shows, in German: every module the core knows. */
const SAYS: Record<string, RegExp> = {
  wiring: /^Sicherungskasten: 4 Kabel/,
  keypad: /^Tastenfeld: 4 quadratische Tasten/,
  switches: /^Schalterbank: 6 Hebel/,
  simon: /^Farbtasten: 4 Tasten im Quadrat.*Alarmzähler/,
  button: /^Großer runder Knopf mit Aufschrift.*Farbstreifen/,
  memory: /^Speicherfeld: Display mit einer Ziffer/,
  morse: /^Funkgerät: Signallampe, Taste SENDEN und Frequenzregler/,
  maze: /^Navigationspult: Raster aus 6 × 6 Feldern ohne Wände, Kreis.*Dreieck/,
  'button-sync': /^Großer Knopf unter 2 Lampen/,
  relay: /^Schaltpult: 2 Schalter, ein Drehregler und ein Taster, beschriftet/,
  signal: /^Zwei Pulte nebeneinander/,
  circuit: /^Sicherungskasten und Prüfpult: links 5 Kabel.*Zeigerinstrument über 5 Zifferntasten/,
  servers: /^Dienste und Rack: 6 Kästen .*Pfeil von jeder Abhängigkeit.*Rack mit 6 Einschüben/,
  access: /^Terminal und Tokengerät: links ein Bildschirm mit Türliste.*rechts ein Tokengerät/,
  startup: /^Terminal und Schaltfeld: links ein Bildschirm mit Skriptzeilen.*LED-Leiter/,
  transport: /^Kern auf einer Schiene mit zwei Schotten/,
  firewall: /^Sperrpult und Analysepult: links 5 Leitungen.*rechts dieselben 5 Leitungen/,
};

function drawing(of: string): { html: string; label: string } {
  const html = renderToStaticMarkup(<Figure of={of} />);
  return { html, label: /aria-label="([^"]*)"/.exec(html)?.[1] ?? '' };
}

describe('Figure', () => {
  it('has a drawing for every module the core knows', () => {
    const types = MODULES.map((module) => module.type);
    expect(Object.keys(SAYS).sort()).toEqual([...types].sort());
  });

  it.each(Object.entries(SAYS))(
    'draws %s in lines of the ink, saying what it shows',
    (type, says) => {
      const { html, label } = drawing(type);
      expect(html).toMatch(/^<svg class="figure" viewBox="0 0 376 140" role="img" aria-label="/);
      expect(label).toMatch(says);
      // Its own drawing, not the frame that names an unknown device.
      expect(html).not.toContain(`>${type}</text>`);
      expect(html).toMatch(/<(path|rect|circle) /);
      // Monochrome: every stroke and fill is the colour of the text around it.
      expect(html).toContain('stroke="currentColor"');
      expect(html).not.toMatch(/#[0-9a-f]{3,8}\b|rgba?\(/i);
    },
  );

  it('tells every device apart in words', () => {
    const labels = Object.keys(SAYS).map((type) => drawing(type).label);
    expect(new Set(labels).size).toBe(labels.length);
  });

  it('draws the maze as the navigation console its caption names, without walls', () => {
    const def = puzzleDefSchema.parse({ type: 'maze', id: 'netz', title: 'Netz' });
    const [figure] = moduleFor(def.type)
      .manual(def)
      .flatMap((section) => section.blocks)
      .filter((block) => block.kind === 'figure');
    expect(figure).toMatchObject({ of: 'maze', caption: 'Abb. 1 — Navigationspult mit Raster' });
    const { html, label } = drawing('maze');
    expect(label).toMatch(/^Navigationspult: .*ohne Wände/);
    // A wall was a heavy line across the field; the panel draws none.
    expect(html).not.toContain('stroke-width="2.6"');
  });

  it('letters the radio key SENDEN, as panel and rules call it', () => {
    const { html } = drawing('morse');
    expect(html).toContain('>SENDEN</text>');
    expect(html).not.toContain('>TX</text>');
  });

  it('draws the Signalkette’s key: each colour in its pattern, lettered as the legend prints it', () => {
    const def = puzzleDefSchema.parse({ type: 'signal', id: 'k', title: 'K', legend: true });
    const blocks = moduleFor(def.type)
      .manual(def)
      .flatMap((section) => section.blocks);
    expect(blocks.filter((block) => block.kind === 'figure').map((block) => block.of)).toEqual([
      'signal',
      PATTERN_FIGURE,
    ]);
    const { html, label } = drawing(PATTERN_FIGURE);
    expect(html).toMatch(/^<svg class="figure" viewBox="0 0 376 140" role="img" aria-label="/);
    expect(label).toBe(
      'Vier runde Zeichen nebeneinander, jedes im Muster seiner Farbe: rot glatt, ' +
        'blau mit Punkten, grün mit Streifen, gelb mit Ring',
    );
    expect(html).not.toContain(`>${PATTERN_FIGURE}</text>`);
    expect(html).not.toMatch(/#[0-9a-f]{3,8}\b|rgba?\(/i);
    // Under each sign its colour, then its pattern, in the legend's words and in its order.
    const lettering = [...html.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]);
    expect(lettering).toEqual(['ROT', 'glatt', 'BLAU', 'Punkte', 'GRÜN', 'Streifen', 'GELB', 'Ring']);
    const table = blocks.find(
      (block): block is Extract<ManualBlock, { kind: 'table' }> => block.kind === 'table',
    );
    const printed = new Map(table?.rows.map((cells) => [cells[1]?.toUpperCase(), cells[2]]));
    for (let i = 0; i < lettering.length; i += 2) {
      expect(printed.get(lettering[i]), lettering[i]).toBe(lettering[i + 1]);
    }
    // Each sign carries the pattern the consoles draw for its colour: one sign each.
    const signs = html.split('<g>').slice(1);
    expect(signs).toHaveLength(4);
    expect(SIGNAL_PATTERNS).toEqual({ rot: 'plain', blau: 'dots', gruen: 'stripes', gelb: 'ring' });
    const [plain = '', dots = '', stripes = '', ring = ''] = signs;
    expect(plain.match(/<(circle|path)\b/g)).toHaveLength(1);
    expect(dots.match(/<circle [^>]*r="1.5"/g)?.length).toBeGreaterThan(12);
    expect(stripes.match(/M[\d.]+ [\d.]+L/g)).toHaveLength(5);
    expect(ring).toMatch(/<circle cx="317" cy="52" r="8" stroke-width="2.6"><\/circle>/);
  });

  it('draws a main switch for the lever its manual names: a plate, two levers, AUS and EIN', () => {
    const lever = puzzleDefSchema.parse({ type: 'button-sync', id: 'n', title: 'N', style: 'lever' });
    const [figure] = moduleFor(lever.type)
      .manual(lever)
      .flatMap((section) => section.blocks)
      .filter((block) => block.kind === 'figure');
    expect(figure).toMatchObject({ of: LEVER_FIGURE, caption: 'Abb. 1 — Hauptschalter mit Hebeln' });
    const { html, label } = drawing(LEVER_FIGURE);
    expect(html).toMatch(/^<svg class="figure" viewBox="0 0 376 140" role="img" aria-label="/);
    expect(label).toBe(
      'Hauptschalter: ein Schild über 2 Hebeln nebeneinander, über jedem Hebel eine Lampe',
    );
    expect(label).not.toBe(drawing('button-sync').label);
    expect(html).not.toContain(`>${LEVER_FIGURE}</text>`);
    expect(html).not.toMatch(/#[0-9a-f]{3,8}\b|rgba?\(/i);
    const lettering = [...html.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]);
    expect(lettering).toEqual(['AUS', 'EIN', 'AUS', 'EIN']);
    // Two handles, each a bar across its slot.
    expect(html.match(/<rect [^>]*width="34" height="10"/g)).toHaveLength(2);
  });

  it('draws the Serverraum as its caption names it: the services’ graph and the rack', () => {
    const def = puzzleDefSchema.parse({ type: 'servers', id: 's', title: 'S' });
    const [figure] = moduleFor(def.type)
      .manual(def)
      .flatMap((section) => section.blocks)
      .filter((block) => block.kind === 'figure');
    expect(figure).toMatchObject({ of: 'servers', caption: 'Abb. 1 — Dienste und Rack' });
    const { html } = drawing('servers');
    const lettering = [...html.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]);
    // The graph's six boxes, then the rack's six units, each lettered with its service.
    expect(lettering.slice(0, 6).sort()).toEqual(SERVICES.map(serviceName).sort());
    expect(lettering.slice(6)).toEqual(SERVICES.map(serviceName));
    // One arrow for every dependency the printed table lists: a shaft and an open head each.
    const dependencies = SERVICES.flatMap((service) => DEPENDS_ON[service]).length;
    const arrows = /<path class="services-arrows" d="([^"]*)"><\/path>/.exec(html)?.[1] ?? '';
    expect(arrows.match(/M/g)).toHaveLength(2 * dependencies);
    expect(html.match(/<rect x="284"/g)).toHaveLength(6);
  });

  it('draws the token device the Zugangskontrolle’s rules show beside the token’s rules', () => {
    const def = puzzleDefSchema.parse({ type: 'access', id: 'z', title: 'Z' });
    const figures = moduleFor(def.type)
      .manual(def)
      .flatMap((section) => section.blocks)
      .filter((block) => block.kind === 'figure');
    expect(figures).toEqual([
      { kind: 'figure', of: 'access', caption: 'Abb. 1 — Terminal und Tokengerät' },
      { kind: 'figure', of: TOKEN_FIGURE, caption: 'Abb. 2 — Tokengerät mit Balken' },
    ]);
    const { html, label } = drawing(TOKEN_FIGURE);
    expect(html).toMatch(/^<svg class="figure" viewBox="0 0 376 140" role="img" aria-label="/);
    expect(label).toMatch(/^Tokengerät: Anzeige mit der Zeile KONTO meier, dem Token 405 217/);
    expect(label).not.toBe(drawing('access').label);
    expect(html).not.toContain(`>${TOKEN_FIGURE}</text>`);
    expect(html).not.toMatch(/#[0-9a-f]{3,8}\b|rgba?\(/i);
    const lettering = [...html.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]);
    expect(lettering).toEqual(['ZK-2 TOKEN', 'KONTO meier', '405 217', '17 s']);
    // A bar of fifteen segments, nine of them lit: what is left of the period.
    const segments = html.match(/<rect [^>]*height="10.5"[^>]*>/g) ?? [];
    expect(segments).toHaveLength(15);
    expect(segments.filter((rect) => rect.includes('fill-opacity="0.7"'))).toHaveLength(9);
  });

  it('frames a device it has no drawing for, naming its type, and never throws', () => {
    for (const of of ['teleporter', 'constructor', '__proto__', '']) {
      const { html, label } = drawing(of);
      expect(html).toMatch(/^<svg class="figure" viewBox="0 0 376 140" role="img"/);
      expect(label).toBe(`Gerät „${of}“, ohne Zeichnung`);
      expect(html).toContain('stroke-dasharray="5 4"');
      expect(html).toContain(`>${of}</text>`);
    }
  });
});

describe('the Paketfilter’s drawings', () => {
  it('draws the Paketfilter’s lines: five, a ringed and ticked packet, the gate', () => {
    const def = puzzleDefSchema.parse({ type: 'firewall', id: 'f', title: 'F' });
    const figures = moduleFor(def.type)
      .manual(def)
      .flatMap((section) => section.blocks)
      .filter((block) => block.kind === 'figure');
    expect(figures).toEqual([
      { kind: 'figure', of: 'firewall', caption: 'Abb. 1 — Sperrpult und Analysepult' },
      { kind: 'figure', of: LINES_FIGURE, caption: 'Abb. 2 — Leitungen, Ring und Sperre' },
    ]);
    const { html, label } = drawing(LINES_FIGURE);
    expect(label).toMatch(/^Leitungen 1 bis 5 .*eines mit Ring und Haken/);
    expect(html).not.toContain(`>${LINES_FIGURE}</text>`);
    expect(html).not.toMatch(/#[0-9a-f]{3,8}\b|rgba?\(/i);
    const lettering = [...html.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]);
    expect(lettering).toEqual(['1', '2', '3', '4', '5', 'KERN', 'SPERRE']);
    // five lines down to the Kern, two packets, one ring round one of them
    expect(html.match(/stroke-dasharray="2 3"/g)).toHaveLength(5);
    expect(html.match(/<circle [^>]*r="5"/g)).toHaveLength(2);
    expect(html.match(/<circle [^>]*r="10"/g)).toHaveLength(1);
  });
});

describe('Figure of the Anlaufsteuerung', () => {
  it('draws the LED ladder the Anlaufsteuerung’s rules show beside the window’s rules', () => {
    const def = puzzleDefSchema.parse({ type: 'startup', id: 'a', title: 'A' });
    const figures = moduleFor(def.type)
      .manual(def)
      .flatMap((section) => section.blocks)
      .filter((block) => block.kind === 'figure');
    expect(figures).toEqual([
      { kind: 'figure', of: 'startup', caption: 'Abb. 1 — Terminal und Schaltfeld' },
      { kind: 'figure', of: LADDER_FIGURE, caption: 'Abb. 2 — LED-Leiter mit Fenster' },
    ]);
    const { html, label } = drawing(LADDER_FIGURE);
    expect(label).toMatch(/^LED-Leiter: 9 Stufen .*die obersten 3 als FENSTER markiert/);
    expect(html).not.toContain(`>${LADDER_FIGURE}</text>`);
    expect(html).not.toMatch(/#[0-9a-f]{3,8}\b|rgba?\(/i);
    const lettering = [...html.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]);
    expect(lettering).toEqual(['FENSTER', 'IMPULS']);
    // Nine steps, the lowest seven lit, as the label says.
    const steps = html.match(/<rect x="160"[^>]*>/g) ?? [];
    expect(steps).toHaveLength(9);
    expect(steps.filter((rect) => rect.includes('fill-opacity="0.7"'))).toHaveLength(7);
  });
});

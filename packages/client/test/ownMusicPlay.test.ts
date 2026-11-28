import { readFileSync } from 'node:fs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MAX_SWELL_LU } from '../scripts/musicImport.js';
import { precached } from '../src/sw/build.js';
import { levelAt, powerFadeTo, still, type Fade } from '../src/world/audio.js';
import { DUCK_DB } from '../src/world/mix.js';
import {
  barOf,
  CROSSFADE_S,
  MUSIC_LEVEL,
  PREPARE_S,
  STEM_DWELL_MS,
  UNALIGNED_FADE_S,
  type Tension,
} from '../src/world/music.js';
import type { PackFile } from '../src/world/packFile.js';
import { SPEECH_PEAK, VOICE_LEVEL } from '../src/world/radioVoice.js';
import { FakeParam, fakeGraph, lastContext, type FakeContext, type FakeGain } from './fakeGraph.js';
import { elements, fakeMedia, type FakeAudio } from './fakeMedia.js';
import { foundPack, nameDefault, ROUND, SCORE_PACK, shipPacks } from './fakePacks.js';
import { loadedSamples, serveSamples } from './fakeSamples.js';

/**
 * A pack of whole songs as a run plays it (world/music.ts, packFile.ts `unaligned`): its stems
 * share no key, tempo or bars, so a change comes at once and crosses over UNALIGNED_FADE_S, equal
 * in power; the stem going is stopped as its fade ends and taken up where it stopped the next time
 * it comes; nothing of the pack is fetched before it is chosen; and the radio's duck leaves a line
 * its room over a sung piece. Against a pack of the test's own (fakePacks.ts) beside the score.
 */

/** An imported pack: every looped piece 60 s round by ROUND, as an import marks it. */
const SONGS: PackFile = {
  ...foundPack('songs'),
  unaligned: true,
  imported: { source: null, licence: null },
};
/** The same with no file for the calm stem: the score's own piece stands in its place. */
const TWO_SONGS: PackFile = {
  ...SONGS,
  id: 'two',
  pieces: { ...foundPack('two').pieces, calm: SCORE_PACK.pieces.calm },
};
/** A found pack that is no import: its tense stem goes round on bars at the score's tempo. */
const TAKT: PackFile = foundPack('takt', { tense: { loop: { bars: { bpm: 90, count: 24 } } } });
const ROUND_S = (ROUND.endMs - ROUND.fadeMs - ROUND.startMs) / 1000;
const LEAD_S = ROUND.startMs / 1000;

let blobs: string[] = [];
let fetched: string[] = [];

beforeEach(() => {
  fakeGraph();
  fakeMedia();
  vi.useFakeTimers();
  vi.setSystemTime(1_000_000);
  vi.spyOn(console, 'warn').mockImplementation(() => undefined);
  blobs = [];
  vi.spyOn(URL, 'createObjectURL').mockImplementation(() => {
    blobs.push(`blob:${blobs.length}`);
    return blobs.at(-1) as string;
  });
  vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => undefined);
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  vi.doUnmock('../src/world/packList.js');
  nameDefault('nachtschicht');
});

/** The modules afresh, SONGS and TWO_SONGS shipped beside the score. */
async function fresh() {
  vi.resetModules();
  shipPacks(SONGS, TWO_SONGS, TAKT);
  await loadedSamples();
  fetched = serveSamples();
  const music = await import('../src/world/music.js');
  const packs = await import('../src/world/musicPacks.js');
  return { music, packs };
}

const tension = (over: Partial<Tension> = {}): Tension => ({
  run: 1,
  startAt: Date.now() - 1000,
  left: 600,
  budget: 660,
  alarms: 0,
  escaping: false,
  ending: null,
  emergency: false,
  stationClock: null,
  droneTiles: Infinity,
  progress: 0,
  ...over,
});

/** The clock under pressure: the tense stem's. And an emergency: the critical one's, at once. */
const TENSE = { left: 200 };
const CRITICAL = { left: 200, emergency: true };

/** The elements that play the music file `file` now: those of its blob, not yet let go. */
function decksOf(file: string): FakeAudio[] {
  const files = fetched.filter((url) => url.startsWith('/music/') && /\.(?:m4a|mp3)$/.test(url));
  return elements.filter((element) => element.src === `blob:${files.indexOf(`/music/${file}`)}`);
}

/** The bus of the stem an element plays into: the gain a change of stem moves. */
function busOf(ctx: FakeContext, element: FakeAudio | undefined): FakeGain {
  const source = ctx.all<FakeGain & { mediaElement: unknown }>('media');
  const own = source.find((node) => node.mediaElement === element)?.outputs[0] as FakeGain;
  return own.outputs[0] as FakeGain;
}

/** The curve last laid on a gain: its values, from when, for how long. */
function lastCurve(gain: FakeGain): { values: number[]; at: number; seconds: number } {
  const curve = gain.gain.events.filter((e) => e[0] === 'curve').at(-1);
  if (curve === undefined) throw new Error('no curve on the gain');
  return { values: [...(curve[1] as Float32Array)], at: curve[2] as number, seconds: curve[3] };
}

/** A run of `pack` started: its calm stem playing from 10.3 on the audio clock. */
async function started(pack: string) {
  const { music, packs } = await fresh();
  packs.setMusicChoice({ pack, pieces: {} });
  music.setTension(tension());
  await vi.advanceTimersByTimeAsync(0);
  music.setTension(tension());
  vi.advanceTimersByTime(300);
  return { music, packs, ctx: lastContext() };
}

/** The run goes on to the audio time `at`, the calm stem's dwell over, and asks for `over`. */
function goOn(music: { setTension(t: Tension): void }, at: number, over: Partial<Tension>): void {
  vi.setSystemTime(Date.now() + STEM_DWELL_MS);
  lastContext().currentTime = at;
  music.setTension(tension(over));
  music.setTension(tension(over));
}

describe('a fade heard on the quarter sine', () => {
  it('lays the straight fade’s way as a curve from now, equal in power with its mirror', () => {
    const [up, down] = [new FakeParam(0), new FakeParam(1)];
    const rising = powerFadeTo(up as unknown as AudioParam, still(0), 5, [5.5, 8.5], 1);
    const falling = powerFadeTo(down as unknown as AudioParam, still(1), 5, [5.5, 8.5], 0);
    expect(rising).toEqual({ from: 0, to: 1, start: 5.5, end: 8.5 });
    expect([levelAt(rising, 7), levelAt(falling, 7)]).toEqual([0.5, 0.5]);
    const [, into] = up.events;
    const [, out] = down.events;
    expect(up.events[0]).toEqual(['cancel', 5]);
    expect([into?.[0], into?.[2], into?.[3]]).toEqual(['curve', 5, 3.5]);
    const [rise, fall] = [into?.[1], out?.[1]] as [Float32Array, Float32Array];
    expect([rise[0], rise.at(-1), fall[0], fall.at(-1)]).toEqual([0, 1, 1, expect.closeTo(0, 6)]);
    rise.forEach((level, i) => expect(level ** 2 + (fall[i] ?? NaN) ** 2).toBeCloseTo(1, 6));
    // Halfway up the line the sound is at 0.707, not at 0.5: the powers add up, not the levels.
    const mid = rise.findIndex((_, i) => 5 + (3.5 * i) / (rise.length - 1) >= 7);
    expect(rise[mid]).toBeGreaterThan(0.69);
  });

  it('takes a straight fade up mid-way at the level it stands at, not at its sine', () => {
    const param = new FakeParam(0);
    const line: Fade = { from: 0, to: 1, start: 5, end: 7 };
    const out = powerFadeTo(param as unknown as AudioParam, line, 6, [6.3, 9.3], 0, true);
    const curve = param.events.at(-1)?.[1] as Float32Array;
    // The line stands at 0.5 at 6 s: there the curve starts, and it follows the line on to 6.3.
    expect(curve[0]).toBeCloseTo(0.5, 6);
    expect(Math.sin((Math.PI / 2) * out.from)).toBeCloseTo(0.65, 6);
    expect(curve.at(-1)).toBeCloseTo(0, 6);
    const steps = [...curve].slice(1).map((level, i) => Math.abs(level - (curve[i] ?? 0)));
    expect(Math.max(...steps)).toBeLessThan(0.08);
  });

  it('turns round mid-way from where it is heard, with no jump', () => {
    const param = new FakeParam(0);
    const rising: Fade = powerFadeTo(param as unknown as AudioParam, still(0), 5, [5, 8], 1);
    const back = powerFadeTo(param as unknown as AudioParam, rising, 6.5, [6.5, 9.5], 0);
    expect(back).toEqual({ from: 0.5, to: 0, start: 6.5, end: 9.5 });
    const curve = param.events.at(-1)?.[1] as Float32Array;
    expect(curve[0]).toBeCloseTo(Math.sin(Math.PI / 4), 6);
    expect(curve.at(-1)).toBeCloseTo(0, 6);
  });
});

describe('the stems of an unaligned pack', () => {
  it('change at once and cross over three seconds, equal in power', async () => {
    const { music, ctx } = await started('songs');
    const [calm] = decksOf('packs/songs/calm.m4a');
    expect(calm?.plays).toBe(1);
    goOn(music, 30, TENSE);
    const [tense] = decksOf('packs/songs/tense.m4a');
    const [into, out] = [lastCurve(busOf(ctx, tense)), lastCurve(busOf(ctx, calm))];
    const span = PREPARE_S + UNALIGNED_FADE_S;
    expect([into.at, into.seconds]).toEqual([30, expect.closeTo(span, 9)]);
    expect([out.at, out.seconds]).toEqual([30, expect.closeTo(span, 9)]);
    expect([into.values[0], into.values.at(-1)]).toEqual([0, 1]);
    into.values.forEach((level, i) =>
      expect(level ** 2 + (out.values[i] ?? NaN) ** 2).toBeCloseTo(1, 6),
    );
    expect(UNALIGNED_FADE_S).toBeGreaterThan(CROSSFADE_S);
    // The song coming in starts as the change does: there is no bar to wait for.
    vi.advanceTimersByTime(PREPARE_S * 1000 - 1);
    expect(tense?.plays).toBe(0);
    vi.advanceTimersByTime(1);
    expect([tense?.plays, tense?.currentTime]).toEqual([1, 0]);
  });

  it('stop the song going as its fade ends: two are heard no longer than the fade', async () => {
    const { music, ctx } = await started('songs');
    const [calm] = decksOf('packs/songs/calm.m4a');
    goOn(music, 30, TENSE);
    await vi.advanceTimersByTimeAsync(PREPARE_S * 1000);
    expect(music.musicProbe().streams).toBe(2);
    ctx.currentTime = 30 + PREPARE_S + UNALIGNED_FADE_S - 0.05;
    music.setTension(tension(TENSE));
    expect(calm?.paused).toBe(false);
    ctx.currentTime = 30 + PREPARE_S + UNALIGNED_FADE_S + 0.01;
    music.setTension(tension(TENSE));
    vi.advanceTimersByTime(60);
    expect(calm?.paused).toBe(true);
    expect(music.musicProbe()).toMatchObject({ streams: 1, calm: 0, pressure: 1 });
    vi.advanceTimersByTime(100);
    expect(calm?.src).toBe('');
  });

  it('take a song up where it stopped, and bring its next round in on time', async () => {
    const { music, ctx } = await started('songs');
    goOn(music, 30, TENSE);
    const stopped = 30 + PREPARE_S + UNALIGNED_FADE_S + 0.01;
    ctx.currentTime = stopped;
    music.setTension(tension(TENSE));
    vi.advanceTimersByTime(200);
    // The calm song stood 23.06 s into its sound as it stopped: 10.3 was its start.
    const held = stopped + 0.05 - 10.3;
    // The pressure falls again: eight seconds held, then down under the tense stem's way out.
    vi.setSystemTime(Date.now() + 14_000);
    ctx.currentTime = 50;
    music.setTension(tension());
    music.setTension(tension());
    const [again] = decksOf('packs/songs/calm.m4a');
    if (again === undefined) throw new Error('the calm song did not come again');
    expect(lastCurve(busOf(ctx, again)).values.at(-1)).toBe(1);
    expect(again.currentTime).toBeCloseTo(held, 6);
    expect(again.plays).toBe(0);
    vi.advanceTimersByTime(PREPARE_S * 1000);
    expect(again.plays).toBe(1);
    expect(again.currentTime).toBeGreaterThan(20);
    // Its next round comes in as if it had played on from its start: a round after that start.
    const zero = 50 + PREPARE_S - held;
    ctx.currentTime = zero + ROUND_S - 0.9;
    again.currentTime = ROUND_S - 0.9;
    music.setTension(tension());
    vi.advanceTimersByTime(900);
    const [, second] = decksOf('packs/songs/calm.m4a');
    expect([second?.plays, second?.currentTime]).toEqual([1, 0]);
    const seam = ctx
      .all<FakeGain & { mediaElement: unknown }>('media')
      .find((node) => node.mediaElement === second)?.outputs[0] as FakeGain;
    expect(lastCurve(seam).at).toBeCloseTo(zero + ROUND_S + LEAD_S, 6);
  });

  it('turn a change round mid-fade without a jump as the critical stem comes at once', async () => {
    const { music, ctx } = await started('songs');
    goOn(music, 30, TENSE);
    const [tense] = decksOf('packs/songs/tense.m4a');
    const half = 30 + PREPARE_S + UNALIGNED_FADE_S / 2;
    ctx.currentTime = half;
    music.setTension(tension(CRITICAL));
    music.setTension(tension(CRITICAL));
    const out = lastCurve(busOf(ctx, tense));
    expect(out.at).toBe(half);
    expect(out.values[0]).toBeCloseTo(Math.sin(Math.PI / 4), 6);
    expect(out.values.at(-1)).toBeCloseTo(0, 6);
    const [critical] = decksOf('packs/songs/critical.m4a');
    expect(lastCurve(busOf(ctx, critical)).values.at(-1)).toBe(1);
  });

  it('keep a curve a curve where the next change is between two stems on bars', async () => {
    // The Feinwahl's calm a song, the rest the score's: calm to tense crosses on the curve, and
    // tense to critical, both on bars, would go in straight lines — but not from mid-curve.
    const { music, packs, ctx } = await started('nachtschicht');
    packs.setMusicChoice({ pack: 'nachtschicht', pieces: { calm: 'songs' } });
    music.setTension(tension());
    await vi.advanceTimersByTimeAsync(0);
    music.setTension(tension());
    music.setTension(tension());
    goOn(music, 30, TENSE);
    const [tense] = decksOf('tense.mp3');
    const bus = busOf(ctx, tense);
    expect(lastCurve(bus).at).toBe(30);
    const half = 30 + PREPARE_S + UNALIGNED_FADE_S / 2;
    ctx.currentTime = half;
    music.setTension(tension(CRITICAL));
    const out = lastCurve(bus);
    expect([out.at, out.values[0]]).toEqual([half, expect.closeTo(Math.sin(Math.PI / 4), 6)]);
    expect(out.values.at(-1)).toBeCloseTo(0, 6);
    // Nothing straight was laid on it after: its level never jumps to the line's 0.5.
    const kinds = bus.gain.events.map((event) => event[0]);
    expect(kinds.slice(kinds.lastIndexOf('curve'))).toEqual(['curve']);
  });

  it('make a change with one song in it unaligned whole: the stem on bars at once', async () => {
    // The Feinwahl's tense a song, calm and critical the score's.
    const { music, packs, ctx } = await started('nachtschicht');
    packs.setMusicChoice({ pack: 'nachtschicht', pieces: { tense: 'songs' } });
    music.setTension(tension());
    await vi.advanceTimersByTimeAsync(0);
    music.setTension(tension());
    goOn(music, 40, TENSE);
    vi.advanceTimersByTime(PREPARE_S * 1000);
    ctx.currentTime = 40 + PREPARE_S + UNALIGNED_FADE_S + 0.01;
    music.setTension(tension(TENSE));
    vi.advanceTimersByTime(200);
    // Back to the score's calm at 60: its next bar from 10.3 would be 60.97.
    vi.setSystemTime(Date.now() + 14_000);
    ctx.currentTime = 60;
    music.setTension(tension());
    music.setTension(tension());
    const [calm] = decksOf('calm.mp3');
    const into = lastCurve(busOf(ctx, calm));
    expect([into.at, into.seconds]).toEqual([60, expect.closeTo(PREPARE_S + 3, 9)]);
    expect(into.values.at(-1)).toBe(1);
    vi.advanceTimersByTime(PREPARE_S * 1000 - 10);
    expect(calm?.plays).toBe(0);
    vi.advanceTimersByTime(10);
    // At once, and from its start: a stem on bars is not taken up where it stopped.
    expect([calm?.plays, calm?.currentTime]).toEqual([1, 0]);
  });

  it('keep the score’s own changes on the bar and straight beside a song', async () => {
    const { music, packs, ctx } = await started('nachtschicht');
    packs.setMusicChoice({ pack: 'nachtschicht', pieces: { tense: 'songs' } });
    music.setTension(tension());
    await vi.advanceTimersByTimeAsync(0);
    music.setTension(tension());
    // Calm to critical, both the score's: on the bar after 30.3, 31.63, in straight lines.
    goOn(music, 30, CRITICAL);
    const [critical] = decksOf('critical.mp3');
    const kinds = busOf(ctx, critical).gain.events.map((event) => event[0]);
    expect(kinds).not.toContain('curve');
    const ramp = busOf(ctx, critical).gain.ramps().at(-1);
    expect(ramp).toEqual([1, expect.closeTo(10.3 + 8 * barOf(90) + CROSSFADE_S, 6)]);
  });

  it('leave a stem on bars its bar where no song is in the change, its file late', async () => {
    const { music, packs, ctx } = await started('nachtschicht');
    // Calm to tense, both on bars: the change waits for the bar at 31.63.
    vi.setSystemTime(Date.now() + STEM_DWELL_MS);
    ctx.currentTime = 30;
    music.setTension(tension(TENSE));
    // The tense stem changes hands in place before its first pass, and the new file comes late.
    packs.setMusicChoice({ pack: 'nachtschicht', pieces: { tense: 'takt' } });
    music.setTension(tension(TENSE));
    expect(music.musicProbe().pieces.tense).toBe('takt/tense');
    ctx.currentTime = 33;
    await vi.advanceTimersByTimeAsync(0);
    music.setTension(tension(TENSE));
    ctx.currentTime = 33.5;
    music.setTension(tension(TENSE));
    const [tense] = decksOf('packs/takt/tense.m4a');
    // Its bar passed while its file came: it starts on the next one, 34.3, not as soon as it can.
    expect(10.3 + 9 * barOf(90)).toBeCloseTo(34.3, 9);
    vi.advanceTimersByTime(790);
    expect(tense?.plays).toBe(0);
    vi.advanceTimersByTime(20);
    expect([tense?.plays, tense?.currentTime]).toEqual([1, 0]);
  });

  it('take a stem up mid-way of a straight fade without a jump as a song crosses it', async () => {
    // The Feinwahl's critical a song: calm to tense is the score's, straight, on the bar at 31.63.
    const { music, packs, ctx } = await started('nachtschicht');
    packs.setMusicChoice({ pack: 'nachtschicht', pieces: { critical: 'songs' } });
    music.setTension(tension());
    await vi.advanceTimersByTimeAsync(0);
    music.setTension(tension());
    goOn(music, 30, TENSE);
    const bar = 10.3 + 8 * barOf(90);
    const [tense] = decksOf('tense.mp3');
    expect(busOf(ctx, tense).gain.ramps().at(-1)).toEqual([1, expect.closeTo(bar + 2, 6)]);
    // Halfway up the line the critical song comes at once: tense goes out from 0.5, not 0.707.
    ctx.currentTime = bar + 1;
    music.setTension(tension(CRITICAL));
    const out = lastCurve(busOf(ctx, tense));
    expect([out.at, out.values[0]]).toEqual([bar + 1, expect.closeTo(0.5, 6)]);
    expect(out.values.at(-1)).toBeCloseTo(0, 6);
  });

  it('keep the curve where a stem changes hands in place before its first pass', async () => {
    const { music, packs } = await fresh();
    packs.setMusicChoice({ pack: 'songs', pieces: {} });
    music.setTension(tension());
    // The calm song comes in on its curve; before its file is here the choice names another.
    packs.setMusicChoice({ pack: 'songs', pieces: { calm: 'two' } });
    music.setTension(tension());
    expect(music.musicProbe().pieces.calm).toBe('two/calm');
    await vi.advanceTimersByTimeAsync(0);
    music.setTension(tension());
    const [calm] = decksOf('calm.mp3');
    const kinds = busOf(lastContext(), calm).gain.events.map((event) => event[0]);
    expect(kinds).toContain('curve');
    expect(kinds).not.toContain('linear');
    expect(lastCurve(busOf(lastContext(), calm)).values.at(-1)).toBe(1);
  });

  it('cross the score’s piece that stands in an empty place as they cross each other', async () => {
    const { music, packs, ctx } = await started('two');
    expect(packs.chosenFor('calm')).toMatchObject({ key: 'two/calm', pack: 'two' });
    expect(packs.chosenFor('calm').entry).toMatchObject({ file: 'calm.mp3', unaligned: true });
    const score = { pack: 'nachtschicht', pieces: {} };
    expect(packs.chosenFor('calm', score).entry).not.toHaveProperty('unaligned');
    const [calm] = decksOf('calm.mp3');
    expect(calm?.plays).toBe(1);
    // The score's calm keeps bars at 90 bpm from 10.3: its next would be at 31.63.
    expect(10.3 + 8 * barOf(90)).toBeCloseTo(31.633, 3);
    goOn(music, 30.1, TENSE);
    const [tense] = decksOf('packs/two/tense.m4a');
    const [into, out] = [lastCurve(busOf(ctx, tense)), lastCurve(busOf(ctx, calm))];
    expect([into.at, into.seconds]).toEqual([30.1, expect.closeTo(PREPARE_S + 3, 9)]);
    expect([out.values[0], out.values.at(-1)]).toEqual([1, expect.closeTo(0, 6)]);
    // The song comes with the change, on no bar.
    vi.advanceTimersByTime(PREPARE_S * 1000);
    expect(tense?.plays).toBe(1);
    // And the score's piece is taken up where it stopped, as a song of the pack is.
    ctx.currentTime = 30.1 + PREPARE_S + UNALIGNED_FADE_S + 0.01;
    music.setTension(tension(TENSE));
    vi.advanceTimersByTime(200);
    vi.setSystemTime(Date.now() + 14_000);
    ctx.currentTime = 50;
    music.setTension(tension());
    music.setTension(tension());
    const [again] = decksOf('calm.mp3');
    expect(again?.currentTime).toBeCloseTo(30.1 + PREPARE_S + UNALIGNED_FADE_S + 0.06 - 10.3, 6);
  });

  it('take over from the score at once when picked mid-run, not at a loop point', async () => {
    const { music, packs, ctx } = await started('nachtschicht');
    const [score] = decksOf('calm.mp3');
    expect(score?.plays).toBe(1);
    ctx.currentTime = 20;
    packs.setMusicChoice({ pack: 'songs', pieces: {} });
    music.setTension(tension());
    await vi.advanceTimersByTimeAsync(0);
    music.setTension(tension());
    expect(music.musicProbe().pieces.calm).toBe('songs/calm');
    music.setTension(tension());
    const [song] = decksOf('packs/songs/calm.m4a');
    const [into, out] = [lastCurve(busOf(ctx, song)), lastCurve(busOf(ctx, score))];
    expect([into.at, into.seconds]).toEqual([20, expect.closeTo(PREPARE_S + 3, 9)]);
    expect([out.values[0], out.values.at(-1)]).toEqual([1, expect.closeTo(0, 6)]);
    vi.advanceTimersByTime(PREPARE_S * 1000);
    expect(song?.plays).toBe(1);
  });
});

describe('an imported pack nobody chose', () => {
  it('is fetched in no part by a run, and whole stems only once it is chosen', async () => {
    const { music, packs } = await started('nachtschicht');
    expect(packs.installedPacks().map((pack) => pack.id)).toContain('songs');
    expect(fetched.filter((url) => url.includes('/packs/'))).toEqual([]);
    packs.setMusicChoice({ pack: 'songs', pieces: {} });
    music.setTension(tension());
    await vi.advanceTimersByTimeAsync(0);
    expect(fetched.filter((url) => url.includes('/packs/')).sort()).toEqual(
      ['calm', 'critical', 'tense'].map((stem) => `/music/packs/songs/${stem}.m4a`),
    );
  });

  it('is fetched in no part by the menu, and is no part of an install', async () => {
    const listeners = new Map<string, () => void>();
    vi.stubGlobal('window', {
      location: { search: '', origin: 'http://lab', pathname: '/' },
      addEventListener: (type: string, listener: () => void) => listeners.set(type, listener),
      removeEventListener: () => undefined,
    });
    vi.resetModules();
    shipPacks(SONGS);
    fetched = serveSamples({ 'menu-theme': { seconds: 60 } });
    const sound = await import('../src/world/menuSound.js');
    sound.wantMenuSound('menu');
    listeners.get('keydown')?.();
    await vi.advanceTimersByTimeAsync(600);
    expect(sound.menuSoundProbe()).toMatchObject({ piece: 'menu-theme', pack: 'nachtschicht' });
    expect(fetched.filter((url) => url.includes('/packs/'))).toEqual([]);
    expect(precached('music/packs/songs/calm.m4a')).toBe(false);
    sound.wantMenuSound(null);
  });
});

describe('the pack that plays until a player picks', () => {
  it('is the one named, where the game ships it; else the score', async () => {
    vi.resetModules();
    nameDefault('songs');
    shipPacks(SONGS);
    const named = await import('../src/world/musicPacks.js');
    expect(named.DEFAULT_CHOICE).toEqual({ pack: 'songs', pieces: {} });
    expect(named.chosenFor('calm', named.DEFAULT_CHOICE).key).toBe('songs/calm');
    expect(named.installedPacks()[0]?.id).toBe('nachtschicht');
    vi.resetModules();
    nameDefault('gone');
    shipPacks(SONGS);
    const score = await import('../src/world/musicPacks.js');
    expect(score.DEFAULT_CHOICE).toEqual({ pack: 'nachtschicht', pieces: {} });
  });

  it('is, as the repository names it, a pack it ships that may be shipped', () => {
    const read = (path: string): unknown =>
      JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
    const { pack } = read('../audio/packs.default.json') as { pack: string };
    const named = read(`../audio/packs/${pack}/pack.json`) as PackFile;
    expect(named.id).toBe(pack);
    // An imported pack without its terms lies on one machine: it is no default for everyone.
    if (named.imported !== undefined) expect(named.imported.source).not.toBeNull();
    // What the tests themselves play until they pick is the score, whatever that file names.
    expect(read('./packsDefault.json')).toEqual({ pack: 'nachtschicht' });
  });
});

describe('a line on the radio over a sung piece', () => {
  /** A line's level at the master gain, dB: its peak, and its RMS some 12 dB under it. */
  const speechDb = 20 * Math.log10(VOICE_LEVEL * SPEECH_PEAK) - 12;
  /** A piece's level at the master gain with Musik at full, dB: −19 LUFS by its gain. */
  const musicDb = -19 + 20 * Math.log10(MUSIC_LEVEL);

  it('sits 20 dB and more over the music under its duck, even in the piece’s loudest', () => {
    const duck = DUCK_DB.music.voice ?? 0;
    expect(duck).toBe(-12);
    const over = speechDb - (musicDb + duck);
    expect(over).toBeGreaterThan(28);
    // The loudest three seconds an import passes without a word lie MAX_SWELL_LU over the piece.
    expect(over - MAX_SWELL_LU).toBeGreaterThanOrEqual(20);
    // Without the duck a swell would come within 9 dB of the line: the duck is what makes room.
    expect(over - MAX_SWELL_LU + duck).toBeLessThan(10);
  });
});

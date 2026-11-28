/**
 * audio.ts: the lab's one audio path, and its sound effects.
 *
 * The effects are recordings (samples.ts: ElevenLabs made them, scripts/sfx.ts), each played as
 * one buffer source into an outlet of its own; the radio's chain, its static and the two device
 * sounds whose pitch follows the game (puzzles/sounds.ts) are the only sounds still made here.
 * All levels are deliberately quiet because this plays under the players' voice chat. Every
 * sound goes into one of the mix's buses (mix.ts): the effects — this module's sounds, the
 * devices' (puzzles/sounds.ts), the partners' steps, the drones and the doors (spatial.ts) —
 * the rooms' beds (ambience.ts), the
 * music (music.ts), mission control's voice and its key (radioVoice.ts) and the plant's
 * loudspeakers (pa.ts); the buses meet in a single master gain, so the whole lab can be muted
 * in one place, and a brickwall behind it. The klaxon and the siren pull the music down while
 * they sound. This module also lends the others its small builders (gain stages, filters, a
 * sample's source, the radio's noise).
 *
 * Audio is decorative, so no public function ever throws: errors are swallowed on purpose.
 * The one shared AudioContext is created lazily on first use. While browser autoplay policy
 * keeps it suspended, one-shot effects are skipped (so they cannot queue up and all fire at
 * once later) and the next user gesture resumes it. Loops started while suspended — the
 * beds, the music, a drone's buzz — are built anyway and become audible once it resumes. A
 * recording not loaded yet, or one that failed to load, is not played (samples.ts).
 */

import { censusOf, countGraph, type GraphCensus } from './audioCount.js';
import { hold } from './audioMemory.js';
import { ownSurface, stepRate, stepTake } from './footsteps.js';
import { traceRequested } from './frameTrace.js';
import {
  buildMix,
  duck,
  setBusVolumes,
  unduck,
  VOLUME_GLIDE,
  type BusVolumes,
  type Mix,
} from './mix.js';
import { sample, sampleLoaded, type Sample, type SfxId } from './samples.js';

type AudioContextCtor = new () => AudioContext;

/** The shared context and the mix every sound of the lab ends in (mix.ts). */
export interface Engine extends Mix {
  readonly ctx: AudioContext;
}

/**
 * The lab's sound systems a page's query can switch off: `?audio-off=beds,music,spatial,reverb`.
 */
export type SoundSystem = 'beds' | 'music' | 'spatial' | 'reverb';
const SOUND_SYSTEMS: readonly SoundSystem[] = ['beds', 'music', 'spatial', 'reverb'];

/**
 * The sound systems the query string `search` switches off (`?audio-off=beds,music`): for
 * telling apart what the sound costs a slow machine, system by system. None by default.
 */
export function systemsOff(search: string): ReadonlySet<SoundSystem> {
  const named = (new URLSearchParams(search).get('audio-off') ?? '').split(',');
  return new Set(SOUND_SYSTEMS.filter((system) => named.includes(system)));
}

/** The main thread's time each sound system has taken so far, ms, on a page that counts it. */
const spent: Partial<Record<SoundSystem, number>> = {};

/**
 * Runs `work` for the sound system `system`, and on a page that counts it (`?trace=1`) adds
 * the time it took to the system's account: what the sound costs the main thread.
 */
export function timed<T>(system: SoundSystem, work: () => T): T {
  if (!counted) return work();
  const from = performance.now();
  try {
    return work();
  } finally {
    spent[system] = (spent[system] ?? 0) + performance.now() - from;
  }
}

/** The main thread's time each sound system has taken so far, ms (`timed`). */
export function timeSpent(): Partial<Record<SoundSystem, number>> {
  return { ...spent };
}

/** What the audio thread renders now (audioCount.ts): only on a page that counts it. */
export function graphCensus(): GraphCensus | null {
  return counted && engine !== null ? censusOf(engine.ctx.destination) : null;
}

const MASTER_LEVEL = 1;
const MUTE_STORAGE_KEY = 'escapelab-muted';
/** A partner's footstep at full, before it is placed (spatial.ts). */
export const STEP_LEVEL = 0.02;
/** Your own steps against a partner's: 4 dB under them — your own feet are always there. */
export const OWN_STEP_DB = -4;
/** How much louder a footstep lands at a sprint: about 2 dB. */
export const SPRINT_STEP_GAIN = 1.25;
const CHIRP_LEVEL = 0.03;
const FIND_LEVEL = 0.035;
const DRAIN_LEVEL = 0.05;
/**
 * Where the effects sit, as one level: the middle of their outlets (a door, a find, the
 * klaxon). A one-shot comes in with its peak at −3 dBFS (scripts/sfx.ts); the music is set
 * against this level (music.ts).
 */
export const EFFECTS_LEVEL = 0.04;

/** Exponential ramps cannot reach zero; this is -80 dB. */
export const SILENCE = 0.0001;
/** Scheduling headroom so main-thread jitter never clips the start of an envelope. */
export const LOOKAHEAD = 0.01;
const NOISE_SECONDS = 2;
const UNLOCK_EVENTS = ['pointerdown', 'pointerup', 'keydown', 'touchend'] as const;

/**
 * The lab with its power on: the mains hum, a loop whose RMS stands at −20 dBFS (a bed's), at
 * a level that puts it about where the synthesised hum before it sat.
 */
const POWER_LEVEL = 0.1;
const POWER_FADE_IN = 0.8;
const POWER_FADE_OUT = 0.3;
/** How long the hum takes to die once the power goes, and how far it slows meanwhile. */
const POWER_DIE_SECONDS = 1.4;
const POWER_FALL = 0.25;
/** How deep the hum sags in each drop of the flicker. */
const POWER_SAG = 0.3;
const ARC_LEVEL = 0.03;
const BANG_LEVEL = 0.07;
const CLICK_LEVEL = 0.04;
/** The emergency lights' buzz after the relay's click, faint, and how long after it. */
const BUZZ_LEVEL = 0.02;
const BUZZ_AFTER = 0.08;
const LEVER_LEVEL = 0.06;
/** An arc in a drop of the flicker fades out this long after the drop, s. */
const ARC_TAIL = 0.03;

/** The alarm's klaxon. */
const KLAXON_LEVEL = 0.045;
/** A run lost to its alarms: the klaxon again and again, weaker and slower [s, strength, speed]. */
const KLAXON_FADING = [
  [0, 1, 1],
  [0.7, 0.55, 0.9],
  [1.4, 0.3, 0.8],
] as const;
/** The escape's siren: a loop at −20 dBFS RMS, under the effects' peaks. */
const SIREN_LEVEL = 0.3;
const SIREN_FADE_IN = 0.4;
const SIREN_FADE_OUT = 0.3;
const GRIND_LEVEL = 0.05;
/**
 * The briefing's count (Game.tsx): a beep at each of its numbers, s into it, and the higher one
 * as it lifts.
 */
const BRIEFING_BEEPS: readonly (readonly [number, SfxId])[] = [
  [0, 'countdown-beep'],
  [1.2, 'countdown-beep'],
  [2.4, 'countdown-beep'],
  [3.6, 'countdown-go'],
];

/** A loop that runs until it is stopped — the power hum, the siren: its source, fade and outlet. */
interface Loop {
  readonly source: AudioBufferSourceNode;
  readonly level: GainNode;
  readonly out: GainNode;
}

/**
 * The moments of the lights failing, in seconds from when they are asked for:
 * the flicker's drops (from, to), the bang and the emergency relay's click.
 */
export interface BlackoutCue {
  readonly drops: readonly (readonly [number, number])[];
  readonly bang: number;
  readonly click: number;
}

let engine: Engine | null = null;
let engineUnavailable = false;
let noise: AudioBuffer | null = null;
/** The power hum: playing, waiting for its recording (`pending`), or none. */
let powerHum: Loop | 'pending' | null = null;
let siren: Loop | null = null;
let muted = readStoredMute();
/** The volumes: full until the settings set theirs (settings.ts, as the page starts). */
let volumes: BusVolumes = { master: 1, music: 1, effects: 1, voice: 1, ambience: 1 };
/** Whether the engine's graph is counted for the walkthrough's probe (audioCount.ts). */
let counted = false;
let unlockArmed = false;

/**
 * The one shared AudioContext, for the crew's voice (voice/mesh.ts): made on
 * first use like every sound's, and nudged to resume — from a click that
 * wakes it. Voices go to its output past the master gain, so turning the
 * lab's sound off leaves the crew audible. Null where there is no Web Audio.
 */
export function sharedAudio(): AudioContext | null {
  return audioEngine()?.ctx ?? null;
}

/**
 * The engine for a sound that lasts — a bed, the music, a drone's buzz: made on first use and
 * nudged to resume, playing or not yet (it sounds once a gesture wakes the context). Null
 * where there is no Web Audio, or once the context is closed.
 */
export function audioEngine(): Engine | null {
  try {
    const audio = getEngine();
    if (audio === null || audio.ctx.state === 'closed') return null;
    unlock();
    return audio;
  } catch {
    // Deliberately silent: without Web Audio the lab is simply not heard.
    return null;
  }
}

/**
 * The engine for a sound that happens now — a step, a chirp, a line on the radio: only while
 * the context runs, so that nothing queues up behind the autoplay lock to burst out later.
 * Null otherwise, after nudging a resume.
 */
export function playingEngine(): Engine | null {
  try {
    return runningEngine();
  } catch {
    // Deliberately silent: a missed sound is harmless.
    return null;
  }
}

/**
 * The engine where its context runs already — a run before has woken it — and null otherwise:
 * never made or nudged here, so that no context comes before a gesture (menuSound.ts).
 */
export function liveEngine(): Engine | null {
  return engine !== null && engine.ctx.state === 'running' ? engine : null;
}

function readStoredMute(): boolean {
  try {
    return localStorage.getItem(MUTE_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

/** Whether sound is currently off, remembered across visits. */
export function isMuted(): boolean {
  return muted;
}

/** Who wants to hear of the sound switch (menuSound.ts): told after every change. */
const muteListeners = new Set<() => void>();

/** Tells `listener` of every change to the sound switch; returns what stops telling it. */
export function subscribeMuted(listener: () => void): () => void {
  muteListeners.add(listener);
  return () => {
    muteListeners.delete(listener);
  };
}

/** The master gain: nothing while the sound switch mutes, else the whole lab's volume (Gesamt). */
function masterLevel(): number {
  return muted ? 0 : MASTER_LEVEL * volumes.master;
}

/**
 * Silences or restores everything at the single master gain the whole module
 * already routes through. Works before any sound has been created.
 */
export function setMuted(next: boolean): void {
  muted = next;
  try {
    localStorage.setItem(MUTE_STORAGE_KEY, next ? '1' : '0');
  } catch {
    // Storage blocked: the choice just does not survive a reload.
  }
  try {
    if (engine !== null) {
      engine.master.gain.setTargetAtTime(masterLevel(), engine.ctx.currentTime, VOLUME_GLIDE);
    }
  } catch {
    // Deliberately silent: muting must never break the game.
  }
  for (const listener of [...muteListeners]) listener();
}

/**
 * Sets the volumes, each a share of full: the whole lab's at the master gain, under the sound
 * switch's mute, and the buses' (mix.ts `setBusVolumes`) — on the engine where it is made and
 * for the engine still to come. Works before any sound has been created.
 */
export function setVolumes(next: BusVolumes): void {
  volumes = next;
  try {
    if (engine !== null) {
      const now = engine.ctx.currentTime;
      setBusVolumes(engine, next, now);
      engine.master.gain.setTargetAtTime(masterLevel(), now, VOLUME_GLIDE);
    }
  } catch {
    // Deliberately silent: a volume must never break the game.
  }
}

/** How an effect plays: from when (audio time), how fast, and until when, if it is cut short. */
interface Play {
  readonly at?: number;
  readonly rate?: number;
  readonly until?: number;
}

/**
 * The recording `id` played once on the bus `bus` at `level`: one source into an outlet of its
 * own, which goes once the source has ended. Cut short with `until`, it fades out over
 * ARC_TAIL from there. Nothing while the context is held back, or where the recording is not
 * loaded; never throws.
 */
function effect(
  id: SfxId,
  bus: 'sfx' | 'voice' | 'music' | 'ambience',
  level: number,
  play: Play = {},
): void {
  try {
    const audio = runningEngine();
    const recording = sample(id);
    if (audio === null || recording === null) return;
    const { ctx } = audio;
    const out = outlet(ctx, audio[bus], level);
    const at = play.at ?? ctx.currentTime + LOOKAHEAD;
    const source = startSample(ctx, recording, out, at, play.rate);
    source.onended = () => out.disconnect();
    if (play.until !== undefined) {
      out.gain.setValueAtTime(level, play.until);
      out.gain.linearRampToValueAtTime(0, play.until + ARC_TAIL);
      source.stop(play.until + ARC_TAIL + 0.01);
    }
  } catch {
    // Deliberately silent: whatever the effect marks shows on screen as well.
  }
}

/** One of `items` at random. */
export function pick<T>(items: readonly [T, ...T[]]): T {
  return items[Math.floor(Math.random() * items.length)] ?? items[0];
}

/**
 * How fast the countdown's beep plays with `secondsLeft` 1–10 on the clock: as recorded at 10,
 * rising by 55 Hz in 620 — the pitch the synthesised beep had — with every second gone.
 */
export function beepRate(secondsLeft: number): number {
  return 1 + ((10 - Math.min(10, Math.max(1, secondsLeft))) * 55) / 620;
}

/**
 * One tick of the final countdown. `secondsLeft` 1-10 rises in pitch as the
 * clock runs out; 0 is the thunk of the breaker as the power goes.
 */
export function countdownBeep(secondsLeft: number): void {
  if (secondsLeft <= 0) {
    effect('breaker-thunk', 'sfx', CHIRP_LEVEL);
    return;
  }
  effect('countdown-beep', 'sfx', CHIRP_LEVEL, { rate: beepRate(secondsLeft) });
}

/**
 * The briefing's count, `elapsedMs` into it: a beep at each number it shows, the last higher as
 * it lifts — only those still ahead. A run that opens with the power on has no briefing, so
 * it never counts down to its surprise.
 */
export function briefingCountdown(elapsedMs = 0): void {
  const audio = playingEngine();
  if (audio === null) return;
  const t = audio.ctx.currentTime + LOOKAHEAD - elapsedMs / 1000;
  for (const [at, id] of BRIEFING_BEEPS) {
    if (t + at >= audio.ctx.currentTime) effect(id, 'sfx', CHIRP_LEVEL, { at: t + at });
  }
}

/**
 * The own footstep on the floor under you (footsteps.ts): one of its three takes, ±5 % in speed,
 * OWN_STEP_DB under a partner's, a little louder at a sprint, whose steps also land faster
 * (sim.ts); cheap enough for ~10 calls per second.
 */
export function footstep(sprinting = false): void {
  const level = STEP_LEVEL * 10 ** (OWN_STEP_DB / 20) * (sprinting ? SPRINT_STEP_GAIN : 1);
  effect(stepTake(ownSurface()), 'sfx', level, { rate: stepRate() });
}

/**
 * The body meeting a wall, a shut door or a piece of furniture it was walked into: a soft, dull
 * thud, once a push (world/sim.ts `walk`) — a little over a footstep, ±5 % in speed.
 */
export function wallBump(): void {
  effect('wall-thud', 'sfx', STEP_LEVEL, { rate: rand(0.95, 1.05) });
}

/** A console's rising 'station ready' chirp. */
export function stationChirp(): void {
  effect('console-ready', 'sfx', CHIRP_LEVEL);
}

/** A short bright blip marking a map ping, never to be taken for the station chirp. */
export function pingBlip(): void {
  effect('ping', 'sfx', CHIRP_LEVEL);
}

/**
 * A soft rising two-note chime for a find of this player's that matters (finds.ts): rounder and
 * lower than the ping, so a find never sounds like somebody calling.
 */
export function discoveryBlip(): void {
  effect('discovery', 'sfx', CHIRP_LEVEL);
}

/** A locker door swung open: the latch, then the thin clang of its sheet metal. */
export function lockerOpen(): void {
  effect('locker-open', 'sfx', FIND_LEVEL);
}

/** A padlock coming off, then the drawer rolling out on its runners. */
export function cabinetUnlock(): void {
  effect('cabinet-unlock', 'sfx', FIND_LEVEL);
}

/** A part delivered where it belongs — the fuse into its holder: a scrape and a snap. */
export function partSeated(): void {
  effect('part-seat', 'sfx', FIND_LEVEL);
}

/** A sheet put down: the paper's swish, then the soft clack of the board meeting the desk. */
export function sheetDown(): void {
  effect('sheet-down', 'sfx', FIND_LEVEL);
}

/** How long a sheet's swish lasts at the start of its recording, before the board's clack, s. */
const SWISH_S = 0.1;

/**
 * Paper moving — a page turned, the notepad taken up: the swish the sheet's recording opens
 * with, cut before its clack, quieter, a little faster or slower each time.
 */
export function paperSwish(): void {
  const audio = playingEngine();
  if (audio === null) return;
  const at = audio.ctx.currentTime + LOOKAHEAD;
  effect('sheet-down', 'sfx', FIND_LEVEL * 0.6, { at, until: at + SWISH_S, rate: rand(0.95, 1.1) });
}

/** An emergency cleared in time: a lab instrument's glassy two-note chime, rising. */
export function emergencyOver(): void {
  effect('stage-chime', 'sfx', CHIRP_LEVEL);
}

/**
 * A station solved while this player read its rules at the source: the solve's chord, quietly
 * — the console's own sounds are its operator's.
 */
export function readerSolve(): void {
  effect('solved-chord', 'sfx', CHIRP_LEVEL * 0.4);
}

/** A book shut: the rush of air over the pages, then the dull clap of cover on block. */
export function coverShut(): void {
  effect('book-shut', 'sfx', FIND_LEVEL);
}

/** A pencil taking a block down: three quick strokes of graphite on paper. */
export function pencilScratch(): void {
  effect('pencil', 'sfx', CHIRP_LEVEL, { rate: rand(0.92, 1.08) });
}

/**
 * Mission control keying the radio: a crackle and the press-to-talk key's click. Only for a
 * line no recording speaks — a custom mission's, a note of the last shift: a recorded line
 * keys its own squelch (radioVoice.ts).
 */
export function radioChirp(): void {
  effect('radio-key', 'voice', CHIRP_LEVEL);
}

/**
 * The power draining away, for penalties and the lights failing: a whine sagging into the
 * dark. `delaySec` puts it later on the audio clock.
 */
export function powerDrain(delaySec = 0): void {
  const audio = playingEngine();
  if (audio === null) return;
  const at = audio.ctx.currentTime + LOOKAHEAD + delaySec;
  effect('power-down', 'sfx', DRAIN_LEVEL, { at });
}

/**
 * Idempotent. The lab with its power on (the cold open, coldOpen.ts): the mains hum under
 * everything, fading in over ~0.8 s, until the lights fail or `stopPowerHum` ends it. Where its
 * recording is still loading, it starts once it has, if it is still wanted then.
 */
export function startPowerHum(): void {
  try {
    if (powerHum !== null) return;
    const audio = getEngine();
    if (audio === null || audio.ctx.state === 'closed') return;
    unlock();
    const now = buildLoop(audio, sample('mains-hum'), POWER_LEVEL, POWER_FADE_IN);
    if (now !== null) {
      powerHum = now;
      return;
    }
    powerHum = 'pending';
    void sampleLoaded('mains-hum').then((recording) => {
      if (powerHum === 'pending') {
        powerHum = buildLoop(audio, recording, POWER_LEVEL, POWER_FADE_IN);
      }
    });
  } catch {
    // Deliberately silent: the lit lab still looks lit.
  }
}

/** Fades the power hum out in ~0.3 s and stops it. Safe when none plays. */
export function stopPowerHum(): void {
  try {
    const hum = powerHum;
    powerHum = null;
    if (hum !== null && hum !== 'pending' && engine !== null) {
      fadeAway(hum, engine.ctx.currentTime, POWER_FADE_OUT);
    }
  } catch {
    // Deliberately silent: the hum's nodes are released with the context at the latest.
  }
}

/**
 * The lights failing, scheduled at once on the audio clock: contacts arcing in every drop of
 * the flicker while the power hum sags with it, then the breaker's thunk, the hum dying as it
 * slows and the power draining away, the emergency relay's click and the emergency lights'
 * buzz.
 */
export function blackoutSounds(cue: BlackoutCue): void {
  try {
    const hum = powerHum === 'pending' ? null : powerHum;
    powerHum = null;
    const audio = runningEngine();
    if (audio === null) {
      if (hum !== null && engine !== null) windDown(hum, engine.ctx.currentTime, 0.05, 1);
      return;
    }
    const t = audio.ctx.currentTime + LOOKAHEAD;
    if (hum !== null) {
      sag(hum.level.gain, t, cue.drops);
      windDown(hum, t + cue.bang, POWER_DIE_SECONDS, POWER_FALL);
    }
    for (const [from, to] of cue.drops) {
      effect('short-arc', 'sfx', ARC_LEVEL, { at: t + from, until: t + to });
    }
    effect('breaker-thunk', 'sfx', BANG_LEVEL, { at: t + cue.bang });
    effect('power-down', 'sfx', DRAIN_LEVEL, { at: t + cue.bang });
    effect('relay-click', 'sfx', CLICK_LEVEL, { at: t + cue.click });
    effect('emergency-buzz', 'sfx', BUZZ_LEVEL, { at: t + cue.click + BUZZ_AFTER });
  } catch {
    // Deliberately silent: the lights fail on screen as well.
  }
}

/** A heavy main switch thrown home: the latch letting go, then the lever's chunk into its stop. */
export function leverChunk(): void {
  effect('lever-chunk', 'sfx', LEVER_LEVEL);
}

/** How long the recording `id` sounds from where its sound starts, s; 0 where it is not loaded. */
function lengthOf(id: SfxId): number {
  const recording = sample(id);
  return recording === null ? 0 : recording.buffer.duration - recording.start;
}

/**
 * A short klaxon for an alarm: two harsh blasts of a horn, the music pulled 6 dB down under
 * them (mix.ts).
 */
export function klaxon(): void {
  const audio = playingEngine();
  if (audio === null) return;
  const t = audio.ctx.currentTime + LOOKAHEAD;
  effect('klaxon', 'sfx', KLAXON_LEVEL, { at: t });
  duck(audio, 'alarm', t, t + lengthOf('klaxon'), audio.ctx.currentTime);
}

/** The alarm's sting at its peak: a step under the klaxon's horn. */
const ALARM_STING_LEVEL = 0.035;

/**
 * The music's answer to an alarm (music.ts, at every alarm while it plays): a two-second
 * stinger of brass and strings, on the effects' bus.
 */
export function alarmSting(): void {
  const audio = playingEngine();
  if (audio === null) return;
  const t = audio.ctx.currentTime + LOOKAHEAD;
  effect('alarm-sting', 'sfx', ALARM_STING_LEVEL, { at: t });
  duck(audio, 'alarm', t, t + lengthOf('alarm-sting'), audio.ctx.currentTime);
}

/**
 * The klaxon of a run lost to its alarms: blasting again and again, each time weaker and
 * slower, as the emergency supply gives out.
 */
export function klaxonFade(): void {
  const audio = playingEngine();
  if (audio === null) return;
  const t = audio.ctx.currentTime + LOOKAHEAD;
  let until = t;
  for (const [after, strength, rate] of KLAXON_FADING) {
    effect('klaxon', 'sfx', KLAXON_LEVEL * strength, { at: t + after, rate });
    until = t + after + lengthOf('klaxon') / rate;
  }
  duck(audio, 'alarm', t, until, audio.ctx.currentTime);
}

/** A room's lights coming on: the relay pulling in, then the tubes striking. */
export function lightsOnClick(): void {
  const audio = playingEngine();
  if (audio === null) return;
  const t = audio.ctx.currentTime + LOOKAHEAD;
  effect('relay-click', 'sfx', CLICK_LEVEL, { at: t });
  effect('tube-strike', 'sfx', CLICK_LEVEL * 0.6, { at: t + 0.12 });
}

/**
 * Idempotent. The escape's siren: two tones taking turns, looping quietly under everything —
 * fading in over ~0.4 s, the music 6 dB down under it — until `stopSiren` ends it.
 */
export function startSiren(): void {
  try {
    if (siren !== null) return;
    const audio = getEngine();
    if (audio === null || audio.ctx.state === 'closed') return;
    unlock();
    siren = buildLoop(audio, sample('siren'), SIREN_LEVEL, SIREN_FADE_IN);
    const now = audio.ctx.currentTime;
    if (siren !== null) duck(audio, 'siren', now, Infinity, now);
  } catch {
    // Deliberately silent: the hatch and the red light say it as well.
  }
}

/** Fades the siren out in ~0.3 s and stops it. Safe when none plays. */
export function stopSiren(): void {
  try {
    const current = siren;
    siren = null;
    if (current !== null && engine !== null) {
      const now = engine.ctx.currentTime;
      fadeAway(current, now, SIREN_FADE_OUT);
      unduck(engine, 'siren', now + SIREN_FADE_OUT, now);
    }
  } catch {
    // Deliberately silent: the siren's nodes are released with the context at the latest.
  }
}

/**
 * How long the hatch grinds open, s: the screen's own (escape.ts EXIT_GRIND_MS), on which the
 * leaves strike their stops.
 */
export const HATCH_OPEN_S = 2;
/** The grind gives way to the leaves striking home over this long, s. */
const HATCH_HANDOVER_S = 0.06;

/**
 * The hatch grinding open: steel on steel over a straining motor, then — as the leaves strike
 * their stops on screen, HATCH_OPEN_S on — the boom of them hitting home and the shaft's air
 * rushing up. Where that recording is not there, the grind plays out with the clunk it ends on.
 */
export function exitGrind(): void {
  const audio = playingEngine();
  if (audio === null) return;
  const t = audio.ctx.currentTime + LOOKAHEAD;
  const home = t + HATCH_OPEN_S;
  if (sample('hatch-open-done') === null) {
    effect('hatch-grind', 'sfx', GRIND_LEVEL, { at: t });
    return;
  }
  effect('hatch-grind', 'sfx', GRIND_LEVEL, { at: t, until: home - HATCH_HANDOVER_S });
  effect('hatch-open-done', 'sfx', GRIND_LEVEL, { at: home - HATCH_HANDOVER_S });
}

/** The tick of a volume as it is set, at its peak: soft. */
const TICK_LEVEL = 0.03;
/** A volume ticks no oftener than this, s: a slider dragged clicks along, never buzzes. */
const TICK_GAP_S = 0.06;
/**
 * The bus each volume of the settings ticks through — the whole lab's through the effects', which
 * meets every other at the master — and when each last ticked (audio time).
 */
const TICK_BUS = {
  master: 'sfx',
  music: 'music',
  effects: 'sfx',
  voice: 'voice',
  ambience: 'ambience',
} as const;
const ticked: Record<keyof typeof TICK_BUS, number> = {
  master: -Infinity,
  music: -Infinity,
  effects: -Infinity,
  voice: -Infinity,
  ambience: -Infinity,
};

/**
 * A volume set in the settings (screens/Settings.tsx): a knob's tick through the bus it sets, at
 * the level it has now, so that the ear hears where the slider stands.
 */
export function volumeTick(part: keyof typeof TICK_BUS): void {
  const audio = playingEngine();
  if (audio === null || audio.ctx.currentTime - ticked[part] < TICK_GAP_S) return;
  ticked[part] = audio.ctx.currentTime;
  effect('ui-tick', TICK_BUS[part], TICK_LEVEL);
}

/** The recording `loop` playing round and round on the effects' bus at `level`, fading in. */
function buildLoop(audio: Engine, loop: Sample | null, level: number, fadeIn: number): Loop | null {
  if (loop === null) return null;
  const { ctx } = audio;
  const t = ctx.currentTime;
  const out = outlet(ctx, audio.sfx, level);
  const fade = gain(ctx, 0);
  fade.gain.setValueAtTime(0, t);
  fade.gain.linearRampToValueAtTime(1, t + fadeIn);
  fade.connect(out);
  return { source: playLoop(ctx, loop.buffer, fade, t), level: fade, out };
}

/** The hum sags in every drop of the flicker, `drops` in seconds from `at`. */
function sag(param: AudioParam, at: number, drops: BlackoutCue['drops']): void {
  for (const [from, to] of drops) {
    param.setValueAtTime(1, at + from);
    param.linearRampToValueAtTime(POWER_SAG, at + from + 0.02);
    param.setValueAtTime(POWER_SAG, at + to);
    param.linearRampToValueAtTime(1, at + to + 0.03);
  }
}

/** A loop fades out from now over `seconds`, from where it stands, and stops. */
function fadeAway(loop: Loop, now: number, seconds: number): void {
  const level = loop.level.gain.value;
  loop.level.gain.cancelScheduledValues(now);
  windDown(loop, now, seconds, 1, level);
}

/**
 * The loop dies from `at` over `seconds`, from `level` down to silence, slowing to `fall` times
 * its speed — its hum falling in pitch — and stops.
 */
function windDown(loop: Loop, at: number, seconds: number, fall: number, level = 1): void {
  const end = at + seconds;
  loop.level.gain.setValueAtTime(Math.max(SILENCE, level), at);
  loop.level.gain.exponentialRampToValueAtTime(SILENCE, end);
  loop.source.playbackRate.setValueAtTime(1, at);
  loop.source.playbackRate.exponentialRampToValueAtTime(fall, end);
  loop.source.onended = () => loop.out.disconnect();
  loop.source.stop(end + 0.02);
}

function getEngine(): Engine | null {
  if (engine === null && !engineUnavailable) {
    engine = createEngine();
    engineUnavailable = engine === null;
    syncUnlockListeners();
  }
  return engine;
}

function createEngine(): Engine | null {
  try {
    const scope: { AudioContext?: AudioContextCtor; webkitAudioContext?: AudioContextCtor } =
      globalThis;
    const Ctor = scope.AudioContext ?? scope.webkitAudioContext;
    if (Ctor === undefined) return null;
    const ctx = new Ctor();
    ctx.onstatechange = syncUnlockListeners;
    counted = typeof location !== 'undefined' && traceRequested(location.search);
    if (counted) {
      countGraph(ctx);
    }
    return { ctx, ...buildMix(ctx, volumes, masterLevel()) };
  } catch {
    return null;
  }
}

/** How many silent stretches run now (`hushed`): nothing starts to sound inside one. */
let hush = 0;

/**
 * `work` done without a sound: nothing it would start — a door, a step, a chime — sounds. A
 * world that only shows a picture over another that is heard runs its frames in it (GameWorld
 * `silent`).
 */
export function hushed<T>(work: () => T): T {
  hush += 1;
  try {
    return work();
  } finally {
    hush -= 1;
  }
}

/** The engine when it can play right now; otherwise null, after nudging a resume. */
function runningEngine(): Engine | null {
  if (hush > 0) return null;
  const audio = getEngine();
  if (audio === null) return null;
  if (audio.ctx.state === 'running') return audio;
  unlock();
  return null;
}

/** Asks a suspended context to resume; autoplay policy lets this succeed after a gesture. */
function unlock(): void {
  try {
    if (engine !== null && engine.ctx.state !== 'running') {
      engine.ctx.resume().catch(() => undefined);
    }
  } catch {
    // Deliberately silent: legacy contexts without resume() simply stay locked.
  }
}

/** Listens for user gestures only while the context is locked, to resume it from one. */
function syncUnlockListeners(): void {
  try {
    if (engine === null || typeof window === 'undefined') return;
    const { state } = engine.ctx;
    const locked = state !== 'running' && state !== 'closed';
    if (locked === unlockArmed) return;
    unlockArmed = locked;
    for (const type of UNLOCK_EVENTS) {
      if (locked) window.addEventListener(type, unlock, { capture: true, passive: true });
      else window.removeEventListener(type, unlock, { capture: true });
    }
  } catch {
    // Deliberately silent: sound calls still nudge a resume on their own.
  }
}

/** A number from `min` to `max`, at random: what keeps repeats from sounding alike. */
export function rand(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

/** A gain stage at `value`, wired to nothing yet. */
export function gain(ctx: BaseAudioContext, value: number): GainNode {
  const node = ctx.createGain();
  node.gain.value = value;
  return node;
}

/** A gain stage at `level` feeding `dest`; a sound's outlet level is its ceiling. */
export function outlet(ctx: BaseAudioContext, dest: AudioNode, level: number): GainNode {
  const node = gain(ctx, level);
  node.connect(dest);
  return node;
}

/** `q` is a linear Q for bandpass but a resonance in dB for lowpass (a Web Audio quirk). */
export function biquad(
  ctx: BaseAudioContext,
  type: BiquadFilterType,
  frequency: number,
  q: number,
): BiquadFilterNode {
  const filter = ctx.createBiquadFilter();
  filter.type = type;
  filter.frequency.value = frequency;
  filter.Q.value = q;
  return filter;
}

/** Wires the nodes one into the next, in order. */
export function chain(first: AudioNode, ...rest: AudioNode[]): void {
  let previous = first;
  for (const node of rest) {
    previous.connect(node);
    previous = node;
  }
}

/** Two seconds of white noise, made once and counted (audioMemory.ts): the radio's static. */
export function noiseBuffer(ctx: BaseAudioContext): AudioBuffer {
  if (noise === null) {
    const length = Math.floor(ctx.sampleRate * NOISE_SECONDS);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    noise = buffer;
    hold('noise', 'made', buffer);
  }
  return noise;
}

/** The shared noise looped, started at `at`: the radio's static. */
export function noiseLoop(ctx: BaseAudioContext, at: number): AudioBufferSourceNode {
  const source = ctx.createBufferSource();
  source.buffer = noiseBuffer(ctx);
  source.loop = true;
  source.start(at);
  return source;
}

/**
 * A level moving in a straight line from `from` at `start` to `to` at `end`, audio time: what
 * a bed's or a layer's gain was last told to do, so that it can be read back without asking
 * the audio thread.
 */
export interface Fade {
  readonly from: number;
  readonly to: number;
  readonly start: number;
  readonly end: number;
}

/** A level that stays at `level`. */
export function still(level: number): Fade {
  return { from: level, to: level, start: 0, end: 0 };
}

/** Where `fade` stands at audio time `t`: `from` before it starts, `to` once it is over. */
export function levelAt(fade: Fade, t: number): number {
  if (t <= fade.start) return fade.from;
  if (t >= fade.end) return fade.to;
  return fade.from + ((fade.to - fade.from) * (t - fade.start)) / (fade.end - fade.start);
}

/**
 * Moves `param`, which follows `fade`, on to `to` in a straight line from `start` to `end`;
 * until `start` it keeps to the way `fade` set it — whatever was scheduled after `now` goes.
 * Returns the new fade.
 */
export function fadeTo(
  param: AudioParam,
  fade: Fade,
  now: number,
  [start, end]: readonly [number, number],
  to: number,
): Fade {
  param.cancelScheduledValues(now);
  param.setValueAtTime(levelAt(fade, now), now);
  if (fade.end > now && fade.end < start) {
    param.linearRampToValueAtTime(fade.to, fade.end);
  }
  const from = levelAt(fade, start);
  if (start > now) {
    param.linearRampToValueAtTime(from, start);
  }
  param.linearRampToValueAtTime(to, Math.max(end, start + 0.001));
  return { from, to, start, end: Math.max(end, start + 0.001) };
}

/** How many points a fade heard on the quarter sine is laid in (`powerFadeTo`). */
const POWER_POINTS = 32;

/** How far a straight line has come where the quarter sine is heard at `level`. */
const alongOf = (level: number): number =>
  (2 / Math.PI) * Math.asin(Math.min(1, Math.max(0, level)));

/**
 * Moves `param`, which follows `fade`, on to `to` as `fadeTo` does, but heard on the quarter sine
 * of where the straight line stands: of two sounds crossing so, one up and one down over the same
 * span, the powers add up to one throughout (sin² + cos²), as two recordings that share no phase
 * need it. Returns the straight fade the curve follows: `levelAt` of it says how far it has come,
 * and a fade that follows it starts from there. Where `fade` was laid straight and is still on
 * its way (`straight`), the param stands at the line's own level, not at its sine: the curve
 * takes it up at that level — the line it follows starts where the sine is that loud — so that
 * nothing jumps.
 */
export function powerFadeTo(
  param: AudioParam,
  fade: Fade,
  now: number,
  [start, end]: readonly [number, number],
  to: number,
  straight = false,
): Fade {
  const last = Math.max(end, start + 0.001, now + 0.001);
  const before = (t: number): number => (straight ? alongOf(levelAt(fade, t)) : levelAt(fade, t));
  const next: Fade = { from: before(start), to, start, end: last };
  const along = (t: number): number => (t <= start ? before(t) : levelAt(next, t));
  const heard = Float32Array.from({ length: POWER_POINTS }, (_, i) =>
    Math.sin((Math.PI / 2) * along(now + ((last - now) * i) / (POWER_POINTS - 1))),
  );
  param.cancelScheduledValues(now);
  param.setValueCurveAtTime(heard, now, last - now);
  return next;
}

// --- what the beds, the music and the placed sounds may keep alive -----------------------

/**
 * The most sources the beds, the music and the placed sounds (ambience.ts, music.ts,
 * spatial.ts) keep alive at once: voices — the sources of short sounds, each a recording
 * played once — and loops — a bed's layer, the rotor, a stem of the music with its seam. A
 * sound with no room left is not played; a loop that was refused is tried again on the next
 * round. Mission control's voice and the effects are not counted: they were the lab's before,
 * and are short.
 */
export const CAPS = { voice: 12, loop: 6 } as const;

/** What a sound takes from the budget while it plays. */
export type Cost = Partial<Record<keyof typeof CAPS, number>>;

const used: Record<keyof typeof CAPS, number> = { voice: 0, loop: 0 };

/** Takes `cost` from the budget, or refuses (false) where it would go over a cap. */
export function claim(cost: Cost): boolean {
  const kinds = Object.keys(CAPS) as (keyof typeof CAPS)[];
  if (kinds.some((kind) => used[kind] + (cost[kind] ?? 0) > CAPS[kind])) {
    return false;
  }
  for (const kind of kinds) used[kind] += cost[kind] ?? 0;
  return true;
}

/** Gives `cost` back to the budget. */
export function release(cost: Cost): void {
  for (const kind of Object.keys(CAPS) as (keyof typeof CAPS)[]) {
    used[kind] = Math.max(0, used[kind] - (cost[kind] ?? 0));
  }
}

/** What the budget has given out now. */
export function inUse(): Record<keyof typeof CAPS, number> {
  return { ...used };
}

/**
 * A short sound within the budget: `build` makes it into an outlet of its own on `dest`, at
 * `level`, and returns its sources; once they have all ended the outlet is let go — nothing of
 * the sound stays wired — and `cost` goes back. False, and nothing made, where the budget has
 * no room.
 */
export function capped(
  ctx: BaseAudioContext,
  dest: AudioNode,
  cost: Cost,
  build: (out: GainNode) => AudioScheduledSourceNode[],
  level = 1,
): boolean {
  if (!claim(cost)) {
    return false;
  }
  const out = outlet(ctx, dest, level);
  const done = (): void => {
    out.disconnect();
    release(cost);
  };
  try {
    const sources = build(out);
    if (sources.length === 0) done();
    else onAllEnded(sources, done);
    return true;
  } catch (error) {
    done();
    throw error;
  }
}

/**
 * A source playing `recording` once into `dest` from `at`, `rate` times as fast, from where its
 * sound starts (its `start`, past the silence before it).
 */
export function startSample(
  ctx: BaseAudioContext,
  recording: Sample,
  dest: AudioNode,
  at: number,
  rate = 1,
): AudioBufferSourceNode {
  const source = ctx.createBufferSource();
  source.buffer = recording.buffer;
  source.playbackRate.value = rate;
  source.connect(dest);
  source.start(at, recording.start);
  return source;
}

/**
 * Plays `recording` once into `dest` from `at`, `speed` times as fast, within the budget (a
 * voice): one source, unwired and given back as it ends. False where there is no room, or
 * no recording loaded.
 */
export function playSample(
  ctx: BaseAudioContext,
  recording: Sample | null,
  dest: AudioNode,
  at: number,
  speed = 1,
): boolean {
  if (recording === null || !claim({ voice: 1 })) return false;
  const source = startSample(ctx, recording, dest, at, speed);
  source.onended = () => {
    source.disconnect();
    release({ voice: 1 });
  };
  return true;
}

/** A recorded `loop` playing round and round into `dest` from `at`: a seamless loop, all of it. */
export function playLoop(
  ctx: BaseAudioContext,
  loop: AudioBuffer,
  dest: AudioNode,
  at: number,
): AudioBufferSourceNode {
  const source = ctx.createBufferSource();
  source.buffer = loop;
  source.loop = true;
  source.connect(dest);
  source.start(at);
  return source;
}

/** Calls `done` once every one of `sources` has ended. */
export function onAllEnded(sources: readonly AudioScheduledSourceNode[], done: () => void): void {
  let pending = sources.length;
  for (const source of sources) {
    source.onended = () => {
      pending -= 1;
      if (pending === 0) done();
    };
  }
}

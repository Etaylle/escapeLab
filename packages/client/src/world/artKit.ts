import type { FanState } from './anim.js';
import { newAtlas, spriteKey, type Atlas, type CanvasMaker, type SpriteSpec } from './atlas.js';
import { ductPieces, type DuctPiece } from './conduits.js';
import type { Decal } from './decals.js';
import { dressMap, seedOf, type DressMap, type Dressing } from './dress.js';
import { newParticles, type Particles } from './particles.js';
import { newGlows, type Glows } from './silhouette.js';
import { hasFace } from './surfaces.js';
import type { TileCache } from './tileCache.js';

/**
 * What the art keeps between frames for one world (RenderKit.art): the
 * dressing of the map on show and the sprites its tiles are drawn with,
 * the atlas they are baked into and, next to it, the glows baked round
 * what the E prompt names, the map baked whole from them, the particles,
 * and where each coloured light may fall. Worked out anew only when the map
 * or the mission changes.
 */

/** A sprite to draw, and its key in the atlas, worked out once. */
export interface Keyed {
  key: string;
  spec: SpriteSpec;
}

/**
 * The sprites a tile is drawn with, by its light (spriteFor): a floor's and a
 * plain wall's dark and lit; a wall with a face also by the light of the
 * floor below, which its face takes.
 */
export interface TileSprites {
  byLight: readonly Keyed[];
  /** a wall showing its face: four sprites, crown light by face light */
  face: boolean;
}

/** The dressing of a map and the sprites of its tiles, row by row. */
export interface Dressed {
  dressing: Dressing;
  tiles: (TileSprites | null)[];
  /** the marks on the floors (decals.ts) by the index of the tile each lies on */
  decals: ReadonlyMap<number, readonly Decal[]>;
  /** the cable ducts' tiles in the floor (conduits.ts), by index */
  ducts: ReadonlyMap<number, DuctPiece>;
}

/** The marks of `dressing` by the index of the tile each lies on. */
function decalsByTile(dressing: Dressing): Map<number, Decal[]> {
  const byTile = new Map<number, Decal[]>();
  for (const decal of dressing.decals) {
    const i = Math.floor(decal.y) * dressing.width + Math.floor(decal.x);
    byTile.set(i, [...(byTile.get(i) ?? []), decal]);
  }
  return byTile;
}

export interface ArtKit {
  /** the map last dressed, what it was dressed for, and its dressing */
  dressed: { map: DressMap; key: string; dressed: Dressed } | null;
  atlas: Atlas;
  /** Trakt C floor art, owned and released with the scene. */
  decks: Map<string, HTMLCanvasElement>;
  /** the glows in the shape of what the E prompt names, per zoom level (silhouette.ts) */
  glows: Glows;
  /** the map's floor, walls and furniture baked on the grid last drawn on (tileCache.ts) */
  tiles: TileCache | null;
  particles: Particles;
  /** where each light may fall, as a path in tiles, by its spot, its reach and the doors shut */
  clips: Map<string, Path2D>;
  /** each ceiling fan's turn, by its tile (render/props.ts) */
  fans: Map<string, FanState>;
}

/** A fresh kit baking its sprites and glows on canvases from `make` (the DOM's by default). */
export function artKit(make?: CanvasMaker): ArtKit {
  const atlas = newAtlas(make);
  return {
    dressed: null,
    atlas,
    decks: new Map(),
    glows: newGlows(atlas.make),
    tiles: null,
    particles: newParticles(),
    clips: new Map(),
    fans: new Map(),
  };
}

const keyed = (spec: SpriteSpec): Keyed => ({ key: spriteKey(spec), spec });

/** The sprite of `sprites` for a tile lit or not, whose floor below is lit or not. */
export function spriteFor(sprites: TileSprites, lit: boolean, belowLit: boolean): Keyed {
  const at = sprites.face ? Number(lit) * 2 + Number(belowLit) : Number(lit);
  return sprites.byLight[at] ?? sprites.byLight[0] ?? keyed({ floor: 'plain', variant: 0, lit });
}

/** The sprites every tile of a dressed map is drawn with, a wall's prop baked into it. */
function tileSprites(map: DressMap, dressing: Dressing): (TileSprites | null)[] {
  const hung = new Map(
    dressing.props.map((p) => [p.y * map.width + p.x, { kind: p.kind, variant: p.variant }]),
  );
  return dressing.kinds.map((kind, i) => {
    const tile = map.tiles[Math.floor(i / map.width)]?.charAt(i % map.width);
    if (tile === '.') {
      const variant = dressing.floor[i] ?? 0;
      const byLight = [false, true].map((lit) => keyed({ floor: kind, variant, lit }));
      return { byLight, face: false };
    }
    if (tile === '#') {
      const mask = dressing.walls[i] ?? 0;
      const face = hasFace(mask);
      const wall = face ? kind : 'plain';
      const lights = face ? [false, true] : [false];
      const prop = hung.get(i);
      const byLight = [false, true].flatMap((lit) =>
        lights.map((below) =>
          keyed({
            wall,
            mask,
            lit,
            faceLit: face ? below : lit,
            ...(prop === undefined ? {} : { prop }),
          }),
        ),
      );
      return { byLight, face };
    }
    return null;
  });
}

/** What a dressing depends on, as text: two maps alike dress alike. */
function dressKey(map: DressMap, missionId: string): string {
  const doors = map.doors.map((d) => [d.x, d.y]);
  const plates = (map.plates ?? []).map((p) => [p.x, p.y]);
  const exit = map.exit == null ? null : [map.exit.x, map.exit.y];
  const fuseBoxes = (map.stations ?? [])
    .filter((s) => s.known && s.look === 'fusebox')
    .map((s) => [s.x, s.y]);
  const ducts = (map.conduits ?? []).map((c) => c.tiles);
  const things = [map.lamps, map.decor, plates, exit, fuseBoxes, ducts];
  const parts = [map.tiles, map.labels, doors, ...things];
  return JSON.stringify([missionId, ...parts]);
}

/**
 * The dressing of `map` for the mission `missionId`, from the kit where it
 * was worked out for this map before — by the same object, or one alike.
 */
export function dressedFor(art: ArtKit, map: DressMap, missionId: string): Dressed {
  const known = art.dressed;
  if (known !== null && known.map === map) {
    return known.dressed;
  }
  const key = dressKey(map, missionId);
  if (known !== null && known.key === key) {
    art.dressed = { map, key, dressed: known.dressed };
    return known.dressed;
  }
  const dressing = dressMap(map, seedOf(missionId));
  const dressed = {
    dressing,
    tiles: tileSprites(map, dressing),
    decals: decalsByTile(dressing),
    ducts: ductPieces(map.conduits ?? [], map.width),
  };
  art.dressed = { map, key, dressed };
  return dressed;
}

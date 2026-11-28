import named from '../../audio/packs.default.json';
import type { PackFile } from './packFile.js';

/**
 * packList.ts: every music pack the game ships, as the build reads them from
 * audio/packs/<id>/pack.json (packFile.ts the format, scripts/packs.ts their maker) — bundled
 * with the game, a few kB each, so that the settings list them without asking the server — and
 * the pack audio/packs.default.json names as the one that plays until a player picks
 * (scripts/musicImport.ts `--default`). A module of its own, so that a test may ship packs of its
 * own in their place.
 */
const found = import.meta.glob<PackFile>('../../audio/packs/*/pack.json', {
  eager: true,
  import: 'default',
});

/** Every pack shipped, in no order of their own. */
export const PACK_FILES: readonly PackFile[] = Object.values(found);
/** The pack named as the default; musicPacks.ts plays the score where the game ships none such. */
export const DEFAULT_NAMED: string = named.pack;

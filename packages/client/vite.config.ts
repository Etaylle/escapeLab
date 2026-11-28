import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';
import { serviceWorker } from './src/sw/build.js';

export default defineConfig({
  // The service worker comes out of `vite build` only: dist/sw.js beside the page.
  plugins: [react(), serviceWorker()],
  test: {
    // The tests play the game's own score until they pick: the pack the owner made the default
    // (audio/packs.default.json, scripts/musicImport.ts `--default`) is data, and no test's
    // business — but test/ownMusicPlay.test.ts, which reads that file from the disk.
    alias: [
      {
        find: /^.*\/audio\/packs\.default\.json$/,
        replacement: fileURLToPath(new URL('./test/packsDefault.json', import.meta.url)),
      },
    ],
  },
  build: {
    rollupOptions: {
      output: {
        // Libraries in a chunk of their own, the game's pure core in another and the world
        // (what draws and sounds the lab, with the little of the screens it uses) in a
        // third: each outlives a release in the cache that leaves it be, and no chunk
        // reaches the 500 kB at which Vite warns. The core imports nothing of the client's.
        manualChunks: (id) => {
          if (id.includes('/node_modules/')) {
            return 'vendor';
          }
          if (id.includes('/packages/core/')) {
            return 'core';
          }
          return id.includes('/packages/client/src/world/') ? 'world' : undefined;
        },
      },
    },
  },
  server: {
    proxy: {
      '/ws': { target: 'ws://localhost:3001', ws: true },
      '/missions': { target: 'http://localhost:3001' },
      '/stats': { target: 'http://localhost:3001' },
      // A take from the /record page goes to the server (ALLOW_RECORD=1); the recordings and
      // their manifest are public/'s, which Vite serves itself.
      '/voice': {
        target: 'http://localhost:3001',
        bypass: (req) => (req.method === 'POST' ? undefined : req.url),
      },
      // The music's takes and the voices' samples for the /sounds and /voices pages: the
      // server's, which serves them in dev alone (ALLOW_TAKES=1); they lie beside public/, never
      // in the build. (/voices itself is the page's, which the '/voice' bypass leaves to Vite.)
      '/takes': { target: 'http://localhost:3001' },
    },
  },
});

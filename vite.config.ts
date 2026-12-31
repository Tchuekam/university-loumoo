import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { loumooContent } from './tools/content/plugin.ts';

export default defineConfig({
  // CONTENT_DRAFTS=1 includes courses that are still being written, for review.
  plugins: [react(), loumooContent(fileURLToPath(new URL('./content', import.meta.url)), { drafts: process.env.CONTENT_DRAFTS === '1' })],
  build: {
    target: 'es2022',
    // Keep tiny images as files so the browser can cache and size-select them.
    assetsInlineLimit: 0,
  },
});

import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';
import { loumooContent } from './tools/content/plugin.ts';

export default defineConfig({
  plugins: [loumooContent(fileURLToPath(new URL('./content', import.meta.url)))],
  test: {
    include: ['tests/**/*.test.ts'],
    environment: 'node',
  },
});

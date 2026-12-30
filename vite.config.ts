import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2022',
    // Keep tiny images as files so the browser can cache and size-select them.
    assetsInlineLimit: 0,
  },
});

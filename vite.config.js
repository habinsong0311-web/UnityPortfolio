import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

export default defineConfig({
  plugins: [react()],
  base: '/UnityPortfolio/',
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        letter: resolve(import.meta.dirname, 'letter.html'),
        doc: resolve(import.meta.dirname, 'doc.html'),
      },
    },
  },
});

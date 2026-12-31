import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  plugins: [
    svelte({
      compilerOptions: {
        customElement: false,
      },
    }),
  ],
  build: {
    lib: {
      entry: fileURLToPath(new URL('src/main.ts', import.meta.url)),
      name: 'AdminFront',
      fileName: () => 'admin-front.js',
      formats: ['es'],
    },
    outDir: '../static/admin',
    emptyOutDir: true,
    sourcemap: true,
  },
  server: {
    origin: 'http://localhost:5173',
  },
});
import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

export default defineConfig({
  root: 'src',
  publicDir: '../public',
  plugins: [svelte()],
  build: { outDir: '../dist', emptyOutDir: true },
  server: { port: 5173, strictPort: true },
  test: {
    root: '.',
    environment: 'jsdom',
    include: ['tests/**/*.test.js'],
  },
});

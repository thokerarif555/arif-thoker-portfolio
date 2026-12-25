import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Use './' base so the built site works cleanly on custom domains, root hosts,
// Vercel, Netlify, and GitHub Pages subpaths without broken asset URLs.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
  },
});

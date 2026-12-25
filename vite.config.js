import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' keeps asset paths working on Netlify, sub-paths and previews.
// allowedHosts: true lets the Arena live-preview proxy host load the dev server;
// it has no effect on the Netlify production build.
export default defineConfig({
  plugins: [react()],
  base: './',
  server: {
    host: '0.0.0.0',
    port: 5173,
    allowedHosts: true,
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
    allowedHosts: true,
  },
});

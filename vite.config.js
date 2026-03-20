import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { resolve } from 'path';

// IMPORTANT:
// This project also has `vite.config.ts`. Vite prefers `vite.config.js`,
// so we keep this file fully configured to ensure Tailwind is compiled
// (otherwise production builds miss utility classes like `hidden`).
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 3001,
    host: '0.0.0.0',
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
      },
    },
  },
});

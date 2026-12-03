import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react({ jsxRuntime: 'classic' })],
  envPrefix: ['REACT_APP_'],
  build: {
    outDir: 'build',
    target: 'es2015',
  },
  test: {
    environment: 'jsdom',
  },
});

import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./vitest.setup.ts'],
    testTimeout: 15000,
    hookTimeout: 15000,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json-summary'],
      include: ['src/lib/**/*.ts'],
      // Ratchet medido no nascimento (17/12/2026); meta registrada na
      // matriz: linhas/funções >= 95, branches >= 90.
      thresholds: { lines: 100, functions: 100, branches: 95, statements: 100 },
    },
  },
});

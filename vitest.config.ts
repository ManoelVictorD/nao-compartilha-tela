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
      include: ['src/lib/**/*.ts', 'src/App.tsx', 'src/main.tsx'],
      // Ratchet medido (auditoria quíntupla 17/12/2026): a UI inteira
      // (App.tsx + main.tsx) entra na medição — antes só src/lib, o que
      // media o motor e escondia a maior superfície. Piso travado no
      // valor medido com a suíte completa (97,69 stmts / 95,41 branches /
      // 100 funções / 99,09 linhas, App.tsx 100% de linhas); só sobe.
      thresholds: { lines: 99, functions: 100, branches: 95, statements: 97 },
    },
  },
});

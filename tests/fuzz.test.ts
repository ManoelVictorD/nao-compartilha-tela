import { describe, expect, it } from 'vitest';
import { CENARIOS, criarJogo, escolher, placar, type TipoEscolha } from '../src/lib/engine';
import { sanitizarRecordes } from '../src/lib/storage';

// Fuzz determinístico (seed fixo): sequências aleatórias de escolhas
// nunca quebram invariantes do placar nem do armazenamento.
function rng(seed: number) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
const TIPOS: TipoEscolha[] = ['responder', 'clicar', 'compartilhar', 'parar'];

describe('fuzz do motor', () => {
  it('2000 partidas aleatórias mantêm invariantes', () => {
    const rand = rng(20261217);
    for (let i = 0; i < 2000; i++) {
      const cenario = CENARIOS[Math.floor(rand() * CENARIOS.length)];
      let estado = criarJogo(cenario.id);
      const passos = Math.floor(rand() * 10);
      for (let j = 0; j < passos; j++) estado = escolher(estado, TIPOS[Math.floor(rand() * 4)]);
      const p = placar(estado);
      expect(p.integridade).toBeGreaterThanOrEqual(0);
      expect(p.integridade).toBeLessThanOrEqual(100);
      expect(p.pontos).toBeGreaterThanOrEqual(0);
      expect(p.pontos).toBeLessThanOrEqual(p.pontosMaximos);
      expect(estado.decisoes.length).toBeLessThanOrEqual(6);
    }
  });
  it('sanitização aguenta lixo arbitrário', () => {
    const rand = rng(42);
    for (let i = 0; i < 500; i++) {
      const lixo = Array.from({ length: Math.floor(rand() * 8) }, () => ({
        pontos: rand() * 1e9 - 5e8, integridade: rand() * 500 - 100,
        nivel: rand() * 10, cenario: 'x'.repeat(Math.floor(rand() * 200)), data: 'd',
      }));
      for (const r of sanitizarRecordes(lixo)) {
        expect(r.integridade).toBeLessThanOrEqual(100);
        expect(r.nivel).toBeGreaterThanOrEqual(1);
        expect(r.nivel).toBeLessThanOrEqual(3);
        expect(r.cenario.length).toBeLessThanOrEqual(60);
      }
    }
  });
});

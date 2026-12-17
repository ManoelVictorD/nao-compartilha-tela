import { describe, expect, it } from 'vitest';
import { carregarRecordes, limparRecordes, salvarRecorde, sanitizarRecordes } from '../src/lib/storage';

function fakeStorage(inicial: Record<string, string> = {}): Storage {
  const mapa = new Map(Object.entries(inicial));
  return {
    getItem: (k: string) => mapa.get(k) ?? null,
    setItem: (k: string, v: string) => { mapa.set(k, v); },
    removeItem: (k: string) => { mapa.delete(k); },
    clear: () => mapa.clear(),
    key: () => null,
    length: mapa.size,
  } as Storage;
}

describe('recordes locais', () => {
  it('salva, ordena por pontos e limita a 5', () => {
    const s = fakeStorage();
    for (let i = 0; i < 7; i++) {
      salvarRecorde({ pontos: i * 10, integridade: 100, nivel: 1, cenario: 'x', data: '17/12/2026' }, s);
    }
    const lista = carregarRecordes(s);
    expect(lista).toHaveLength(5);
    expect(lista[0].pontos).toBe(60);
  });
  it('dado corrompido ou gigante nunca quebra', () => {
    expect(carregarRecordes(fakeStorage({ 'nao-compartilha-tela:recordes:v1': '{quebrado' }))).toEqual([]);
    expect(carregarRecordes(fakeStorage({ 'nao-compartilha-tela:recordes:v1': 'x'.repeat(70000) }))).toEqual([]);
    expect(sanitizarRecordes('nada')).toEqual([]);
    expect(sanitizarRecordes([null, 42, { pontos: -5, integridade: 9999, nivel: 99, cenario: 7, data: 9 }]))
      .toEqual([{ pontos: 0, integridade: 100, nivel: 3, cenario: '', data: '' }]);
  });
  it('limpar remove e armazenamento quebrado é tolerado', () => {
    const s = fakeStorage();
    salvarRecorde({ pontos: 10, integridade: 90, nivel: 2, cenario: 'y', data: '' }, s);
    limparRecordes(s);
    expect(carregarRecordes(s)).toEqual([]);
    const quebrado = { getItem: () => { throw new Error('x'); }, setItem: () => { throw new Error('x'); }, removeItem: () => { throw new Error('x'); } } as unknown as Storage;
    expect(carregarRecordes(quebrado)).toEqual([]);
    expect(() => salvarRecorde({ pontos: 1, integridade: 1, nivel: 1, cenario: '', data: '' }, quebrado)).not.toThrow();
    expect(() => limparRecordes(quebrado)).not.toThrow();
    expect(carregarRecordes(undefined)).toEqual(expect.any(Array));
  });
});

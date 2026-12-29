import { describe, expect, it } from 'vitest';
import {
  buscarCenario, criarJogo, escolher, passoCorrente, placar,
} from '../src/lib/engine';
import {
  carregarRecordes, limparRecordes, salvarRecorde,
} from '../src/lib/storage';

// ESP-14 de 29/12/2026. Ator: a pessoa treinando contra o golpe do
// compartilhamento de tela. Objetivo: terminar a conversa simulada
// com a conta intacta, ou aprender onde ela se perdeu.
describe('caso de uso: treino completo nos tres desfechos', () => {
  it('fluxo principal: parar e conferir nas seis mensagens', () => {
    let estado = criarJogo('bolsa-familia-bloqueio');
    while (passoCorrente(estado)) estado = escolher(estado, 'parar');
    const fim = placar(estado);
    expect(fim.integridade).toBe(100);
    expect(fim.acertos).toBe(6);
    expect(fim.pontos).toBe(fim.pontosMaximos);
  });

  it('fluxo alternativo: responder sem entregar a tela', () => {
    let estado = criarJogo('atualizacao-cadastral');
    while (passoCorrente(estado)) estado = escolher(estado, 'responder');
    const fim = placar(estado);
    expect(fim.integridade).toBeGreaterThan(0);
    expect(fim.integridade).toBeLessThan(100);
    expect(fim.sinais).toHaveLength(6);
  });

  it('fluxo de excecao: compartilhar a tela derruba a integridade', () => {
    let estado = criarJogo('suporte-banco');
    while (passoCorrente(estado)) estado = escolher(estado, 'compartilhar');
    expect(placar(estado).integridade).toBeLessThan(40);
    expect(escolher(estado, 'parar')).toBe(estado);
  });
});

describe('adivinhacao de erro: cenario, escolha e recorde adulterado', () => {
  it('cenario desconhecido falha alto, nunca abre jogo vazio', () => {
    expect(() => buscarCenario('cenario-que-nao-existe')).toThrow();
    expect(() => criarJogo('')).toThrow();
  });

  it('recorde gravado volta igual e limpar apaga de verdade', () => {
    const memoria = new Map<string, string>();
    const storage = {
      getItem: (k: string) => memoria.get(k) ?? null,
      setItem: (k: string, v: string) => { memoria.set(k, v); },
      removeItem: (k: string) => { memoria.delete(k); },
    } as unknown as Storage;
    salvarRecorde(
      { pontos: 60, integridade: 100, nivel: 1, cenario: 'bolsa-familia-bloqueio', data: '2026-12-29' },
      storage,
    );
    expect(carregarRecordes(storage)).toHaveLength(1);
    limparRecordes(storage);
    expect(carregarRecordes(storage)).toEqual([]);
  });
});

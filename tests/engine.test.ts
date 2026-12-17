import { describe, expect, it } from 'vitest';
import {
  CENARIOS, FONTE_GOLPE, REGRA_DE_OURO, SE_JA_CAIU,
  buscarCenario, criarJogo, escolher, passoCorrente, placar,
  type TipoEscolha,
} from '../src/lib/engine';

function jogar(cenarioId: string, escolhas: TipoEscolha[]) {
  let estado = criarJogo(cenarioId);
  for (const e of escolhas) estado = escolher(estado, e);
  return estado;
}

describe('cenários', () => {
  it('três níveis, seis mensagens cada, quatro escolhas por mensagem', () => {
    expect(CENARIOS).toHaveLength(3);
    expect(CENARIOS.map((c) => c.nivel)).toEqual([1, 2, 3]);
    for (const c of CENARIOS) {
      expect(c.passos).toHaveLength(6);
      for (const p of c.passos) {
        expect(p.opcoes.map((o) => o.tipo).sort()).toEqual(['clicar', 'compartilhar', 'parar', 'responder']);
        expect(p.remetente).toContain('simulação');
        for (const o of p.opcoes) {
          expect(o.sinal.length).toBeGreaterThan(20);
          expect(o.consequencia.length).toBeGreaterThan(20);
        }
      }
    }
  });
  it('links são fictícios e rotulados, sem destino real', () => {
    const detalhes = CENARIOS.flatMap((c) => c.passos.map((p) => p.detalhe ?? ''));
    for (const d of detalhes.filter(Boolean)) {
      expect(d).toContain('.exemplo');
      expect(d).toContain('fictício');
      expect(d).not.toMatch(/https?:\/\//);
    }
  });
  it('parar sempre vale 10 sem dano; compartilhar é o maior dano', () => {
    for (const c of CENARIOS) for (const p of c.passos) {
      const por = Object.fromEntries(p.opcoes.map((o) => [o.tipo, o]));
      expect(por.parar.pontos).toBe(10);
      expect(por.parar.dano).toBe(0);
      expect(por.compartilhar.dano).toBeGreaterThan(por.clicar.dano);
      expect(por.clicar.dano).toBeGreaterThan(por.responder.dano);
    }
  });
  it('cenário desconhecido lança erro nomeado', () => {
    expect(() => buscarCenario('nada')).toThrow('Cenário desconhecido: nada');
    expect(() => criarJogo('nada')).toThrow();
  });
});

describe('jogo', () => {
  it('parar em tudo: 60 pontos, conta intacta, encerrado', () => {
    const fim = jogar('bolsa-familia-bloqueio', Array(6).fill('parar'));
    expect(fim.encerrado).toBe(true);
    expect(passoCorrente(fim)).toBeNull();
    const p = placar(fim);
    expect(p.pontos).toBe(60);
    expect(p.pontosMaximos).toBe(60);
    expect(p.integridade).toBe(100);
    expect(p.acertos).toBe(6);
    expect(p.veredito).toContain('intacta');
    expect(p.sinais).toHaveLength(6);
  });
  it('compartilhar em tudo entrega a conta (integridade zero, sem negativo)', () => {
    const p = placar(jogar('suporte-banco', Array(6).fill('compartilhar')));
    expect(p.integridade).toBe(0);
    expect(p.pontos).toBe(0);
    expect(p.veredito).toContain('entregue');
  });
  it('responder em tudo: pontos baixos e dano acumulado', () => {
    const p = placar(jogar('atualizacao-cadastral', Array(6).fill('responder')));
    expect(p.pontos).toBe(12);
    expect(p.integridade).toBe(40);
  });
  it('clicar em tudo zera a integridade', () => {
    const p = placar(jogar('bolsa-familia-bloqueio', Array(6).fill('clicar')));
    expect(p.integridade).toBe(0);
  });
  it('mistura calcula placar e vereditos intermediários', () => {
    const p = placar(jogar('bolsa-familia-bloqueio', ['parar', 'parar', 'parar', 'parar', 'responder', 'responder']));
    expect(p.pontos).toBe(44);
    expect(p.integridade).toBe(80);
    expect(p.veredito).toContain('escapou');
    const q = placar(jogar('bolsa-familia-bloqueio', ['parar', 'clicar', 'parar', 'parar', 'parar', 'parar']));
    expect(q.integridade).toBe(65);
    expect(q.veredito).toContain('dano sério');
  });
  it('escolha após o fim e escolha inválida não mudam o estado', () => {
    const fim = jogar('bolsa-familia-bloqueio', Array(6).fill('parar'));
    expect(escolher(fim, 'clicar')).toBe(fim);
    const inicio = criarJogo('bolsa-familia-bloqueio');
    expect(escolher(inicio, 'voar' as TipoEscolha)).toBe(inicio);
  });
  it('passo corrente avança um a um', () => {
    let e = criarJogo('suporte-banco');
    expect(passoCorrente(e)?.id).toBe('compra-suspeita');
    e = escolher(e, 'parar');
    expect(passoCorrente(e)?.id).toBe('confirmar-dados');
    expect(e.decisoes).toHaveLength(1);
  });
});

describe('orientação e fontes', () => {
  it('se já caiu cobre MED e boletim de ocorrência', () => {
    const texto = SE_JA_CAIU.join(' ');
    expect(texto).toContain('MED');
    expect(texto).toContain('boletim de ocorrência');
    expect(SE_JA_CAIU.length).toBeGreaterThanOrEqual(5);
  });
  it('regra de ouro e fonte do golpe com data e piso', () => {
    expect(REGRA_DE_OURO).toContain('compartilhar a tela');
    expect(FONTE_GOLPE.descricao).toContain('14/12/2026');
    expect(FONTE_GOLPE.descricao).toContain('quatro dias');
    expect(FONTE_GOLPE.beneficio).toContain('R$ 691');
    expect(FONTE_GOLPE.beneficio).toContain('10/12/2026');
    expect(FONTE_GOLPE.validadeDias).toBeGreaterThan(0);
  });
});

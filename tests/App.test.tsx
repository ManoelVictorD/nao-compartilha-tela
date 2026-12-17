import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import App from '../src/App';

beforeEach(() => localStorage.clear());

describe('interface', () => {
  it('início rotula a simulação e oferece os três níveis', () => {
    render(<App />);
    expect(screen.getByText(/Simulação educativa/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Nível 1 — O bloqueio em 4 dias/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Nível 3 — O falso suporte do banco/ })).toBeInTheDocument();
    expect(screen.getByText(/Pediu para compartilhar a tela/)).toBeInTheDocument();
  });
  it('jogar parando em tudo fecha com conta intacta e grava recorde', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: /Nível 1/ }));
    expect(screen.getByText(/BLOQUEADA em 4 dias/)).toBeInTheDocument();
    for (let i = 0; i < 6; i++) {
      await user.click(screen.getByRole('button', { name: 'Parar e conferir no canal oficial' }));
    }
    expect(screen.getByText(/Fim do treino/)).toBeInTheDocument();
    expect(screen.getByText(/Conta intacta/)).toBeInTheDocument();
    expect(screen.getAllByText(/60/).length).toBeGreaterThan(0);
    await user.click(screen.getByRole('tab', { name: 'Recordes' }));
    expect(screen.getByText(/60 pontos/)).toBeInTheDocument();
  });
  it('clicar mostra o sinal do golpe em linguagem simples', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: /Nível 1/ }));
    await user.click(screen.getByRole('button', { name: 'Parar e conferir no canal oficial' }));
    await user.click(screen.getByRole('button', { name: 'Clicar no link' }));
    expect(screen.getByText(/Sinal do golpe:/)).toBeInTheDocument();
    expect(screen.getAllByText(/imitar qualquer página/).length).toBeGreaterThan(0);
  });
  it('aba Se já caiu traz MED e boletim; fontes citam PC-PI e piso', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('tab', { name: 'Se já caiu' }));
    expect(screen.getByText(/MED \(Mecanismo Especial de Devolução\)/)).toBeInTheDocument();
    expect(screen.getByText(/boletim de ocorrência \(BO\)/)).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: 'Regras e fontes' }));
    expect(screen.getByText(/Polícia Civil do Piauí \(14\/12\/2026\)/)).toBeInTheDocument();
    expect(screen.getByText(/R\$ 691/)).toBeInTheDocument();
  });
  it('reiniciar volta à escolha de treino; recordes vazios têm estado próprio', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('tab', { name: 'Recordes' }));
    expect(screen.getByText(/Nenhum treino concluído ainda/)).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: 'Jogar' }));
    await user.click(screen.getByRole('button', { name: /Nível 2/ }));
    for (let i = 0; i < 6; i++) {
      await user.click(screen.getByRole('button', { name: 'Compartilhar a tela' }));
    }
    expect(screen.getByText(/conta foi entregue/)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Escolher outro treino' }));
    expect(screen.getByText(/Escolha o treino/)).toBeInTheDocument();
  });
});

describe('estado de carregamento', () => {
  it('carregando recordes aparece antes do estado vazio e depois resolve', async () => {
    render(<App />);
    // Clique síncrono: a leitura assíncrona ainda não resolveu.
    fireEvent.click(screen.getByRole('tab', { name: 'Recordes' }));
    expect(screen.getByRole('status')).toHaveTextContent(/Carregando recordes/);
    expect(await screen.findByText(/Nenhum treino concluído ainda/)).toBeInTheDocument();
    expect(screen.queryByText(/Carregando recordes/)).not.toBeInTheDocument();
  });
});

describe('auditoria quíntupla 17/12 — UI dentro da cobertura', () => {
  it('jogar de novo, passo a passo completo e apagar recordes', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: /Ver o passo a passo completo/ }));
    expect(screen.getByText(/MED \(Mecanismo Especial de Devolução\)/)).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: 'Jogar' }));
    await user.click(screen.getByRole('button', { name: /Nível 1/ }));
    await user.click(screen.getByRole('button', { name: 'Parar e conferir no canal oficial' }));
    expect(screen.getByText(/Boa decisão\./)).toBeInTheDocument();
    for (let i = 0; i < 5; i++) {
      await user.click(screen.getByRole('button', { name: 'Parar e conferir no canal oficial' }));
    }
    expect(screen.getByText(/Fim do treino/)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Jogar de novo' }));
    expect(screen.getByText(/BLOQUEADA em 4 dias/)).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: 'Recordes' }));
    expect(await screen.findByText(/60 pontos/)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Apagar recordes' }));
    expect(screen.getByText(/Nenhum treino concluído ainda/)).toBeInTheDocument();
  });
});

describe('fechamento quintupla 17/12 — abas e clique duplo', () => {
  it('padrao de abas completo: aria-controls/tabpanel e setas/Home/End', async () => {
    const user = userEvent.setup();
    render(<App />);
    const jogar = screen.getByRole('tab', { name: 'Jogar' });
    expect(jogar).toHaveAttribute('aria-controls', 'painel-jogar');
    expect(screen.getByRole('tabpanel')).toHaveAttribute('aria-labelledby', 'aba-jogar');
    jogar.focus();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'Se já caiu' })).toHaveFocus();
    expect(screen.getByRole('tab', { name: 'Se já caiu' })).toHaveAttribute('aria-selected', 'true');
    await user.keyboard('{End}');
    expect(screen.getByRole('tab', { name: 'Regras e fontes' })).toHaveFocus();
    await user.keyboard('{Home}');
    expect(screen.getByRole('tab', { name: 'Jogar' })).toHaveFocus();
    await user.keyboard('{ArrowLeft}');
    expect(screen.getByRole('tab', { name: 'Regras e fontes' })).toHaveFocus();
  });

  it('clique duplo na mesma decisao nao avanca dois passos', async () => {
    const { act } = await import('@testing-library/react');
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: /Nível 1/ }));
    const botao = screen.getByRole('button', { name: 'Parar e conferir no canal oficial' });
    act(() => { botao.click(); botao.click(); });
    expect(screen.getByText(/mensagem 2 de 6/)).toBeInTheDocument();
  });
});

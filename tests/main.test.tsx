import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

// Bootstrap dentro da cobertura (auditoria quíntupla 17/12/2026):
// main.tsx monta o App em #root de verdade, sem mock do render.
describe('bootstrap (main.tsx)', () => {
  it('monta o jogo em #root', async () => {
    document.body.replaceChildren(Object.assign(document.createElement('div'), { id: 'root' }));
    vi.resetModules();
    await import('../src/main');
    expect(await screen.findByText(/Não Compartilha a Tela/)).toBeInTheDocument();
    expect(screen.getByText(/Simulação educativa/)).toBeInTheDocument();
  });

  it('sem #root, falha nomeada em vez de tela branca silenciosa', async () => {
    document.body.replaceChildren();
    vi.resetModules();
    await expect(import('../src/main')).rejects.toThrow('Elemento #root não encontrado.');
  });
});

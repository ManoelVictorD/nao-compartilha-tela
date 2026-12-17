# Arquitetura — Não Compartilha a Tela

Site estático (React 19 + TypeScript estrito + Vite + Tailwind 4),
publicado no GitHub Pages pelo workflow `pages.yml`. Sem back-end,
sem conta, sem rede em runtime.

## Módulos

- `src/lib/engine.ts` — motor puro do jogo: cenários (3×6 mensagens),
  escolhas com pontos/dano/consequência/sinal, placar, veredito,
  orientação "se já caiu" (MED, BO) e fonte datada do golpe. Sem
  relógio, sem rede, sem aleatoriedade: determinístico e mutável.
- `src/lib/storage.ts` — recordes no `localStorage` com validação
  defensiva (tetos, tipos, teto de tamanho antes do parse).
- `src/App.tsx` — interface (319 linhas): aparelho desenhado com a
  conversa, placar lateral, abas Jogar/Se já caiu/Recordes/Regras e
  fontes. Estado em memória; recorde gravado ao encerrar.
- `src/main.tsx` — montagem + frame-buster silencioso.
- `src/index.css` — tokens de identidade + componentes.
- `scripts/` — console-check (A39), visual-check (regressão + axe),
  mutation-check (break 100%), perf-budget, check-frescor.

## Decisões

- **Simulação rotulada por construção:** links são texto `.exemplo`
  sem `<a>`, remetente marcado "(simulação)", selo no topo. O jogo
  nunca navega para fora nem pede dado.
- **CSP via meta** com `connect-src 'none'`: o Pages não permite
  headers; framing é tratado por frame-buster (diretiva de framing
  em meta sujaria o console — A39).
- **Fontes auto-hospedadas** (Fontsource) para CSP `font-src 'self'`
  e zero requisição a terceiros.
- **Cobertura sobre `src/lib`** com threshold medido; interface
  coberta por testes de componente + gate visual/axe/console.

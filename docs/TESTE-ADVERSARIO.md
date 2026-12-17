# Teste adversário — Não Compartilha a Tela

Tentativas de quebrar o jogo como adversário, com resultado esperado
e onde é provado:

| Ataque | Resultado esperado | Prova |
|---|---|---|
| Recorde com payload `<img onerror>` no `localStorage` | Tratado como texto sanitizado; nada executa (JSX escapa, zero `innerHTML`) | `tests/storage.test.ts`, fuzz |
| `localStorage` gigante/corrompido | Recusado antes do parse; jogo abre limpo | `tests/storage.test.ts` |
| Escolha inválida ou após o fim | Estado intacto, sem avanço | `tests/engine.test.ts` |
| Sequências aleatórias de escolhas (2000 partidas) | Placar sempre dentro dos limites | `tests/fuzz.test.ts` |
| Embutir o jogo em iframe de golpe | Frame-buster tenta sair; CSP limita script/conexão | `src/main.tsx`, `index.html` |
| Confundir simulação com canal oficial | Selo, remetente rotulado, links `.exemplo` sem destino | `tests/engine.test.ts`, baselines |
| Mutantes no motor (integridade, veredito, fim, placar, limite de recordes) | Suíte mata 100% (break agendado) | `npm run mutation` |
| Regressão visual/axe/console | Gate reprova nos 3 viewports | `npm run visual-check` |

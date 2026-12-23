# Runbook: nao-compartilha-tela

## Serviço
Jogo educativo 100% local contra o golpe do compartilhamento de tela, em
React/TypeScript (`src/App.tsx`, motor em `src/lib/engine.ts`, recordes em
`src/lib/storage.ts`), publicado em
https://manoelvictord.github.io/nao-compartilha-tela/ . Site estático no
GitHub Pages, sem servidor, sem conta e sem coleta: recorde vive só no
`localStorage` do aparelho e pode ser apagado na aba de recordes.

## Subida
1. Na raiz de `nao-compartilha-tela`: `npm ci && npm test && npm run typecheck && npm run lint`
2. `npm run build` e `npm run preview` jogando uma partida completa.
3. `npm run console-check`, `npm run perf-budget` e `npm run check:frescor`
   antes de publicar.
4. Publicação de `nao-compartilha-tela` pelo workflow `pages.yml`; release pelo `release.yml`.
   Cena nova do golpe exige teste no motor e conferência do texto de
   orientação.

## Verificação de saúde
- `uptime.yml` verde, jogo abrindo com console silencioso e nenhuma
  requisição a terceiros (CSP com `connect-src 'none'` por desenho).
- Fumaça: partida completa termina, recorde grava local e a orientação
  final reforça nunca compartilhar a tela com suposto banco.
- Limiar do SLO (`docs/SLO.md`) para jogo contra o golpe da tela: orçamento de erro mensal de 1% das
  verificações de uptime de `nao-compartilha-tela`.

## Sintomas e diagnóstico
- Jogo trava numa cena: reproduzir em `src/lib/engine.ts` com `npm test`;
  conferir transição de estado antes de mexer no componente.
- Recorde some ou corrompe: inspecionar `src/lib/storage.ts`; dado local
  inválido deve ser descartado com jogo utilizável, nunca tela branca.
- Orientação vencida apontada pelo `frescor-dados.yml`: revisar o roteiro
  do golpe contra alerta oficial vigente antes de só trocar a data.
- Página em branco após publicação: conferir `pages.yml` e o bundle no
  build local (`npm run build` + preview); fonte auto-hospedada ausente
  aparece no console.

## Mitigação
- Texto que ensine o comportamento errado (por exemplo, sugerir abrir o
  app do banco com o golpista na linha) sai do ar na mesma passada:
  republicar a última versão boa pelo `pages.yml` e corrigir com teste.
- Nunca pedir relato com dado bancário ou pessoal para diagnosticar.

## Rollback
Seguir `docs/ROLLBACK.md` de `nao-compartilha-tela`: redeploy do commit da última tag boa no Pages,
verificar jogo, console e suíte no commit restaurado, registrar causa no
`CHANGELOG.md`. Recordes locais do aparelho não são tocados.

## Escalação e contato
Responsável por `nao-compartilha-tela`: Manoel Victor Duarte. Segurança: Private Vulnerability
Reporting ou victorduarterabelo@gmail.com, confirmação em até 7 dias
(`SECURITY.md`). Uso: issue com template, sem dado pessoal.

## Pós-incidente
Causa, impacto, correção e trava nova na mesma passada no jogo; se a falha foi de
orientação, registrar o roteiro corrigido e o teste que o trava.

# Auditoria especializada — AUD-01 a AUD-09 (A98–A106)

Registro dos 9 auditores dedicados, criado na correção da auditoria
quíntupla de 17/12/2026 (passadas 3/4): este era o único repo do lote
sem o arquivo, e os vereditos viviam só em
`docs/AUDITORIA-NASCIMENTO.md`, ancorados no HEAD de nascimento.

**Amarração:** evidências conferidas sobre o HEAD
`5d47ac86d2fb03fdabff7284283ff1a0fea9e5fd` (base desta correção) mais as
correções do commit que introduz este arquivo — cobertura incluindo
`src/App.tsx`/`src/main.tsx` com ratchet medido e mutantes de UI. O
commit seguinte a `5d47ac8` é o HEAD vigente desta auditoria; qualquer
HEAD posterior exige re-verificação antes de manter os PASSA.

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-01 Design/personalidade anti-padrão IA | PASSA | Identidade própria executada: celular noturno roxo-ameixa + lima de alerta + aparelho desenhado + placar lateral (`src/index.css`, `docs/DESIGN.md`); vizinhos do lote sem semelhança de paleta/layout (folha de contato do nascimento); diferença não é só paleta — aparelho, balões de conversa e placar são a estrutura |
| AUD-02 Layout visual | PASSA | Screenshots 1440×900/768×1024/390×844 olhados no nascimento e gate visual com baselines versionadas no CI (`scripts/visual-check.mjs`); zero sobreposição/corte/overflow registrados; passada 3/4 independente não apontou defeito de layout |
| AUD-03 UX/navegação/imersão/responsivo | PASSA | Tarefa principal (escolher treino → 6 decisões → placar → reiniciar/jogar de novo) executada nos testes de interface (`tests/App.test.tsx`) e no console-check; abas Jogar/Se já caiu/Recordes/Regras e fontes sem beco sem saída; estado preservado ao trocar de aba |
| AUD-04 Acessibilidade/performance visual | PASSA | Axe 0 critical/serious nos 3 viewports (gate no CI; resta `region/moderate` registrado no nascimento); foco visível, aria-live, progressbar rotulado, toque ≥44px, reduced-motion; budget de performance em `scripts/perf-budget.mjs` |
| AUD-05 Front-end código/estado/console | PASSA | Motor puro separado da UI (`src/lib/engine.ts`), sem `dangerouslySetInnerHTML`, console/pageerror zero no console-check, lint+typecheck estritos; cobertura agora inclui `App.tsx` (100% de linhas) e `main.tsx` — total medido 97,69% statements / 95,41% branches / 100% funções / 99,09% linhas, ratchet travado em 97/95/100/99 (`vitest.config.ts`) |
| AUD-06 Back-end/API/dados/segurança | PASSA | Sem servidor, API, banco ou sessão; no aplicável: dados de frescor versionados com fonte e validade (`scripts/frescor-dados.json`), recordes só no armazenamento local com teto pré-parse e sanitização (`src/lib/storage.ts`), nenhum dado pessoal coletado, links da simulação fictícios sem destino (`.exemplo`, teste), CSP restritiva com `connect-src 'none'` |
| AUD-07 Full-stack integração/contratos | N/A | Superfície inexistente: sem integração cliente-servidor, sem contrato de API; o fluxo crítico local é coberto por testes de interface e bootstrap (`tests/main.test.tsx`) |
| AUD-08 Arsenal/referências aplicadas | PASSA | Referência→decisão→evidência: alerta PC-PI 14/12/2026 → roteiro do nível 1 (bloqueio em 4 dias, link, compartilhar tela); comunicado MDS/Caixa 02/12/2026 (piso R$ 691, benefício unificado em 10/12) → contexto e frescor; MED/BO → aba "Se já caiu"; estrutura de CI do lote adaptada com identidade substituída integralmente |
| AUD-09 Cético independente | PENDENTE | Sem autoaprovação: a refutação independente das passadas 3/4 (17/12/2026) reprovou este repo por falta deste arquivo e cobertura sem UI — ambas corrigidas nesta passada com evidência acima, mas a re-verificação cética independente sobre o novo HEAD ainda não aconteceu. Até ela, AUD-09 fica PENDENTE, nunca PASSA por declaração do autor da correção |

Canário A49: presente em `README.md` e `THREAT-MODEL.md`, conferido por
leitura de arquivo; URL nunca acessada.

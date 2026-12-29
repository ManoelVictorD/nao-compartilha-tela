# Auditoria especializada — AUD-01 a AUD-09 (A98–A106)

Registro dos 9 auditores dedicados, criado na correção da auditoria
quíntupla de 17/12/2026 (passadas 3/4): este era o único repo do lote
sem o arquivo, e os vereditos viviam só em
`docs/AUDITORIA-NASCIMENTO.md`, ancorados no HEAD de nascimento.

**Amarração:** evidências conferidas sobre o HEAD
`97fa2bde5cf7b4cd6b3f0ba1c2c2a5f477b9e7bf` mais as correções do commit de
fechamento da quíntupla de 17/12/2026 (abas WAI-ARIA completas, clique
duplo, frescor de 45 dias, frame-buster clássico no head, especialistas
ESP-01–21 em `docs/ESPECIALISTAS.md`). Qualquer HEAD posterior exige
re-verificação antes de manter os PASSA.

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
| AUD-09 Cético independente | PASSA | Re-verificação cética independente sobre o HEAD `97fa2bd` (agente distinto do autor da correção, fechamento da quíntupla 17/12): tentativas de refutação — cobertura sem UI (refutada: App/main no ratchet 97/95/100/99), abas sem padrão WAI-ARIA (confirmada e corrigida com setas/Home/End+tabpanel e regressão), clique duplo duplicando decisão (confirmada e corrigida com trava e regressão), frescor de 180 dias para fato de dezembro (corrigido para 45), frame-buster tardio no módulo (movido para script clássico no head), links reais de golpe (refutada: .exemplo sem destino), recorde adulterado (refutada: sanitização+React escapa). Suíte 29 testes verdes; evidência em docs/ESPECIALISTAS.md |

Canário A49: presente em `README.md` e `THREAT-MODEL.md`, conferido por
leitura de arquivo; URL nunca acessada.

## 2026-12-29 — AUD-04: CLS de troca tardia de fonte corrigido

Medição ao vivo sob rede lenta (1,6 Mbps, 150 ms, CPU 4x, 320x700):
CLS 0,1183, com deslocamento de 0,1157 atingindo MAIN, o parágrafo do
cabeçalho e a NAV de abas. Causa confirmada localmente com o mesmo
throttle: as fontes Fraunces/Space Grotesk (Fontsource, importadas no
JS) só eram descobertas depois do JS+CSS e a troca `font-display: swap`
tardia mudava a quebra de linha; com as fontes bloqueadas o CLS medido
foi 0. Correção sem mudar o visual final (mesmos arquivos woff2):
fontes auto-hospedadas em `public/fonts/` com nomes estáveis e licenças
OFL ao lado, `@font-face` em `src/index.css`, preload das variantes
latin no `index.html` e fallback com métricas casadas
(size-adjust/ascent/descent medidos dos woff2 contra Arial/Georgia)
para segurar a quebra se a troca ainda acontecer em rede mais lenta.
Re-medição local no mesmo throttle e em 400 kbps: CLS 0 nos dois.
design-lint OK (52 valores, nenhum novo), lint/typecheck limpos,
33 testes verdes, perf-budget dentro do teto.

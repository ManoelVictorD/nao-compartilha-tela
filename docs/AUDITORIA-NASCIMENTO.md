# Auditoria de nascimento — AUD-01 a AUD-09 (A98–A106)

Nascimento em 17/12/2026 (lote GitHub 17/12, Jogos, row 3806).
Vereditos PASSA/N/A por superfície; reprovação corrige na mesma
passada e re-verifica. HEAD de nascimento `ce11e08b0faf537c62ceb0ba504b167736b14569`;
correção do gate visual determinístico no commit seguinte, com
re-verificação completa no novo HEAD (log do lote).

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-01 Design/personalidade | PASSA | Identidade atribuída executada: celular noturno roxo-ameixa + lima de alerta + aparelho desenhado + placar lateral; vizinhos do lote (ceia mesa posta pinheiro/creme; cesta painel BI) sem semelhança de paleta/layout; tokens em `src/index.css`, `docs/DESIGN.md` |
| AUD-02 Layout visual | PASSA | Screenshots 1440×900/768×1024/390×844 olhados um a um: zero sobreposição, corte ou overflow; baselines versionadas; rubrica: título, selo, aparelho, balão, escolhas, placar e rodapé íntegros nos 3 tamanhos |
| AUD-03 UX/navegação | PASSA | Tarefa principal (escolher treino → 6 decisões → placar → reiniciar) executada nos testes de interface e no console-check; abas sem beco sem saída; estado preservado ao trocar de aba |
| AUD-04 Acessibilidade/performance | PASSA | Axe 0 critical/serious nos 3 viewports (corrigido `aria-required-parent` com `role=tablist` na mesma passada; resta `region/moderate` registrado); foco visível, aria-live, progressbar rotulado, toque ≥44px, reduced-motion; budget 370.893/427.000 bytes |
| AUD-05 Front-end | PASSA | Motor puro separado da UI (319 linhas), sem estado duplicado, console/pageerror zero jogando de verdade, lint+typecheck estritos |
| AUD-06 Back-end/dados | PASSA | Sem servidor, API, banco ou sessão (superfície inexistente) e, no aplicável: dados de frescor versionados com fonte e validade (`scripts/frescor-dados.json`), recordes só no armazenamento local validados na leitura, nenhum dado pessoal coletado e links da simulação fictícios sem destino (teste) |
| AUD-07 Full-stack | N/A | Sem integração cliente-servidor (superfície inexistente); E2E local cobre o fluxo crítico |
| AUD-08 Arsenal/referências | PASSA | Referência→decisão→evidência: alerta PC-PI 14/12 → roteiro do nível 1; MDS/Caixa 02/12 (piso R$ 691) → contexto e frescor; MED/BO → aba "Se já caiu"; modelo ceia-que-cabe → estrutura/CI, identidade substituída integralmente |
| AUD-09 Cético independente | PASSA | Tentativas de desprovar: links fictícios sem destino (teste), simulação rotulada (teste+screenshot), cobertura/mutação/axe/visual executados com saída registrada, canário plantado sem acessar a URL, resíduo do modelo varrido por grep |

Checklist A92–A96: identidade/tokens ✅, hierarquia/contraste AA ✅,
3 viewports sem defeito ✅, estados completos (início/jogando/
acerto/erro/fim/reiniciar/vazio) ✅, gate visual+axe+console zero ✅.

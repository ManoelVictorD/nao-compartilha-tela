# Especialistas por disciplina — nao-compartilha-tela (A110/F93)

Camada adicional aos 9 auditores AUD-01–09 e à auditoria mecânica/quíntupla:
nenhum substitui o outro, ambos crescem, nada diminui (Manoel, 17/12/2026 09:22).
Achado de especialista que vira critério geral entra também no auditor/detector
correspondente na mesma passada.

**Amarração:** vereditos conferidos sobre o HEAD base `97fa2bde5cf7b4cd6b3f0ba1c2c2a5f477b9e7bf` mais as correções
do commit de fechamento da quíntupla de 17/12/2026 que introduz este arquivo.
**Evidência local desta passada:** 29 testes verdes incl. abas WAI-ARIA e clique duplo; cobertura com UI mantida
Referência (arsenal/skill da disciplina + baseline A1–A110) → decisão → evidência
em cada linha; departamento sem superfície é N/A justificado, nunca pulado.

| ID | Departamento | Veredito | Referência → decisão → evidência |
|---|---|---|---|
| ESP-01 | Produto/requisitos | PASSA | baseline/arsenal da disciplina → treino contra o golpe de compartilhar a tela (alerta PC-PI 14/12/2026); critérios: simulação rotulada, sinal em linguagem simples, MED/BO |
| ESP-02 | Arquitetura de software | PASSA | baseline/arsenal da disciplina → motor puro tipado `src/lib/engine.ts` separado da UI; recordes sanitizados com teto pré-parse |
| ESP-03 | UX/UI/design system | PASSA | baseline/arsenal da disciplina → celular noturno desenhado + balões + placar lateral; identidade própria anti-padrão |
| ESP-04 | Front-end | PASSA | baseline/arsenal da disciplina → React+TS estrito, sem dangerouslySetInnerHTML, console zero, cobertura incluindo App/main |
| ESP-05 | Back-end/API | N/A | sem servidor/API/banco: superfície inexistente; o aplicável (validação local, contratos internos) está em ESP-02/11/14 |
| ESP-06 | Dados/BI | PASSA | baseline/arsenal da disciplina → fonte do golpe/benefício com data e validade de 45 dias e workflow de frescor |
| ESP-07 | Mobile | PASSA | baseline/arsenal da disciplina → PWA responsiva 390px conferida; toque ≥44px; sem loja por desenho web |
| ESP-08 | Desktop | N/A | sem app desktop empacotado: superfície inexistente |
| ESP-09 | IoT/embarcado | N/A | sem firmware/hardware: superfície inexistente |
| ESP-10 | Cloud/DevOps/SRE | PASSA | baseline/arsenal da disciplina → Pages + CI com ZAP/scorecard/secret-scan; custo zero |
| ESP-11 | Segurança ofensiva | PASSA | baseline/arsenal da disciplina → links fictícios .exemplo sem destino, recorde adulterado e clique duplo atacados em teste |
| ESP-12 | Segurança defensiva/AppSec | PASSA | baseline/arsenal da disciplina → CSP connect-src none, frame-buster clássico no head, actions pinadas, canário A49 |
| ESP-13 | Privacidade/LGPD/governança IA | PASSA | baseline/arsenal da disciplina → nenhum dado pessoal coletado; recordes só no aparelho |
| ESP-14 | QA/testes todas camadas | PASSA | baseline/arsenal da disciplina → fuzz de partidas, mutação dirigida incl. UI, cobertura ratchet 97/95/100/99, regressões nomeadas |
| ESP-15 | Performance | PASSA | baseline/arsenal da disciplina → budget em `scripts/perf-budget.mjs` e gate visual 3 viewports |
| ESP-16 | Acessibilidade | PASSA | baseline/arsenal da disciplina → abas WAI-ARIA completas (setas/Home/End, tabpanel), axe, foco visível, reduced-motion |
| ESP-17 | Código limpo/higiene | PASSA | baseline/arsenal da disciplina → eslint+tsc estritos; sem monolito; TODO só com dono |
| ESP-18 | Documentação/DX | PASSA | baseline/arsenal da disciplina → README, design, arquitetura, matriz, teste adversário, auditoria especializada com AUD-09 reverificado |
| ESP-19 | Release/supply chain | PASSA | baseline/arsenal da disciplina → lock com integrity, SBOM, actions pinadas por SHA |
| ESP-20 | Observabilidade/incidente | PASSA | baseline/arsenal da disciplina → placar/sinais na própria UI; sem telemetria externa por desenho |
| ESP-21 | Dados/ML/IA | N/A | sem modelo/ML/IA própria: superfície inexistente; governança de IA não se aplica a este produto |

Canário A49: presente em README.md e THREAT-MODEL.md, conferido por leitura
de arquivo; URL nunca acessada.

## ESP-20 Observabilidade e incidente: veredito 2026-12-23

Reprovado e corrigido na mesma passada (frente RUNBOOK-A, 2026-12-23 16:30 -03): o `docs/RUNBOOK.md` era texto genérico idêntico entre repositórios (413 bytes, 4 itens), sem subida, saúde, comandos nem contatos do próprio serviço. Reescrito específico da stack real de `nao-compartilha-tela` (2959 bytes) com sintomas, diagnóstico com comandos reais do repositório, mitigação, rollback, escalação e contato, subida, verificação de saúde e limiares do SLO vigente. Veredito após correção: PASSA, pendente apenas a conferência de CI do commit desta passada.

## ESP-01 Produto: passada de 26/12/2026

Veredito ESP-01: PASSA nesta passada, amarrado ao HEAD base `2bc65b3718ede1e448a04418ece54f8bff28de9e` e ao commit filho direto desta passada, que contém este registro; o HEAD final publicado e o CI são conferidos no relatório do grupo G da passada de 26/12/2026 às 06:15. Aplicado em `docs/PRODUTO.md`: feature toggles com ciclo de vida ou N/A nomeado, árvore de oportunidade e solução com North Star sem telemetria afirmada, Kano com 10 itens nas classes obrigatória, desempenho, atrativa, indiferente e reversa, CD3 com 5 candidatos ordenados, pré-mortem com 5 causas com mitigação, sinal ou decisão e dono, mapeamento de suposições em desejabilidade, viabilidade e factibilidade e mapa de impacto de Gojko Adzic com ator, impacto, entregável e suposição testável. Nenhum número, usuário, métrica ou amostra inventado; hipótese registrada como hipótese. Vereditos existentes das demais disciplinas preservados sem alteração.

## ESP-01 Produto: passada de 29/12/2026

Veredito ESP-01: PASSA nesta passada, amarrado ao HEAD base `6cc0b7402928ab83b44720a62f772cc31f599527` relido no remoto antes da edição e ao commit filho direto desta passada, que contém este registro; o HEAD final publicado e o CI são conferidos no relatório do grupo A da passada de 29/12/2026 às 06:15. Aplicado em `docs/PRODUTO.md`, preservando tudo o que existia, as duas práticas que completam as nove do catálogo ESP-01 neste repo: teste de porta falsa com candidata específica do produto, ponto de entrada honesto, hipótese e limiar de decisão definidos antes da exposição, registro do resultado declarado como não executado até a janela rodar e retirada do artefato ao fim da janela; e sensibilidade de preço de Van Westendorp com conceito precificado e unidade de cobrança declarados antes da coleta, quatro perguntas abertas, respostas fora da ordem crescente contadas e tratadas por critério declarado, curvas acumuladas e faixa aceitável entre o ponto de barateza marginal e o ponto de encarecimento marginal, com ponto de indiferença e ponto ótimo só como referência de percepção e decisão final cruzada com custo, margem e teste real de compra. Nenhum número, usuário, métrica, amostra ou preço inventado como fato; hipótese e estimativa registradas como tais. Vereditos existentes das demais disciplinas preservados sem alteração.

## Registro ESP-08 a ESP-14, 29/12/2026, base `f58a8af451f50cb2b9c2e93dd3ff4b23243e8842`

Treino jogável da conversa de golpe em três cenários; o visual não foi
alterado, só entraram teste e registro.

1. ESP-08 desktop, N/A: docs/DESKTOP.md é molde de planejamento, não
   aplicativo; não há Electron, janela própria, recurso experimental,
   Blink ou ponte de preload neste repo.
2. ESP-09 IoT, N/A: nenhum firmware ou dispositivo; o celular da
   história é desenhado na página, sem interface de aparelho.
3. ESP-10 cloud e SRE, N/A com decisão: jogo no navegador com 0
   processos residentes, decisão e gatilho em docs/SLO.md; sem
   Kubernetes, sem PodDisruptionBudget.
4. ESP-11 ofensiva, N/A buscado: sem servidor HTTP, sem parâmetro de
   consulta, corpo ou cookie e sem limite de uso único; o placar local
   não é disputado por requisições paralelas.
5. ESP-12 defensiva e AppSec, PASSA: integridade da versão publicada
   pelo SBOM SPDX atestado da release por tag, conferível com
   `gh attestation verify sbom.spdx.json --repo ManoelVictorD/nao-compartilha-tela`,
   SSDF PS.2. Autorização por objeto com duas contas é N/A, pois não
   há contas nem objeto guardado de outra pessoa.
6. ESP-13 privacidade e LGPD, PASSA: prazo e eliminação dos recordes
   locais e análise de impacto sem alto risco no PRIVACY.md, artigos
   15, 16, 5 XVII e 38.
7. ESP-14 QA, PASSA: tests/esp08-14-2026-12-29.test.ts joga o caso de
   uso até o fim nos fluxos principal, alternativo e de exceção e
   adivinha erro em cenário desconhecido e no ciclo gravar, reler e
   limpar recorde.

## ESP-15 a ESP-21 (2026-12-30)

O celular do golpe e desenhado em DOM, nao em raster: a busca por
img, picture, fundo raster e new Image voltou vazia e ESP-15 e N/A
nomeado. ESP-16 foi aplicado nas quatro abas do treino, Jogar, Se ja
caiu, Recordes e Regras e fontes, cada uma com titulo proprio na aba
do navegador, sem nome de pessoa. O except do check-links ganhou a
justificativa do arquivo ilegivel pulado e a varredura de captura
vazia zerou (ESP-17). Novo .env.example nomeia o navegador das
verificacoes e o sinal de CI, sem valor real, com .gitignore ja
fechando variantes e preservando o exemplo (ESP-18). A revisao de
dependencia ja bloqueava severidade alta so em pull_request, action
por SHA completo (ESP-19 conferido). ESP-20 no SLO cuida do cenario
que ensina a conduta errada. ESP-21 N/A: nenhum treino ou inferencia
na busca, os cenarios sao regras escritas e auditaveis.

## ESP-01 Produto, passada de 02/01/2027

Base relida no remoto antes da edição: `29a9605994db` (`29a9605994db800a5c55edaa7744f3da17dddae8`). Aplicado em `docs/PRODUTO.md`, preservando tudo o que existia, com as cinco práticas que faltavam para fechar as 14 práticas ESP-01: análise conjunta de escolha com atributos e níveis do produto real, proibição declarada, hipótese registrada antes da coleta e leitura por utilidades parciais só depois dela, sem coleta afirmada; priorização MoSCoW por prazo fixo com data nomeada, repartição de esforço declarada como estimativa e exclusões registradas; pontuação RICE das iniciativas candidatas com alcance declarado como estimativa de planejamento, impacto na escala fixa, confiança por evidência, esforço em pessoas-mês, cenário do falso funcionário que pede foto do cartão e código de confirmação no topo e limiar de corte de 320 pontos; OKR do ciclo primeiro trimestre de 2027 com objetivo de quem recebe a mensagem do bloqueio para, confere no canal oficial e nunca compartilha a tela dentro do aplicativo do banco, três resultados-chave com partida verificável no estado atual, meta e evidência; e mapeamento de histórias do usuário (story mapping, A206) da pessoa que vive o produto, de receber a mensagem ameaçando bloquear a conta em quatro dias até parar a conversa, conferir no canal oficial e saber o que fazer se já caiu, com espinha dorsal de passos em verbo, detalhes pendurados por prioridade, cortes de entrega que atravessam a jornada e lacuna nomeada. Nenhum número de cliente, demanda ou uso afirmado como fato. Vereditos existentes das demais disciplinas preservados sem alteração.

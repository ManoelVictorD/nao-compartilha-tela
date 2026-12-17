# Design — Não Compartilha a Tela

## Identidade (A92)

"Tela de celular noturna": fundo roxo-ameixa profundo, conversa dentro
de um aparelho desenhado (moldura, notch, cantos largos), balões do
golpista em ameixa e balões de sinal em verde-limão de alerta. Placar
lateral em cartão ameixa. É a conversa do golpe à noite, no celular da
vítima — personalidade do propósito, não padrão genérico recolocado.
Nunca a paleta Armadaine (`#0A1628`/`#00D4B8`/`#FFB020`).

## Tokens (versionados em `src/index.css`, consumidos via `var()`)

| Token | Valor | Uso |
|---|---|---|
| `--ameixa-fundo` | `#1c0724` | fundo da página |
| `--ameixa-profundo` | `#2a0e33` | cartões |
| `--ameixa-cartao` | `#371445` | balão do golpista |
| `--ameixa-borda` | `#5b2a6e` | bordas |
| `--lima` | `#c8f542` | alerta/sinal, ação primária, foco |
| `--lima-texto` | `#22330a` | texto sobre lima (AA) |
| `--creme` | `#fdf6ec` | texto principal (AA sobre ameixa) |
| `--creme-suave` | `#e8d8f2` | texto secundário (AA) |
| `--alerta` | `#ffb3c7` | remetente desconhecido |
| `--perigo` | `#ff8fa3` | integridade baixa |

Tipografia: Fraunces Variable (títulos) + Space Grotesk Variable
(corpo), auto-hospedadas via Fontsource (CSP `font-src 'self'`).
Espaçamento/raio em tokens (`--espaco`, `--raio-aparelho`,
`--raio-balao`). Componentes: `.aparelho`, `.balao-golpista`,
`.balao-sinal`, `.balao-consequencia`, `.cartao`, `.botao-escolha`,
`.botao-primario/secundario`, `.barra-integridade`, `.selo-simulacao`.

## Hierarquia e acessibilidade (A93–A94)

Um foco por tela: a conversa no aparelho. Corpo ≥ 14px (mensagem
16px), contraste AA nos pares usados, cor nunca como único sinal
(rótulos "Sinal do golpe:", "Boa decisão."). Responsivo provado em
1440×900, 768×1024 e 390×844 sem sobreposição/corte/overflow
(baselines em `tests/visual/baselines/`, gate `visual-check`).
Toque ≥ 44px, foco visível lima, `prefers-reduced-motion` respeitado.

## Estados (A95)

Início (escolha de treino), jogando (mensagem + consequência + sinal),
acerto/erro (balão lima com rótulo), fim (veredito + jogar de novo /
outro treino), recordes vazios com próxima ação, abas "Se já caiu" e
"Regras e fontes". Dados extremos: recorde adulterado/gigante é
sanitizado; texto longo quebra sem overflow (`break-all` no link
fictício). Sem carregamento de rede: não há estado de loading porque
não há rede (superfície inexistente, não omissão).

## Gate visual (A96–A97)

`npm run visual-check`: regressão visual (pixelmatch, tolerância
1% (antialiasing entre navegadores)) + axe (0 critical/serious; `region/moderate` registrado) +
overflow zero + console zero, nos 3 viewports, no estado "jogando".
Screenshots do nascimento olhados um a um; evidência e vereditos em
`docs/AUDITORIA-NASCIMENTO.md`.

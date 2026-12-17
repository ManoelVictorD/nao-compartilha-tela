# Matriz de testes — Não Compartilha a Tela (baseline A65 + piso 694)

Cobertura por camada: ferramenta real executável ou N/A justificado por
**superfície inexistente** (nunca por improbabilidade, custo ou
conveniência). Jogo web estático, 100% local, sem back-end, sem conta,
sem dado em servidor. Menção em documento não conta como ferramenta.

| # | Camada | Estado | Evidência / justificativa |
|---|--------|--------|---------------------------|
| 1 | Unidade | ✅ | `tests/engine.test.ts` + `tests/storage.test.ts` |
| 2 | Componente | ✅ | `tests/App.test.tsx` (Testing Library + user-event) |
| 3 | Integração | ✅ | App + motor + storage juntos nos testes de interface |
| 4 | Contrato/API | N/A | Sem API própria nem consumo em runtime |
| 5 | Sistema | ✅ | Build Vite servido e navegado (console-check + visual-check) |
| 6 | E2E/UI | ✅ | `scripts/console-check.mjs`: nível 1 completo, fim, 4 abas |
| 7 | Acessibilidade (axe) | ✅ | `scripts/visual-check.mjs`: axe 0 critical/serious nos 3 viewports (`region/moderate` registrado) |
| 8 | Regressão visual | ✅ | Baselines versionadas 1440×900/768×1024/390×844 + pixelmatch (tolerância 1% (antialiasing entre navegadores)) |
| 9 | Performance/budget | ✅ | `scripts/perf-budget.mjs`: medido 370.893 bytes, budget 427.000 (+15%, ratchet) |
| 10 | Carga | N/A | Sem servidor; hospedagem estática do Pages |
| 11 | Estresse | N/A | Sem servidor nem fila; cálculo local trivial |
| 12 | Soak | N/A | Sessão curta no navegador |
| 13 | Spike | N/A | Sem back-end para receber pico |
| 14 | SAST | ✅ | Semgrep ERROR bloqueante + CodeQL security-extended (SARIF) |
| 15 | DAST | ✅ | ZAP baseline contra o site publicado |
| 16 | IAST | N/A | Sem servidor instrumentável |
| 17 | SCA | ✅ | `npm audit --audit-level=high`, Trivy, Socket, Dependabot (cooldown 7d) |
| 18 | Secret scan | ✅ | Gitleaks histórico (trava A51 `[extend]`) + TruffleHog verified,unknown |
| 19 | Fuzz | ✅ | `tests/fuzz.test.ts`: 2.000 partidas aleatórias (seed fixo) + lixo em recordes |
| 20 | Pentest/adversário | ✅ | `docs/TESTE-ADVERSARIO.md` |
| 21 | Mutação | ✅ | `npm run mutation`: 5 mutantes dirigidos, break 100%, workflow semanal `mutacao.yml` |
| 22 | Property-based | ✅ | Invariantes do placar geradas no fuzz determinístico |
| 23 | Snapshot | N/A | Sem snapshot de DOM; baselines visuais são a camada 8 |
| 24 | Compatibilidade | ✅ | Chromium headless no gate; HTML/CSS/JS padrão sem API exótica |
| 25 | Dispositivo/responsivo | ✅ | 3 viewports reais no gate visual, overflow zero, toque ≥44px |
| 26 | Offline/PWA | N/A | Sem service worker por decisão; página carregada joga sem rede (`connect-src 'none'`) |
| 27 | Migração/dados | ✅ | `sanitizarRecordes`: corrompido/adulterado/gigante volta vazio/limitado |
| 28 | Backup/restore | N/A | Sem dado em servidor; recordes locais recriáveis |
| 29 | Caos | N/A | Sem dependência externa em runtime |
| 30 | Observabilidade | ✅ | Uptime horário com issue; console silencioso (A39) |
| 31 | Aceitação | ✅ | Fluxos do MVP: 3 cenários, 4 escolhas, sinal, placar, MED/BO |
| 32 | Regressão | ✅ | Suíte + cobertura + gate visual em todo push/PR |
| 33 | Smoke | ✅ | Console-check confirma montagem e jogo real |
| 34 | Exploratório | ✅ | Teste adversário documentado |
| 35 | i18n | N/A | Produto em pt-BR por definição |
| 36 | Usabilidade | ✅ | Linguagem simples travada em teste (sinais, MED/BO); roteiro executado nos 3 viewports |
| 37 | LGPD | ✅ | Nenhum dado sai do aparelho; apagar recordes em 1 clique |
| 38 | Firmware/HIL | N/A | Sem hardware |
| 39 | Supply-chain | ✅ | Actions por SHA + `actions.lock`, zizmor, Scorecard, SBOM |
| 40 | Conteúdo/honestidade | ✅ | Testes travam fonte/data/piso e links fictícios rotulados |
| 41 | Cobertura com threshold | ✅ | v8 incluindo `src/App.tsx`+`src/main.tsx`: linhas 99, funções 100, branches 95, statements 97 (medido 99,09/100/95,41/97,69 na auditoria quíntupla 17/12; ratchet) |
| 42 | Frescor de dados | ✅ | `scripts/check-frescor.mjs` + `frescor-dados.yml` semanal (validade 180d) |
| 43 | innerHTML seguro | ✅ | Zero `innerHTML` em `src/` (JSX escapa); payload em recorde é texto |
| 44 | UI sem monolito | ✅ | `src/App.tsx` 319 linhas (≤500) |
| 45 | Design/QA visual A92–A97 | ✅ | Tokens + `docs/DESIGN.md` + gate visual/axe/console + screenshots olhados |

Meta de subida registrada: branches de cobertura 95 → 98 quando o
motor crescer; mutantes dirigidos 7 (5 motor/storage + 2 UI) → ampliar por módulo novo.

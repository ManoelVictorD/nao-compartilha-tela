# Não Compartilha a Tela

**Jogue agora:** https://manoelvictord.github.io/nao-compartilha-tela/

Em 14/12/2026, a Polícia Civil do Piauí alertou para um golpe em
circulação: a mensagem ameaça **bloquear a conta em até quatro dias**
por suposta pendência fiscal, manda um **link malicioso** e, na
conversa, o golpista pede para a vítima **compartilhar a tela do
celular** e a guia dentro do aplicativo bancário. O alerta caiu no mês
em que o Bolsa Família de dezembro foi antecipado e unificado em
10/12/2026 para todas as famílias, independentemente do final do NIS,
com piso de **R$ 691** (MDS/Caixa, 02/12/2026) — ou seja, o benefício
inteiro em risco numa única conversa.

O **Não Compartilha a Tela** é um treino jogável em pt-BR dessa
conversa, dentro de um celular desenhado na tela:

1. **Três cenários** — o bloqueio em 4 dias (nível 1), a atualização
   do cadastro (nível 2) e o falso suporte do banco (nível 3), seis
   mensagens cada.
2. **Quatro escolhas por mensagem** — responder, clicar no link,
   compartilhar a tela ou **parar e conferir no canal oficial**.
3. **Sinal em linguagem simples** — cada decisão mostra a consequência
   na conversa simulada e o sinal do golpe, sem jargão.
4. **Placar lateral** — pontos, integridade da conta no treino e os
   sinais já vistos, decisão a decisão.
5. **Se já caiu** — passo a passo prático: banco pelo número oficial,
   **MED** (Mecanismo Especial de Devolução) para Pix, troca de
   senhas, provas e **boletim de ocorrência (BO)**.
6. **Recordes locais** — melhores placares guardados só no aparelho.

> **Simulação rotulada:** nenhum nome, número, link ou marca oficial é
> imitado. Remetente, links (domínio `.exemplo`, sem destino) e
> mensagens são fictícios e marcados como simulação na tela. Nada aqui
> pede seus dados.

**Regra de ouro:** pediu para compartilhar a tela dentro do aplicativo
do banco, é golpe. Desligue, bloqueie o número e confira no canal
oficial aberto por você.

## Captura de tela

![Captura de tela da interface do projeto](tests/visual/baselines/desktop-1440x900.png)

## Fontes e frescor

- Alerta do golpe: Polícia Civil do Piauí, 14/12/2026 (ameaça de
  bloqueio em quatro dias, link malicioso, compartilhamento de tela
  dentro do aplicativo bancário).
- Benefício: MDS/Caixa, 02/12/2026 (dezembro antecipado e unificado em
  10/12/2026, piso de R$ 691).
- Registro e validade de revisão: `scripts/frescor-dados.json`
  (conferido no CI e em workflow semanal `frescor-dados.yml`; vencido,
  o check falha e a fonte é re-revisada).

## Privacidade

100% local: sem servidor, sem conta, sem rastreador. Recordes ficam só
no seu aparelho (`localStorage`) e podem ser apagados na aba
"Recordes". Nenhum dado sai do navegador.

## Acessibilidade

Botões de verdade (Tab + Enter), foco visível, placar com
`progressbar` rotulado, conversa e resultado em região `aria-live`,
contraste AA, alvos de toque ≥ 44px e `prefers-reduced-motion`
respeitado. Gate executável: axe sem violação critical/serious,
regressão visual nos 3 viewports (1440×900, 768×1024, 390×844) e
console silencioso (`npm run visual-check`, `npm run console-check`).

## Como rodar localmente

Requer Node.js 24.24.0 ou mais novo (patch de segurança vigente).

```bash
npm ci
npm run dev        # desenvolvimento (127.0.0.1)
npm run lint       # ESLint
npm run typecheck  # TypeScript estrito
npm run test:coverage  # Vitest + cobertura com threshold (ratchet)
npm run build      # build de produção em dist/
npm run perf-budget    # orçamento de bytes do build
npm run check:frescor  # validade das fontes
npm run mutation       # mutação dirigida (break 100%)
npm run visual-check   # regressão visual + axe + console zero
```

## Segurança

- CSP restritiva via `<meta>` (`default-src 'self'`, `connect-src
  'none'`), frame-buster em JS, nenhum script/fonte/imagem de
  terceiros, nenhum `innerHTML` com dado externo (JSX escapa por
  padrão; payload em recorde é tratado como texto).
- CI bloqueante: lint, typecheck, testes com cobertura, build,
  orçamento de performance, frescor, gate visual/axe, console
  silencioso, Gitleaks (histórico completo), TruffleHog, Trivy,
  Semgrep, CodeQL, dependency review, SBOM, zizmor, Socket e
  actions.lock. Actions fixadas por SHA.
- **Canary token (A49) plantado em 17/12/2026:** https://skt30f47h0stbrix5uakegy8o.canarytokens.com/ —
  tripwire de detecção (web bug, memo conforme o repositório); se
  alguém acessar, o alerta chega ao e-mail do mantenedor. Nunca
  acessada por nós; a trava `canary-trava` confere a presença aqui e
  no THREAT-MODEL sem acessar a URL.
- Modelo de ameaças: [THREAT-MODEL.md](THREAT-MODEL.md) · Matriz de
  testes: [docs/MATRIZ-TESTES.md](docs/MATRIZ-TESTES.md) · Design:
  [docs/DESIGN.md](docs/DESIGN.md) · Auditoria de nascimento:
  [docs/AUDITORIA-NASCIMENTO.md](docs/AUDITORIA-NASCIMENTO.md)

## Licença

MIT — veja [LICENSE](LICENSE).

## Como usar

```bash
npm ci --ignore-scripts
npm run dev
```

Testes: rode a suíte do repositório antes de qualquer mudança (comando no `package.json`/CI). Contribuição: veja `CONTRIBUTING.md`.

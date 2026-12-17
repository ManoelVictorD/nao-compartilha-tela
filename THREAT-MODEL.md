# Modelo de ameaças — Não Compartilha a Tela

Superfície: site estático público (GitHub Pages), jogo 100% local em
React + TypeScript, sem back-end, sem conta, sem rede em runtime
(`connect-src 'none'`). Baseline aplicada: seção 1 + seção 3 (site
estático/PWA) de `seguranca-baseline-projetos.md` v2.30 (A1–A106),
incluindo A57–A64 abaixo. Probabilidade baixa nunca exclui ameaça:
cada item tem prevenção/detecção/teste/evidência ou N/A por superfície
inexistente.

## Ativos

- Confiança do jogador (o jogo ensina a reconhecer golpe — não pode
  parecer golpe nem imitar canal oficial).
- Recordes locais no aparelho (baixo valor, mas dado do usuário).
- Integridade do código publicado (Pages serve o build do CI).
- Reputação do mantenedor (portfólio público).

## Ameaças e controles (A57–A64 e correlatos)

| # | Ameaça | Prevenção | Detecção/teste | Evidência |
|---|---|---|---|---|
| A57 | XSS via recorde adulterado no `localStorage` | Sanitização com tetos/tipos (`storage.ts`), JSX escapa texto, zero `innerHTML` | Testes de sanitização + fuzz; Semgrep/CodeQL no CI | `tests/storage.test.ts`, `tests/fuzz.test.ts` |
| A58 | Clickjacking / framing do jogo em página de golpe | Frame-buster em `main.tsx`; CSP via meta sem diretiva de framing (console limpo) | Console-check jogando de verdade | `scripts/console-check.mjs` |
| A59 | Simulação confundida com canal oficial (engano do jogador) | Selo "simulação educativa", remetente rotulado, links `.exemplo` sem destino, nenhuma marca imitada | Teste de links fictícios; revisão visual | `tests/engine.test.ts`, baselines visuais |
| A60 | Dependência comprometida (supply chain) | Lockfile, `npm audit` bloqueante, Socket Firewall, Dependabot com cooldown, actions por SHA + actions.lock | Trivy, dependency review, SBOM, zizmor | Workflows `ci.yml`, `socket.yml` |
| A61 | Segredo vazado no repositório | Nenhum segredo no projeto; secret scanning + push protection | Gitleaks (histórico) + TruffleHog verified/unknown | `ci.yml`, `secret-scan.yml` |
| A62 | Adulteração do site publicado | Pages só via workflow do `main` protegido; branch protection sem force-push | Uptime monitora título/conteúdo; ZAP baseline | `pages.yml`, `uptime.yml`, `zap.yml` |
| A63 | Vazamento de dado do jogador | Sem rede, sem analytics, sem conta; recordes locais apagáveis | CSP `connect-src 'none'`; teste de armazenamento | `index.html`, `tests/storage.test.ts` |
| A64 | Orientação errada a quem já caiu (MED/BO) | Texto revisado, ordem prática, sem promessa de recuperação | Teste cobre MED e BO; fonte datada com frescor | `src/lib/engine.ts`, `scripts/frescor-dados.json` |
| — | Negação de serviço / abuso de API | N/A: não há servidor nem API (superfície inexistente) | — | Arquitetura estática |
| — | Autenticação/autorização | N/A: não há conta nem sessão (superfície inexistente) | — | — |
| — | Injeção SQL/NoSQL | N/A: não há banco de dados (superfície inexistente) | — | — |

## Canário (A49)

- **Canary token (A49) plantado em 17/12/2026:** https://skt30f47h0stbrix5uakegy8o.canarytokens.com/ —
  tripwire de detecção (web bug, memo conforme o repositório); se
  alguém acessar, o alerta chega ao e-mail do mantenedor. Nunca
  acessada por nós; a trava `canary-trava` confere a presença aqui e
  no README sem acessar a URL.

## Resposta a incidente

Ver [docs/INCIDENT-RESPONSE.md](docs/INCIDENT-RESPONSE.md).

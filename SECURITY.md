# Segurança — Não Compartilha a Tela

Jogo educativo 100% local (site estático no GitHub Pages): sem
servidor, sem conta, sem coleta. Nenhum dado do jogador sai do
aparelho; recordes vivem só no `localStorage` e podem ser apagados na
aba "Recordes".

## Relatar vulnerabilidade

- **Private Vulnerability Reporting** deste repositório (aba Security),
  ou e-mail para victorduarterabelo@gmail.com.
- Não abra issue pública com detalhe explorável antes da correção.
- Resposta alvo: confirmação em até 7 dias; correção publicada com
  crédito a quem relatou, se quiser.

## Controles vigentes

- CSP restritiva via `<meta>` e frame-buster (Pages não permite
  headers customizados); `connect-src 'none'` — o jogo não faz rede.
- Nenhum `innerHTML` com dado externo; JSX escapa texto por padrão e
  recordes são validados/sanitizados antes de qualquer uso.
- CI bloqueante com Gitleaks, TruffleHog, Trivy, Semgrep, CodeQL,
  dependency review, SBOM, zizmor e Socket; actions fixadas por SHA
  com `actions.lock`; Dependabot com cooldown de 7 dias.
- Secret scanning + push protection, branch protection na `main`,
  canary token A49 plantado (ver README/THREAT-MODEL).
- Detalhe completo: [THREAT-MODEL.md](THREAT-MODEL.md) e
  [docs/INCIDENT-RESPONSE.md](docs/INCIDENT-RESPONSE.md).

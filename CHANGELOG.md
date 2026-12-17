# Changelog — Não Compartilha a Tela

## 1.0.2 — 17/12/2026 (fechamento da quíntupla)

- AUD-09 cético reverificado por agente independente sobre o HEAD `97fa2bd`: PASSA registrado em `docs/AUDITORIA-ESPECIALIZADA.md`.
- Abas no padrão WAI-ARIA completo (aria-controls/tabpanel, setas/Home/End), clique duplo não decide duas vezes, frescor da fonte de 180 para 45 dias, frame-buster clássico no `<head>` e CSP `base-uri/form-action 'none'`.
- `docs/ESPECIALISTAS.md` com ESP-01–21 (A110/F93).

## 1.0.1 — 17/12/2026

- Correções da auditoria quíntupla (passadas 3/4): `docs/AUDITORIA-ESPECIALIZADA.md` com AUD-01–09 amarrado ao HEAD (AUD-09 cético PENDENTE, sem autoaprovação); cobertura incluindo `src/App.tsx` (100% de linhas) e `src/main.tsx`, ratchet medido 97/95/100/99; testes de UI/bootstrap e 2 mutantes dirigidos de UI.

## 1.0.0 — 17/12/2026

- Nascimento do projeto (lote GitHub 17/12/2026, Jogos): treino
  jogável da conversa do golpe do Bolsa Família alertado pela Polícia
  Civil do Piauí em 14/12/2026 (bloqueio em 4 dias, link malicioso,
  compartilhamento de tela dentro do aplicativo bancário; benefício de
  dezembro unificado em 10/12, piso de R$ 691 — MDS/Caixa 02/12/2026).
- Três cenários simulados e rotulados (6 mensagens cada), quatro
  escolhas por mensagem, sinal em linguagem simples, placar lateral
  com integridade da conta, passo a passo "se já caiu" (MED, BO) e
  recordes locais.
- Identidade própria: tela de celular noturna roxo-ameixa, balões
  verde-limão de alerta, aparelho desenhado com placar lateral
  (tokens em `src/index.css`, decisões em `docs/DESIGN.md`).
- Piso de nascimento completo: cobertura com threshold medido
  (100/100/95/100), mutação dirigida agendada com break 100%, axe,
  regressão visual 3 viewports com baselines olhadas, orçamento de
  performance, frescor de fontes, console silencioso, CI bloqueante
  com actions por SHA + actions.lock, canário A49 plantado.

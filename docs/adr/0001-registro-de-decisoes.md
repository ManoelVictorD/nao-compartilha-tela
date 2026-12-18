# ADR 0001 — Registro de decisões de arquitetura

Status: aceito (2026-12-18, elevação ESP-02).

## Contexto
Não Compartilha a Tela — jogo em pt-BR que treina a conversa do golpe do Bolsa Família (alerta PC-PI 14/12/2026: ameaça bloquear a conta em 4 dias, link malicioso e pedido de compartilhar a tela dentro do app bancário; benefício de dezembro unificado em 10/12, piso R$ 691). Três cenários simulados e rotulados, placar, sinais em linguagem simples e passo a passo se já caiu (MED, BO). 100% local, sem conta. evolui com auditorias recorrentes de especialistas
(ESP-01–21). Decisão relevante sem registro vira retrabalho e regressão.

## Decisão
Toda decisão estrutural (fronteira de módulo, dependência, formato de
dado, controle de segurança, superfície pública) ganha um ADR numerado
nesta pasta, com contexto, decisão, alternativas e consequência.
Núcleo de regra de negócio fica puro e testável; borda (UI, rede, disco)
depende do núcleo, nunca o contrário (fitness conferida nos testes).

## Consequência
Histórico auditável; revisão de arquitetura compara código × ADR.

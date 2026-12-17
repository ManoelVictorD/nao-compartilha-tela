# Resposta a incidente — Não Compartilha a Tela

Site estático sem servidor e sem dados de usuário: o raio de impacto é
o conteúdo publicado e a confiança de quem joga.

1. **Detectar** — alerta do canário A49, uptime (título/conteúdo),
   ZAP baseline, relato via Private Vulnerability Reporting ou e-mail
   do mantenedor.
2. **Conter** — se o conteúdo publicado for adulterado ou perigoso,
   reverter o `main` para o último commit bom (push via API, parent =
   HEAD da hora, sem force) e redisparar o deploy do Pages; se
   necessário, despublicar o Pages até corrigir.
3. **Corrigir** — causa raiz registrada, correção com teste de
   regressão, CI completo verde no novo HEAD, leitura de volta do
   site ao vivo (HTTP 200 + título + jogo de verdade).
4. **Comunicar** — nota no CHANGELOG e, se houve risco ao jogador,
   aviso no README com o que aconteceu e o que mudou.
5. **Aprender** — classe de falha nova entra na baseline/checklist e
   no detector da auditoria recorrente na mesma passada.

Segredos: o projeto não tem segredo nenhum; qualquer segredo detectado
(Gitleaks/TruffleHog/secret scanning) é tratado como vazamento real —
revogar primeiro, investigar depois.

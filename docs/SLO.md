# SLO e recuperação — Não Compartilha a Tela

- **Objetivo:** demonstração/serviço disponível e íntegro; orçamento
  de erro mensal de 1% das verificações de uptime (quando há uptime).
- **Detecção:** workflow de uptime/console do CI; falha abre alerta e
  só fecha com recuperação verificada, nunca por silêncio.
- **Recuperação:** rollback pela release anterior (docs/ROLLBACK.md);
  dado local do usuário não é tocado pela recuperação.
- **Revisão:** SLO e orçamento revistos a cada rotação de especialistas.

## Capacidade do treino no aparelho (29/12/2026)

O treino roda inteiro no navegador: 0 processos de servidor, 0
conexões para drenar e 3 cenários de 6 mensagens carregados com a
página. Demanda variável de serviço não existe; a leitura da página
publicada é absorvida pela hospedagem estática e o jogo continua sem
rede depois de aberto. Sem instância para perder e sem Kubernetes,
margem de pico, perda de zona e orçamento de interrupção de pods são
superfícies inexistentes. Revisar se surgir placar em servidor, conta
ou qualquer rota própria.

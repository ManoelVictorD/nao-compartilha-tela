# Produto — Não Compartilha a Tela

Não Compartilha a Tela — jogo em pt-BR que treina a conversa do golpe do Bolsa Família (alerta PC-PI 14/12/2026: ameaça bloquear a conta em 4 dias, link malicioso e pedido de compartilhar a tela dentro do app bancário; benefício de dezembro unificado em 10/12, piso R$ 691). Três cenários simulados e rotulados, placar, sinais em linguagem simples e passo a passo se já caiu (MED, BO). 100% local, sem conta.

## Persona
Quem sente a dor que este projeto resolve, no contexto de uso real
descrito no README. Sem persona inventada além do uso documentado.

## Métrica de sucesso
A tarefa principal conclui sem erro e sem vazamento: suíte verde,
console limpo, demonstração abrindo e fluxo principal executável de
ponta a ponta por um usuário novo seguindo o "Como usar".

## Critérios de aceite
- Fluxo principal funciona como documentado, com estados de erro claros.
- Nenhum dado sai do dispositivo/serviço sem necessidade declarada
  (ver PRIVACY.md quando aplicável).
- Acessível por teclado, com foco visível e movimento reduzido.
- Regressão coberta por teste automatizado no CI.

## ESP-01 Produto: práticas vigentes (passada de 26/12/2026)

Registro de produto sem número inventado: hipótese aparece como hipótese, sem amostra, usuário ou métrica afirmada. Medição é local quando existir, sem telemetria de terceiros.

### Feature toggles com ciclo de vida

Fonte: Hodgson e Fowler, Feature Toggles. Todo toggle admitido tem tipo, dono, prazo ou condição de remoção e teste nos dois estados; experimento só liga com hipótese e métrica de guarda registradas antes.

N/A nomeado: feature toggles de experimento ou lançamento não se aplicam porque a superfície é jogo estático local, sem servidor, sem conta e sem variação por usuário, e recorde fica só no aparelho. Variação legítima aqui é o nível do cenário, escolhido pela pessoa na tela, nunca experimento escondido sobre quem treina contra golpe. Se um dia houver servidor ou experimento, o toggle nasce com tipo, dono, remoção e teste nos dois estados, e nunca sobre a regra de ouro do treino.

### Árvore de oportunidade e solução (OST)

North Star (definição registrada, sem telemetria afirmada): treinos concluídos em que a pessoa para e confere no canal oficial diante do pedido de compartilhar a tela, reconhecendo o sinal do golpe em linguagem simples. Definição registrada sem telemetria coletada hoje; medição local, sem inventar dado.

Oportunidades a partir da dor real:
- golpista pede para compartilhar a tela dentro do aplicativo do banco
- ameaça de bloqueio em poucos dias empurra a vítima para o link
- benefício do mês inteiro fica em risco numa única conversa
- alerta genérico não treina a decisão no momento da conversa

Soluções comparadas:

| Solução | Decisão | Motivo |
|---|---|---|
| treino jogável da conversa em celular desenhado na tela | adotada | decisão treinada no formato em que o golpe chega |
| cartilha de alerta para ler e guardar | descartada | ler sobre o golpe não treina a mão na hora da mensagem |
| imitar nome, número e marca oficial para parecer real | descartada | simulação rotulada com domínio de exemplo, nada imitado |
| pedir dado da pessoa para personalizar o treino | descartada | nada aqui pede dado, e recorde fica só no aparelho |

Hipótese e teste de suposição com limiar antes de construir: consequência mostrada na conversa simulada faz a pessoa reconhecer o sinal na próxima mensagem real. Teste: jogar um cenário completo; limiar hipotético de nomear o sinal e a regra de ouro ao final. Sem amostra coletada e sem aprendizado afirmado.

### Kano (hipótese, sem amostra)

Classificação hipotética nas classes obrigatória, desempenho, atrativa, indiferente e reversa, sem questionário aplicado e sem coeficiente inventado. Regra de decisão: obrigatória incompleta reprova lançamento; indiferente e reversa só permanecem ou são recusadas com a justificativa registrada.

| Funcionalidade | Classe Kano | Justificativa |
|---|---|---|
| simulação rotulada, sem imitar marca, nome ou número oficial | obrigatória | treinar contra golpe não pode parecer golpe |
| opção de parar e conferir no canal oficial em toda mensagem | obrigatória | é a decisão que o treino existe para ensinar |
| sinal do golpe em linguagem simples a cada decisão | desempenho | quanto mais claro o sinal, mais rápido o reconhecimento |
| três cenários com dificuldade crescente | desempenho | variação de roteiro sem mudar a regra de ouro |
| passo a passo de quem já caiu, com MED e boletim de ocorrência | atrativa | ajuda no pior caso sem a pessoa pedir |
| placar com integridade da conta no treino e sinais vistos | atrativa | mostra o custo da decisão dentro da simulação |
| tema visual do celular desenhado | indiferente | não muda a decisão; justificativa registrada |
| exportar o placar em imagem | indiferente | recorde local resolve; mantida só se custo baixo |
| link clicável de verdade dentro da simulação | reversa | treino viraria armadilha; recusada |
| pedir dado bancário para simular a conta | reversa | reproduz o golpe dentro do treino; recusada |

### CD3: custo de atraso dividido pela duração

Custo de atraso por semana em ordem de grandeza declarada como estimativa de produto, unidade relativa de 1 a 10, sem dado financeiro medido. Duração até resultado utilizável em semanas. Fila ordenada da maior para a menor razão; dependência obrigatória e item de data fixa não são substituídos pela razão.

| Item candidato | Custo de atraso por semana (estimativa) | Duração até utilizável (semanas) | CD3 |
|---|---:|---:|---:|
| cenário novo a partir de alerta oficial recente com fonte datada | 9 | 1 | 9,00 |
| revisão final dos sinais vistos com a regra de ouro | 8 | 2 | 4,00 |
| modo de treino rápido com uma conversa curta | 6 | 2 | 3,00 |
| guia imprimível de quem já caiu para levar ao banco | 6 | 3 | 2,00 |
| áudio da conversa para quem prefere ouvir | 4 | 2 | 2,00 |

### Pré-mortem

Premissa: daqui a um ano o produto fracassou de forma espetacular e pública. Causas plausíveis específicas, cada uma convertida em mitigação, sinal de alerta precoce ou decisão registrada, com dono:

- Causa: alerta de golpe envelhece e o cenário perde o roteiro atual. Resposta: mitigação: fonte e frescor registrados e conferidos no CI; dono: mantenedor.
- Causa: pessoa confunde a simulação com mensagem real. Resposta: mitigação: simulação rotulada na tela e domínio de exemplo sem destino; dono: mantenedor.
- Causa: treino vira jogo de ponto e o sinal passa batido. Resposta: sinal precoce: sinal nomeado a cada decisão; decisão: placar nunca esconde o sinal; dono: mantenedor.
- Causa: quem já caiu não acha o passo a passo no desespero. Resposta: mitigação: seção própria com banco oficial, MED, senhas, provas e boletim; dono: mantenedor.
- Causa: recorde local é lido como dado enviado para algum lugar. Resposta: mitigação: privacidade declarada e recorde apagável no aparelho; dono: mantenedor.

### Mapeamento de suposições

Cada crença classificada em desejabilidade, viabilidade ou factibilidade e posicionada por importância e evidência observável. O quadrante importante e sem evidência é testado primeiro; opinião sem observação conta como ausência de evidência.

| Suposição | Tipo | Importância | Evidência | Teste do quadrante importante sem evidência | Decisão registrada |
|---|---|---|---|---|---|
| treinar a conversa funciona melhor que ler o alerta | desejabilidade | alta | baixa | jogar um cenário e nomear o sinal ao final | perseverar se o sinal for nomeado; pivotar a explicação se não for |
| três cenários cobrem o roteiro do golpe sem repetir a mesma conversa | viabilidade | alta | média | jogar os três níveis e comparar os sinais | escrever cenário novo onde o roteiro repetir |
| frescor da fonte é mantido com revisão registrada | factibilidade | média | média | conferir a validade da fonte no CI | pivotar o processo se a revisão travar |
| linguagem simples do sinal é entendida sem jargão | desejabilidade | alta | baixa | ler o sinal de cada decisão e repetir com as próprias palavras | reescrever o sinal que travar |
| placar com integridade motiva terminar o treino | viabilidade | média | baixa | jogar até o fim observando o placar lateral | ajustar o placar se ele distrair do sinal |
| passo a passo de quem já caiu é executável no desespero | factibilidade | alta | baixa | seguir os passos com caso fictício | ordenar de novo o passo que travar |

### Mapa de impacto

Objetivo mensurável no centro, atores que podem ajudar ou bloquear, impacto como mudança de comportamento observável, entregável ligado a impacto nomeado e suposição testável, sem entrega órfã. Fonte: Gojko Adzic, Impact Mapping. Replanejamento registrado quando o impacto for atingido ou a entrega não mover o comportamento.

Objetivo: treinos concluídos em que a pessoa para e confere no canal oficial diante do pedido de compartilhar a tela, reconhecendo o sinal do golpe em linguagem simples.

| Ator | Impacto (comportamento observável) | Entregável | Suposição testável |
|---|---|---|---|
| pessoa que recebe a mensagem do golpe | para, desliga e confere no canal oficial aberto por ela | treino jogável com regra de ouro | o cenário completo termina nomeando o sinal |
| quem já caiu no golpe | segue banco oficial, MED, senhas, provas e boletim na ordem | passo a passo próprio na página | o caso fictício fecha os passos sem travar |
| família que compartilha o treino | manda o jogo em vez de só o alerta | cenário curto e jogável no celular | o treino abre e joga sem conta nem dado |
| mantenedor | revisa a fonte do alerta antes do vencimento do frescor | registro de frescor conferido no CI | fonte vencida reprova até ser re-revisada |

## ESP-01 Produto: teste de porta falsa e sensibilidade de preço de Van Westendorp (passada de 29/12/2026)

Registro de produto sem número inventado: hipótese aparece como hipótese, sem exposição feita, sem amostra coletada e sem demanda, clique ou preço afirmado como fato. As duas práticas desta passada completam as nove do catálogo ESP-01 neste repo.

### Teste de porta falsa

Candidata ainda sem demanda provada: cenário novo do golpe da vez, montado a partir de alerta oficial recente e rotulado como simulação, no mesmo formato de conversa dos três cenários atuais. Ponto de entrada real na tela de fim de jogo, junto ao placar, aos sinais já vistos e ao passo a passo de quem já caiu, sugerindo disponibilidade sem cobrar por algo inexistente. Fonte: Testing Business Ideas, seção 2.5 Fake Door.

- Hipótese declarada antes da exposição: quem treinou os três cenários quer treinar a conversa nova que o golpista está usando agora, porque o roteiro do golpe muda mais rápido que o treino.
- Limiar de decisão definido antes da exposição: construir só se, na janela registrada, os pedidos de aviso forem a maioria dos cliques e vierem de partidas concluídas até o placar final; expostos, cliques e pedidos anotados antes de decidir, sem dado pessoal pedido no treino.
- Clique leva a aviso honesto de que ainda não existe, com pedido de aviso opcional, sem cobrança e sem coleta além do pedido.
- Registro do resultado: hipótese, limiar, expostos, cliques e pedidos anotados nesta seção ao fim da janela; sem exposição feita até 29/12/2026, nenhum número é afirmado e a decisão fica pendente da janela.
- Retirada do artefato: a porta sai do ar ao fim da janela do teste, construída ou não a candidata, sem manter promessa no lugar onde a necessidade aparece.

### Sensibilidade de preço de Van Westendorp

Decisão de preço ainda sem faixa provada. Conceito precificado declarado antes da coleta: pacote de treino contra golpe para instituição, com cenários atualizados a partir de alerta oficial, sinais em linguagem simples e resultado agregado do grupo sem dado pessoal de quem jogou. Unidade de cobrança declarada: reais por ano, por instituição que treina o próprio público. Perfil e tamanho da amostra: escola, centro de referência, associação de bairro e empresa que treina beneficiário, aluno ou funcionário contra o golpe da conversa; amostra alvo declarada como estimativa de coleta: 20 respondentes desse perfil, sem amostra coletada até 29/12/2026. Fonte: CRAN, pacote pricesensitivitymeter, Van Westendorp Price Sensitivity Meter Analysis.

Quatro perguntas abertas, nesta ordem, sem valor sugerido na pergunta:
1. Barato demais a ponto de duvidar da qualidade: abaixo de que valor anual por instituição você duvidaria que cada cenário novo nasceu de alerta oficial conferido, e não de invenção?
2. Barato: a partir de que valor o pacote pareceria barato diante de um benefício inteiro perdido numa única conversa com o golpista?
3. Caro: a partir de que valor ele começaria a parecer caro, mas ainda cogitável para treinar o público a cada roteiro novo de golpe?
4. Caro demais para considerar: acima de que valor você nem cogitaria pagar e voltaria ao cartaz de aviso genérico na parede?

- Respostas fora da ordem crescente entre as quatro perguntas são contadas como inválidas, registradas com a contagem e excluídas das curvas por critério declarado antes da coleta, sem correção silenciosa do valor respondido.
- Leitura: curvas acumuladas das quatro respostas sobre a mesma escala de preço; faixa aceitável entre o ponto de barateza marginal e o ponto de encarecimento marginal; ponto de indiferença e ponto ótimo lidos só como referência de percepção, nunca como demanda provada.
- Decisão final cruzada com custo de manter o conceito, margem necessária e teste real de compra antes de qualquer preço virar oferta; percepção de preço sozinha não autoriza cobrar.
- Registro do resultado: conceito, unidade, perfil, tamanho da amostra, respostas inválidas, curvas, os quatro pontos e a decisão tomada anotados nesta seção quando a coleta rodar; sem coleta feita até 29/12/2026, nenhuma faixa é afirmada.

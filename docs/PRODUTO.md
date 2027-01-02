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

## Escolha, prazo, pontuação, metas e jornada, 02/01/2027

### Análise conjunta de escolha

Decisão que esta análise sustenta: montar o pacote de treino contra o golpe da tela compartilhada para instituição que treina o próprio público, sem adivinhar o que ela valoriza entre cenário novo, relatório e acessibilidade. Em vez de perguntar atributo por atributo, a pessoa escolhe entre perfis completos combinados, e a troca aceita em cada escolha revela o peso de cada atributo.
Quem escolhe: escola, centro de referência, associação de bairro e empresa que treinam beneficiário, aluno ou funcionário contra o golpe da conversa. Só entra na amostra quem vive a situação descrita, com triagem registrada junto das respostas.
Atributos e níveis, tirados do produto real e das candidatas registradas neste documento:

- cenários do treino: os três atuais mais cenários novos a cada alerta oficial; ou só os três atuais mantidos; ou cenário único genérico.
- resultado para a instituição: relatório agregado do grupo sem dado pessoal de quem jogou; ou só placar individual na tela; ou nenhum resultado.
- acessibilidade do treino: leitura fácil com áudio das mensagens e fonte grande; ou só texto em linguagem simples; ou texto técnico.
- forma de uso: link que abre no celular e versão instalável que funciona sem internet; ou só link; ou só arquivo para computador.
- preço do pacote por ano: menor, intermediário ou maior dentro da faixa que a coleta de sensibilidade de preço indicar, sem valor fechado antes dela.

Proibição declarada antes de montar os perfis: nenhum perfil pede dado real de quem joga, imita nome, número, link ou marca oficial, ou manda mensagem de verdade, porque a simulação rotulada é o limite de segurança do treino. Combinação proibida não entra em perfil nenhum, nem para testar limite.
Tarefa de escolha: em cada tarefa, dois ou três perfis completos lado a lado, mais a opção de não escolher nenhum. Estimativa de planejamento: 10 tarefas por pessoa, ordem dos perfis variando entre pessoas e perfil repetido de conferência no meio, sem aviso.
Hipótese declarada antes da coleta: linguagem simples com o sinal do golpe explicado pesa mais que a quantidade de cenários, e o relatório agregado só vale se nenhum dado pessoal sair do aparelho. Hipótese é aposta registrada, não resultado.
Amostra alvo: estimativa de planejamento de 20 pessoas válidas do perfil acima, antes de ler qualquer utilidade. Não é contagem de gente já ouvida.
Leitura, só depois da coleta: utilidades parciais por nível e importância relativa de cada atributo, com a incerteza declarada ao lado. Simulação de perfil novo só dentro dos níveis testados, nunca extrapolando nível que ninguém escolheu. A decisão final cruza utilidade e importância com o custo de construir e manter cada nível e com teste real de uso ou de compra, porque escolha declarada em tarefa não é compra.
Registro: análise não executada até 02/01/2027, sem coleta, sem respondente e sem utilidade calculada. Nenhum número de demanda, preferência ou preço é afirmado aqui. Quando a coleta rodar, amostra real, tarefas aplicadas, utilidades parciais, importância relativa, simulações dentro dos níveis testados e a decisão tomada entram nesta seção, e a hipótese acima é conferida contra o resultado.

### Priorização MoSCoW por prazo fixo

Prazo fechado nomeado: a versão do pacote de treino para instituição fechada em quatro semanas contadas da abertura do ciclo de entrega. A data não se move quando o trabalho aperta; quem cede é o escopo, rebaixando ou cortando requisito pelas categorias abaixo. Nenhuma data de cliente, demanda, usuário, métrica ou preço é afirmada como fato: o marco é do próprio produto e a classificação vale para esse prazo.
Repartição do esforço do prazo, como estimativa de planejamento: Must Have com 55 por cento, no teto de sessenta por cento ou abaixo dele; Should Have com 25 por cento; Could Have com 20 por cento, em torno de vinte por cento como contingência que absorve atraso sem tocar no núcleo. Must Have só entra quando, sem o item, a entrega perde o sentido ou fica ilegal, insegura ou inviável.

#### Must Have, sem o qual a entrega não sai neste prazo

- os três cenários jogáveis, bloqueio em quatro dias, atualização de cadastro e falso suporte, com seis mensagens cada: sem a conversa completa não há treino, só cartaz de aviso.
- a regra de ouro e o sinal em linguagem simples a cada decisão, com a opção de parar e conferir no canal oficial: é o comportamento que o treino precisa gravar antes do golpe real.
- a seção se já caiu, com banco pelo número oficial, MED do Pix, troca de senhas, provas e boletim de ocorrência: quem já caiu precisa de caminho prático, não de sermão.

#### Should Have, importante e cortável se o prazo apertar

- placar com pontos, integridade da conta no treino e sinais já vistos: mostra o progresso decisão a decisão e segura a atenção até o fim.
- recordes guardados só no aparelho, apagáveis na aba de recordes: dá motivo para repetir o treino sem coletar nada de ninguém.

#### Could Have, contingência em torno de vinte por cento do esforço

- áudio das mensagens para quem lê com dificuldade: amplia o público do treino e entra com folga no prazo.
- cenário novo a partir do próximo alerta oficial de golpe: mantém o treino atual depois da entrega, sem bloquear esta versão.

#### Won't Have this time, exclusão registrada para este prazo

- coleta de nome, telefone ou resultado identificado de quem jogou: dado pessoal destruiria a promessa de treino seguro e local.
- envio de mensagem real por WhatsApp ou SMS para testar a pessoa: assustar o público com golpe simulado sem consentimento é o oposto do treino.

Item novo que aparecer no meio do prazo entra na fila e não empurra a data: quem cede é o escopo, nunca o prazo nomeado acima. Mudança de categoria só com registro datado nesta seção e motivo escrito, para a exclusão registrada não voltar por conversa informal.

### Pontuação RICE das iniciativas candidatas

O golpe muda de roupa a cada temporada de benefício, e o treino precisa acompanhar sem perder a simplicidade. As candidatas foram ordenadas por proteção de quem recebe o benefício inteiro numa conversa só.

Período nomeado: primeiro trimestre de 2027. Alcance em treinos concluídos estimados no cenário de planejamento: número declarado como estimativa de planejamento para comparar candidatas, nunca métrica de usuário, demanda ou receita afirmada como fato, porque não há medição de uso registrada neste documento. Impacto por pessoa na escala fixa de 3 maciço, 2 alto, 1 médio, 0,5 baixo e 0,25 mínimo. Confiança em 100, 80 ou 50 por cento conforme a evidência da estimativa. Esforço total de produto, design e engenharia em pessoas-mês, com mínimo de meio mês. Fórmula refeita em cada linha: pontuação igual a alcance vezes impacto vezes confiança, dividido pelo esforço.

| Iniciativa candidata | Alcance estimado | Impacto | Confiança | Esforço em pessoas-mês | Pontuação RICE |
|---|---|---|---|---|---|
| cenário do falso funcionário que pede foto do cartão e código de confirmação | 800 | 2 | 80 por cento | 1 | 1280 |
| modo leitura fácil com áudio e fonte grande para baixa visão e pouca leitura | 700 | 2 | 80 por cento | 1,5 | 746,7 |
| revisão trimestral dos cenários contra alerta oficial novo, com fonte e data | 500 | 1 | 50 por cento | 0,5 | 500 |
| relatório agregado da turma para a instituição, sem dado de quem jogou | 450 | 1 | 80 por cento | 1 | 360 |
| versão instalável que funciona sem internet no salão da associação | 600 | 1 | 80 por cento | 1,5 | 320 |

Motivo de cada estimativa, na mesma ordem da tabela:

- cenário do falso funcionário que pede foto do cartão e código de confirmação: cobre a variação que pede código em vez de tela, hoje fora dos três cenários.
- modo leitura fácil com áudio e fonte grande para baixa visão e pouca leitura: quem mais cai no golpe é quem menos consegue ler a mensagem longa.
- revisão trimestral dos cenários contra alerta oficial novo, com fonte e data: cenário velho ensina a reconhecer golpe que já mudou de texto.
- relatório agregado da turma para a instituição, sem dado de quem jogou: a instituição precisa provar que treinou sem vigiar cada pessoa.
- versão instalável que funciona sem internet no salão da associação: treino que depende de sinal bom não chega onde o golpe chega.

Ordenação resultante: 1º cenário do falso funcionário que pede foto do cartão e código de confirmação (1280); 2º modo leitura fácil com áudio e fonte grande para baixa visão e pouca leitura (746,7); 3º revisão trimestral dos cenários contra alerta oficial novo, com fonte e data (500); 4º relatório agregado da turma para a instituição, sem dado de quem jogou (360); 5º versão instalável que funciona sem internet no salão da associação (320). Limiar de corte deste ciclo: pontuação de 320 ou mais entra no próximo ciclo, o que seleciona 5 de 5 candidatas; abaixo do limiar, a iniciativa fica na fila e só sobe com estimativa nova registrada. A ordem não é regra rígida diante de dependência obrigatória ou item indispensável: item fora da ordem exige motivo escrito e datado nesta seção, e a tabela é reavaliada quando qualquer estimativa mudar.

### OKR do ciclo

O rumo do ciclo é a pessoa reconhecer o pedido de tela compartilhada e parar antes da senha, mesmo sob ameaça de bloqueio. Placar alto com dado coletado reprova tudo.

Ciclo declarado: primeiro trimestre de 2027. Objetivo qualitativo: quem recebe a mensagem do bloqueio para, confere no canal oficial e nunca compartilha a tela dentro do aplicativo do banco.
Resultados-chave mensuráveis, cada um com valor de partida verificável no estado atual do produto, meta do ciclo e evidência fácil de conferir. Nenhum cliente, demanda ou métrica de uso é inventado como fato: partida é o que o repositório mostra hoje e meta é compromisso de produto, não promessa a terceiro.

- Resultado-chave 1: cenários jogáveis completos, com mensagens e sinais explicados. Partida: 3 cenários com 6 mensagens cada, 18 mensagens no total. Meta: 5 cenários completos, com o sinal nomeado em cada decisão errada. Evidência: contagem dos cenários no repositório e suíte verde no CI.
- Resultado-chave 2: fontes do golpe e do benefício revisadas dentro da validade declarada. Partida: alerta da Polícia Civil do Piauí de 14/12/2026 e piso de R$ 691 do MDS/Caixa registrados com frescor conferido no CI. Meta: 0 fontes vencidas sem revisão ao longo do ciclo. Evidência: registro de frescor e workflow semanal sem falha por vencimento.
- Resultado-chave 3: dados pessoais coletados ou enviados durante o treino inteiro. Partida: produto 100 por cento local, sem servidor, conta ou rastreador. Meta: 0 envios e 0 campos de dado pessoal na versão entregue. Evidência: auditoria de rede e de formulário amarrada à versão publicada.

Conferência ao longo do ciclo registrada e datada nesta seção, sem transformar a lista em lista de tarefas: resultado-chave descreve resultado, não atividade. Ao fim do ciclo, nota de 0 a 1 por resultado a partir da evidência, com média em torno de 0,6 a 0,7 tratada como sinal de ambição saudável e nota cheia repetida tratada como meta pouco ambiciosa para o ciclo seguinte. A nota nunca avalia pessoa.

### Mapeamento de histórias do usuário (story mapping, A206)

Pessoa da história: beneficiária que recebe o benefício no celular e tem medo de perder o dinheiro do mês. Começo nomeado: receber a mensagem ameaçando bloquear a conta em quatro dias. Fim nomeado: parar a conversa, conferir no canal oficial e saber o que fazer se já caiu. A espinha dorsal abaixo conta os passos na ordem em que a pessoa os vive, da esquerda para a direita, cada passo com frase curta de verbo e não nome de funcionalidade. Os detalhes pendurados em cada passo vão de cima para baixo, do indispensável ao refinamento, e os cortes horizontais formam fatias de entrega que atravessam a jornada inteira em vez de entregar uma parte perfeita com o resto faltando.

1. Ler a ameaça na conversa:
   - ver o prazo de quatro dias e o link fictício rotulado.
   - sentir a pressa que o golpista cria.
2. Escolher o que fazer:
   - responder, clicar, compartilhar a tela ou parar e conferir.
   - ver a consequência de cada escolha na hora.
3. Entender o sinal do golpe:
   - ler a explicação em linguagem simples.
   - guardar a regra de ouro da tela compartilhada.
4. Repetir até gravar:
   - jogar o cenário seguinte, mais difícil.
   - ver os sinais já vistos no placar.
5. Saber sair se já caiu:
   - ligar para o banco pelo número oficial.
   - pedir o MED do Pix e registrar o boletim de ocorrência.

Cortes de entrega, do esqueleto que anda ao refinamento:
- Esqueleto que anda: um cenário inteiro, da ameaça à regra de ouro, com a opção de parar e conferir sempre visível.
- Fatia seguinte: os três cenários com placar, sinais vistos e recordes locais.
- Fatia posterior: áudio, versão sem internet e relatório agregado para a instituição.

Lacuna nomeada no mapa: quem lê com dificuldade ainda depende só do texto; o áudio das mensagens é a lacuna nomeada desta história. Lacuna escrita é trabalho visível na fila, nunca passo escondido da jornada. Quando um passo mudar de lugar ou uma fatia for cortada, o mapa é atualizado nesta seção com data e motivo, e a fatia entregue continua atravessando a história do começo ao fim.

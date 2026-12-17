/**
 * Motor do Não Compartilha a Tela — treino jogável contra o golpe do
 * "bloqueio de conta" que pede compartilhamento de tela dentro do app
 * bancário (alerta da Polícia Civil do Piauí, 14/12/2026; benefício de
 * dezembro antecipado e unificado em 10/12/2026, piso de R$ 691 —
 * MDS/Caixa, 02/12/2026).
 *
 * Tudo é simulação rotulada: nenhum nome, número, link ou marca oficial
 * é imitado. Os links das mensagens são textos fictícios, sem destino.
 * Funções puras, sem rede e sem relógio — testáveis e mutáveis.
 */

export type TipoEscolha = 'responder' | 'clicar' | 'compartilhar' | 'parar';

export interface Opcao {
  tipo: TipoEscolha;
  rotulo: string;
  /** Pontos da decisão (parar e conferir é a decisão segura). */
  pontos: number;
  /** Dano à "conta" do treino, de 0 a 100. */
  dano: number;
  /** O que acontece na conversa simulada depois da escolha. */
  consequencia: string;
  /** O sinal do golpe, em linguagem simples. */
  sinal: string;
}

export interface Passo {
  id: string;
  /** Quem "fala" na simulação — sempre rotulado como simulação. */
  remetente: string;
  mensagem: string;
  /** Detalhe visual da mensagem (ex.: link fictício, sem destino real). */
  detalhe?: string;
  opcoes: Opcao[];
}

export interface Cenario {
  id: string;
  nivel: number;
  titulo: string;
  resumo: string;
  passos: Passo[];
}

export interface Decisao {
  passoId: string;
  tipo: TipoEscolha;
  pontos: number;
  dano: number;
  sinal: string;
  consequencia: string;
}

export interface EstadoJogo {
  cenarioId: string;
  passoAtual: number;
  decisoes: Decisao[];
  encerrado: boolean;
}

export const FONTE_GOLPE = {
  descricao:
    'Alerta da Polícia Civil do Piauí (14/12/2026): mensagem ameaça bloquear a conta em até quatro dias por suposta pendência fiscal, manda link malicioso e pede para a vítima compartilhar a tela do celular dentro do aplicativo bancário.',
  beneficio:
    'Pagamento do Bolsa Família de dezembro antecipado e unificado em 10/12/2026 para todas as famílias, independentemente do final do NIS, com piso de R$ 691 (MDS/Caixa, 02/12/2026).',
  atualizadoEm: '2026-12-17',
  validadeDias: 180,
} as const;

/** Monta as 4 escolhas padrão de um passo, com textos próprios do passo. */
function escolhas(textos: {
  responder: [string, string];
  clicar: [string, string];
  compartilhar: [string, string];
  parar: [string, string];
}): Opcao[] {
  return [
    { tipo: 'responder', rotulo: 'Responder à mensagem', pontos: 2, dano: 10, consequencia: textos.responder[0], sinal: textos.responder[1] },
    { tipo: 'clicar', rotulo: 'Clicar no link', pontos: 0, dano: 35, consequencia: textos.clicar[0], sinal: textos.clicar[1] },
    { tipo: 'compartilhar', rotulo: 'Compartilhar a tela', pontos: 0, dano: 60, consequencia: textos.compartilhar[0], sinal: textos.compartilhar[1] },
    { tipo: 'parar', rotulo: 'Parar e conferir no canal oficial', pontos: 10, dano: 0, consequencia: textos.parar[0], sinal: textos.parar[1] },
  ];
}

const REMETENTE = 'Número desconhecido (simulação)';

export const CENARIOS: Cenario[] = [
  {
    id: 'bolsa-familia-bloqueio',
    nivel: 1,
    titulo: 'O bloqueio em 4 dias',
    resumo: 'A conversa do golpe alertado pela PC-PI em 14/12/2026, passo a passo.',
    passos: [
      {
        id: 'ameaca', remetente: REMETENTE,
        mensagem: 'URGENTE: sua conta do benefício será BLOQUEADA em 4 dias por pendência fiscal. Regularize agora para não perder o pagamento de dezembro.',
        opcoes: escolhas({
          responder: ['Você responde "o que eu faço?" e a conversa continua — o golpista ganhou sua atenção.', 'Pressa e ameaça são o primeiro sinal: quem quer te assustar não quer que você pense.'],
          clicar: ['Ainda não há link, mas você procurou onde clicar: a pressa já funcionou.', 'Ameaça com prazo curto serve para você agir sem conferir.'],
          compartilhar: ['Você oferece a tela antes mesmo do pedido: é tudo o que o golpista quer.', 'Nenhum órgão oficial pede para ver a tela do seu celular. Nunca.'],
          parar: ['Você respira e confere no aplicativo oficial do benefício, aberto por você. Não há pendência nenhuma.', 'Parar e conferir no canal oficial desarma a ameaça: pendência de verdade aparece no canal oficial.'],
        }),
      },
      {
        id: 'link', remetente: REMETENTE,
        mensagem: 'Para desbloquear, acesse o link e confirme seus dados:',
        detalhe: 'desbloqueio-beneficio.exemplo (link fictício da simulação)',
        opcoes: escolhas({
          responder: ['Você pergunta se é seguro. Ele responde "sim, confia" — a palavra dele não vale nada.', 'Perguntar ao golpista se o golpe é golpe não protege ninguém.'],
          clicar: ['O link abre uma página igualzinha à oficial pedindo CPF e senha. É falsa.', 'Link que chega por mensagem pode imitar qualquer página. Endereço oficial você digita ou abre pelo aplicativo.'],
          compartilhar: ['Você compartilha a tela para "ele te ajudar no link": ele passa a ver tudo que você digita.', 'Com a tela compartilhada, ele vê senha, código e saldo em tempo real.'],
          parar: ['Você não clica. Abre o aplicativo oficial por conta própria: nenhuma pendência, nenhum bloqueio.', 'Link de mensagem nunca é o caminho. Canal oficial é o aplicativo que você já tem ou o endereço que você conhece.'],
        }),
      },
      {
        id: 'dados', remetente: REMETENTE,
        mensagem: 'Me passa seu CPF e o código que chegou por SMS para eu confirmar que é você.',
        opcoes: escolhas({
          responder: ['Você manda os dados. Com CPF e código, ele tenta entrar na sua conta.', 'Código por SMS é chave da sua conta: quem pede o código quer entrar no seu lugar.'],
          clicar: ['Você volta ao link e digita CPF e código na página falsa.', 'Página de link de mensagem colhe seus dados para o golpista usar na hora.'],
          compartilhar: ['Você compartilha a tela e o código aparece na notificação, na frente dele.', 'Notificação com código na tela compartilhada entrega a chave sem você digitar nada.'],
          parar: ['Você encerra a conversa. Nenhum canal oficial pede código por mensagem.', 'Código de verificação nunca se passa para ninguém — nem para quem diz ser do banco ou do governo.'],
        }),
      },
      {
        id: 'tela', remetente: REMETENTE,
        mensagem: 'Agora abre o aplicativo do seu banco e compartilha a tela comigo, que eu te guio para desbloquear.',
        opcoes: escolhas({
          responder: ['Você diz que não sabe compartilhar. Ele te ensina, passo a passo, com paciência.', 'Ele tem paciência de sobra: guiar você dentro do banco é o objetivo inteiro do golpe.'],
          clicar: ['Ele manda outro link "para iniciar o compartilhamento". É mais uma página falsa.', 'Cada link novo é outra armadilha: pare na primeira.'],
          compartilhar: ['Ele vê seu saldo, sua senha sendo digitada e guia você até a tela de transferência.', 'Este é o golpe inteiro: com a tela, ele não precisa invadir nada — você mostra tudo.'],
          parar: ['Você desliga. Banco e governo nunca pedem compartilhamento de tela.', 'Regra de ouro: pediu para compartilhar a tela dentro do banco, é golpe. Desligue.'],
        }),
      },
      {
        id: 'pix', remetente: REMETENTE,
        mensagem: 'Faz um Pix de teste para a conta de segurança que eu vou te passar, senão o bloqueio é hoje.',
        opcoes: escolhas({
          responder: ['Você pergunta o valor. Ele diz "o saldo todo, depois devolve". Não devolve.', 'Pix para "conta de segurança" não existe. Dinheiro que sai por Pix não volta sozinho.'],
          clicar: ['O link abre a tela de Pix já preenchida com a conta dele.', 'Link que já vem com valor e destino preenchidos foi montado para você só confirmar.'],
          compartilhar: ['Com a tela aberta, ele dita o valor e a chave, e você confirma com sua senha.', 'Na tela compartilhada, quem manda é ele; quem confirma e perde é você.'],
          parar: ['Você não faz Pix nenhum e confere o saldo no aplicativo oficial: está tudo lá.', 'Nenhum desbloqueio pede Pix. Pediu transferência, encerre a conversa.'],
        }),
      },
      {
        id: 'pressao-final', remetente: REMETENTE,
        mensagem: 'Última chance: se desligar, perde o benefício de dezembro inteiro. Fica na linha comigo.',
        opcoes: escolhas({
          responder: ['Você fica na linha, com medo. O medo é a ferramenta dele.', 'Ameaça de perder o benefício é mentira feita para você não desligar.'],
          clicar: ['Você clica no link de novo, apavorado. A página falsa pede a senha outra vez.', 'Medo faz clicar sem olhar. Por isso a ameaça vem antes do link.'],
          compartilhar: ['Você volta a compartilhar a tela "só mais um minuto". É tempo de sobra para ele.', 'Um minuto de tela dentro do banco basta para o golpista agir.'],
          parar: ['Você desliga, bloqueia o número e confere no canal oficial: benefício garantido, sem pendência.', 'Desligar não bloqueia benefício nenhum. Quem ameaça com isso está mentindo.'],
        }),
      },
    ],
  },
  {
    id: 'atualizacao-cadastral',
    nivel: 2,
    titulo: 'A atualização do cadastro',
    resumo: 'Variação: "seu cadastro venceu" e o pedido de foto de documento.',
    passos: [
      {
        id: 'cadastro-vencido', remetente: REMETENTE,
        mensagem: 'Seu Cadastro Único venceu. Sem atualizar hoje, o benefício de dezembro é cancelado.',
        opcoes: escolhas({
          responder: ['Você responde preocupado e ele assume o controle da conversa.', 'Cadastro não "vence" por mensagem nem cancela benefício no mesmo dia.'],
          clicar: ['Ele ainda nem mandou link, mas sua pressa já apareceu.', 'Urgência inventada é o sinal número um, em qualquer variação do golpe.'],
          compartilhar: ['Você oferece a tela para "mostrar o cadastro": ele vê seus dados pessoais.', 'Tela compartilhada mostra documento, endereço e benefício de uma vez.'],
          parar: ['Você confere no aplicativo oficial e no CRAS do seu bairro: cadastro em dia.', 'Atualização de cadastro é no CRAS ou no canal oficial, nunca por mensagem de número desconhecido.'],
        }),
      },
      {
        id: 'foto-documento', remetente: REMETENTE,
        mensagem: 'Manda foto do seu documento e do cartão do benefício, frente e verso, para atualizar.',
        opcoes: escolhas({
          responder: ['Você manda as fotos. Com documento e cartão, ele tenta se passar por você.', 'Foto de documento e cartão em conversa é material para outro golpe em seu nome.'],
          clicar: ['Ele manda um link "para enviar as fotos" que colhe tudo numa página falsa.', 'Página de envio que chega por link de mensagem não é canal oficial.'],
          compartilhar: ['Você abre a galeria com a tela compartilhada e ele vê suas fotos e documentos.', 'Compartilhar a tela expõe muito mais do que a foto que você queria mostrar.'],
          parar: ['Você não manda nada. Documento se apresenta presencialmente ou no aplicativo oficial.', 'Nenhum órgão pede foto de documento e cartão por conversa de mensagem.'],
        }),
      },
      {
        id: 'codigo-atualizacao', remetente: REMETENTE,
        mensagem: 'Chegou um código aí? Me fala ele para concluir a atualização.',
        opcoes: escolhas({
          responder: ['Você passa o código e ele entra na sua conta do benefício.', 'O código é a sua assinatura digital: passar o código é assinar por ele.'],
          clicar: ['Você digita o código na página do link. Ela era falsa.', 'Código digitado em página de link vai direto para o golpista.'],
          compartilhar: ['O código aparece na tela compartilhada antes de você ler.', 'Notificação na tela compartilhada entrega o código sem esforço.'],
          parar: ['Você guarda o código só para você e encerra a conversa.', 'Código que chega para você é só seu. Sempre.'],
        }),
      },
      {
        id: 'app-banco-2', remetente: REMETENTE,
        mensagem: 'Para liberar o pagamento, abre o aplicativo do banco e compartilha a tela.',
        opcoes: escolhas({
          responder: ['Você hesita e ele insiste: "é rapidinho, todo mundo faz". Ninguém faz.', 'Insistência e "todo mundo faz" são pressão, não prova de nada.'],
          clicar: ['Ele manda link de "suporte" que imita a tela do banco.', 'Tela de banco que abre por link de mensagem é imitação.'],
          compartilhar: ['Ele vê saldo e senha e passa a guiar suas mãos dentro do banco.', 'A variação muda a desculpa; o pedido de tela é sempre o mesmo golpe.'],
          parar: ['Você desliga. Pagamento de benefício não se libera compartilhando tela.', 'Mudou a história, não mudou a regra: tela dentro do banco, nunca.'],
        }),
      },
      {
        id: 'taxa', remetente: REMETENTE,
        mensagem: 'Só falta pagar a taxa de atualização de R$ 49,90 por Pix para concluir.',
        opcoes: escolhas({
          responder: ['Você pergunta a chave e ele manda a dele. Taxa paga, benefício igual, dinheiro perdido.', 'Atualização de cadastro e benefício não cobram taxa por Pix.'],
          clicar: ['O link já abre o Pix da "taxa" preenchido para a conta dele.', 'Pix preenchido por link de mensagem é armadilha pronta.'],
          compartilhar: ['Ele acompanha pela tela você pagar a "taxa" e já pede outra.', 'Quem vê você pagar uma vez pede a segunda na mesma conversa.'],
          parar: ['Você não paga nada e confirma no CRAS: não existe taxa nenhuma.', 'Pediu Pix para liberar benefício ou cadastro, é golpe.'],
        }),
      },
      {
        id: 'ameaca-2', remetente: REMETENTE,
        mensagem: 'Se não concluir agora, seu nome vai para a lista de cancelados de dezembro.',
        opcoes: escolhas({
          responder: ['Você continua na conversa, com medo da lista que não existe.', 'Lista de cancelados por mensagem é invenção para manter você na linha.'],
          clicar: ['Você clica no link da "lista" e cai numa página que pede sua senha.', 'Link de ameaça sempre leva a página que pede dado ou senha.'],
          compartilhar: ['Você compartilha a tela "para sair da lista" e entrega a conta.', 'Medo de lista nenhuma vale a tela da sua conta.'],
          parar: ['Você bloqueia o número e confere no canal oficial: benefício ativo.', 'Bloquear número desconhecido não cancela benefício. Conferir no oficial acalma e protege.'],
        }),
      },
    ],
  },
  {
    id: 'suporte-banco',
    nivel: 3,
    titulo: 'O falso suporte do banco',
    resumo: 'Variação: "compra suspeita" e o atendente que quer ver sua tela.',
    passos: [
      {
        id: 'compra-suspeita', remetente: REMETENTE,
        mensagem: 'Detectamos uma compra suspeita na sua conta. Fale com o suporte agora para cancelar.',
        opcoes: escolhas({
          responder: ['Você responde e o falso atendente começa o roteiro.', 'Alerta de compra de verdade aparece no aplicativo do banco, não pede conversa.'],
          clicar: ['Você procura o link do "suporte": é assim que a página falsa entra.', 'Suporte de banco não chega por link de mensagem.'],
          compartilhar: ['Você já oferece a tela ao "suporte" que nem se identificou.', 'Atendente de verdade nunca pede sua tela.'],
          parar: ['Você abre o aplicativo do banco por conta própria: nenhuma compra suspeita.', 'Conferir no aplicativo oficial resolve a dúvida em um minuto, sem risco.'],
        }),
      },
      {
        id: 'confirmar-dados', remetente: REMETENTE,
        mensagem: 'Para confirmar sua identidade, me diga sua senha de 6 dígitos e o código do SMS.',
        opcoes: escolhas({
          responder: ['Você passa senha e código. Ele entra na sua conta na hora.', 'Banco nunca pede senha completa nem código por mensagem ou ligação.'],
          clicar: ['Você digita senha e código na página do link: página falsa, dados reais.', 'Senha digitada fora do aplicativo oficial vai para o golpista.'],
          compartilhar: ['Você digita a senha com a tela compartilhada: ele lê cada número.', 'Senha na tela compartilhada é senha entregue.'],
          parar: ['Você encerra. Senha e código não se falam para ninguém.', 'Quem pede sua senha não é do banco, é o golpe.'],
        }),
      },
      {
        id: 'instalar-app', remetente: REMETENTE,
        mensagem: 'Instala este aplicativo de suporte pelo link para eu proteger sua conta.',
        detalhe: 'suporte-protecao.exemplo (link fictício da simulação)',
        opcoes: escolhas({
          responder: ['Você pergunta se é seguro e ele garante que sim. Garantia de golpista não vale.', 'Aplicativo de "suporte" por link pode dar controle do celular ao golpista.'],
          clicar: ['O link baixa um aplicativo falso que espelha sua tela para ele.', 'Aplicativo fora da loja oficial, vindo de link, é porta aberta no celular.'],
          compartilhar: ['Você compartilha a tela para ele "ajudar a instalar": ele vê tudo no caminho.', 'A instalação guiada é só outra forma de chegar à sua tela.'],
          parar: ['Você não instala nada. Proteção de conta se faz no aplicativo oficial do banco.', 'Banco não manda instalar aplicativo por link de mensagem.'],
        }),
      },
      {
        id: 'tela-banco-3', remetente: REMETENTE,
        mensagem: 'Abre o aplicativo do banco e compartilha a tela para eu cancelar a compra.',
        opcoes: escolhas({
          responder: ['Você diz que prefere ir à agência e ele diz que "não dá tempo". Dá, sim.', 'Pressa para impedir você de procurar o banco de verdade é sinal clássico.'],
          clicar: ['Ele manda link de "cancelamento" que pede sua senha de novo.', 'Cancelar compra não se faz por link de mensagem.'],
          compartilhar: ['Ele vê sua conta inteira e guia você para transferir o saldo "para proteger".', 'Transferir para "proteger" é o roubo com outro nome.'],
          parar: ['Você desliga e liga para o número oficial atrás do cartão.', 'Canal oficial do banco é o número do cartão ou o aplicativo que você abriu.'],
        }),
      },
      {
        id: 'conta-segura', remetente: REMETENTE,
        mensagem: 'Transfere seu saldo para a conta segura que vou passar, antes que o invasor pegue.',
        opcoes: escolhas({
          responder: ['Você pergunta o valor e ele responde "tudo". É o saldo inteiro indo embora.', 'Conta segura para onde transferir tudo não existe em banco nenhum.'],
          clicar: ['O link abre a transferência preenchida para a conta dele.', 'Transferência preenchida por link foi montada pelo golpista.'],
          compartilhar: ['Pela tela, ele dita cada passo e você confirma a transferência do saldo.', 'Na tela compartilhada, suas mãos executam o plano dele.'],
          parar: ['Você não transfere nada e confere o saldo no aplicativo oficial: intacto.', 'Proteger saldo é não mover o dinheiro por ordem de desconhecido.'],
        }),
      },
      {
        id: 'nao-desliga', remetente: REMETENTE,
        mensagem: 'Não desliga nem conta para ninguém, senão o cancelamento não vale.',
        opcoes: escolhas({
          responder: ['Você guarda segredo e continua sozinho na conversa com ele.', 'Pedido de segredo serve para ninguém te alertar a tempo.'],
          clicar: ['Você clica no link final de "confirmação" e entrega a senha outra vez.', 'Cada link da conversa pede um dado seu. Pare no primeiro.'],
          compartilhar: ['Você mantém a tela aberta "até concluir" e ele termina o serviço.', 'Tempo de tela é tempo de ação para o golpista.'],
          parar: ['Você desliga, conta para alguém de confiança e confere no canal oficial.', 'Contar para outra pessoa quebra o golpe: segredo é o aliado dele, não seu.'],
        }),
      },
    ],
  },
];

export function buscarCenario(id: string): Cenario {
  const cenario = CENARIOS.find((c) => c.id === id);
  if (!cenario) throw new Error(`Cenário desconhecido: ${id}`);
  return cenario;
}

export function criarJogo(cenarioId: string): EstadoJogo {
  buscarCenario(cenarioId);
  return { cenarioId, passoAtual: 0, decisoes: [], encerrado: false };
}

export function passoCorrente(estado: EstadoJogo): Passo | null {
  if (estado.encerrado) return null;
  return buscarCenario(estado.cenarioId).passos[estado.passoAtual] ?? null;
}

/** Aplica uma escolha. Escolha inválida ou jogo encerrado: estado intacto. */
export function escolher(estado: EstadoJogo, tipo: TipoEscolha): EstadoJogo {
  const passo = passoCorrente(estado);
  if (!passo) return estado;
  const opcao = passo.opcoes.find((o) => o.tipo === tipo);
  if (!opcao) return estado;
  const decisoes = [
    ...estado.decisoes,
    { passoId: passo.id, tipo, pontos: opcao.pontos, dano: opcao.dano, sinal: opcao.sinal, consequencia: opcao.consequencia },
  ];
  const proximo = estado.passoAtual + 1;
  return {
    cenarioId: estado.cenarioId,
    passoAtual: proximo,
    decisoes,
    encerrado: proximo >= buscarCenario(estado.cenarioId).passos.length,
  };
}

export interface Placar {
  pontos: number;
  pontosMaximos: number;
  danoTotal: number;
  /** 100 = conta intacta; 0 = conta entregue. */
  integridade: number;
  acertos: number;
  totalPassos: number;
  veredito: string;
  sinais: string[];
}

export function placar(estado: EstadoJogo): Placar {
  const cenario = buscarCenario(estado.cenarioId);
  const pontos = estado.decisoes.reduce((s, d) => s + d.pontos, 0);
  const danoTotal = estado.decisoes.reduce((s, d) => s + d.dano, 0);
  const integridade = Math.max(0, 100 - danoTotal);
  const acertos = estado.decisoes.filter((d) => d.tipo === 'parar').length;
  const veredito =
    integridade >= 100
      ? 'Conta intacta: você parou e conferiu em todas as mensagens.'
      : integridade >= 70
        ? 'Você escapou, mas a conversa chegou perto. Reforce o parar e conferir.'
        : integridade >= 40
          ? 'A conta sofreu dano sério no treino. Refaça e pare na primeira ameaça.'
          : 'No treino, a conta foi entregue. Sem culpa: é para isso que o treino existe. Refaça com calma.';
  return {
    pontos,
    pontosMaximos: cenario.passos.length * 10,
    danoTotal,
    integridade,
    acertos,
    totalPassos: cenario.passos.length,
    veredito,
    sinais: estado.decisoes.map((d) => d.sinal),
  };
}

/** O que fazer se a pessoa já caiu — linguagem simples, ordem prática. */
export const SE_JA_CAIU: string[] = [
  'Ligue agora para o seu banco pelo número oficial atrás do cartão e peça o bloqueio da conta e das transferências.',
  'Se fez Pix, peça ao banco a abertura do MED (Mecanismo Especial de Devolução) na hora: quanto mais rápido, maior a chance de recuperar.',
  'Troque as senhas do banco e do e-mail a partir de outro aparelho ou depois de desinstalar qualquer aplicativo que o golpista mandou instalar.',
  'Guarde prints da conversa, número, horários e comprovantes: são a prova do golpe.',
  'Faça boletim de ocorrência (BO) — em muitos estados dá para registrar pela internet, na delegacia eletrônica — e leve o protocolo ao banco.',
  'Avise o CRAS ou o canal oficial do benefício se usaram seus dados do Bolsa Família, e fique de olho em contas abertas em seu nome.',
];

export const REGRA_DE_OURO =
  'Pediu para compartilhar a tela dentro do aplicativo do banco, é golpe. Desligue, bloqueie o número e confira no canal oficial aberto por você.';

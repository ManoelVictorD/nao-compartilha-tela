import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import {
  CENARIOS, FONTE_GOLPE, REGRA_DE_OURO, SE_JA_CAIU,
  buscarCenario, criarJogo, escolher, passoCorrente, placar,
  type EstadoJogo, type TipoEscolha,
} from './lib/engine';
import { carregarRecordes, limparRecordes, salvarRecorde, type Recorde } from './lib/storage';

type Tela = 'inicio' | 'jogando' | 'fim';
type Aba = 'jogar' | 'se-caiu' | 'recordes' | 'fontes';
const ABAS: { id: Aba; rotulo: string }[] = [
  { id: 'jogar', rotulo: 'Jogar' },
  { id: 'se-caiu', rotulo: 'Se já caiu' },
  { id: 'recordes', rotulo: 'Recordes' },
  { id: 'fontes', rotulo: 'Regras e fontes' },
];

export default function App() {
  const [aba, setAba] = useState<Aba>('jogar');
  const [tela, setTela] = useState<Tela>('inicio');
  const [jogo, setJogo] = useState<EstadoJogo | null>(null);
  const [ultima, setUltima] = useState<{ consequencia: string; sinal: string; acerto: boolean } | null>(null);
  const [recordes, setRecordes] = useState<Recorde[]>([]);
  const [carregandoRecordes, setCarregandoRecordes] = useState(false);
  const recordesCarregados = useRef(false);
  const decisaoEmCurso = useRef(false);
  const tituloRef = useRef<HTMLHeadingElement>(null);
  const fimRef = useRef<HTMLHeadingElement>(null);

  const passo = jogo ? passoCorrente(jogo) : null;
  const placarAtual = useMemo(() => (jogo ? placar(jogo) : null), [jogo]);
  const cenario = jogo ? buscarCenario(jogo.cenarioId) : null;

  useEffect(() => {
    document.title = `${ABAS.find((a) => a.id === aba)?.rotulo ?? 'Jogar'}: Não Compartilha a Tela`;
  }, [aba]);

  useEffect(() => {
    if (tela === 'fim') fimRef.current?.focus();
  }, [tela]);

  useEffect(() => {
    decisaoEmCurso.current = false;
  }, [jogo]);

  // Estado de carregamento real: ao abrir Recordes pela primeira vez, a
  // leitura do armazenamento local é assíncrona; até resolver, a aba
  // mostra skeleton (sem salto de layout) em vez de piscar o vazio.
  function abrirAba(novaAba: Aba) {
    setAba(novaAba);
    if (novaAba === 'recordes' && !recordesCarregados.current) {
      setCarregandoRecordes(true);
      void Promise.resolve().then(() => {
        recordesCarregados.current = true;
        setRecordes(carregarRecordes());
        setCarregandoRecordes(false);
      });
    }
  }

  function comecar(cenarioId: string) {
    decisaoEmCurso.current = false;
    setJogo(criarJogo(cenarioId));
    setUltima(null);
    setTela('jogando');
    setAba('jogar');
  }

  function decidir(tipo: TipoEscolha) {
    // Clique duplo antes do commit do React nao decide duas vezes nem
    // duplica o recorde (auditoria quintupla 17/12, melhoria 6).
    if (decisaoEmCurso.current || !jogo || !passo) return;
    decisaoEmCurso.current = true;
    const opcao = passo.opcoes.find((o) => o.tipo === tipo);
    if (!opcao) return;
    const novo = escolher(jogo, tipo);
    setJogo(novo);
    setUltima({ consequencia: opcao.consequencia, sinal: opcao.sinal, acerto: tipo === 'parar' });
    if (novo.encerrado) {
      const p = placar(novo);
      const c = buscarCenario(novo.cenarioId);
      setRecordes(salvarRecorde({
        pontos: p.pontos, integridade: p.integridade, nivel: c.nivel,
        cenario: c.titulo, data: new Date().toLocaleDateString('pt-BR'),
      }));
      setTela('fim');
    }
  }

  function reiniciar() {
    decisaoEmCurso.current = false;
    setJogo(null);
    setUltima(null);
    setTela('inicio');
    tituloRef.current?.focus();
  }

  // Padrao de abas WAI-ARIA completo: setas/Home/End movem foco e
  // selecao (auditoria quintupla 17/12, melhoria 5).
  function navegarAbas(evento: KeyboardEvent<HTMLButtonElement>, indice: number) {
    const destinos: Record<string, number> = {
      ArrowRight: (indice + 1) % ABAS.length,
      ArrowLeft: (indice - 1 + ABAS.length) % ABAS.length,
      Home: 0,
      End: ABAS.length - 1,
    };
    const destino = destinos[evento.key];
    if (destino === undefined) return;
    evento.preventDefault();
    abrirAba(ABAS[destino].id);
    document.getElementById(`aba-${ABAS[destino].id}`)?.focus();
  }

  return (
    <div className="mx-auto min-h-screen w-full max-w-6xl px-4 py-6 sm:px-6">
      <header className="mb-6 text-center">
        <p className="selo-simulacao">Simulação educativa, nenhum golpe de verdade</p>
        <h1 ref={tituloRef} tabIndex={-1} className="mt-3 text-4xl font-bold sm:text-5xl">
          Não Compartilha a Tela
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-base" style={{ color: 'var(--creme-suave)' }}>
          Treine a conversa do golpe que ameaça bloquear sua conta e pede para você compartilhar
          a tela dentro do aplicativo do banco. A cada mensagem, escolha o que fazer, e aprenda
          o sinal em linguagem simples.
        </p>
      </header>

      <nav aria-label="Seções do jogo" role="tablist" className="mb-6 flex flex-wrap justify-center gap-2">
        {ABAS.map((a, indice) => (
          <button
            key={a.id} type="button" role="tab" id={`aba-${a.id}`}
            aria-selected={aba === a.id} aria-controls={`painel-${a.id}`}
            tabIndex={aba === a.id ? 0 : -1}
            className={aba === a.id ? 'botao-primario' : 'botao-secundario'}
            onClick={() => abrirAba(a.id)}
            onKeyDown={(evento) => navegarAbas(evento, indice)}
          >
            {a.rotulo}
          </button>
        ))}
      </nav>

      {aba === 'jogar' && (
        <main role="tabpanel" id="painel-jogar" aria-labelledby="aba-jogar" className="grid items-start gap-6 lg:grid-cols-[minmax(0,26rem)_1fr]">
          {/* Aparelho desenhado: a conversa vive dentro dele. */}
          <section aria-label="Celular da simulação" className="aparelho mx-auto w-full max-w-[26rem] p-3 pb-5">
            <div className="aparelho-notch" aria-hidden="true" />
            <div className="px-2 pt-3">
              {tela === 'inicio' && (
                <div>
                  <h2 className="text-2xl font-bold">Escolha o treino</h2>
                  <p className="mt-2 text-sm" style={{ color: 'var(--creme-suave)' }}>
                    Três conversas simuladas, seis mensagens cada. Em cada uma: responder, clicar,
                    compartilhar a tela, ou parar e conferir no canal oficial.
                  </p>
                  <div className="mt-4 grid gap-3">
                    {CENARIOS.map((c) => (
                      <button key={c.id} type="button" className="botao-escolha" onClick={() => comecar(c.id)}>
                        <span className="block font-bold">Nível {c.nivel}, {c.titulo}</span>
                        <span className="mt-1 block text-sm" style={{ color: 'var(--creme-suave)' }}>{c.resumo}</span>
                      </button>
                    ))}
                  </div>
                  <p className="balao-sinal mt-4 p-3 text-sm font-semibold">{REGRA_DE_OURO}</p>
                </div>
              )}

              {tela === 'jogando' && jogo && passo && cenario && (
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide" style={{ color: 'var(--lima)' }}>
                    {cenario.titulo} · mensagem {jogo.passoAtual + 1} de {cenario.passos.length}
                  </p>
                  <div aria-live="polite">
                    {ultima && (
                      <div className="mt-3 grid gap-2">
                        <p className="balao-consequencia p-3 text-sm">{ultima.consequencia}</p>
                        <p className="balao-sinal p-3 text-sm font-semibold">
                          {ultima.acerto ? 'Boa decisão. ' : 'Sinal do golpe: '}{ultima.sinal}
                        </p>
                      </div>
                    )}
                    <p className="mt-4 text-xs font-bold" style={{ color: 'var(--alerta)' }}>{passo.remetente}</p>
                    <div className="balao-golpista mt-1 p-3">
                      <p className="text-base">{passo.mensagem}</p>
                      {passo.detalhe && (
                        <p className="mt-2 break-all text-sm font-semibold underline" style={{ color: 'var(--lima)' }}>
                          {passo.detalhe}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="mt-4 grid gap-2" role="group" aria-label="O que você faz?">
                    {passo.opcoes.map((o) => (
                      <button
                        key={o.tipo} type="button" data-tipo={o.tipo}
                        className="botao-escolha font-semibold"
                        onClick={() => decidir(o.tipo)}
                      >
                        {o.rotulo}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {tela === 'fim' && jogo && placarAtual && cenario && (
                <div aria-live="polite">
                  <h2 ref={fimRef} tabIndex={-1} className="text-2xl font-bold">Fim do treino</h2>
                  {ultima && (
                    <div className="mt-3 grid gap-2">
                      <p className="balao-consequencia p-3 text-sm">{ultima.consequencia}</p>
                      <p className="balao-sinal p-3 text-sm font-semibold">
                        {ultima.acerto ? 'Boa decisão. ' : 'Sinal do golpe: '}{ultima.sinal}
                      </p>
                    </div>
                  )}
                  <p className="mt-4 text-lg font-bold">{placarAtual.veredito}</p>
                  <p className="mt-2 text-sm" style={{ color: 'var(--creme-suave)' }}>
                    Você parou e conferiu em {placarAtual.acertos} de {placarAtual.totalPassos} mensagens.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button type="button" className="botao-primario" onClick={() => comecar(cenario.id)}>
                      Jogar de novo
                    </button>
                    <button type="button" className="botao-secundario" onClick={reiniciar}>
                      Escolher outro treino
                    </button>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Placar lateral */}
          <aside aria-label="Placar e sinais aprendidos" className="grid gap-4">
            <section className="cartao p-5">
              <h2 className="text-xl font-bold">Placar</h2>
              {placarAtual && cenario ? (
                <div className="mt-3 grid gap-3">
                  <p className="text-3xl font-bold">
                    {placarAtual.pontos}
                    <span className="text-base font-normal" style={{ color: 'var(--creme-suave)' }}>
                      {' '}de {placarAtual.pontosMaximos} pontos · {cenario.titulo}
                    </span>
                  </p>
                  <div>
                    <p className="mb-1 text-sm font-semibold">
                      Integridade da conta no treino: {placarAtual.integridade}%
                    </p>
                    <div
                      className="barra-integridade" data-baixa={placarAtual.integridade < 70}
                      role="progressbar" aria-valuenow={placarAtual.integridade}
                      aria-valuemin={0} aria-valuemax={100}
                      aria-label="Integridade da conta no treino"
                    >
                      <div style={{ width: `${placarAtual.integridade}%` }} />
                    </div>
                  </div>
                  {placarAtual.sinais.length > 0 ? (
                    <div>
                      <h3 className="font-bold">Sinais que você já viu neste treino</h3>
                      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
                        {placarAtual.sinais.map((s, i) => <li key={i}>{s}</li>)}
                      </ul>
                    </div>
                  ) : (
                    <p className="text-sm" style={{ color: 'var(--creme-suave)' }}>
                      A cada decisão, o sinal do golpe aparece aqui em linguagem simples.
                    </p>
                  )}
                </div>
              ) : (
                <p className="mt-2 text-sm" style={{ color: 'var(--creme-suave)' }}>
                  Escolha um treino no celular: o placar e os sinais aparecem aqui, decisão a decisão.
                  Parar e conferir no canal oficial vale 10 pontos e não causa dano nenhum à conta.
                </p>
              )}
            </section>
            <section className="cartao p-5">
              <h2 className="text-xl font-bold">Se já caiu, aja agora</h2>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm">
                {SE_JA_CAIU.slice(0, 3).map((item) => <li key={item}>{item}</li>)}
              </ol>
              <button type="button" className="botao-secundario mt-4" onClick={() => setAba('se-caiu')}>
                Ver o passo a passo completo
              </button>
            </section>
          </aside>
        </main>
      )}

      {aba === 'se-caiu' && (
        <main role="tabpanel" id="painel-se-caiu" aria-labelledby="aba-se-caiu" className="cartao mx-auto max-w-3xl p-6">
          <h2 className="text-2xl font-bold">Se você já caiu no golpe</h2>
          <p className="mt-2 text-sm" style={{ color: 'var(--creme-suave)' }}>
            Sem culpa e sem vergonha: o golpe é feito para assustar. O que protege agora é agir
            rápido, nesta ordem.
          </p>
          <ol className="mt-4 list-decimal space-y-3 pl-5">
            {SE_JA_CAIU.map((item) => <li key={item}>{item}</li>)}
          </ol>
          <p className="balao-sinal mt-5 p-3 font-semibold">{REGRA_DE_OURO}</p>
        </main>
      )}

      {aba === 'recordes' && (
        <main role="tabpanel" id="painel-recordes" aria-labelledby="aba-recordes" className="cartao mx-auto max-w-3xl p-6">
          <h2 className="text-2xl font-bold">Recordes neste aparelho</h2>
          {carregandoRecordes ? (
            <div role="status" aria-live="polite" aria-busy="true" className="mt-3">
              <p className="text-sm font-semibold">Carregando recordes deste aparelho…</p>
              <div aria-hidden="true" className="mt-3 grid gap-2">
                <div className="balao-consequencia p-3 text-sm" style={{ opacity: 0.55 }}>Carregando…</div>
                <div className="balao-consequencia p-3 text-sm" style={{ opacity: 0.35 }}>Carregando…</div>
              </div>
            </div>
          ) : recordes.length === 0 ? (
            <p className="mt-3 text-sm" style={{ color: 'var(--creme-suave)' }}>
              Nenhum treino concluído ainda. Termine uma conversa simulada e seu placar aparece aqui, guardado só neste aparelho, sem conta e sem envio.
            </p>
          ) : (
            <>
              <ul className="mt-4 grid gap-2">
                {recordes.map((r, i) => (
                  <li key={i} className="balao-consequencia flex flex-wrap justify-between gap-2 p-3 text-sm">
                    <span><strong>{r.pontos} pontos</strong> · conta {r.integridade}% · nível {r.nivel}</span>
                    <span style={{ color: 'var(--creme-suave)' }}>{r.cenario} · {r.data}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button" className="botao-secundario mt-4"
                onClick={() => { limparRecordes(); setRecordes([]); }}
              >
                Apagar recordes
              </button>
            </>
          )}
        </main>
      )}

      {aba === 'fontes' && (
        <main role="tabpanel" id="painel-fontes" aria-labelledby="aba-fontes" className="cartao mx-auto max-w-3xl p-6">
          <h2 className="text-2xl font-bold">Regras e fontes</h2>
          <div className="mt-3 grid gap-3 text-sm">
            <p><strong>O golpe real.</strong> {FONTE_GOLPE.descricao}</p>
            <p><strong>O benefício.</strong> {FONTE_GOLPE.beneficio}</p>
            <p>
              <strong>Simulação rotulada.</strong> Nenhuma marca, nome, número ou página oficial é
              imitada aqui: remetente, links e mensagens são fictícios e marcados como simulação.
              Nada neste jogo pede seus dados, e nenhum link leva a lugar nenhum.
            </p>
            <p>
              <strong>Como pontua.</strong> Parar e conferir no canal oficial: 10 pontos, dano zero.
              Responder: 2 pontos e dano leve. Clicar no link: dano alto. Compartilhar a tela:
              o dano maior, porque é o coração do golpe.
            </p>
            <p>
              <strong>Privacidade.</strong> Tudo roda no seu aparelho: sem conta, sem servidor,
              recordes só no armazenamento local do navegador.
            </p>
            <p style={{ color: 'var(--creme-suave)' }}>
              Fontes conferidas e registradas em {FONTE_GOLPE.atualizadoEm.split('-').reverse().join('/')}, alerta da Polícia Civil do Piauí de 14/12/2026 e comunicação MDS/Caixa de 02/12/2026
              sobre o pagamento unificado de dezembro.
            </p>
          </div>
        </main>
      )}

      <footer className="mt-8 text-center text-sm" style={{ color: 'var(--creme-suave)' }}>
        <p>Jogo educativo e gratuito, feito para treinar antes que a mensagem de verdade chegue.</p>
      </footer>
    </div>
  );
}

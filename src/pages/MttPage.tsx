import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, Crown, LayoutGrid, Loader2, Lock, Play, Square, XCircle } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { SEO } from '@/components/seo/SEO';
import { Button } from '@/components/ui/button';
import { HandDisplay } from '@/components/poker/PlayingCard';
import { useAuth } from '@/contexts/AuthContext';
import { useSupporter } from '@/hooks/useSupporter';
import { EVENTO_MAO_REGISTRADA } from '@/hooks/useDailyChallenges';
import { supabase } from '@/integrations/supabase/client';
import { ADMIN_EMAIL } from '@/data/admin';
import { ehApp } from '@/lib/nativo/plataforma';
import { cn } from '@/lib/utils';
import {
  acaoValida,
  contextoDaMao,
  corrigirMtt,
  INTERVALO_ENTRE_GRAVACOES_MS,
  novaMaoMtt,
  QUANTIDADES_DE_MESAS,
  QUANTIDADES_NO_APP,
  ROTULO_DA_ACAO,
  rotuloNoSpot,
  TEMPOS,
  type MaoMtt,
  type RespostaMtt,
} from '@/lib/mtt';
import type { ActionType } from '@/data/ranges/types';

const NOME_DO_CENARIO: Record<string, string> = {
  openRaise: 'Open raise',
  vsOpenRaise: 'Vs open raise',
  vs3bet: 'Vs 3-bet',
  vsOpenShove: 'Vs all-in',
};

/** Tempo que a resposta fica na mesa antes da mão seguinte */
const MOSTRA_RESULTADO_MS = 1100;

interface Mesa {
  id: number;
  mao: MaoMtt;
  /** Quando a mão chegou (para o relógio e para saber qual espera há mais tempo) */
  chegou: number;
  resposta?: RespostaMtt;
}

const grade: Record<number, string> = {
  2: 'grid-cols-1 sm:grid-cols-2',
  // A partir de 4 mesas, duas colunas já no celular: com uma só, o relógio das
  // mesas de baixo corria fora da tela
  4: 'grid-cols-2',
  8: 'grid-cols-2 xl:grid-cols-4',
  16: 'grid-cols-2 lg:grid-cols-4',
};

// ─── Uma mesa ─────────────────────────────────────────────────────────────

function MesaMtt({
  mesa,
  agora,
  tempo,
  compacta,
  proxima,
  onAcao,
}: {
  mesa: Mesa;
  agora: number;
  tempo: number;
  compacta: boolean;
  proxima: boolean;
  onAcao: (id: number, acao: ActionType) => void;
}) {
  const { mao, resposta } = mesa;
  const restante = tempo > 0 ? Math.max(0, tempo - (agora - mesa.chegou) / 1000) : null;
  const acoes: ActionType[] = mao.cenario === 'vsOpenShove' ? ['fold', 'call'] : ['fold', 'call', 'raise', 'allin'];

  return (
    <section
      aria-label={`Mesa ${mesa.id + 1}`}
      className={cn(
        'relative flex flex-col overflow-hidden rounded-xl border bg-card transition-colors',
        proxima && !resposta ? 'border-primary shadow-[0_0_0_1px_hsl(var(--primary))]' : 'border-border',
      )}
    >
      {/* Feltro: posição, stack e o que aconteceu antes */}
      <div className={cn('flex items-center justify-between gap-2 bg-[hsl(150_40%_20%)] px-3', compacta ? 'py-1.5' : 'py-2')}>
        <span className="text-xs font-bold text-white">
          Mesa {mesa.id + 1} · {mao.posicao} · {mao.efetivo} BB
        </span>
        <span className="rounded bg-black/40 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white/85">
          {NOME_DO_CENARIO[mao.cenario]}
        </span>
      </div>

      <div className={cn('flex flex-1 flex-col items-center gap-2 px-2', compacta ? 'py-2' : 'py-3')}>
        <p className="min-h-[1rem] text-center text-xs text-muted-foreground">{contextoDaMao(mao)}</p>
        <HandDisplay cards={mao.cartas} size={compacta ? 'sm' : 'md'} />

        {restante !== null && !resposta && (
          <div className="h-1 w-full overflow-hidden rounded-full bg-muted" aria-hidden="true">
            <div
              className={cn('h-full transition-[width] duration-200 ease-linear', restante < 4 ? 'bg-destructive' : 'bg-primary')}
              style={{ width: `${(100 * restante) / tempo}%` }}
            />
          </div>
        )}

        <div className={cn('grid w-full gap-1.5', acoes.length === 2 ? 'grid-cols-2' : 'grid-cols-4')}>
          {acoes.map((a) => (
            <button
              key={a}
              type="button"
              disabled={!!resposta}
              onClick={() => onAcao(mesa.id, a)}
              className={cn(
                'rounded-md px-1 font-semibold transition-colors disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                compacta ? 'py-1.5 text-[11px]' : 'py-2 text-xs',
                a === 'fold' && 'bg-muted text-foreground hover:bg-muted/70',
                a === 'call' && 'bg-poker-call text-white hover:brightness-110',
                a === 'raise' && 'bg-poker-raise text-white hover:brightness-110',
                a === 'allin' && 'bg-poker-allin text-white hover:brightness-110',
              )}
            >
              {rotuloNoSpot(mao.cenario, a)}
            </button>
          ))}
        </div>
      </div>

      {/* Resposta: fica um instante e a mesa recebe a mão seguinte */}
      {resposta && (
        <div
          role="status"
          className={cn(
            'absolute inset-0 flex flex-col items-center justify-center gap-1 bg-background/85 p-2 text-center backdrop-blur-[1px]',
          )}
        >
          {resposta.acertou ? (
            <CheckCircle2 className="h-7 w-7 text-feedback-best" aria-hidden="true" />
          ) : (
            <XCircle className="h-7 w-7 text-feedback-blunder" aria-hidden="true" />
          )}
          <p className="text-sm font-bold text-foreground">
            {resposta.estourou ? 'Tempo esgotado' : resposta.acertou ? 'Certo' : 'Errou'}
          </p>
          {!resposta.acertou && (
            <p className="text-xs text-muted-foreground">
              {mao.mao}: o certo era {rotuloNoSpot(mao.cenario, resposta.certa)}
            </p>
          )}
        </div>
      )}
    </section>
  );
}

// ─── Página ───────────────────────────────────────────────────────────────

/** Modo MTT (/mtt): várias mesas ao mesmo tempo, só para PRO e apoiador */
export default function MttPage() {
  const { user, refreshProfile } = useAuth();
  const { isSupporter, loading } = useSupporter();
  const liberado = isSupporter || user?.email === ADMIN_EMAIL;
  const app = ehApp();
  const quantidades = app ? QUANTIDADES_NO_APP : QUANTIDADES_DE_MESAS;

  const [quantidade, setQuantidade] = useState<number>(4);
  const [tempo, setTempo] = useState<number>(20);
  const [fase, setFase] = useState<'config' | 'jogando' | 'fim'>('config');
  const [mesas, setMesas] = useState<Mesa[]>([]);
  const [respostas, setRespostas] = useState<RespostaMtt[]>([]);
  const [agora, setAgora] = useState(() => Date.now());
  const [naFila, setNaFila] = useState(0);

  const sessao = useRef<Promise<string | null> | null>(null);
  const fila = useRef<RespostaMtt[]>([]);
  const gravadas = useRef(0);

  // Relógio da tela: o tempo de cada mesa sai daqui
  useEffect(() => {
    if (fase !== 'jogando') return;
    const t = setInterval(() => setAgora(Date.now()), 250);
    return () => clearInterval(t);
  }, [fase]);

  // Fila de gravação: uma mão a cada INTERVALO_ENTRE_GRAVACOES_MS, para não
  // passar do limite do servidor. Continua rodando no resumo até esvaziar.
  useEffect(() => {
    const t = setInterval(async () => {
      const r = fila.current.shift();
      setNaFila(fila.current.length);
      if (!r || !user || !sessao.current) return;
      const id = await sessao.current;
      if (!id) return;
      const { error } = await supabase.rpc('record_hand_result', {
        _session_id: id,
        _hand: r.mao.mao,
        _scenario: r.mao.cenario,
        _position: r.mao.posicao,
        _stack: Math.round(r.mao.stack),
        _user_action: r.acao,
        _correct_action: r.certa,
        _feedback: r.tipo,
        _points: r.pontos,
        _ev_loss: r.evPerdido ?? 0,
        _hand_code: r.mao.codigo,
        _game_mode: '8max',
        _villain_position: r.mao.vilao ?? null,
        _effective_stack: r.mao.efetivo,
      });
      if (error) {
        // Limite do servidor: volta para o começo da fila e tenta depois
        if (error.message?.includes('rate_limited')) fila.current.unshift(r);
        else console.error('Erro ao gravar mão do MTT:', error);
        setNaFila(fila.current.length);
        return;
      }
      window.dispatchEvent(new Event(EVENTO_MAO_REGISTRADA));
      gravadas.current += 1;
      // XP e nível na barra: a cada 5 mãos e quando a fila acaba
      if (gravadas.current % 5 === 0 || fila.current.length === 0) void refreshProfile();
    }, INTERVALO_ENTRE_GRAVACOES_MS);
    return () => clearInterval(t);
  }, [user, refreshProfile]);

  const comecar = () => {
    const inicio = Date.now();
    // Mãos chegam com 400 ms entre uma mesa e outra, como num lobby de verdade
    setMesas(Array.from({ length: quantidade }, (_, i) => ({ id: i, mao: novaMaoMtt(), chegou: inicio + i * 400 })));
    setRespostas([]);
    setAgora(inicio);
    setFase('jogando');
    if (user) {
      sessao.current = Promise.resolve(
        supabase
          .from('training_sessions')
          .insert({ user_id: user.id, scenario: 'mtt', position: 'random', stack: 0 })
          .select('id')
          .single(),
      ).then(({ data, error }) => {
        if (error) {
          console.error('Erro ao criar a sessão do MTT:', error);
          return null;
        }
        return data?.id ?? null;
      });
    }
  };

  // Espelho das mesas para responder sem efeito colateral dentro do setState
  // (no modo estrito o React roda o atualizador duas vezes e a mão entraria
  // duas vezes na fila). O Set impede responder duas vezes à mesma mão quando
  // o clique e o fim do relógio chegam juntos.
  const mesasRef = useRef<Mesa[]>([]);
  mesasRef.current = mesas;
  const respondidas = useRef(new Set<string>());

  const responder = useCallback((id: number, escolhida: ActionType, estourou = false) => {
    const mesa = mesasRef.current.find((m) => m.id === id);
    if (!mesa || mesa.resposta || respondidas.current.has(mesa.mao.codigo)) return;
    respondidas.current.add(mesa.mao.codigo);
    const r = corrigirMtt(mesa.mao, acaoValida(mesa.mao.cenario, escolhida), estourou);
    fila.current.push(r);
    setNaFila(fila.current.length);
    setRespostas((rs) => [...rs, r]);
    setMesas((atual) => atual.map((m) => (m.id === id ? { ...m, resposta: r } : m)));
    setTimeout(() => {
      setMesas((depois) => depois.map((m) => (m.id === id && m.mao.codigo === r.mao.codigo ? { id, mao: novaMaoMtt(), chegou: Date.now() } : m)));
    }, MOSTRA_RESULTADO_MS);
  }, []);

  // Fecha a sessão no banco ao encerrar (o resumo dela é mantido pelo servidor)
  useEffect(() => {
    if (fase !== 'fim' || !sessao.current) return;
    void sessao.current.then((id) => {
      if (id) void supabase.from('training_sessions').update({ ended_at: new Date().toISOString() }).eq('id', id);
    });
  }, [fase]);

  // Tempo esgotado: a mão é largada sozinha, como no lobby de verdade
  useEffect(() => {
    if (fase !== 'jogando' || tempo === 0) return;
    for (const m of mesas) {
      if (!m.resposta && agora - m.chegou >= tempo * 1000) responder(m.id, 'fold', true);
    }
  }, [agora, mesas, tempo, fase, responder]);

  // A mesa esperando há mais tempo fica destacada
  const proxima = useMemo(() => {
    const abertas = mesas.filter((m) => !m.resposta && m.chegou <= agora);
    return abertas.length ? abertas.reduce((a, b) => (b.chegou < a.chegou ? b : a)).id : null;
  }, [mesas, agora]);

  const acertos = respostas.filter((r) => r.acertou).length;
  const pontos = respostas.reduce((s, r) => s + r.pontos, 0);
  const precisao = respostas.length ? Math.round((100 * acertos) / respostas.length) : 0;

  const seo = (
    <SEO title="Modo MTT (multimesas) — GTORei" description="Treine várias mesas ao mesmo tempo, como num grind de torneios." path="/mtt" noindex />
  );

  if (loading) {
    return (
      <MainLayout>
        {seo}
        <div className="flex justify-center py-24">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </MainLayout>
    );
  }

  if (!liberado) {
    return (
      <MainLayout>
        {seo}
        <div className="mx-auto max-w-xl p-6 text-center sm:p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/15">
            <Lock className="h-8 w-8 text-primary" aria-hidden="true" />
          </div>
          <h1 className="mt-4 text-2xl font-bold">Modo MTT é do PRO</h1>
          <p className="mt-2 text-muted-foreground">
            Abra 2, 4, 8 ou 16 mesas ao mesmo tempo e treine decisões no ritmo de um grind de torneios online, com relógio
            por decisão e a mesma correção do treino. Disponível para quem é PRO ou apoiador.
          </p>
          <Button asChild className="mt-6">
            <Link to={app ? '/pro' : '/apoiar'}>
              <Crown className="mr-2 h-4 w-4" /> {app ? 'Seja PRO' : 'Apoiar e liberar o PRO'}
            </Link>
          </Button>
        </div>
      </MainLayout>
    );
  }

  if (fase === 'config') {
    return (
      <MainLayout>
        {seo}
        <div className="mx-auto max-w-2xl space-y-6 p-4 sm:p-8">
          <header>
            <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-primary">
              <LayoutGrid className="h-4 w-4" aria-hidden="true" /> Modo MTT · PRO
            </p>
            <h1 className="mt-1 text-3xl font-bold">Várias mesas ao mesmo tempo</h1>
            <p className="mt-2 text-muted-foreground">
              Cada mesa recebe uma decisão de pré-flop de torneio (abrir, responder à abertura, ao 3-bet ou ao all-in), com
              posição e stack sorteados. A mesa esperando há mais tempo fica destacada. Os pontos e o XP são os do treino.
            </p>
          </header>

          <fieldset className="space-y-2">
            <legend className="text-sm font-semibold">Mesas</legend>
            <div className="flex flex-wrap gap-2">
              {quantidades.map((q) => (
                <Button key={q} variant={quantidade === q ? 'default' : 'outline'} onClick={() => setQuantidade(q)} aria-pressed={quantidade === q}>
                  {q} mesas
                </Button>
              ))}
            </div>
          </fieldset>

          <fieldset className="space-y-2">
            <legend className="text-sm font-semibold">Tempo por decisão</legend>
            <div className="flex flex-wrap gap-2">
              {TEMPOS.map((t) => (
                <Button key={t} variant={tempo === t ? 'default' : 'outline'} onClick={() => setTempo(t)} aria-pressed={tempo === t}>
                  <Clock className="mr-1.5 h-4 w-4" aria-hidden="true" /> {t === 0 ? 'Sem relógio' : `${t} s`}
                </Button>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">Com relógio, a mão que estoura o tempo é largada e conta como resposta.</p>
          </fieldset>

          <Button size="lg" className="w-full sm:w-auto" onClick={comecar}>
            <Play className="mr-2 h-5 w-5" /> Abrir {quantidade} mesas
          </Button>
        </div>
      </MainLayout>
    );
  }

  if (fase === 'fim') {
    const porCenario = Object.entries(NOME_DO_CENARIO).map(([c, nome]) => {
      const rs = respostas.filter((r) => r.mao.cenario === c);
      return { nome, total: rs.length, acertos: rs.filter((r) => r.acertou).length };
    }).filter((x) => x.total > 0);
    const erros = respostas.filter((r) => !r.acertou).slice(-12).reverse();
    return (
      <MainLayout>
        {seo}
        <div className="mx-auto max-w-2xl space-y-6 p-4 sm:p-8">
          <h1 className="text-2xl font-bold">Fim da sessão MTT</h1>
          <div className="grid grid-cols-3 gap-3">
            {[
              { rotulo: 'Mãos', valor: respostas.length },
              { rotulo: 'Acerto', valor: `${precisao}%` },
              { rotulo: 'Pontos', valor: pontos },
            ].map((c) => (
              <div key={c.rotulo} className="rounded-xl border border-border bg-card p-4">
                <p className="text-xs text-muted-foreground">{c.rotulo}</p>
                <p className="text-2xl font-bold tabular-nums">{c.valor}</p>
              </div>
            ))}
          </div>
          {naFila > 0 && (
            <p className="flex items-center gap-2 rounded-lg border border-primary/40 bg-primary/5 p-3 text-sm">
              <Loader2 className="h-4 w-4 animate-spin text-primary" aria-hidden="true" />
              Gravando {naFila} {naFila === 1 ? 'mão' : 'mãos'} no seu histórico. Fique nesta página até terminar.
            </p>
          )}
          {porCenario.length > 0 && (
            <div className="rounded-xl border border-border bg-card p-4">
              <h2 className="font-semibold">Por cenário</h2>
              <ul className="mt-2 divide-y divide-border text-sm">
                {porCenario.map((c) => (
                  <li key={c.nome} className="flex justify-between py-2">
                    <span>{c.nome}</span>
                    <span className="tabular-nums">{c.acertos}/{c.total} ({Math.round((100 * c.acertos) / c.total)}%)</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {erros.length > 0 && (
            <div className="rounded-xl border border-border bg-card p-4">
              <h2 className="font-semibold">Últimos erros</h2>
              <ul className="mt-2 divide-y divide-border text-sm">
                {erros.map((r) => (
                  <li key={r.mao.codigo} className="flex flex-wrap justify-between gap-2 py-2">
                    <span>
                      <b>{r.mao.mao}</b> · {r.mao.posicao} · {r.mao.efetivo} BB · {NOME_DO_CENARIO[r.mao.cenario]}
                    </span>
                    <span className="text-muted-foreground">
                      {r.estourou ? 'tempo esgotado' : `fez ${ROTULO_DA_ACAO[r.acao]}`}, era {rotuloNoSpot(r.mao.cenario, r.certa)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="flex flex-wrap gap-2">
            <Button onClick={() => setFase('config')}>Jogar de novo</Button>
            <Button asChild variant="outline">
              <Link to="/treinar">Voltar ao treino</Link>
            </Button>
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      {seo}
      <div className="space-y-3 p-3 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm">
            <b className="tabular-nums">{respostas.length}</b> mãos ·{' '}
            <b className="tabular-nums">{precisao}%</b> de acerto ·{' '}
            <b className="tabular-nums">{pontos}</b> pts
          </p>
          <Button size="sm" variant="outline" onClick={() => setFase('fim')}>
            <Square className="mr-1.5 h-4 w-4" /> Encerrar
          </Button>
        </div>
        <div className={cn('grid gap-2 sm:gap-3', grade[quantidade])}>
          {mesas.map((m) =>
            m.chegou > agora ? (
              <div key={m.id} className="flex min-h-[10rem] items-center justify-center rounded-xl border border-dashed border-border text-xs text-muted-foreground">
                Abrindo a mesa {m.id + 1}…
              </div>
            ) : (
              <MesaMtt
                key={m.id}
                mesa={m}
                agora={agora}
                tempo={tempo}
                compacta={quantidade >= 4}
                proxima={proxima === m.id}
                onAcao={responder}
              />
            ),
          )}
        </div>
      </div>
    </MainLayout>
  );
}

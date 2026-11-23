// Modo MTT (multimesas), 23/11/2026: o jogador abre 2, 4, 8 ou 16 mesas ao
// mesmo tempo, como num grind de torneios online. Só PRO e apoiador.
//
// Cada mesa recebe uma mão de pré-flop da mesa de 8 (open raise, vs open
// raise, vs 3-bet e vs open shove), com posição e stack sorteados. A nota e os
// pontos são os do treino comum (mesma range, mesmo calculateFeedback e os
// mesmos pesos de cenário e posição), sem multiplicador de dificuldade.
//
// Fica fora: simulação e multiway (pedem jogar a mão até o fim, o que não cabe
// numa grade de 16 mesas), bounty, mesa final e cash.

import { calculateFeedback, getRange } from '@/data/gtoRanges';
import { initializeHandState } from '@/data/handState';
import { getStackDistribution } from '@/data/stackDistribution';
import { generateCardsFromHand, type CardType } from '@/components/poker/PlayingCard';
import { generateUniqueHandId } from '@/data/handIdGenerator';
import { limitarPontos, pesarPorCenario, pesarPorPosicao, sortearMao } from '@/lib/dificuldade';
import { sortearConfiguracaoDaMao } from '@/lib/sorteioDeMao';
import type { ActionType, FeedbackType, Position, Scenario } from '@/data/ranges/types';

/** Quantas mesas dá para abrir. No app (celular), só 2 e 4 */
export const QUANTIDADES_DE_MESAS = [2, 4, 8, 16] as const;
export const QUANTIDADES_NO_APP = [2, 4] as const;
export type QuantidadeDeMesas = (typeof QUANTIDADES_DE_MESAS)[number];

/** Tempo por decisão, em segundos (0 = sem relógio). Estourou, a mão é fold */
export const TEMPOS = [0, 20, 12] as const;

/**
 * O servidor recusa mais de 40 mãos por minuto por jogador (record_hand_result).
 * Com 16 mesas isso passa fácil, então as gravações entram numa fila que manda
 * uma a cada 1,6 s (37 por minuto), com folga para o arredondamento.
 */
export const INTERVALO_ENTRE_GRAVACOES_MS = 1600;

export const CENARIOS_MTT: Scenario[] = ['openRaise', 'vsOpenRaise', 'vs3bet', 'vsOpenShove'];

export interface MaoMtt {
  /** Identificador único da mão (o mesmo formato do treino comum) */
  codigo: string;
  cenario: Scenario;
  posicao: Position;
  stack: number;
  /** Stack efetivo, o que a range usa */
  efetivo: number;
  vilao?: Position;
  /** O que o vilão fez antes do herói, para a mesa mostrar */
  acaoDoVilao?: { action: string; amount: number };
  mao: string;
  cartas: CardType[];
}

export interface RespostaMtt {
  mao: MaoMtt;
  acao: ActionType;
  certa: ActionType;
  tipo: FeedbackType;
  acertou: boolean;
  pontos: number;
  evPerdido: number;
  /** Tempo esgotado: a mão foi largada sozinha */
  estourou: boolean;
}

export function novaMaoMtt(sorteio: () => number = Math.random): MaoMtt {
  const { cenario, posicao, stack } = sortearConfiguracaoDaMao({
    modo: 'rangeTraining',
    aleatorio: false,
    cenarioEscolhido: 'openRaise',
    cenarioAleatorio: true,
    posicoesEscolhidas: [],
    posicaoAleatoria: true,
    stacksEscolhidos: [],
    stackAleatorio: true,
    multiwayLigado: false,
    bloqueado: (s) => !CENARIOS_MTT.includes(s),
    sorteio,
  });
  // Mesma escolha de mão do treino no nível médio: parte das mãos sai da borda da range
  const mao = sortearMao('media', sorteio);
  const cartas = generateCardsFromHand(mao);
  const parcial = initializeHandState(cenario, posicao, stack, mao, cartas);
  const dist = getStackDistribution(stack, posicao, '8max', cenario, parcial.villainPosition);
  const estado = initializeHandState(cenario, posicao, stack, mao, cartas, undefined, dist.villain);
  return {
    codigo: generateUniqueHandId(),
    cenario,
    posicao,
    stack,
    efetivo: dist.effectiveStack || stack,
    vilao: estado.villainPosition,
    acaoDoVilao: estado.villainAction,
    mao,
    cartas,
  };
}

/** Corrige a resposta com a mesma range e a mesma nota do treino comum */
export function corrigirMtt(m: MaoMtt, acao: ActionType, estourou = false): RespostaMtt {
  const range = getRange(m.cenario, m.posicao, m.efetivo, false, '8max', 0, 3, m.vilao);
  const dados = range.hands.find((h) => h.hand === m.mao)!;
  const fb = calculateFeedback(acao, dados);
  const pontos = limitarPontos(pesarPorPosicao('rangeTraining', m.posicao, pesarPorCenario(m.cenario, fb.points)));
  return {
    mao: m,
    acao,
    certa: dados.primaryAction,
    tipo: fb.type,
    acertou: fb.type === 'best' || fb.type === 'correct',
    pontos,
    evPerdido: fb.evLoss,
    estourou,
  };
}

/** Frase curta do que aconteceu antes do herói, para o topo da mesa */
export function contextoDaMao(m: MaoMtt): string {
  const bb = (x: number) => `${x.toLocaleString('pt-BR', { maximumFractionDigits: 1 })} BB`;
  switch (m.cenario) {
    case 'openRaise':
      return 'Todos largaram até você';
    case 'vsOpenRaise':
      return `${m.vilao} abriu ${m.acaoDoVilao ? bb(m.acaoDoVilao.amount) : ''}`.trim();
    case 'vs3bet':
      return `Você abriu, ${m.vilao} deu 3-bet ${m.acaoDoVilao ? bb(m.acaoDoVilao.amount) : ''}`.trim();
    case 'vsOpenShove':
      return `${m.vilao} foi all-in ${m.acaoDoVilao ? bb(m.acaoDoVilao.amount) : ''}`.trim();
    default:
      return '';
  }
}

export const ROTULO_DA_ACAO: Record<ActionType, string> = {
  fold: 'Fold',
  call: 'Call',
  raise: 'Raise',
  allin: 'All-in',
};

/** Rótulo do botão no spot: call na abertura é limp */
export function rotuloNoSpot(cenario: Scenario, acao: ActionType): string {
  if (cenario === 'openRaise' && acao === 'call') return 'Limp';
  return ROTULO_DA_ACAO[acao];
}

/** Contra all-in não há o que aumentar: raise e all-in valem como pagar (igual ao treino) */
export function acaoValida(cenario: Scenario, acao: ActionType): ActionType {
  return cenario === 'vsOpenShove' && (acao === 'allin' || acao === 'raise') ? 'call' : acao;
}

import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { calculateFeedback, getRange } from '@/data/gtoRanges';
import { limitarPontos, pesarPorCenario, pesarPorPosicao } from '@/lib/dificuldade';
import {
  acaoValida,
  CENARIOS_MTT,
  contextoDaMao,
  corrigirMtt,
  INTERVALO_ENTRE_GRAVACOES_MS,
  novaMaoMtt,
  QUANTIDADES_DE_MESAS,
  QUANTIDADES_NO_APP,
} from '@/lib/mtt';

describe('modo MTT', () => {
  it('sorteia só os quatro cenários de pré-flop, com mão e stack válidos', () => {
    const vistos = new Set<string>();
    for (let i = 0; i < 500; i++) {
      const m = novaMaoMtt();
      vistos.add(m.cenario);
      expect(CENARIOS_MTT).toContain(m.cenario);
      expect(m.cartas).toHaveLength(2);
      expect(m.efetivo).toBeGreaterThan(0);
      expect(m.efetivo).toBeLessThanOrEqual(m.stack);
      expect(m.codigo).toMatch(/^[A-Za-z0-9]{18}$/);
      if (m.cenario !== 'openRaise') {
        expect(m.vilao).toBeDefined();
        expect(m.acaoDoVilao).toBeDefined();
      }
      expect(contextoDaMao(m).length).toBeGreaterThan(5);
    }
    expect([...vistos].sort()).toEqual([...CENARIOS_MTT].sort());
  });

  it('a correção e os pontos são os do treino comum', () => {
    for (let i = 0; i < 200; i++) {
      const m = novaMaoMtt();
      const range = getRange(m.cenario, m.posicao, m.efetivo, false, '8max', 0, 3, m.vilao);
      const dados = range.hands.find((h) => h.hand === m.mao)!;
      for (const acao of ['fold', 'call', 'raise', 'allin'] as const) {
        const r = corrigirMtt(m, acao);
        const fb = calculateFeedback(acao, dados);
        expect(r.certa).toBe(dados.primaryAction);
        expect(r.tipo).toBe(fb.type);
        expect(r.pontos).toBe(limitarPontos(pesarPorPosicao('rangeTraining', m.posicao, pesarPorCenario(m.cenario, fb.points))));
      }
    }
  });

  it('acertar a ação principal é acerto', () => {
    for (let i = 0; i < 200; i++) {
      const m = novaMaoMtt();
      const certa = corrigirMtt(m, 'fold').certa;
      expect(corrigirMtt(m, certa).acertou).toBe(true);
    }
  });

  it('contra all-in, raise e all-in valem como pagar', () => {
    expect(acaoValida('vsOpenShove', 'allin')).toBe('call');
    expect(acaoValida('vsOpenShove', 'raise')).toBe('call');
    expect(acaoValida('vsOpenRaise', 'allin')).toBe('allin');
  });

  it('a fila de gravação respeita o limite de 40 mãos por minuto do servidor', () => {
    expect(60_000 / INTERVALO_ENTRE_GRAVACOES_MS).toBeLessThan(40);
  });

  it('2, 4, 8 e 16 mesas no site; no app, só 2 e 4', () => {
    expect([...QUANTIDADES_DE_MESAS]).toEqual([2, 4, 8, 16]);
    expect([...QUANTIDADES_NO_APP]).toEqual([2, 4]);
  });

  it('a página só libera para PRO, apoiador ou admin, e fica fora do Google e dos anúncios', () => {
    const pagina = readFileSync(join(process.cwd(), 'src/pages/MttPage.tsx'), 'utf8');
    expect(pagina).toContain('const liberado = isSupporter || user?.email === ADMIN_EMAIL;');
    expect(pagina).toContain('if (!liberado)');
    expect(pagina).toContain('noindex');
    expect(readFileSync(join(process.cwd(), 'src/lib/anuncios.ts'), 'utf8')).toContain("'/mtt'");
    expect(readFileSync(join(process.cwd(), 'public/robots.txt'), 'utf8')).toContain('Disallow: /mtt');
  });
});

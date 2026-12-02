import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ABERTURA_DO_TESTE } from '@/data/appAndroid';

const ler = (p: string) => readFileSync(join(process.cwd(), p), 'utf8');

// Pop-up de meta batida (02/12/2026): teste no Google Play em 14/12 e PRO de 1
// mês para quem entrar. Estes testes seguram as datas prometidas.
describe('teste do app no Google Play', () => {
  it('o convite abre em 14/12/2026 à meia-noite de Brasília', () => {
    expect(new Date(ABERTURA_DO_TESTE).toISOString()).toBe('2026-12-14T03:00:00.000Z');
  });

  it('a migration libera o PRO só na janela de 14/12 a 14/01 e mantém as regras antigas', () => {
    const sql = ler('supabase/migrations/20261202120000_pro_do_teste_do_app.sql');
    expect(sql).toContain("_abre timestamptz := '2026-12-14 00:00:00-03'");
    expect(sql).toContain("_fecha timestamptz := '2027-01-14 00:00:00-03'");
    expect(sql).toContain("now() < '2027-01-14 00:00:00-03'::timestamptz");
    // is_supporter continua olhando quem doou e o PRO da indicação
    expect(sql).toContain('FROM public.supporters WHERE user_id = _uid');
    expect(sql).toContain('FROM public.pro_temporario WHERE user_id = _uid AND expira_em > now()');
  });

  it('o app chama a entrada no teste', () => {
    expect(ler('src/components/nativo/PonteApp.tsx')).toContain("entrar_no_teste_do_app");
  });
});

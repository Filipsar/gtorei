import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const ler = (p: string) => readFileSync(join(process.cwd(), p), 'utf8');

// Teste do app no Google Play e PRO de 30 dias para quem entrar. A data de
// abertura depende da aprovação do Google, então a tela não promete dia.
describe('teste do app no Google Play', () => {
  it('o PRO do teste vale 30 dias a partir da entrada e mantém as regras antigas', () => {
    const sql = ler('supabase/migrations/20261202120000_pro_do_teste_do_app.sql');
    const isSupporter = sql.slice(sql.indexOf('FUNCTION public.is_supporter'));
    expect(isSupporter).toContain("entrou_em > now() - interval '30 days'");
    // quem doou e o PRO da indicação continuam valendo
    expect(isSupporter).toContain('FROM public.supporters WHERE user_id = _uid');
    expect(isSupporter).toContain('FROM public.pro_temporario WHERE user_id = _uid AND expira_em > now()');
    // a entrada não se refaz: uma vez por conta
    expect(sql).toContain('ON CONFLICT (user_id) DO NOTHING');
  });

  it('o app chama a entrada no teste', () => {
    expect(ler('src/components/nativo/PonteApp.tsx')).toContain('entrar_no_teste_do_app');
  });

  it('o pop-up e as Atualizações não prometem o dia 14/12', () => {
    for (const p of ['src/components/ui/UpdatesPopup.tsx', 'src/pages/UpdatesPage.tsx']) {
      expect(ler(p), p).not.toContain('14/12');
    }
  });
});

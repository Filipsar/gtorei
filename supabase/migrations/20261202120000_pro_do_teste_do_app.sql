-- PRO de 30 dias para quem entrar no teste do app (02/12/2026, revista em 16/12)
--
-- A meta de doações foi batida e o pop-up do site anunciou: quem entrar no teste
-- do app no Google Play joga com o PRO liberado por 1 mês.
--
-- COMO FUNCIONA
--   O app, ao abrir com a conta logada, chama public.entrar_no_teste_do_app().
--   A função grava a conta em promocao_app_teste (uma linha por conta, que nunca
--   é refeita) e is_supporter diz "sim" por 30 dias a partir dessa entrada.
--   A primeira versão terminava em 14/01/2027 para todo mundo; como a abertura
--   depende da aprovação do Google, o prazo passou a ser de cada jogador
--   (decisão do Filipe em 16/12/2026).
--   Entradas novas só até 01/03/2027 00:00 de Brasília, para a promoção não
--   ficar aberta para sempre. Para mudar, troque _fecha e rode de novo.
--
-- POR QUE UMA TABELA NOVA, E NÃO pro_temporario
--   pro_temporario tem uma linha por conta e é o prêmio de 7 dias da indicação
--   ("uma vez por conta"). Usar a mesma tabela gastaria esse prêmio de quem
--   entrasse no teste.
--
-- O QUE NÃO MUDA
--   - pros_entre (selo PRO no ranking e no perfil) continua só com quem doou,
--     comprou ou ganhou por indicação: o mês do teste não vira selo.
--   - analyze-hand-history (limite de IA) continua olhando só supporters.
--
-- RISCO CONHECIDO
--   A função é chamada pelo app, mas qualquer conta logada consegue chamá-la
--   (pelo console do navegador, por exemplo). No pior caso, alguém do site ganha
--   os mesmos 30 dias sem instalar o app, uma vez só.
--
-- Efeito: cria a tabela promocao_app_teste, a função entrar_no_teste_do_app()
-- e troca is_supporter. Não mexe em supporters nem em pro_temporario. Pode rodar
-- de novo sem erro.

CREATE TABLE IF NOT EXISTS public.promocao_app_teste (
  user_id  uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  entrou_em timestamptz NOT NULL DEFAULT now()
);

COMMENT ON TABLE public.promocao_app_teste IS 'Quem abriu o app no teste do Google Play: PRO por 30 dias a partir de entrou_em. Escrita só por entrar_no_teste_do_app().';

ALTER TABLE public.promocao_app_teste ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.promocao_app_teste FROM anon, authenticated;
GRANT SELECT ON public.promocao_app_teste TO authenticated;
DROP POLICY IF EXISTS "Ver a propria entrada no teste" ON public.promocao_app_teste;
CREATE POLICY "Ver a propria entrada no teste" ON public.promocao_app_teste
  FOR SELECT TO authenticated USING (user_id = auth.uid());

-- Grava a entrada no teste. Devolve true se a conta está com o PRO do teste.
CREATE OR REPLACE FUNCTION public.entrar_no_teste_do_app()
RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  _uid uuid := auth.uid();
  _fecha timestamptz := '2027-03-01 00:00:00-03';
BEGIN
  IF _uid IS NULL THEN RAISE EXCEPTION 'not_authenticated'; END IF;
  IF now() < _fecha THEN
    INSERT INTO public.promocao_app_teste (user_id) VALUES (_uid) ON CONFLICT (user_id) DO NOTHING;
  END IF;
  RETURN EXISTS (
    SELECT 1 FROM public.promocao_app_teste
     WHERE user_id = _uid AND entrou_em > now() - interval '30 days'
  );
END;
$$;
REVOKE EXECUTE ON FUNCTION public.entrar_no_teste_do_app() FROM PUBLIC, anon;
GRANT  EXECUTE ON FUNCTION public.entrar_no_teste_do_app() TO authenticated;

-- "É PRO?": doou ou comprou, PRO de indicação válido, ou entrou no teste do app
-- há menos de 30 dias
CREATE OR REPLACE FUNCTION public.is_supporter(_uid uuid DEFAULT auth.uid())
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.supporters WHERE user_id = _uid)
      OR EXISTS (SELECT 1 FROM public.pro_temporario WHERE user_id = _uid AND expira_em > now())
      OR EXISTS (SELECT 1 FROM public.promocao_app_teste
                  WHERE user_id = _uid AND entrou_em > now() - interval '30 days');
$$;
REVOKE EXECUTE ON FUNCTION public.is_supporter(uuid) FROM PUBLIC, anon;
GRANT  EXECUTE ON FUNCTION public.is_supporter(uuid) TO authenticated;

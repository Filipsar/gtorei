// App Android em teste fechado no Google Play.
//
// Conta pessoal nova só ganha acesso à produção depois de um teste fechado com
// pelo menos 12 testadores inscritos por 14 dias seguidos. APK baixado do site
// não conta: o testador precisa entrar pelo Google Play. Como o teste fechado
// só aceita quem está na lista, a porta de entrada é um Grupo do Google
// cadastrado como testador no Play Console (Teste fechado → Testadores).

export const PACOTE_ANDROID = 'br.com.gtorei.app';

/** Grupo do Google cadastrado como lista de testadores do teste fechado */
export const GRUPO_TESTADORES_URL = 'https://groups.google.com/g/gtorei-testadores';

/** Link de participação do teste (Play Console → Teste fechado → Testadores → "Participar na Web") */
export const LINK_TESTE_URL = `https://play.google.com/apps/testing/${PACOTE_ANDROID}`;

/** Página do app no Google Play: para quem já aceitou o teste, é onde instala */
export const LINK_LOJA_URL = `https://play.google.com/store/apps/details?id=${PACOTE_ANDROID}`;

/** Abertura do teste no Google Play, anunciada no pop-up de meta batida (02/12/2026) */
export const ABERTURA_DO_TESTE = Date.parse('2026-12-14T00:00:00-03:00');

/**
 * Liga o convite no pop-up de novidades, no menu lateral e na página
 * /baixar-app. Liga sozinho em 14/12/2026 00:00 de Brasília, sem precisar de
 * deploy. Antes disso o grupo de testadores e o teste fechado precisam estar
 * publicados no Play Console, senão o link do teste não abre. Se atrasar, troque
 * por false e publique.
 */
export const TESTE_ANDROID_ABERTO = Date.now() >= ABERTURA_DO_TESTE;

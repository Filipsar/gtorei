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

/**
 * true quando o convite aponta para o teste FECHADO, o que conta para os 12
 * testadores por 14 dias. Em 22/12/2026 só o teste INTERNO está no ar (até 100
 * testadores, não conta para essa regra), então a tela não fala em 14 dias.
 */
export const TESTE_FECHADO: boolean = false;

/** Link de participação do teste (Play Console → Testadores → link para participar) */
export const LINK_TESTE_URL: string = TESTE_FECHADO
  ? `https://play.google.com/apps/testing/${PACOTE_ANDROID}`
  : 'https://play.google.com/apps/internaltest/4701609165435096208';

/** Página do app no Google Play: para quem já aceitou o teste, é onde instala */
export const LINK_LOJA_URL = `https://play.google.com/store/apps/details?id=${PACOTE_ANDROID}`;

/**
 * Liga o convite no pop-up de novidades, no menu lateral e na página
 * /baixar-app. Só vira true depois que o Google aprovar o teste fechado e o
 * grupo de testadores existir: antes disso o link do teste não abre. Ao ligar,
 * subir também CURRENT_VERSION no UpdatesPopup, para o convite aparecer a todos.
 */
// 22/12/2026: ligado pelo Filipe, com o link do teste
export const TESTE_ANDROID_ABERTO: boolean = true;

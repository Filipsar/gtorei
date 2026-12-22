import { BlocoDeAnuncio } from '@/components/layout/BlocoDeAnuncio';
import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { SEO } from '@/components/seo/SEO';
import { cn } from '@/lib/utils';
import { Bell, Sparkles, Bug, Wrench, Rocket } from 'lucide-react';

interface UpdateNote {
  version: string;
  date: string;
  type: 'feature' | 'improvement' | 'fix';
  title: string;
  description: string;
}

const UPCOMING: string[] = [
  'Modo Cash 6-max aberto para todos, com pagar a abertura em posição e jogo pós-flop',
  'App Android na Play Store',
  'Resposta ao 3-bet nos torneios calculada pelo mesmo método da abertura',
  'Mesa final (ICM) e bounty calculados por EV',
  'Aulas gratuitas de poker GTO',
];

const UPDATES: UpdateNote[] = [
  {
    version: '1.44.0',
    date: '22/12/2026',
    type: 'feature',
    title: 'App para Android em Teste no Google Play',
    description: 'O app do GTORei está aberto para teste no Google Play. Entre no teste com a conta Google do seu celular, instale e abra com a sua conta do GTORei: você ganha 30 dias de PRO, uma vez por conta. O passo a passo está em Baixar o app, no menu. Também reduzimos os pop-ups do site: ficaram só o convite do app e o da doação.',
  },
  {
    version: '1.43.0',
    date: '02/12/2026',
    type: 'improvement',
    title: 'Meta Batida: o App Está a Caminho',
    description: 'Chegamos a 100% da meta de doações para lançar o app. O app do GTORei está a caminho do Google Play: em breve abrimos o teste, e todo jogador que entrar vai jogar com o PRO liberado por 30 dias. Obrigado a quem doou! As doações continuam mantendo o GTORei grátis.',
  },
  {
    version: '1.42.0',
    date: '23/11/2026',
    type: 'feature',
    title: 'Modo MTT: Várias Mesas ao Mesmo Tempo (PRO)',
    description: 'Para quem é PRO ou apoiador: abra 2, 4, 8 ou 16 mesas ao mesmo tempo e treine decisões de pré-flop de torneio no ritmo de um grind online. Cada mesa recebe um spot sorteado (abrir, responder à abertura, ao 3-bet ou ao all-in), com relógio opcional de 20 ou 12 segundos por decisão. A mesa que espera há mais tempo fica destacada, e no fim aparece o resumo com o acerto por cenário e os últimos erros. A correção, os pontos e o XP são os mesmos do treino. Entrada pelo Treinar. No app, 2 ou 4 mesas.',
  },
  {
    version: '1.41.0',
    date: '19/11/2026',
    type: 'feature',
    title: 'Aprender, Tabelas Abertas e Menu Mais Enxuto',
    description: 'Nova página Aprender, com sete artigos sobre as decisões que mais custam fichas no torneio (abertura, resposta ao raise, 3-bet, 4-bet, all-in, ICM e pós-flop), com tabelas tiradas do próprio motor de ranges. As Tabelas de range agora abrem sem login, com um texto explicando como são calculadas. O menu lateral ficou mais curto: o que se usa menos foi para a seção "Mais", o Perfil abre pelo seu cartão no topo e o Guia do Iniciante mora dentro de Aprender. E uma faixa no topo mostra quanto falta da meta de doações para lançar o app na Play Store.',
  },
  {
    version: '1.40.0',
    date: '15/11/2026',
    type: 'improvement',
    title: 'Ranges Revistas: All-in Só Onde Faz Sentido',
    description: 'Revisamos as ranges olhando onde os jogadores mais erravam, e parte dos erros era da range, não de quem jogava. Contra a abertura com 35 BB ou mais, o 3-bet agora é pequeno (antes o treino pedia all-in até com AA em 60 BB). Com stack curto, a resposta à abertura passou a ser calculada contra as mãos que de fato abrem. O small blind não abre mais de all-in com 25 BB ou mais: abre de raise. E, contra um all-in, apertar "All-in" ou "Raise" para pagar conta como call. Vale para o treino, o simulado e as tabelas.',
  },
  {
    version: '1.39.1',
    date: '12/11/2026',
    type: 'fix',
    title: 'All-in na Simulação e Assentos da Mesa',
    description: 'Na Simulação, quando um all-in é pago, as cartas que faltam viram de uma vez e a mão vai para o showdown. Antes aparecia só o flop e a mão continuava pedindo ação, como se os dois ainda tivessem fichas. Na mesa, quem falou antes de quem abriu agora aparece como fold: os assentos ficavam acesos como se ainda fossem jogar.',
  },
  {
    version: '1.39.0',
    date: '05/11/2026',
    type: 'improvement',
    title: 'Anúncios para Quem Não É PRO',
    description: 'Para ajudar a manter o GTORei grátis, o site passa a mostrar anúncios do Google para quem não é PRO, nas notícias e na área logada. A mesa de treino fica sem anúncio, e quem é PRO não vê nenhum. Anúncio personalizado só com a sua permissão, no aviso de privacidade (que aparece de novo para você escolher). As políticas de privacidade e de cookies foram atualizadas.',
  },
  {
    version: '1.38.0',
    date: '05/11/2026',
    type: 'feature',
    title: 'Onde Jogar: GGPoker e WPT Global',
    description: 'Para levar o treino para a mesa: links de cadastro nas salas parceiras do GTORei, a GGPoker e a WPT Global (com a oferta de boas-vindas para conta nova), no menu lateral, na página inicial e nas notícias. São links de indicação: o GTORei pode receber comissão, sem custo para você. Só para maiores de 18 anos.',
  },
  {
    version: '1.37.1',
    date: '04/11/2026',
    type: 'improvement',
    title: 'Obrigado a Quem Doou e Selo PRO',
    description: 'Um agradecimento a todos que doaram: são as doações que mantêm o GTORei no ar e grátis. Quem doou já está com o PRO liberado, e agora a conta PRO ganha um selo dourado ao lado do nome: no topo do menu, no ranking e no perfil. Doou e o PRO não apareceu? É só chamar no WhatsApp pelo botão do aviso.',
  },
  {
    version: '1.37.0',
    date: '04/11/2026',
    type: 'improvement',
    title: 'Respostas à Abertura por EV, Ante no All-in e Draws de Sequência',
    description: 'Três itens dos próximos passos. A resposta a uma abertura nos torneios (pagar, 3-bet ou 3-bet all-in) agora sai do mesmo cálculo de EV da abertura, com ante e dependendo de quem abriu: o big blind defende bem mais, como nos solvers de torneio (contra o CO com 100 BB, paga 67%, antes 30%), quem tem posição paga ou dá 3-bet, o small blind responde com 3-bet ou fold e, com stack curto, o 3-bet vira all-in. Na aba Tabelas dá para escolher quem abriu. O pagamento de all-in (até 20 BB) passou a contar o ante: o pote dá melhor preço e quem paga joga mais solto (o BB contra o all-in de 10 BB do SB paga 53%, antes 38%). E a análise do pós-flop reconhece direito os draws de sequência: open-ended e dupla gutshot com 8 outs, gutshot com 4 (antes todo draw valia 8), o ás como 1 na sequência baixa, a chance exata de completar e, quando você enfrenta aposta, se o draw tinha o preço para pagar. Mesa final, bounty e o vs 3-bet do torneio continuam no modelo anterior. Os pontos já registrados não foram alterados.',
  },
  {
    version: '1.36.0',
    date: '04/11/2026',
    type: 'feature',
    title: 'Insígnias de Indicação, Destaques no Perfil e Comunidade Mais Rápida',
    description: 'Quem indica amigos ganha uma insígnia ao lado do nome no ranking, na comunidade e no perfil; do nível 3 (Recrutador) em diante, as insígnias nobres, até a coroa do Embaixador. Agora dá para escolher até 3 conquistas para destacar no perfil, na tela de Conquistas. Chegaram as conquistas de liga, do Ouro ao Rei, e o Reinado, para quem termina 3 dias no top 2 do Rei. Sniper GTO, Perfeição Estendida e Solver Humano passam a contar só no modo Aleatório (veja o "i" ao lado delas). A Comunidade foi refeita e abre bem mais rápido. Na Análise, quem é PRO vê a precisão por sessão dos últimos 12 meses. No treino de range, o acerto no UTG+1 passa a render 1/3 do XP, por ser a posição com mais fold óbvio.',
  },
  {
    version: '1.35.0',
    date: '03/11/2026',
    type: 'improvement',
    title: 'Ligas: Novas Vagas de Subida e Rei Mais Disputado',
    description: 'As ligas foram ajustadas ao número de jogadores de cada elo. No Ouro e no Adamantio sobem os 5 primeiros do dia; no Rúnico e no Diamante, os 3 primeiros. No Rei agora só continuam os 2 primeiros do dia: quem terminar do 3º para baixo, ou não jogar, cai para o Diamante. Bronze e Prata seguem com 10 vagas de subida, e as posições de queda não mudaram.',
  },
  {
    version: '1.34.1',
    date: '02/11/2026',
    type: 'fix',
    title: 'Análise com IA: EV Perdido no Lugar do EV Acumulado',
    description: 'O relatório mostrava um "EV acumulado" positivo porque a IA às vezes contava o pote ganho como EV de jogada certa, e o total dela não batia com as mãos. Agora o número é o EV perdido: a soma do que cada decisão custou contra o GTO, com jogada certa valendo 0. O relatório também avisa quantas mãos ficaram sem comentário da IA.',
  },
  {
    version: '1.34.0',
    date: '01/11/2026',
    type: 'feature',
    title: 'Análise com IA: Torneio Inteiro, Treino e Histórico',
    description: 'A análise com IA agora continua nas próximas mãos do torneio, 30 por vez, e soma tudo num relatório só. Cada leak e recomendação ganhou o botão Treinar, que abre a mesa no spot, nas posições e stacks das suas mãos, e o botão Estudar, que abre o material do tema no novo Plano de Estudo. E as análises ficam guardadas no Histórico de Análises.',
  },
  {
    version: '1.33.0',
    date: '01/11/2026',
    type: 'improvement',
    title: 'Análise com IA Vira PRO',
    description: 'A análise de hand history com IA agora é recurso PRO: cada análise tem custo de IA, e assim o treino continua grátis para todo mundo. Dá para virar PRO apoiando o projeto ou indicando 15 amigos (7 dias de PRO). A página inicial também ganhou números atualizados e respostas novas nas perguntas frequentes, com o modo Cash.',
  },
  {
    version: '1.32.2',
    date: '01/11/2026',
    type: 'improvement',
    title: 'Cash: Tamanhos de Aposta',
    description: 'No cash (beta), as aberturas agora seguem o padrão do cash online com 100 BB: 2,5x do UTG ao CO, 2x do botão e 3x do SB, e as ranges foram recalculadas para esses tamanhos. Com o botão abrindo menor, o big blind defende mais.',
  },
  {
    version: '1.32.1',
    date: '31/10/2026',
    type: 'improvement',
    title: 'Cash: Blefe com Bloqueadores',
    description: 'As ranges de cash (beta) agora levam em conta as cartas que você bloqueia: o 3-bet ganhou os Ax suited baixos de blefe, que tiram AA e AK do outro lado. E com 100 BB o 3-bet dos blinds passou a ser sempre pequeno, nunca all-in.',
  },
  {
    version: '1.32.0',
    date: '31/10/2026',
    type: 'feature',
    title: 'Modo Cash (Beta)',
    description: 'Novo modo de treino: cash 6-max com 100 BB, sem ante e com rake. Treine abrir, responder à abertura (agora também pagando em posição, com o risco de squeeze de quem fala depois) e responder ao 3-bet com 4-bet pequeno. Está em beta: as ranges vão sendo refinadas com base nas suas mãos.',
  },
  {
    version: '1.31.1',
    date: '31/10/2026',
    type: 'improvement',
    title: 'Cash: Respostas ao 3-bet',
    description: 'As tabelas de cash (beta) ganharam o cenário vs 3-bet: você abriu, levou 3-bet e decide entre largar, pagar ou dar 4-bet pequeno, como se joga com 100 BB. Dá para escolher quem deu o 3-bet.',
  },
  {
    version: '1.31.0',
    date: '31/10/2026',
    type: 'improvement',
    title: 'Tabelas de Range com Cash',
    description: 'A aba Tabelas ganhou as ranges de cash 6-max com 100 BB (beta), sem ante e com rake. Agora dá para escolher quem abriu ou quem foi all-in, as posições em que o cenário não existe ficam desligadas, o resumo mostra quanto da range joga contando os combos de verdade e a tabela cabe inteira no celular.',
  },
  {
    version: '1.30.0',
    date: '31/10/2026',
    type: 'feature',
    title: 'Indique e Ganhe PRO e Notícias de Cara Nova',
    description: 'Agora indicar amigos dá PRO: com 15 indicados você ganha 7 dias de PRO, e com 100 o PRO fica para sempre. A página de notícias virou um portal, com a faixa dos últimos resultados no topo, a manchete do dia em destaque e as maiores premiações do mês ao lado.',
  },
  {
    version: '1.29.0',
    date: '28/10/2026',
    type: 'improvement',
    title: 'Tour com o Rei e Teste de Nível Novo',
    description: 'O tutorial que abria sozinho virou um tour: o Rei leva você por cada página do GTORei e explica o que tem lá. Ele fica no menu lateral nos primeiros dias da conta e depois em Configurações, para rever quando quiser. O teste de nível também ganhou o Rei, que dá as cartas, reage a cada mão e comemora o seu resultado.',
  },
  {
    version: '1.28.0',
    date: '26/10/2026',
    type: 'feature',
    title: 'Servidor no Discord',
    description: 'O GTORei agora tem servidor no Discord, para conversar sobre mãos, tirar dúvidas e acompanhar as novidades com a comunidade. Entre pelo convite: discord.gg/jrhjFbB5DX.',
  },
  {
    version: '1.27.2',
    date: '25/10/2026',
    type: 'fix',
    title: 'Importação do GGPoker e 888poker',
    description: 'Os históricos do GGPoker e do 888poker voltaram a ser lidos, inclusive com valores em milhar e arquivos grandes: a IA analisa até 30 mãos por vez, começando pelas que você jogou. A análise agora mostra em que spot você decidiu cada mão (open, vs open raise, vs 3-bet...), lido direto do arquivo, e não aponta mais leak de um spot que você nem jogou.',
  },
  {
    version: '1.27.1',
    date: '24/10/2026',
    type: 'improvement',
    title: 'Notícias com Imagem',
    description: 'Cada notícia agora tem imagem, na página, na lista e quando o link é compartilhado: uma foto com o crédito de quem fez ou a arte do GTORei com o título da notícia.',
  },
  {
    version: '1.27.0',
    date: '24/10/2026',
    type: 'feature',
    title: 'Notícias de Poker',
    description: 'Nova página de notícias, aberta a todos e com link na página inicial e no menu Comunidade: o que acontece no poker, resumido em português pelo GTORei, com o que importa para quem joga torneio e o link para a matéria original. As primeiras chegam nos próximos dias.',
  },
  {
    version: '1.26.1',
    date: '24/10/2026',
    type: 'improvement',
    title: 'Sons na Mesa e Range Inteira no Celular',
    description: 'A mesa ganhou som: cartas a cada mão nova, fichas quando entra aposta, a batida do check e as estrelas no fim da lição. O botão de alto-falante no topo do treino liga e desliga. E a janela "Range GTO Completo" agora cabe no celular: a última coluna e o quadro da sua mão não saem mais da tela, e o quadro do AA não abre mais sozinho por cima do título. Toque numa mão para ver as frequências dela.',
  },
  {
    version: '1.26.0',
    date: '24/10/2026',
    type: 'feature',
    title: 'Ranking por Ligas, Disputa Diária e Perfil Novo',
    description: 'O ranking agora é por ligas: Bronze, Prata, Ouro, Adamantio, Rúnico, Diamante e Rei. Todo dia você disputa com quem está no seu elo. No Bronze os 10 primeiros sobem; na Prata e no Ouro sobem 10 e cai quem termina do 20º para baixo; no Adamantio sobem 6 e cai do 15º para baixo; no Rúnico sobem 6 e cai do 10º; no Diamante sobem 3 e cai do 10º; no Rei fica quem termina no top 10. O ranking global do mês continua, com o elo de cada um. O perfil também foi refeito, com elo, progresso do nível e resultados.',
  },
  {
    version: '1.25.0',
    date: '24/10/2026',
    type: 'improvement',
    title: 'Simulado Sorteado e Aviso de Desafio',
    description: 'No simulado não se escolhe mais cenário, posição, stack nem mesa final: tudo é sorteado a cada mão, como numa mesa de verdade, e uma mão em quatro cai na mesa final. Quando a mão é de mesa final, a mesa ganha borda dourada e o aviso no feltro, no simulado e no treino livre. E quando você conclui um desafio jogando, um aviso pequeno aparece no topo por 3,5 segundos.',
  },
  {
    version: '1.24.3',
    date: '24/10/2026',
    type: 'fix',
    title: 'Cartas no Lugar no Celular',
    description: 'Em celular com tela mais baixa ou com a fonte do sistema maior, as suas cartas subiam por cima da barra de informações da mão e desciam sobre os botões de ação. Agora elas têm espaço próprio entre os dois.',
  },
  {
    version: '1.24.2',
    date: '24/10/2026',
    type: 'fix',
    title: 'Mesa Arrumada no Celular',
    description: 'No celular, as fichas apostadas ficavam em cima das cartas do vilão ou atrás do seu assento, e o botão do dealer sumia atrás do jogador. Agora cada aposta procura um lugar livre entre o assento e o pote, e no celular as fichas ficam em cima do valor, ocupando menos espaço.',
  },
  {
    version: '1.24.1',
    date: '23/10/2026',
    type: 'fix',
    title: 'All-in Aparece no Assento',
    description: 'Quando o vilão ia all-in, o assento dele continuava mostrando o stack de antes da aposta, como se ainda tivesse fichas atrás. Agora aparece "All-in" no lugar. E o anel dourado que marca a sua vez não cobre mais o tamanho do seu stack.',
  },
  {
    version: '1.24.0',
    date: '23/10/2026',
    type: 'feature',
    title: 'Simulado, Tela de Treino Nova e Menos XP no Open Raise',
    description: 'Modo novo: o Simulado. Você joga 10, 20 ou 30 mãos seguidas sem ver a resposta e, no fim, recebe a correção mão a mão e o XP pelos acertos ("Best" vale 15, "Correta" 10 e erro tira 5, com bônus de ×1,25 a partir de 80% de acerto e de ×1,5 a partir de 90%). O XP só vale a partir de 10 mãos e é calculado pelo servidor. A tela de começar o treino também mudou: atalhos para Simulado e Aleatório no topo, as mesas em cartões, e a configuração em blocos (formato, cenário, posição, stack) com o botão de jogar sempre à vista. O Open Raise, o cenário mais fácil de decorar, passou a dar metade do XP.',
  },
  {
    version: '1.23.1',
    date: '23/10/2026',
    type: 'fix',
    title: 'Fichas do Vilão Visíveis e Rei no Centro da Mesa',
    description: 'Quando o vilão sentava no topo da mesa, as cartas dele cobriam as fichas da aposta e o aviso da jogada ("Raise 2.5BB") saía da mesa, por cima da barra de progresso e da dificuldade. Agora as cartas ficam ao lado do assento, o aviso também, e a aposta aparece inteira. Nos assentos laterais de cima as fichas ganharam folga das cartas. O centro do feltro trocou a marca antiga pelo rei, só como enfeite: antes, um clique sem querer no meio da mesa levava para a página inicial e encerrava o treino.',
  },
  {
    version: '1.23.0',
    date: '23/10/2026',
    type: 'feature',
    title: 'Desafios da Semana e do Mês',
    description: 'Além dos três desafios do dia, agora há três desafios por semana (de segunda a domingo) e três por mês, os mesmos para todo mundo. Eles pedem volume de mãos, qualidade (acertos, jogadas "Best", precisão ou sequência) e constância (dias treinados ou desafios diários resgatados), e valem de 250 a 1.500 XP cada. O progresso anda sozinho enquanto você treina; resgate o XP na página Desafios. Cinco conquistas novas, entre elas Semana Perfeita e Mês Perfeito.',
  },
  {
    version: '1.22.0',
    date: '22/10/2026',
    type: 'feature',
    title: 'Dificuldade do Treino Agora Aparece na Tela',
    description: 'O treino sempre sorteou mais mãos difíceis (as da borda da range, onde a decisão é apertada) para quem tinha nível mais alto, mas a tela não dizia nada. Agora a dificuldade aparece no topo do treino — Fácil, Média, Difícil ou Elite — e você escolhe. No modo automático, que é o padrão, ela sobe quando você acerta 85% ou mais das últimas 20 mãos e desce com 60% ou menos, com um aviso explicando cada mudança. O XP ganho acompanha: de ×0,7 no Fácil a ×1,4 no Elite. A resposta certa de cada mão é a mesma em qualquer dificuldade.',
  },
  {
    version: '1.21.3',
    date: '22/10/2026',
    type: 'improvement',
    title: 'Navegar pelo Teclado e Ler Melhor',
    description: 'Os cartões de modo do treino, os cartões da página inicial, a matriz do Guia do Iniciante e a busca de jogadores agora abrem com Enter e Espaço. O primeiro Tab de cada página leva a "Pular para o conteúdo". Textos que ficavam claros demais sobre o fundo ganharam contraste.',
  },
  {
    version: '1.21.2',
    date: '22/10/2026',
    type: 'improvement',
    title: 'Políticas de Privacidade, Termos, Cookies e Reembolso',
    description: 'O GTORei ganhou páginas completas de Privacidade, Termos de Uso, Cookies e Reembolso, com o responsável e um e-mail de contato. O cadastro pede o aceite com uma caixa que você marca, e a conta pode ser excluída a qualquer momento em gtorei.com.br/excluir-conta. Na análise por IA, os apelidos dos adversários no hand history agora são trocados por "Vilão 1", "Vilão 2" antes do envio. O site continua sem cookies de rastreamento ou publicidade.',
  },
  {
    version: '1.21.1',
    date: '05/10/2026',
    type: 'fix',
    title: 'Mão Dividida Meio a Meio Não Vira Mais Fold por Sorteio',
    description: 'Cada mão da range tem uma ação principal: é ela que pinta a matriz, aparece como a jogada certa e decide a nota. Quando nenhuma ação passava de 50%, o GTORei usava três regras diferentes conforme a range, e numa mão meio a meio entre jogar e foldar o resultado dependia de qual delas valia ali. Com stacks fora da tabela — 11, 13, 22 BB, que aparecem quando o adversário tem menos fichas que você — era pior: no vs 3-bet do heads-up com 11 BB, o K7s, que continua em 56% das vezes, saía fold, enquanto o K6s, mais fraco, saía call. Agora a regra é uma só: fold é a ação principal quando passa de 50%, ou quando a jogada mais frequente não tem EV positivo. Nos stacks da tabela, as mudanças são só nas mãos exatamente meio a meio: elas passam a mostrar a jogada, e foldar nelas continua contando como jogada correta, só que deixa de ser a perfeita. Os pontos já registrados não foram alterados.',
  },
  {
    version: '1.21.0',
    date: '04/10/2026',
    type: 'feature',
    title: 'Guia do Iniciante Interativo',
    description: 'O guia do iniciante era um texto curto com uma lista que abria e fechava. Agora são seis passos para mexer: uma mão inteira rua por rua, com as cartas saindo na mesa; uma mesa de oito lugares em que cada posição mostra quando fala, o que ela significa e quanto abre com 100 BB; a matriz das 169 mãos iniciais, que troca de posição, destaca pares, mãos de mesmo naipe ou de naipes diferentes e diz de onde cada mão abre; um teste de cinco mãos; um glossário; e as perguntas mais comuns. As ranges da matriz e as respostas do teste são as mesmas que o GTORei calcula para o treino, conferidas por teste automático a cada mudança. Junto, a página inicial e todas as telas com a barra lateral ficaram mais leves no celular: pararam de travar por um instante logo depois de aparecer.',
  },
  {
    version: '1.20.0',
    date: '02/10/2026',
    type: 'improvement',
    title: 'Ranges de Abertura Recalculadas, com Ante',
    description: 'Um jogador comparou: com 100 BB, o UTG do GTORei abria 11% das mãos, e um solver de torneio abre perto de 16%. Ele estava certo. A abertura com stack fundo não vinha de cálculo: era um corte fixo por posição, sem ante, ajustado para 30 BB e que ainda apertava acima disso. Agora toda abertura — do UTG ao small blind, de 8 a 100 BB — sai de um cálculo de EV até o equilíbrio, o mesmo método do push/fold, com o ante do big blind e com a escolha entre foldar, abrir pequeno ou ir de all-in. Com 100 BB o UTG passou a abrir 15%, o cutoff 34% e o botão 48%. Até 20 BB, que antes só tinha all-in, a range mistura as duas jogadas, como na prática. O cálculo tem limites, e eles ficam registrados: o jogo depois do flop não é resolvido, entra como estimativa de quanto cada mão aproveita da própria equity; e entre 20 e 35 BB o cutoff e o botão saem um pouco mais apertados do que num solver completo. As respostas a uma abertura (pagar e 3-bet), o vs 3-bet, a mesa final e o bounty continuam como estavam e são os próximos da fila. Os pontos já registrados não foram alterados.',
  },
  {
    version: '1.19.2',
    date: '02/10/2026',
    type: 'fix',
    title: 'No vs 3-Bet, Mãos Fortes Foldavam e Mais Fracas Pagavam',
    description: 'No vs 3-bet do CO com 25bb, a range mandava ir de all-in com AQs, pagar com 99, ATs e AJo — e foldar TT, AJs e AQo, que ficam entre as duas na escala de força. O buraco estava na transição do all-in: as últimas mãos dessa faixa misturam all-in com a ação seguinte, e quando não havia raise na range a mistura ia direto para fold, pulando o call. O vs 3-bet é o único cenário só com all-in e call, então acontecia em todos os modos, posições e stacks, sempre com duas ou três mãos (na mesa final, AKo e AQs). Agora essas mãos misturam all-in com call, e a escala ficou contínua: nenhuma mão folda acima de uma que continua. Os pontos já registrados não foram alterados.',
  },
  {
    version: '1.19.1',
    date: '29/09/2026',
    type: 'improvement',
    title: 'Atualizações Viraram Linha do Tempo',
    description: 'A página de atualizações mostrava o texto inteiro de cada versão, e com 48 versões virou uma parede. Agora é uma linha do tempo com o título de cada uma, agrupada por mês, com a cor do ponto dizendo se foi novidade, melhoria ou correção.',
  },
  {
    version: '1.19.0',
    date: '28/09/2026',
    type: 'fix',
    title: 'O Adversário Estava Invisível na Metade das Jogadas',
    description: 'Um relato dizia que o adversário parecia sempre fazer a mesma coisa que você. Medindo 400 mãos, o motivo apareceu: quando ele pagava ou dava check, a carta seguinte virava no mesmo instante e a jogada dele era apagada antes de chegar à tela. Só sobravam visíveis as jogadas que exigiam resposta — aposta, aumento e desistência. Em números: 45% das suas apostas e 61% dos seus checks não mostravam reação nenhuma, e o resumo da mão também vinha com a linha do adversário vazia no flop e no turn. Agora a mão para, mostra o que ele fez e só então vira a carta. Nos mesmos 400 testes, a fatia invisível caiu de 45% e 61% para zero. Junto vieram quatro coisas: as fichas dele ficam na frente dele e você vê a varredura até o pote (o pote também parou de contar o valor antes das fichas saírem da mesa); as cartas dele abrem no fim de toda mão, mesmo quando ele desiste antes do showdown; quando desiste, as cartas são jogadas na mesa; e ele passou a errar de propósito em 15% das decisões, sempre para uma jogada plausível — paga o que devia passar, passa o que devia pagar, blefa onde devia controlar o pote. Sua nota não muda por causa disso: ela vem da range, não do que o adversário fez. Também foi corrigida a conta de quem está em posição no pós-flop: ela usava a ordem do pré-flop, então quem estava no small ou no big blind era tratado como se falasse por último, quando na verdade fala primeiro — e blefava com a frequência errada.',
  },
  {
    version: '1.18.2',
    date: '24/09/2026',
    type: 'improvement',
    title: 'Ranking Refeito por Fora',
    description: 'O pódio do Top 3 estava com os degraus trocados: o segundo lugar ficava com o bloco mais alto que o do campeão, e os três degraus nem apoiavam no mesmo chão — cada um terminava numa altura, o que fazia o pódio parecer quebrado. Agora o campeão tem o degrau mais alto, no centro, e os três se apoiam na mesma linha. Cada colocação ganhou sua cor de medalha de verdade (ouro, prata e bronze), com o ícone junto do avatar e o emblema de rank ao lado do nome. Na lista, cada linha virou uma grade fixa: no celular o nome corta em vez de empurrar o XP para a terceira linha, como acontecia. Os três primeiros ganharam uma faixa colorida na lateral, os números de XP saíram com ponto de milhar e a setinha que aparecia em toda linha — e não indicava nada — saiu. O seletor de mês, que ocupava um cartão inteiro sozinho, subiu para o lado do título. O cartão "Como funciona a pontuação?" tinha só o título e um ícone, parecendo um cartão vazio: agora mostra a tabela de pontos à vista, e o texto longo continua no ícone de informação. Enquanto o ranking carrega, aparecem linhas cinzas no lugar de "Carregando...".',
  },
  {
    version: '1.18.1',
    date: '24/09/2026',
    type: 'fix',
    title: 'A Simulação Mandava Passar Ases no HU e no Three Hand',
    description: 'Um relato de que o gráfico de range não mostrava nada na Simulação levou a um problema muito maior. A tabela que diz quanto cada posição abre, paga e vai de all-in tinha a Simulação escrita só para o 8-max: nos modos HU e Three Hand ela simplesmente não existia. A busca voltava vazia, e vazio ali significa 0% raise, 0% call, 0% all-in — ou seja, 100% fold para as 169 mãos. O efeito era este: no HU e no Three Hand, passar AA valia +15 pontos e jogar AA valia -8. O mesmo para AKs, QQ e qualquer outra mão. Só quem desistia era premiado, e quem jogava certo perdia pontos e precisão. Eram 45 combinações de modo, posição e stack — todos os stacks do HU no BB e do Three Hand no SB e no BB. E era também a razão de o gráfico "não aparecer": ele abria, mas com as 169 casas cinzas de fold, sem nada para ler. Agora a Simulação herda o vs Open Raise em todos os modos, que é o mesmo spot pré-flop: alguém abriu e você responde. Os pontos já registrados não foram alterados. Também nesta correção: a janela do range abria com dois X de fechar colados, um deles sobrando.',
  },
  {
    version: '1.18.0',
    date: '24/09/2026',
    type: 'feature',
    title: 'Aleatório Começa na Hora (e Bounty Entra para os Apoiadores)',
    description: 'O modo Aleatório fazia o contrário do que promete: mandava você configurar cenário, posição e fichas antes de começar. Agora um clique senta na mesa direto, e a cada mão tudo é sorteado de novo — o modo, o cenário, a posição, o stack e, quando cai Simulação, até o pote multiway. Em 24 mãos seguidas de teste saíram os quatro modos, seis posições e onze tamanhos de stack diferentes. Junto veio uma correção que ninguém via mas quebrava a mesa: o sorteio combinava cenário e modo de forma independente, e uma hora saía "vs 3-bet no heads-up" — uma situação que não existe, porque o herói precisaria de alguém antes e alguém depois, e no 1x1 não há os dois. Quando saía, a mão nascia sem posição. Agora combinação impossível não é sorteada. O Modo Bounty e o Aleatório passaram a ser dos apoiadores, junto com a Simulação e o Multiway. O treino de ranges continua inteiro e de graça: os quatro cenários pré-flop, todas as posições e stacks, nos modos Treino de Range, HU e Three Hand.',
  },
  {
    version: '1.17.0',
    date: '23/09/2026',
    type: 'feature',
    title: 'Simulação Multiway: Jogue Contra Dois',
    description: 'A Simulação ganhou a opção de pote multiway. Um terceiro jogador paga a abertura e vai ao flop com você e o adversário principal — ele pode desistir no meio do caminho e pode ganhar a mão no showdown, onde as cartas dele viram junto com as dos outros. É o treino que ensina a coisa mais difícil do pote de três: mão boa contra um vira mão fraca contra dois, e blefe que passa num passa pouco no outro. A opção aparece só na Simulação, que é o único cenário que joga o pós-flop, e só em mesas com três lugares ou mais. Como o resto da Simulação, é para apoiadores. Uma ressalva honesta sobre o que ele faz: o terceiro jogador paga ou desiste a cada rua, mas não abre aposta nem aumenta — quem conduz a aposta continua sendo o adversário principal.',
  },
  {
    version: '1.16.1',
    date: '23/09/2026',
    type: 'improvement',
    title: 'Simulação Agora é para Apoiadores',
    description: 'A Simulação — jogar a mão até o river, com flop, turn e river — passou a ser dos apoiadores, junto com o Multiway. O treino de ranges continua inteiro e de graça: open raise, vs open raise, vs 3-bet e vs open shove, em todas as posições e stacks, nos quatro modos de mesa. Quem apoia libera os dois cenários na hora; o cadeado na tela leva direto para a página de apoio.',
  },
  {
    version: '1.16.0',
    date: '23/09/2026',
    type: 'feature',
    title: 'Multiway, Modo Aleatório e Botões Refeitos',
    description: 'O treino Multiway saiu da manutenção e está liberado para quem apoia o projeto: pote aberto por alguém e pago por mais um, com você decidindo contra dois adversários. Entrou também o modo Aleatório, que sorteia entre Treino de Range, HU, Three Hand e Bounty a cada mão — e ajusta sozinho o cenário e a posição quando os que você escolheu não existem no modo que saiu. Os botões de ação ficaram como os das salas: mais largos, nome grande e o valor logo abaixo, com a régua de tamanho da aposta virando um seletor colado na barra. E uma correção que veio de um relato: no pós-flop sem ninguém ter apostado, a barra oferecia Fold — jogar a mão fora de graça, uma jogada que nunca é certa. Agora são três botões, Check, Bet e All-in. No mesmo caminho foi corrigido o sorteio do Multiway, que às vezes montava um pote heads-up achando que era multiway.',
  },
  {
    version: '1.15.3',
    date: '23/09/2026',
    type: 'improvement',
    title: 'ID da Mão Agora Serve para Consultar',
    description: 'O código de 18 caracteres que aparece no resultado da mão era sorteado no seu navegador e não ia para lugar nenhum: quem relatava um problema mandava o código e não havia como achar a mão. Agora ele é guardado junto com o resultado, com o contexto que faltava para reconstruir o spot — modo de jogo, adversário e stack efetivo. O código é apagado 7 dias depois; a mão, os pontos e o XP continuam, porque apagar a linha zeraria seu histórico e sua posição no ranking.',
  },
  {
    version: '1.15.2',
    date: '22/09/2026',
    type: 'fix',
    title: 'Gráfico de Range Discordava da Nota da Mão',
    description: 'A tela dizia "Jogada GTO: Fold", você abria o gráfico de range na mesma mão e via Call — e ficava com a impressão de ter perdido pontos por uma jogada certa. A nota estava certa; quem mentia era o gráfico. Ele refazia a conta do zero e esquecia quatro coisas que a nota levava em conta: o modo de jogo (mostrava sempre 8-max, mesmo no heads-up), o bounty, o stack efetivo (usava o seu, não o menor entre você e o adversário) e, ao pagar um all-in, a posição de quem tinha dado o all-in — pagar o UTG é muito diferente de pagar o botão, e ele fazia a média de todos. Medindo: 3,5% das mãos mudavam de ação por causa da posição do all-in, 10,2% por causa do stack, 6,2% no bounty e 15,7% no heads-up. Agora o gráfico recebe a mesma range que deu a nota, sem refazer conta nenhuma, e os dois não têm mais como divergir. A revisão de mãos favoritas também passou a guardar o modo, o bounty e o adversário da mão, em vez de redesenhar tudo como se fosse 8-max.',
  },
  {
    version: '1.15.1',
    date: '22/09/2026',
    type: 'fix',
    title: 'Animações da Página Inicial Piscando',
    description: 'Ao rolar a página inicial, cada bloco aparecia, sumia e voltava. O motivo: ele só era escondido no instante em que já estava na tela — medi um card de recursos inteiro, com 262 pixels visíveis, sumindo depois de já ter sido desenhado. Agora quem ainda está abaixo da dobra já entra escondido, e nada que você esteja lendo é tocado: se a animação não carregar, a página continua inteira. Os cards também entram em fila, de cima para baixo e da esquerda para a direita, em vez de a linha de baixo gastar a entrada fora da tela. A transição de 150 milissegundos do hover dos cards, que arrastava cada quadro da animação, agora fica desligada enquanto o bloco entra e volta no fim. E a página não para mais de animar no meio: análise por IA, comunidade, perguntas e transparência também entram quando chega a vez delas.',
  },
  {
    version: '1.15.0',
    date: '22/09/2026',
    type: 'improvement',
    title: 'Mesa com Movimento, Barra Lateral em Seções e Ícones Novos',
    description: 'A mesa ganhou movimento: as fichas apostadas entram empurradas do lugar do jogador, o pote conta em vez de saltar de um número para outro, as apostas são varridas para o meio na virada da rua e cada carta comunitária cai na hora em que sai. A barra lateral foi dividida em quatro seções — Treino, Análise, Comunidade e Mais — cada uma com seta para abrir e fechar, e o que você fecha continua fechado na próxima página. Os quatro modos de treino trocaram a arte antiga por um desenho da mesa real de cada modo, com o seu lugar sempre embaixo. E cada uma das 28 conquistas ganhou um ícone próprio no lugar do emoji: dois deles eram repetidos, e emoji muda de cara conforme o aparelho.',
  },
  {
    version: '1.14.0',
    date: '22/09/2026',
    type: 'improvement',
    title: 'Página Inicial com Animações de Entrada',
    description: 'O topo da página inicial entra escalonado assim que a tela desenha, as seções sobem conforme você rola e os números da plataforma contam a partir do zero. A biblioteca de animação fica num arquivo separado, só é baixada na página inicial e nem chega a ser carregada por quem configurou menos movimento no sistema. Nada do conteúdo depende dela para aparecer: se o script falhar, a página continua completa e legível.',
  },
  {
    version: '1.13.1',
    date: '22/09/2026',
    type: 'fix',
    title: 'Tutorial Inicial Travado no Primeiro Acesso',
    description: 'Quem entrava pela primeira vez encontrava o tutorial de boas-vindas com os botões sem responder. O pop-up de novidades abria atrás dele e, por ser um modal, desligava o clique no resto da página — inclusive no tutorial, que estava por cima e continuava visível. Agora o pop-up não aparece para quem ainda está no tutorial, e o tutorial e o teste de nível mantêm o clique próprio mesmo com outro modal aberto. Também foi atualizado o banner do topo, com as novidades da semana e um atalho para apoiar o projeto.',
  },
  {
    version: '1.13.0',
    date: '21/09/2026',
    type: 'improvement',
    title: 'Mesa Virtual e Botões de Ação Refeitos',
    description: 'Agora você senta sempre embaixo, no centro, e a mesa gira em volta — antes o seu assento mudava de lugar a cada mão. Os assentos passaram a ser calculados na elipse, o que corrigiu jogadores sobrepostos no 8-max e a mesa meio vazia no heads-up e no 3-handed. Os botões de ação ganharam atalhos de teclado (F, C, R, B, A), mostram quanto custa cada jogada em BB e tiveram o contraste corrigido.',
  },
  {
    version: '1.12.1',
    date: '21/09/2026',
    type: 'improvement',
    title: 'Site Mais Rápido, Bloco de Perguntas e Correções de Segurança',
    description: 'A página inicial passou a mostrar uma range de verdade calculada pelo solver, números conferidos no banco e um bloco de perguntas frequentes. Imagens pesadas foram reduzidas: 1,5 MB a menos em toda página logada e favicon de 93 KB para 1,4 KB. Também foram corrigidos o escape do CSV exportado no admin, o limite de caracteres na comunidade e vulnerabilidades das dependências.',
  },
  {
    version: '1.12.0',
    date: '21/09/2026',
    type: 'feature',
    title: 'Ranges de Push/Fold Calculadas por EV',
    description: 'As ranges de stack curto (8bb a 20bb) deixaram de ser copiadas de tabela: agora são calculadas aqui, a partir de uma matriz de equity 169x169 gerada por simulação de Monte Carlo, com iteração de melhor-resposta amortecida até o equilíbrio. Os resultados batem com as tabelas de Nash publicadas. A ordem de força das mãos também passou a vir da equity, corrigindo casos como Q8s aparecendo à frente de 66.',
  },
  {
    version: '1.11.0',
    date: '20/09/2026',
    type: 'improvement',
    title: 'Dashboard de Análise Redesenhado',
    description: 'A página de análise ganhou gráfico de precisão ao longo do tempo com a média do mês como referência, quebra por cenário e um card de "onde focar agora" que aponta a posição e o cenário em que você mais perde EV.',
  },
  {
    version: '1.10.3',
    date: '20/09/2026',
    type: 'fix',
    title: 'Contraste, Tema e Acessibilidade',
    description: 'Corrigido o contraste do texto sobre o dourado no tema claro, que reprovava no WCAG AA. O tema salvo passa a ser aplicado antes da página desenhar, acabando com a piscada de escuro para claro. As animações agora respeitam a preferência de movimento reduzido do sistema, e o idioma é detectado pelo navegador em vez de por consulta a serviço externo.',
  },
  {
    version: '1.10.2',
    date: '23/06/2026',
    type: 'improvement',
    title: 'Landing Page Reestruturada — Privacidade e Termos',
    description: 'Removida a seção "Acesso rápido" da landing page. Adicionada nova seção final de "Privacidade, Dados e Termos" com informações sobre LGPD, cookies, marketing, remarketing e consentimento ao se registrar.',
  },
  {
    version: '1.10.1',
    date: '23/06/2026',
    type: 'improvement',
    title: 'Banner Rotativo Atualizado',
    description: 'O banner rotativo do topo agora exibe as últimas novidades da plataforma (Análise com IA, novo Ranking GTO Rei, ranges atualizadas) e links diretos para apoiar o projeto e seguir no Instagram.',
  },
  {
    version: '1.10.0',
    date: '23/06/2026',
    type: 'feature',
    title: 'Análise com IA, Base GTO Aprimorada e Pop-up de Novidades',
    description: 'Nova seção "Analisar com IA" no menu lateral: importe seu hand history (PokerStars, GGPoker, ACR, PartyPoker, 888Poker, Winamax) e receba análise completa mão por mão considerando ICM, bubble factor, EV e recomendações GTO. Base de ranges GTO V2 adicionada (8-Max, HU, Three-Hand, Bounty) com interpolação por stack. Novo pop-up de novidades é exibido uma vez quando há atualizações.',
  },
  {
    version: '1.9.0',
    date: '18/06/2026',
    type: 'feature',
    title: 'Novo Rank "GTO Rei" e Novas Conquistas',
    description: 'Adicionado o rank supremo "GTO Rei" (250.000 XP) com efeito de LED dourado/azul pulsante. O rank "Lenda" foi atualizado para 100.000 XP com efeito leve de fogo pulsante. Adicionadas 10 novas conquistas mais desafiadoras: GTO Rei, Inabalável (streak 100), Sobrenatural (streak 200), Profissional/Veterano/Ironman (2.5k/5k/10k mãos), Perfeição Estendida, Sniper GTO, Solver Humano, 25 Best e 50 Best.',
  },
  {
    version: '1.8.1',
    date: '12/06/2026',
    type: 'improvement',
    title: 'Filtro de Ranking por Mês',
    description: 'O seletor de mês no Ranking agora inicia a partir de Fevereiro de 2026, alinhado ao início do período de competição da plataforma.',
  },
  {
    version: '1.8.0',
    date: '01/06/2026',
    type: 'feature',
    title: 'Teste de Nível Inicial',
    description: 'Após o onboarding, novos jogadores fazem um teste rápido de 10 mãos para definir seu nível inicial (Iniciante, Amador ou Intermediário). As mãos já são contabilizadas no Ranking.',
  },
  {
    version: '1.7.4',
    date: '01/06/2026',
    type: 'fix',
    title: 'Painel de Ações Reativo (Tabelas)',
    description: 'Corrigido bug em que o painel de "Ações" não atualizava ao clicar em mãos diferentes na matriz. Agora exibe o breakdown da mão selecionada (ou do range completo quando nenhuma mão está selecionada).',
  },
  {
    version: '1.7.3',
    date: '01/06/2026',
    type: 'improvement',
    title: 'Experiência Mobile Aprimorada',
    description: 'Cartas retangulares sem borda para visual mais limpo, jogadores reduzidos automaticamente no modo 8-max em telas pequenas, slider de raise com alvo maior para toque, e painel de informações da mão mais compacto.',
  },
  {
    version: '1.7.2',
    date: '01/06/2026',
    type: 'improvement',
    title: 'Banner de Avisos Fechável',
    description: 'O banner rotativo do topo agora pode ser fechado pelo botão "X". A preferência é mantida durante a sessão atual.',
  },
  {
    version: '1.7.1',
    date: '15/03/2026',
    type: 'feature',
    title: 'Tabelas Estilo GTO Wizard',
    description: 'Nova visualização de ranges com matriz 13x13 estilo GTO Wizard, suporte a estratégias mistas (gradientes), modo Cash 6-max como padrão, e link de afiliado GGPoker no menu lateral.',
  },
  {
    version: '1.7.0',
    date: '06/03/2026',
    type: 'feature',
    title: 'Stacks Dinâmicos Realistas',
    description: 'Oponentes agora recebem stacks variados e realistas baseados no modo de jogo e posição. O stack efetivo (menor entre herói e vilão) é usado para calcular os ranges GTO automaticamente, criando cenários mais desafiadores e próximos de mesas reais.',
  },

  {
    version: '1.6.1',
    date: '02/03/2026',
    type: 'feature',
    title: 'Filtro de Combos Bloqueados',
    description: 'Na simulação, a matriz agora filtra automaticamente combos impossíveis baseado nas cartas do herói e board. Mãos totalmente bloqueadas ficam esmaecidas e parcialmente bloqueadas mostram a quantidade de combos disponíveis.',
  },
  {
    version: '1.6.0',
    date: '02/03/2026',
    type: 'feature',
    title: 'Simulação Avançada em Tabelas',
    description: 'Novo modo Simulação com seletor de cartas do herói e board, análise de textura automática (monotone, two-tone, rainbow, conectividade, pareamento, draws) e detalhamento de sizing por raise.',
  },
  {
    version: '1.5.0',
    date: '11/02/2026',
    type: 'feature',
    title: 'Sistema de Conquistas',
    description: 'Novo sistema de conquistas com 18 achievements baseados em nível, sequência de acertos, volume de mãos e precisão. Notificações ao desbloquear e página dedicada no menu.',
  },
  {
    version: '1.4.1',
    date: '11/02/2026',
    type: 'improvement',
    title: 'Corte Progressivo de XP por Nível',
    description: 'Jogadores de níveis mais altos agora ganham menos XP: Intermediário -10%, Avançado -30%, Expert -50%, Mestre/Lenda -75%. Torna o ranking mais competitivo e justo.',
  },
  {
    version: '1.4.0',
    date: '11/02/2026',
    type: 'feature',
    title: 'Ícone de Nível no Ranking',
    description: 'O ranking agora exibe o ícone de ficha correspondente ao nível de cada jogador ao lado do nome, facilitando a identificação visual.',
  },
  {
    version: '1.3.2',
    date: '10/02/2026',
    type: 'improvement',
    title: 'Ranges Shorthanded (HU e Three Hand)',
    description: 'Mãos Ax suited e offsuit agora são corretamente avaliadas como jogáveis nos modos HU e Three Hand. Validação de cenários por posição aprimorada.',
  },
  {
    version: '1.3.1',
    date: '07/02/2026',
    type: 'fix',
    title: 'Correção do Modo Mesa Final',
    description: 'O modo Mesa Final agora aplica penalidades ICM reais: ranges mais tight, posições iniciais mais conservadoras e mãos especulativas perdem valor. Afeta Treinar e Tabelas.',
  },
  {
    version: '1.3.0',
    date: '07/02/2026',
    type: 'feature',
    title: 'Níveis com Imagens de Fichas',
    description: 'Os níveis de XP (Iniciante a Lenda) agora exibem imagens personalizadas de fichas de poker no lugar dos indicadores coloridos.',
  },
  {
    version: '1.2.4',
    date: '07/02/2026',
    type: 'improvement',
    title: 'Validação de Posições por Cenário',
    description: 'Posições impossíveis são bloqueadas automaticamente: UTG em "Vs Open Raise" e "Vs Open Shove", BB em "Vs 3-bet". O sistema remove seleções inválidas ao trocar de modo.',
  },
  {
    version: '1.2.3',
    date: '07/02/2026',
    type: 'feature',
    title: 'Menu Lateral: Aulas e Apoie',
    description: 'Nova aba "Aulas" (em breve) e link "Apoie" adicionados ao menu lateral. Banner de aulas gratuitas de poker GTO nos avisos.',
  },
  {
    version: '1.2.1',
    date: '05/02/2026',
    type: 'improvement',
    title: 'Melhorias de Interface',
    description: 'Menu lateral simplificado, sistema de avatares personalizados e possibilidade de favoritar mãos durante o treino.',
  },
  {
    version: '1.2.0',
    date: '04/02/2026',
    type: 'feature',
    title: 'Página de Acessibilidade',
    description: 'Nova seção dedicada à acessibilidade e apoio a projetos inclusivos como Aces Inclusivos.',
  },
  {
    version: '1.1.5',
    date: '03/02/2026',
    type: 'feature',
    title: 'Configurações de Perfil',
    description: 'Agora você pode alterar seu nickname e personalizar seu perfil através do menu de configurações.',
  },
  {
    version: '1.1.4',
    date: '02/02/2026',
    type: 'feature',
    title: 'Temas Light/Dark',
    description: 'Adicionada opção para alternar entre tema claro, escuro ou seguir as configurações do sistema.',
  },
  {
    version: '1.1.3',
    date: '01/02/2026',
    type: 'improvement',
    title: 'Cenários Aleatórios',
    description: 'Possibilidade de treinar com cenário, posição e stack aleatórios para maior diversidade.',
  },
  {
    version: '1.1.2',
    date: '31/01/2026',
    type: 'improvement',
    title: 'Visualizador de Range Completo',
    description: 'Após cada mão, agora você pode ver a matriz 13x13 completa do range GTO.',
  },
  {
    version: '1.1.1',
    date: '30/01/2026',
    type: 'fix',
    title: 'Proteção contra Farm de Pontos',
    description: 'Mãos já jogadas na sessão não podem mais ser rejogadas para ganhar pontos.',
  },
  {
    version: '1.1.0',
    date: '29/01/2026',
    type: 'feature',
    title: 'Sistema de Feedback Aprimorado',
    description: 'Novo sistema de feedback com categorias: Best, Correct, Inaccuracy, Mistake e Blunder.',
  },
  {
    version: '1.0.0',
    date: '28/01/2026',
    type: 'feature',
    title: 'Lançamento do GTORei',
    description: 'Versão inicial com treino de decisões pré-flop baseado em GTO para múltiplos cenários.',
  },
];

const typeConfig = {
  feature: {
    label: 'Novidade',
    icon: Sparkles,
    color: 'bg-primary/20 text-primary',
    ponto: 'bg-primary',
    borda: 'border-primary/40',
  },
  improvement: {
    label: 'Melhoria',
    icon: Wrench,
    color: 'bg-secondary/20 text-secondary',
    ponto: 'bg-secondary',
    borda: 'border-secondary/40',
  },
  fix: {
    label: 'Correção',
    icon: Bug,
    color: 'bg-muted text-muted-foreground',
    ponto: 'bg-muted-foreground',
    borda: 'border-border',
  },
};

const MESES = [
  'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
  'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro',
];

/** "28/09/2026" → "setembro de 2026". Agrupar por mês dá o ritmo que as
 *  descrições davam antes: sem elas, uma lista corrida perde a noção de tempo. */
function mesDe(data: string): string {
  const [, mes, ano] = data.split('/');
  const nome = MESES[Number(mes) - 1] ?? '';
  return `${nome} de ${ano}`;
}

function agruparPorMes(notas: UpdateNote[]): { mes: string; itens: UpdateNote[] }[] {
  const grupos: { mes: string; itens: UpdateNote[] }[] = [];
  for (const nota of notas) {
    const mes = mesDe(nota.date);
    const ultimo = grupos[grupos.length - 1];
    if (ultimo && ultimo.mes === mes) ultimo.itens.push(nota);
    else grupos.push({ mes, itens: [nota] });
  }
  return grupos;
}

export default function UpdatesPage() {
  return (
    <MainLayout>
      <SEO
        title="Atualizações e Changelog — GTORei"
        description="Acompanhe as últimas novidades, melhorias e correções da plataforma GTORei, organizadas por versão."
        path="/atualizacoes"
      />
      <div className="p-4 sm:p-6 lg:p-8 max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-heading-md sm:text-heading-lg text-foreground flex items-center gap-3">
              <Bell className="h-8 w-8 text-primary" />
              Atualizações
            </h1>
            <p className="text-body-sm text-muted-foreground mt-1">
              {UPDATES.length} versões publicadas · a última em {UPDATES[0]?.date}
            </p>
          </div>
          <Badge
            variant="outline"
            className="w-fit border-primary/40 bg-primary/10 font-mono text-primary"
          >
            v{UPDATES[0]?.version}
          </Badge>
        </div>

        {/* Upcoming */}
        <Card className="mb-6 border-primary/30 bg-primary/5">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/20 text-primary">
                <Rocket className="h-4 w-4" />
              </div>
              <CardTitle className="text-heading-xs">Próximos Passos</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {UPCOMING.map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-body-sm text-muted-foreground">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Linha do tempo. Sem as descrições, cartão por item ficava vazio e
            alto demais; a lista corrida vira uma trilha só. */}
        <div className="space-y-8">
          {agruparPorMes(UPDATES).map(({ mes, itens }) => (
            <section key={mes}>
              <h2 className="mb-3 text-body-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                {mes}
              </h2>

              {/* O trilho é a borda esquerda; cada nó se apoia nela */}
              <ol className="relative space-y-1 border-l border-border pl-6">
                {itens.map((update) => {
                  const config = typeConfig[update.type];
                  const Icon = config.icon;

                  return (
                    <li
                      key={update.version}
                      className="group relative rounded-lg px-3 py-3 transition-colors hover:bg-muted/40"
                    >
                      {/* Nó sobre o trilho: -1.5rem do padding, menos meio ponto */}
                      <span
                        className={cn(
                          'absolute -left-[1.9rem] top-[1.45rem] h-2.5 w-2.5 rounded-full ring-4 ring-background',
                          config.ponto,
                        )}
                      />

                      <div className="flex items-start justify-between gap-3">
                        <div className="flex min-w-0 items-start gap-3">
                          <span className={cn('mt-0.5 shrink-0 rounded-md p-1.5', config.color)}>
                            <Icon className="h-3.5 w-3.5" />
                          </span>
                          <div className="min-w-0">
                            <p className="font-medium leading-snug">{update.title}</p>
                            <p className="mt-1 flex items-center gap-2 text-body-xs text-muted-foreground">
                              <span className="font-mono tabular-nums">v{update.version}</span>
                              <span className="h-1 w-1 rounded-full bg-border" />
                              <span className="tabular-nums">{update.date}</span>
                            </p>
                          </div>
                        </div>

                        <Badge
                          variant="outline"
                          className={cn('hidden shrink-0 sm:inline-flex', config.borda, config.color)}
                        >
                          {config.label}
                        </Badge>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </section>
          ))}
        </div>
        <BlocoDeAnuncio />
      </div>
    </MainLayout>
  );
}

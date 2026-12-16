import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Heart, Instagram, ChevronLeft, ChevronRight, X, Smartphone, Trophy, MessageCircle, LayoutGrid, Crown } from 'lucide-react';
import { EloBadge } from '@/components/app/EloBadge';
import { useAuth } from '@/contexts/AuthContext';
import { introPendente } from '@/lib/testeDeNivel';
import { tourAtivo } from '@/lib/tour';
import { TESTE_ANDROID_ABERTO } from '@/data/appAndroid';
import { ehApp } from '@/lib/nativo/plataforma';
import { cn } from '@/lib/utils';
import { marcarPopupNestaVisita, PAGINAS_SEM_POPUP } from '@/lib/avisoDoDiscord';
import { useSupporter } from '@/hooks/useSupporter';
import { marcarAgradecimentoVisto, whatsappSemPro } from '@/lib/agradecimento';

const STORAGE_KEY = 'gtorei_last_update_seen';
// 1.43.0: reabre para todo mundo ver a meta do app batida (primeiro slide)
const CURRENT_VERSION = '1.43.0';
const INSTAGRAM_URL = 'https://www.instagram.com/gtorei/';
const DONATE_URL = '/apoiar';

type Slide = {
  icon: React.ReactNode;
  iconBg: string;
  title: string;
  titleClass?: string;
  description: string;
  badge?: { label: string; className: string };
  cta?: React.ReactNode;
};

export function UpdatesPopup() {
  const { user } = useAuth();
  const { isSupporter } = useSupporter();
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const marcarVersaoVista = () => {
    try {
      localStorage.setItem(STORAGE_KEY, CURRENT_VERSION);
    } catch {
      // sem storage o popup volta na próxima visita, mas não quebra nada
    }
  };

  useEffect(() => {
    // Só para quem está logado e fora das páginas públicas de conteúdo
    if (!user) return;
    if (PAGINAS_SEM_POPUP.includes(location.pathname)) return;

    // Conta nova com o teste de nível por fazer não vê este pop-up. Dois
    // motivos: "as melhorias chegaram" não diz nada a quem chegou agora, e
    // este é um modal do Radix — ao abrir, ele marca o body com
    // pointer-events: none e congela o teste de nível, que é overlay comum.
    // Marcar a versão como vista evita que ele pule na cara do usuário no
    // instante em que o teste termina.
    if (introPendente()) {
      marcarVersaoVista();
      return;
    }
    // No meio do tour, fica para a próxima visita
    if (tourAtivo()) return;

    let seen: string | null = null;
    try {
      seen = localStorage.getItem(STORAGE_KEY);
    } catch {
      return;
    }
    if (seen === CURRENT_VERSION) return;

    // pequeno delay para não competir com a renderização inicial. Marca a
    // visita para o aviso do Discord não abrir logo depois deste
    const t = setTimeout(() => {
      marcarPopupNestaVisita();
      // O agradecimento vai como slide aqui: o pop-up próprio não repete depois
      if (!ehApp()) marcarAgradecimentoVisto(user.id);
      setOpen(true);
    }, 800);
    return () => clearTimeout(t);
  }, [user, location.pathname]);

  const close = () => {
    marcarVersaoVista();
    setOpen(false);
  };

  // Fecha antes de navegar: com <a href> o app recarregava inteiro
  const irPara = (rota: string) => {
    close();
    navigate(rota);
  };

  const slides: Slide[] = [
    // Meta de doações do app batida (02/12/2026). Só no site: no app não se
    // pede Pix (regra do Google Play), e quem está no app já tem o app
    ...(!ehApp()
      ? [
          {
            icon: <img src="/mascote/rei-trofeu.webp" alt="" className="h-24 w-auto" />,
            iconBg: 'bg-primary/15',
            title: 'Meta batida: o app vem aí!',
            titleClass: 'text-primary',
            description:
              'Graças a quem doou, chegamos a 100% da meta. O app do GTORei está a caminho do Google Play: em breve abrimos o teste, e todo jogador que entrar vai jogar com o PRO liberado por 30 dias. Quer ajudar a manter o GTORei grátis e crescendo? As doações continuam fazendo a diferença.',
            badge: { label: 'EM BREVE', className: 'bg-feedback-best text-background' },
            cta: (
              <div className="mt-4 w-full flex justify-center">
                <Button onClick={() => irPara(DONATE_URL)}>
                  <Heart className="h-4 w-4 mr-2" />
                  Continuar doando
                </Button>
              </div>
            ),
          },
        ]
      : []),
    // Modo MTT (23/11/2026): só PRO e apoiador. Quem não é vê o convite para virar PRO
    {
      icon: <LayoutGrid className="h-10 w-10" />,
      iconBg: 'bg-primary/20 text-primary',
      title: 'Novo: modo MTT, várias mesas',
      titleClass: 'text-primary',
      description: isSupporter
        ? 'Abra 2, 4, 8 ou 16 mesas ao mesmo tempo e treine no ritmo de um grind de torneios, com relógio por decisão. A mesa que espera há mais tempo fica destacada, e os pontos e o XP são os do treino. Liberado para você, que é PRO.'
        : 'Abra 2, 4, 8 ou 16 mesas ao mesmo tempo e treine no ritmo de um grind de torneios, com relógio por decisão. A mesa que espera há mais tempo fica destacada, e os pontos e o XP são os do treino. Exclusivo para quem é PRO ou apoiador.',
      badge: { label: 'PRO', className: 'bg-primary text-primary-foreground' },
      cta: (
        <div className="mt-4 w-full flex justify-center">
          {isSupporter ? (
            <Button onClick={() => irPara('/mtt')}>
              <LayoutGrid className="h-4 w-4 mr-2" />
              Abrir as mesas
            </Button>
          ) : (
            <Button onClick={() => irPara(ehApp() ? '/pro' : DONATE_URL)}>
              <Crown className="h-4 w-4 mr-2" />
              {ehApp() ? 'Seja PRO' : 'Apoiar e liberar o PRO'}
            </Button>
          )}
        </div>
      ),
    },
    // Agradecimento às doações (só no site: no app o PRO é a compra do Google Play)
    ...(!ehApp()
      ? [
          {
            icon: <Heart className="h-10 w-10 fill-current" />,
            iconBg: 'bg-destructive/20 text-destructive',
            title: 'Obrigado a quem doou!',
            titleClass: 'text-primary',
            description: isSupporter
              ? 'São as doações que mantêm o GTORei no ar e grátis para todo mundo. O seu PRO já está liberado. Bom treino!'
              : 'São as doações que mantêm o GTORei no ar e grátis para todo mundo. Quem doou já está com o PRO liberado na conta. Doou e o PRO não apareceu? Fale comigo no WhatsApp que eu libero.',
            cta: isSupporter ? undefined : (
              <div className="mt-4 w-full flex justify-center">
                <Button asChild className="bg-[#0F7A36] text-white hover:bg-[#0B6029]">
                  <a href={whatsappSemPro()} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Falar no WhatsApp
                  </a>
                </Button>
              </div>
            ),
          },
        ]
      : []),
    // Dentro do app o convite não faz sentido: quem vê já instalou
    ...(TESTE_ANDROID_ABERTO && !ehApp()
      ? [
          {
            icon: <Smartphone className="h-10 w-10" />,
            iconBg: 'bg-primary/20 text-primary',
            title: 'O GTORei tem app para Android',
            titleClass: 'text-primary',
            description:
              'O app está em teste no Google Play e você pode baixar agora, com a mesma conta do site. Para o Google liberar o app para todo mundo, precisamos de testadores que fiquem inscritos por 14 dias seguidos. São três passos e leva dois minutos.',
            badge: { label: 'NOVO', className: 'bg-feedback-best text-background' },
            cta: (
              <div className="mt-4 w-full flex justify-center">
                <Button onClick={() => irPara('/baixar-app')}>
                  <Smartphone className="h-4 w-4 mr-2" />
                  Quero baixar o app
                </Button>
              </div>
            ),
          },
        ]
      : []),
    {
      // Três brasões da escada no lugar do ícone
      icon: (
        <span className="flex items-end gap-1" aria-hidden="true">
          <EloBadge elo={1} tamanho={34} />
          <EloBadge elo={4} tamanho={42} />
          <EloBadge elo={7} tamanho={52} />
        </span>
      ),
      iconBg: 'bg-primary/15',
      title: 'Ranking novo: ligas por elo',
      titleClass: 'text-primary',
      description:
        'Bronze, Prata, Ouro, Adamantio, Rúnico, Diamante e Rei. Todo dia você disputa com quem está no seu elo: os primeiros sobem e os últimos caem (no Bronze ninguém cai). O XP do dia é o de sempre, das mãos, do simulado e do duelo. O ranking global do mês continua, agora com o elo de cada um.',
      badge: { label: 'NOVO', className: 'bg-feedback-best text-background' },
      cta: (
        <div className="mt-4 w-full flex justify-center">
          <Button onClick={() => irPara('/ranking')}>
            <Trophy className="h-4 w-4 mr-2" />
            Ver minha liga
          </Button>
        </div>
      ),
    },
    {
      icon: <Heart className="h-10 w-10" />,
      iconBg: 'bg-destructive/20 text-destructive',
      title: 'Apoie o GTORei',
      titleClass: 'text-primary',
      description:
        'O treino do GTORei é grátis e feito com muito carinho. Se você usa e gosta, considere apoiar o projeto e seguir no Instagram para novidades.',
      cta: (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4 w-full">
          <Button
            className="bg-feedback-best text-background hover:bg-feedback-best/90"
            onClick={() => irPara(DONATE_URL)}
          >
            Apoiar o Projeto ☕
          </Button>
          <Button asChild variant="outline">
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              <Instagram className="h-4 w-4 mr-2" />
              Seguir no Instagram
            </a>
          </Button>
        </div>
      ),
    },
  ];

  const next = () => setIndex((i) => (i + 1) % slides.length);
  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (dx > 50) prev();
    else if (dx < -50) next();
    touchStartX.current = null;
  };

  const slide = slides[index];

  return (
    <Dialog open={open} onOpenChange={(o) => (!o ? close() : setOpen(true))}>
      <DialogContent
        className="max-w-lg p-0 overflow-hidden gap-0"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <button
          aria-label="Fechar"
          onClick={close}
          className="absolute top-3 right-3 z-10 p-1.5 rounded-full bg-background/80 hover:bg-background text-foreground"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="px-6 sm:px-8 pt-10 pb-6 text-center min-h-[340px] flex flex-col items-center justify-center">
          <div className={cn('p-4 rounded-2xl mb-4 inline-flex', slide.iconBg)}>{slide.icon}</div>

          {slide.badge && (
            <Badge className={cn('mb-3', slide.badge.className)}>{slide.badge.label}</Badge>
          )}

          {/* DialogTitle é exigido pelo Radix para leitores de tela */}
          <DialogTitle className={cn('text-heading-sm sm:text-heading-md mb-2', slide.titleClass ?? 'text-foreground')}>
            {slide.title}
          </DialogTitle>
          <p className="text-body-sm text-muted-foreground max-w-md">{slide.description}</p>

          {slide.cta}
        </div>

        <button
          onClick={prev}
          aria-label="Anterior"
          className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-background/60 hover:bg-background"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          onClick={next}
          aria-label="Próximo"
          className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-background/60 hover:bg-background"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        <div className="flex justify-center gap-2 pb-5">
          {slides.map((_, i) => (
            <button
              key={i}
              aria-label={`Ir para slide ${i + 1}`}
              onClick={() => setIndex(i)}
              className={cn(
                'h-2 rounded-full transition-all',
                i === index ? 'w-6 bg-primary' : 'w-2 bg-muted-foreground/40'
              )}
            />
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}

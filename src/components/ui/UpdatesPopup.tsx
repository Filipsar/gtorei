import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Heart, ChevronLeft, ChevronRight, X, Smartphone } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { introPendente } from '@/lib/testeDeNivel';
import { tourAtivo } from '@/lib/tour';
import { LINK_TESTE_URL, TESTE_ANDROID_ABERTO } from '@/data/appAndroid';
import { cn } from '@/lib/utils';
import { marcarPopupNestaVisita, PAGINAS_SEM_POPUP } from '@/lib/avisoDoDiscord';

const STORAGE_KEY = 'gtorei_last_update_seen';
// 1.44.0: reabre para todo mundo ver o convite do app no Google Play
const CURRENT_VERSION = '1.44.0';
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

  // Só dois slides desde 22/12/2026: o convite do app e a doação. Este pop-up é
  // só do site (o app usa o AppShell), então o convite sempre faz sentido aqui.
  const slides: Slide[] = [
    ...(TESTE_ANDROID_ABERTO
      ? [
          {
            icon: <img src="/mascote/rei-acenando.webp" alt="" width={80} height={96} className="h-24 w-auto" />,
            iconBg: 'bg-primary/15',
            title: 'O app do GTORei chegou!',
            titleClass: 'text-primary',
            description:
              'O app para Android está aberto para teste no Google Play. Entre com a conta Google do seu celular, toque em "Tornar-se testador" e instale. Quem abrir o app com a conta do GTORei ganha 30 dias de PRO. Fique no teste por 14 dias: é o que falta para o Google liberar o app para todo mundo.',
            badge: { label: 'ANDROID', className: 'bg-feedback-best text-background' },
            cta: (
              <div className="mt-4 flex w-full flex-col items-center gap-2">
                <Button asChild className="bg-[#0F7A36] text-white hover:bg-[#0B6029]">
                  <a href={LINK_TESTE_URL} target="_blank" rel="noopener noreferrer" onClick={marcarVersaoVista}>
                    <Smartphone className="h-4 w-4 mr-2" />
                    Entrar no teste e baixar
                  </a>
                </Button>
                <button type="button" onClick={() => irPara('/baixar-app')} className="text-xs text-muted-foreground underline underline-offset-2 hover:text-foreground">
                  Ver o passo a passo
                </button>
              </div>
            ),
          },
        ]
      : []),
    {
      icon: <img src="/mascote/rei-trofeu.webp" alt="" width={80} height={96} className="h-24 w-auto" />,
      iconBg: 'bg-primary/15',
      title: 'Meta batida. Obrigado a quem doou!',
      titleClass: 'text-primary',
      description:
        'Foram as doações que colocaram o app do GTORei no Google Play. O treino continua grátis, e é a ajuda de quem joga que mantém tudo no ar. Quer continuar apoiando?',
      cta: (
        <div className="mt-4 w-full flex justify-center">
          <Button onClick={() => irPara(DONATE_URL)}>
            <Heart className="h-4 w-4 mr-2" />
            Continuar doando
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

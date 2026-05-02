import { useEffect, useState } from "react";
import { X, Shield, Clock, Flame, ChevronRight } from "lucide-react";
import renanExit from "@/assets/renan-exit.png";

const CHECKOUT_URL = "https://go.perfectpay.com.br/PPU38CQBC7U";
const STORAGE_KEY = "exit_popup_shown_v1";

const ExitPopup = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem(STORAGE_KEY)) return;

    let armed = false;
    const armTimer = window.setTimeout(() => {
      armed = true;
    }, 5000);

    const trigger = () => {
      if (!armed) return;
      if (sessionStorage.getItem(STORAGE_KEY)) return;
      sessionStorage.setItem(STORAGE_KEY, "1");
      setOpen(true);
    };

    const onMouseOut = (e: MouseEvent) => {
      if (e.clientY <= 0 && !e.relatedTarget) trigger();
    };

    // mobile / tablet fallback: trigger on back-navigation intent or after long scroll-up
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y < lastY - 400 && y < 200) trigger();
      lastY = y;
    };

    const onPopState = () => trigger();
    window.history.pushState({ exitGuard: true }, "");

    document.addEventListener("mouseout", onMouseOut);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("popstate", onPopState);

    return () => {
      window.clearTimeout(armTimer);
      document.removeEventListener("mouseout", onMouseOut);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("popstate", onPopState);
    };
  }, []);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="exit-popup-title"
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in"
      onClick={() => setOpen(false)}
    >
      <div
        className="relative w-full max-w-xl bg-card rounded-3xl shadow-card overflow-hidden border-2 border-primary/30 animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Fechar"
          onClick={() => setOpen(false)}
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-card/90 hover:bg-card border border-border flex items-center justify-center text-foreground/70 hover:text-foreground transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Top banner */}
        <div className="bg-destructive text-destructive-foreground text-center py-2 px-4 text-xs sm:text-sm font-black uppercase tracking-wide flex items-center justify-center gap-2">
          <Flame className="w-4 h-4 text-accent" /> Espere! Antes de sair…
        </div>

        <div className="grid sm:grid-cols-[180px_1fr] gap-0">
          {/* Doctor image */}
          <div className="relative bg-gradient-to-br from-pink-soft to-primary/10 flex items-end justify-center pt-4 sm:pt-6">
            <img
              src={renanExit}
              alt="Dr. Renan pedindo um minuto"
              width={640}
              height={768}
              loading="lazy"
              decoding="async"
              className="w-32 sm:w-full max-w-[180px] h-auto object-contain object-bottom drop-shadow-xl"
            />
          </div>

          {/* Offer */}
          <div className="p-5 sm:p-6 text-center sm:text-left">
            <h2 id="exit-popup-title" className="text-xl sm:text-2xl font-black leading-tight tracking-tight mb-2">
              Não vá embora <span className="text-pink">de mãos vazias</span>!
            </h2>
            <p className="text-sm text-muted-foreground mb-4">
              Garanta agora o <strong className="text-foreground">Desafio Jejum 5 em 7</strong> com o preço promocional antes que o lote feche.
            </p>

            <div className="bg-gradient-soft rounded-2xl p-3 sm:p-4 border border-primary/15 mb-4">
              <p className="text-xs text-muted-foreground">
                De <span className="line-through">R$ 137,00</span> por
              </p>
              <div className="flex items-baseline justify-center sm:justify-start gap-1.5">
                <span className="text-base sm:text-lg font-bold text-primary">12x</span>
                <span className="text-3xl sm:text-4xl font-black text-success leading-none">R$4,92</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                ou <strong className="text-foreground">R$ 47,90 à vista</strong>
              </p>
            </div>

            <a
              href={CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center gap-2 w-full text-base sm:text-lg py-4 px-5 font-extrabold uppercase rounded-2xl bg-gradient-cta text-accent-foreground shadow-cta animate-pulse-cta hover:scale-[1.02] transition-transform tracking-tight"
            >
              QUERO APROVEITAR AGORA
              <ChevronRight className="w-5 h-5 shrink-0" />
            </a>

            <div className="flex items-center justify-center sm:justify-start gap-3 mt-3 text-[11px] text-muted-foreground">
              <span className="inline-flex items-center gap-1"><Shield className="w-3.5 h-3.5" /> 7 dias garantia</span>
              <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> Acesso imediato</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExitPopup;

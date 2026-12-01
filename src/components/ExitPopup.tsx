import { useEffect, useState } from "react";
import { X, Shield, Clock, Flame, ChevronRight } from "lucide-react";
import renanExit from "@/assets/renan-exit.png";\nimport { trackMetaEvent } from "@/lib/metaPixel";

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
          <Flame className="w-4 h-4 text-accent" /> Espera 1 minuto antes de sair…
        </div>

        <div className="grid sm:grid-cols-[180px_1fr] gap-0">
          {/* Doctor image */}
          <div className="relative bg-gradient-to-br from-pink-soft to-primary/10 flex items-end justify-center pt-4 sm:pt-6">
            <img
              src={renanExit}
              alt="Dr. Victor pedindo um minuto"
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
              Sua chance de <span className="text-pink">eliminar até 5kg em 7 dias</span> ainda está aberta
            </h2>
            <p className="text-sm text-muted-foreground mb-4">
              Garanta o <strong className="text-foreground">Desafio Jejum 5 em 7</strong> pelo preço do <strong className="text-foreground">1º lote</strong> — sem dieta maluca, sem academia e sem passar fome.
            </p>

            <div className="bg-gradient-soft rounded-2xl p-3 sm:p-4 border border-primary/15 mb-4">
              <p className="text-xs text-muted-foreground">
                De <span className="line-through">R$ 197,00</span> por
              </p>
              <div className="flex items-baseline justify-center sm:justify-start gap-1.5">
                <span className="text-base sm:text-lg font-bold text-primary">12x</span>
                <span className="text-3xl sm:text-4xl font-black text-success leading-none">R$5,58</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                ou <strong className="text-foreground">R$ 67,00 à vista</strong>
              </p>
              <p className="text-[11px] font-bold text-primary mt-1.5">
                ⚡ Menos de R$ 0,18 por dia em 2026
              </p>
            </div>

            {/* Garantia em destaque */}
            <div className="flex items-center gap-3 bg-success/10 border-2 border-success/30 rounded-2xl p-3 mb-4 text-left">
              <div className="w-10 h-10 rounded-full bg-success/15 flex items-center justify-center shrink-0">
                <Shield className="w-5 h-5 text-success" strokeWidth={2.4} />
              </div>
              <div>
                <p className="text-sm font-black text-foreground leading-tight">Garantia incondicional de 7 dias</p>
                <p className="text-[11px] text-muted-foreground leading-snug">Não gostou? Devolvemos 100% do seu dinheiro. Sem perguntas.</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                trackMetaEvent("ClickPurchaseCTA", { placement: "exit_popup", currency: "BRL", value: 67 }, true);
                setOpen(false);
                document.getElementById("purchase")?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="inline-flex items-center justify-center gap-2 w-full text-base sm:text-lg py-4 px-5 font-extrabold uppercase rounded-2xl bg-gradient-cta text-accent-foreground shadow-cta animate-pulse-cta hover:scale-[1.02] transition-transform tracking-tight"
            >
              QUERO ACESSAR AGORA
              <ChevronRight className="w-5 h-5 shrink-0" />
            </button>

            <div className="flex items-center justify-center sm:justify-start gap-3 mt-3 text-[11px] text-muted-foreground">
              <span className="inline-flex items-center gap-1">✅ Acesso imediato</span>
              <span className="inline-flex items-center gap-1">🔒 Pagamento seguro</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExitPopup;

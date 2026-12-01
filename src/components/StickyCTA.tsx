import { useEffect, useState } from "react";
import { ChevronRight, Flame } from "lucide-react";\nimport { trackMetaEvent } from "@/lib/metaPixel";

const StickyCTA = () => {
  const [show, setShow] = useState(false);
  const [spots, setSpots] = useState(37);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const t = setInterval(() => {
      setSpots((s) => (s > 9 ? s - 1 : 37));
    }, 22000);
    return () => clearInterval(t);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 px-3 pb-3 pt-2 bg-gradient-to-t from-background via-background/95 to-background/0 pointer-events-none">
      <div className="max-w-md mx-auto pointer-events-auto">
        <div className="bg-card border-2 border-primary/30 rounded-2xl shadow-card p-2.5 flex items-center gap-2.5 animate-fade-in">
          <div className="hidden xs:flex flex-col leading-tight shrink-0 pl-1">
            <span className="text-[10px] text-muted-foreground line-through">R$197</span>
            <span className="text-base font-black text-success leading-none">R$67,00</span>
            <span className="text-[9px] font-bold text-pink inline-flex items-center gap-0.5">
              <Flame className="w-2.5 h-2.5" /> {spots} vagas
            </span>
          </div>
          <button
            type="button"
            onClick={() => { trackMetaEvent("ClickPurchaseCTA", { placement: "sticky", currency: "BRL", value: 67 }, true); document.getElementById("purchase")?.scrollIntoView({ behavior: "smooth", block: "start" }); }}
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-3 px-3 font-extrabold uppercase rounded-xl bg-gradient-cta text-accent-foreground shadow-cta animate-pulse-cta text-sm tracking-tight"
          >
            Quero entrar agora
            <ChevronRight className="w-4 h-4 shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default StickyCTA;
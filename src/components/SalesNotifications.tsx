import { useEffect, useState } from "react";
import { ShoppingBag, Check } from "lucide-react";

const SALES = [
  { name: "Mariana S.", city: "São Paulo/SP", time: "agora mesmo" },
  { name: "Patrícia L.", city: "Rio de Janeiro/RJ", time: "há 1 min" },
  { name: "Renata B.", city: "Belo Horizonte/MG", time: "há 2 min" },
  { name: "Juliana A.", city: "Porto Alegre/RS", time: "há 3 min" },
  { name: "Fernanda C.", city: "Salvador/BA", time: "há 4 min" },
  { name: "Camila R.", city: "Fortaleza/CE", time: "há 5 min" },
  { name: "Aline M.", city: "Curitiba/PR", time: "há 6 min" },
  { name: "Bruna T.", city: "Recife/PE", time: "agora mesmo" },
];

const SalesNotifications = () => {
  const [idx, setIdx] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let mounted = true;
    const cycle = () => {
      if (!mounted) return;
      setOpen(true);
      setTimeout(() => mounted && setOpen(false), 5000);
      setTimeout(() => {
        if (!mounted) return;
        setIdx((i) => (i + 1) % SALES.length);
      }, 5500);
    };
    const first = setTimeout(cycle, 8000);
    const t = setInterval(cycle, 14000);
    return () => {
      mounted = false;
      clearTimeout(first);
      clearInterval(t);
    };
  }, []);

  const s = SALES[idx];

  return (
    <div
      className={`fixed left-3 bottom-24 sm:bottom-6 z-30 transition-all duration-500 ${
        open ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"
      }`}
      role="status"
      aria-live="polite"
    >
      <div className="bg-card border border-border rounded-2xl shadow-card px-3 py-2.5 flex items-center gap-2.5 max-w-[280px]">
        <div className="w-9 h-9 rounded-full bg-success/15 text-success flex items-center justify-center shrink-0">
          <ShoppingBag className="w-4 h-4" />
        </div>
        <div className="min-w-0">
          <p className="text-[12px] font-bold leading-tight truncate">
            {s.name} <span className="text-muted-foreground font-normal">— {s.city}</span>
          </p>
          <p className="text-[11px] text-muted-foreground leading-tight inline-flex items-center gap-1">
            <Check className="w-3 h-3 text-success" /> Garantiu o desafio · {s.time}
          </p>
        </div>
      </div>
    </div>
  );
};

export default SalesNotifications;
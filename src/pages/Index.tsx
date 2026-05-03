import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Check, X, Zap, Shield, Clock, Star, Flame, Gift, AlertTriangle,
  TrendingDown, Heart, Users, Award, ChevronRight, Stethoscope, BadgeCheck,
  Quote, MapPin, ThumbsUp, MessageCircle, Instagram,
  Battery, Ban, TrendingUp, Utensils, Headphones, ClipboardList
} from "lucide-react";
import heroImg from "@/assets/hero-transformation.jpg";
import productImg from "@/assets/product-mockup.jpg";
import renanHero from "@/assets/renan-hero.webp";
import renanPerfil from "@/assets/renan-perfil.webp";
import beforeAfter1 from "@/assets/before-after-1.jpg";
import beforeAfter2 from "@/assets/before-after-2.jpg";
import beforeAfter3 from "@/assets/before-after-3.jpg";
import ExitPopup from "@/components/ExitPopup";
import StickyCTA from "@/components/StickyCTA";
import { useABTest, trackABConversion } from "@/hooks/useABTest";

const HERO_AB_TEST_ID = "hero_card_v1";

const CHECKOUT_URL = "https://go.perfectpay.com.br/PPU38CQBC7U";

const CTAButton = ({ children, large = false, onClick }: { children: React.ReactNode; large?: boolean; onClick?: () => void }) => (
  <a
    href={CHECKOUT_URL}
    target="_blank"
    rel="noopener noreferrer"
    onClick={onClick}
    className={`inline-flex items-center justify-center gap-2 w-full ${
      large ? "text-lg sm:text-2xl py-5 sm:py-6 px-6" : "text-base sm:text-xl py-4 px-6"
    } font-extrabold uppercase rounded-2xl bg-gradient-cta text-accent-foreground shadow-cta animate-pulse-cta hover:scale-[1.02] transition-transform tracking-tight`}
  >
    {children}
    <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
  </a>
);

const Countdown = () => {
  const [time, setTime] = useState({ h: 0, m: 14, s: 59 });
  useEffect(() => {
    const t = setInterval(() => {
      setTime((p) => {
        let { h, m, s } = p;
        if (s > 0) s--;
        else if (m > 0) { m--; s = 59; }
        else if (h > 0) { h--; m = 59; s = 59; }
        else { h = 0; m = 14; s = 59; }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(t);
  }, []);
  const pad = (n: number) => n.toString().padStart(2, "0");
  return (
    <div className="flex items-center gap-2 sm:gap-3 justify-center">
      {[
        { v: time.h, l: "HORAS" },
        { v: time.m, l: "MIN" },
        { v: time.s, l: "SEG" },
      ].map((b, i) => (
        <div key={i} className="flex flex-col items-center">
          <div className="bg-primary text-primary-foreground rounded-lg px-3 py-2 sm:px-4 sm:py-3 font-black text-xl sm:text-3xl tabular-nums min-w-[56px] sm:min-w-[72px] text-center">
            {pad(b.v)}
          </div>
          <span className="text-[10px] sm:text-xs font-bold text-muted-foreground mt-1">{b.l}</span>
        </div>
      ))}
    </div>
  );
};

const Index = () => {
  const heroVariant = useABTest(HERO_AB_TEST_ID);
  return (
    <div className="min-h-screen bg-background text-foreground">
      <ExitPopup />
      <StickyCTA />
      {/* Top fixed banner */}
      <div className="sticky top-0 z-50 bg-gradient-banner text-primary-foreground py-2 px-3 overflow-hidden">
        <div className="max-w-5xl mx-auto flex items-center justify-center gap-2 sm:gap-3 flex-wrap text-center">
          <Flame className="w-4 h-4 text-accent shrink-0" />
          <span className="text-[11px] sm:text-sm font-semibold">Hoje por apenas</span>
          <span className="text-xs sm:text-sm line-through opacity-70">R$167</span>
          <span className="bg-accent text-accent-foreground font-black rounded-md px-2 py-0.5 text-sm sm:text-base shadow-sm">
            R$ 37,90
          </span>
          <span className="hidden sm:inline text-xs opacity-90">ou 12x R$ 3,16</span>
        </div>
      </div>

      {/* HERO */}
      <header className="bg-background pt-4 sm:pt-6 pb-10 px-4">
        <div className="max-w-5xl mx-auto">
          {/* Lote progress bar */}
          <div className="mb-5">
            <div className="text-center mb-2">
              <span className="text-xs sm:text-sm font-black tracking-widest text-foreground/80">
                PRIMEIRO LOTE
              </span>
            </div>
            <div className="relative h-8 sm:h-9 bg-muted rounded-full overflow-hidden border border-border shadow-inner">
              <div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-pink-deep via-pink to-pink-glow flex items-center justify-between px-3 sm:px-4 animate-fade-in"
                style={{ width: "92%" }}
              >
                <span className="text-[10px] sm:text-xs font-black text-white tracking-wider">
                  1º LOTE
                </span>
                <span className="text-[10px] sm:text-xs font-black text-white tracking-wider">
                  92% VENDIDO
                </span>
              </div>
            </div>
          </div>

          {/* Hero card — gradient pink → purple with doctor */}
          <div className="relative rounded-3xl overflow-hidden shadow-card bg-gradient-to-br from-pink via-pink-deep to-primary animate-fade-in">
            <div className="absolute -top-20 -left-20 w-72 h-72 bg-pink-glow/30 rounded-full blur-3xl" aria-hidden />
            <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-primary-glow/30 rounded-full blur-3xl" aria-hidden />

            <div className="relative grid md:grid-cols-2 gap-4 items-stretch min-h-[460px] md:min-h-[560px]">
              {/* Text */}
              <div className="p-6 sm:p-10 pb-4 md:pb-10 text-white flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur text-white px-3 py-1 rounded-full text-[10px] sm:text-xs font-black mb-3 border border-white/20">
                  <Zap className="w-3.5 h-3.5 text-accent" /> MÉTODO EXCLUSIVO
                </div>
                <h2 className="text-xl sm:text-3xl lg:text-4xl font-black text-white leading-tight mb-4 tracking-tight">
                  Desafio do Jejum <span className="text-accent">5 em 7</span>
                </h2>
                <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-black leading-[1.1] tracking-tight mb-4">
                  Por menos de <span className="text-accent">7 reais no mês</span> você pode <span className="text-accent">eliminar até 5 kg em 7 dias</span>, sem passar fome ou sentir fraqueza.
                </h1>
                <p className="text-sm sm:text-base text-white/90 mb-6 max-w-md">
                  Emagrecer rápido não é sobre sacrifício… é sobre <strong className="text-white">ativar o poder natural do seu metabolismo</strong> sem sentir fome ou fazer exercícios.
                </p>

                {/* Oferta irrecusável — A/B test */}
                <div
                  data-ab-test={HERO_AB_TEST_ID}
                  data-ab-variant={heroVariant}
                  className="bg-white/95 text-foreground rounded-2xl p-4 sm:p-5 mb-4 shadow-card border-2 border-accent animate-scale-in"
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1 bg-destructive text-destructive-foreground text-[10px] sm:text-xs font-black px-2 py-1 rounded-full uppercase tracking-wide">
                      <Flame className="w-3 h-3" /> Lote 0 · 92% vendido
                    </span>
                    {heroVariant === "A" ? (
                      <span className="bg-success/15 text-success text-[10px] sm:text-xs font-black px-2 py-1 rounded-full">
                        -96% OFF
                      </span>
                    ) : (
                      <span className="bg-pink-soft text-pink-deep text-[10px] sm:text-xs font-black px-2 py-1 rounded-full">
                        🍔 Menos que um delivery
                      </span>
                    )}
                  </div>
                  {/* Ancoragem em camadas */}
                  <div className="bg-muted/60 rounded-xl p-2.5 mb-3 space-y-1 text-[11px] sm:text-xs">
                    <div className="flex items-center justify-between text-muted-foreground">
                      <span>Consulta com nutrólogo</span>
                      <span className="line-through">R$ 450</span>
                    </div>
                    <div className="flex items-center justify-between text-muted-foreground">
                      <span>Cardápio personalizado</span>
                      <span className="line-through">R$ 197</span>
                    </div>
                    <div className="flex items-center justify-between text-muted-foreground">
                      <span>Bônus + suporte vitalício</span>
                      <span className="line-through">R$ 297</span>
                    </div>
                    <div className="flex items-center justify-between font-bold text-foreground border-t border-border pt-1 mt-1">
                      <span>Valor real:</span>
                      <span className="line-through decoration-2 decoration-destructive">R$ 944</span>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mb-1">Hoje você leva tudo por apenas:</p>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-base font-bold text-primary">12x</span>
                    <span className="text-4xl sm:text-5xl font-black text-success leading-none">R$ 3,16</span>
                  </div>
                  {heroVariant === "A" ? (
                    <p className="text-xs sm:text-sm text-muted-foreground mb-3">
                      ou <strong className="text-foreground">R$ 37,90 à vista</strong> — você economiza <strong className="text-success">R$ 906</strong>
                    </p>
                  ) : (
                    <p className="text-xs sm:text-sm text-muted-foreground mb-3">
                      ou <strong className="text-foreground">R$ 37,90 à vista</strong> — menos que um delivery 🍔
                    </p>
                  )}
                  <ul className="space-y-1.5 mb-4 text-[12px] sm:text-sm">
                    {[
                      "Acesso vitalício no celular",
                      "Cardápio pronto + bônus exclusivos",
                      "Garantia blindada de 7 dias",
                    ].map((t, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-success shrink-0" strokeWidth={3} />
                        <span className="text-foreground/90">{t}</span>
                      </li>
                    ))}
                  </ul>
                  <CTAButton large onClick={() => trackABConversion(HERO_AB_TEST_ID, "hero_cta")}>
                    QUERO ELIMINAR 5KG EM 7 DIAS
                  </CTAButton>
                  <p className="text-[10px] sm:text-[11px] text-center text-muted-foreground mt-2">
                    ✅ Acesso imediato • 🔒 Pagamento seguro • 💸 Risco zero
                  </p>
                </div>
              </div>

              {/* Doctor image */}
              <div className="relative md:h-full flex items-end justify-center md:justify-end overflow-hidden">
                <img
                  src={renanHero}
                  alt="Dr. Renan Botelho — especialista em emagrecimento feminino"
                  width={720}
                  height={720}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="relative w-full max-w-xs sm:max-w-sm md:max-w-full md:h-full md:w-full object-contain object-bottom drop-shadow-2xl animate-scale-in"
                />
                <div className="absolute top-4 right-4 inline-flex items-center gap-1.5 bg-white text-pink-deep px-3 py-1 rounded-full text-[10px] sm:text-xs font-black shadow-lg">
                  <Stethoscope className="w-3.5 h-3.5" /> DR. RENAN BOTELHO
                </div>
              </div>
            </div>
          </div>

          {/* Social proof */}
          <div className="grid grid-cols-3 gap-3 sm:gap-6 mt-8 max-w-2xl mx-auto">
            {[
              { icon: Users, n: "300mil+", l: "Mulheres com resultado" },
              { icon: TrendingDown, n: "210mil kg", l: "Eliminados" },
              { icon: Star, n: "4.9/5", l: "Avaliação média" },
            ].map((s, i) => (
              <div key={i} className="bg-card rounded-xl p-3 sm:p-4 shadow-soft border border-pink/15 text-center">
                <s.icon className="w-5 h-5 sm:w-6 sm:h-6 text-pink mx-auto mb-1" />
                <div className="font-black text-sm sm:text-xl">{s.n}</div>
                <div className="text-[10px] sm:text-xs text-muted-foreground leading-tight">{s.l}</div>
              </div>
            ))}
          </div>

          {/* Mini value section — por que vale R$37,90 */}
          <div className="mt-6 max-w-2xl mx-auto bg-card rounded-2xl border-2 border-pink/20 shadow-soft p-4 sm:p-5 animate-fade-in">
            <div className="flex items-center justify-between gap-3 mb-3">
              <div>
                <p className="text-[10px] sm:text-xs font-black text-pink uppercase tracking-wider">Simples assim</p>
                <p className="text-sm sm:text-base font-black leading-tight">
                  Você recebe tudo por <span className="text-success">R$ 37,90</span>
                  <span className="text-muted-foreground line-through font-semibold ml-1.5 text-xs">R$167</span>
                </p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-[10px] text-muted-foreground">menos de</p>
                <p className="text-sm sm:text-base font-black text-pink leading-none">R$0,10/dia</p>
              </div>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs sm:text-sm">
              {[
                "É só abrir o celular e seguir",
                "Já vem com o que comer cada dia",
                "Em 7 dias você já vê diferença",
                "Não precisa academia nem passar fome",
                "Cai no seu e-mail na hora do pagamento",
                "Não gostou? Devolvemos seu dinheiro",
              ].map((t, i) => (
                <li key={i} className="flex items-start gap-1.5">
                  <Check className="w-3.5 h-3.5 text-success shrink-0 mt-0.5" />
                  <span className="text-foreground/90 leading-tight">{t}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-center text-[11px] sm:text-xs font-bold text-foreground/80">
              Por menos de um lanche você muda sua semana — e <span className="text-success">se não funcionar, é grátis</span>.
            </p>
          </div>
        </div>
      </header>

      {/* TESTIMONIALS — moved above identification */}
      <section className="py-12 sm:py-16 px-4 bg-background">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-pink-soft text-pink-deep px-4 py-1.5 rounded-full text-xs sm:text-sm font-black mb-3">
              <Heart className="w-4 h-4 fill-pink text-pink" /> RESULTADOS REAIS DE QUEM JÁ FEZ
            </div>
            <h2 className="text-2xl sm:text-4xl font-black mb-3 leading-tight text-primary-deep">
              Em 7 dias você pode se olhar no espelho, ver até <span className="text-pink">5 kg a menos</span> e sentir sua barriga mais leve
            </h2>
            <div className="inline-block bg-pink text-white px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold mb-4 shadow-soft">
              sem precisar de remédios ou dietas malucas
            </div>
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <div className="flex">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              <span><strong className="text-foreground">4.9/5</strong> · 3.412 avaliações verificadas</span>
            </div>
          </div>

          {/* Marquee proof bar */}
          <div className="relative overflow-hidden mb-8 py-3 border-y border-border bg-pink-soft/40">
            <div className="flex gap-8 animate-marquee whitespace-nowrap">
              {[...Array(2)].flatMap((_, k) => [
                "🔥 Carla M. eliminou 4kg em 6 dias",
                "💜 Ana P. perdeu 6cm de cintura",
                "✨ Juliana R. dormiu melhor já no 2º dia",
                "🎉 Patricia S. eliminou 5kg em 7 dias",
                "💪 Renata L. recuperou energia em 3 dias",
                "🌟 Mariana T. acabou com a compulsão",
              ].map((t, i) => (
                <span key={`${k}-${i}`} className="text-sm font-semibold text-foreground/80">
                  {t} <span className="text-pink">•</span>
                </span>
              )))}
            </div>
          </div>

          {/* Provas reais — Antes & Depois */}
          <div className="mb-8">
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="inline-flex items-center gap-1.5 bg-pink/10 text-pink border border-pink/30 rounded-full px-3 py-1 text-[11px] font-black uppercase tracking-wide">
                <Award className="w-3.5 h-3.5" /> Provas reais
              </span>
            </div>
            <h3 className="text-center text-lg sm:text-2xl font-black mb-1">
              Mulheres que <span className="text-pink">já transformaram</span> o corpo
            </h3>
            <p className="text-center text-xs sm:text-sm text-muted-foreground mb-5">
              Resultados em poucas semanas seguindo o protocolo do Dr. Renan
            </p>
            <div className="grid grid-cols-3 gap-2 sm:gap-4 max-w-3xl mx-auto">
              {[
                { img: beforeAfter1, name: "Carla M.", city: "Belo Horizonte/MG", lost: "-6,2 kg", weeks: "3 semanas" },
                { img: beforeAfter2, name: "Roseli A.", city: "Curitiba/PR", lost: "-8,5 kg", weeks: "5 semanas" },
                { img: beforeAfter3, name: "Letícia S.", city: "Recife/PE", lost: "-5,1 kg", weeks: "7 dias" },
              ].map((p, i) => (
                <div
                  key={i}
                  className="bg-card rounded-2xl overflow-hidden shadow-soft border border-border hover:shadow-card transition-shadow animate-fade-in"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className="relative aspect-[4/5] bg-muted">
                    <img
                      src={p.img}
                      alt={`Antes e depois de ${p.name} — ${p.lost}`}
                      width={512}
                      height={640}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-1.5 right-1.5 bg-success text-success-foreground text-[10px] sm:text-xs font-black px-1.5 sm:px-2 py-0.5 rounded-full shadow-md">
                      {p.lost}
                    </div>
                    <div className="absolute top-1.5 left-1.5 bg-black/60 backdrop-blur-sm text-white text-[9px] sm:text-[10px] font-bold px-1.5 py-0.5 rounded-md flex items-center gap-1">
                      📱 Enviada pela cliente
                    </div>
                  </div>
                  <div className="p-2 sm:p-3 text-center">
                    <p className="text-[11px] sm:text-sm font-bold leading-tight flex items-center justify-center gap-1">
                      {p.name} <BadgeCheck className="w-3 h-3 text-doctor shrink-0" />
                    </p>
                    <p className="text-[9px] sm:text-[11px] text-muted-foreground flex items-center justify-center gap-1 leading-tight">
                      <MapPin className="w-2.5 h-2.5" /> {p.city}
                    </p>
                    <p className="text-[10px] sm:text-xs text-pink font-semibold mt-0.5">{p.weeks}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-center text-[10px] sm:text-xs text-muted-foreground mt-3 max-w-md mx-auto">
              📸 Fotos enviadas voluntariamente pelas alunas, com autorização de uso. Identidade preservada por iniciais.
            </p>
          </div>

          {/* Instagram-style comments grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                u: "mone.regina", t: "2 sem", c: "from-pink to-pink-glow",
                parts: [
                  { type: "hl", text: "Eliminei 7,4 Kg" },
                  { type: "txt", text: " não tenho palavras para descrever o quanto esse desafio " },
                  { type: "hl", text: "mudou minha vida" },
                  { type: "txt", text: "..." },
                ],
                likes: 248,
              },
              {
                u: "crisaita19", t: "2 sem", c: "from-primary to-primary-glow",
                parts: [
                  { type: "txt", text: "Perdi até hoje " },
                  { type: "hl", text: "5 quilos" },
                  { type: "txt", text: ", estou muito feliz, nunca na minha vida perdi tanto peso em tão pouco tempo!!! " },
                  { type: "hl", text: "Não estava acreditando muito" },
                  { type: "txt", text: ", mais fiz tudo certinho e estou muito feliz!!! Muito obrigada Dr o Sr é fera!!!! Programa maravilhoso, parabéns 👏👏👏👏👏" },
                ],
                likes: 412,
              },
              {
                u: "mattospitta", t: "2 sem", c: "from-accent to-accent-glow",
                parts: [
                  { type: "txt", text: "Foram " },
                  { type: "hl", text: "4kg a menos" },
                  { type: "txt", text: "!! Mto mais disposição, sono melhorou demais, " },
                  { type: "hl", text: "nem to acreditando que consegui" },
                  { type: "txt", text: " resultado!!!!" },
                ],
                likes: 187,
              },
              {
                u: "carin.aguiar", t: "1 sem", c: "from-pink-deep to-pink",
                parts: [
                  { type: "txt", text: "Estou me sentindo mto bem, dormindo bem e feliz pq " },
                  { type: "hl", text: "eliminei 4.500 sem passar fome" },
                  { type: "txt", text: ", roupas mais folgadas e confiante no tratamento." },
                ],
                likes: 326,
              },
              {
                u: "sandrarsbitencourt", t: "1 sem", c: "from-primary-deep to-primary",
                parts: [
                  { type: "txt", text: "Achei sensacional esta semana, " },
                  { type: "hl", text: "eliminei 5 quilos" },
                  { type: "txt", text: ", me senti mais leve, " },
                  { type: "hl", text: "não passei fome" },
                  { type: "txt", text: ", amei." },
                ],
                likes: 521,
              },
              {
                u: "silvanamariely", t: "1 sem", c: "from-pink to-accent",
                parts: [
                  { type: "txt", text: "#Eu@magra2026 consegui fazer o desafio, " },
                  { type: "hl", text: "não senti fome e eliminei 4 kg" },
                  { type: "txt", text: " e nem acabou ainda. Amei 💜" },
                ],
                likes: 298,
              },
            ].map((d, i) => (
              <div
                key={i}
                className="bg-card rounded-2xl p-4 shadow-soft border border-border animate-fade-in hover:shadow-card transition-shadow"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className="flex items-center gap-2.5 mb-2.5">
                  <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${d.c} p-[2px] shrink-0`}>
                    <div className="w-full h-full rounded-full bg-card flex items-center justify-center font-black text-sm text-foreground">
                      {d.u[0].toUpperCase()}
                    </div>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1">
                      <span className="font-bold text-sm truncate">{d.u}</span>
                      <BadgeCheck className="w-3.5 h-3.5 text-doctor shrink-0" />
                      <span className="text-xs text-muted-foreground">· {d.t}</span>
                    </div>
                  </div>
                  <Heart className="w-5 h-5 text-muted-foreground/40 hover:text-pink hover:fill-pink transition-colors cursor-pointer" />
                </div>
                <p className="text-sm leading-relaxed">
                  {d.parts.map((p, j) =>
                    p.type === "hl" ? (
                      <mark key={j} className="bg-pink/30 text-foreground font-semibold px-0.5 rounded-sm">
                        {p.text}
                      </mark>
                    ) : (
                      <span key={j}>{p.text}</span>
                    )
                  )}
                </p>
                <div className="flex items-center gap-4 mt-3 pt-2.5 border-t border-border text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1"><Heart className="w-3.5 h-3.5 fill-pink text-pink" /> {d.likes}</span>
                  <span className="inline-flex items-center gap-1"><MessageCircle className="w-3.5 h-3.5" /> Responder</span>
                  <span className="ml-auto inline-flex items-center gap-1 text-success font-semibold">
                    <Check className="w-3 h-3" /> Verificado
                  </span>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-xs text-muted-foreground mt-6">
            * Resultados podem variar de pessoa para pessoa. Depoimentos reais de clientes que seguiram o protocolo completo.
          </p>

          <div className="max-w-md mx-auto mt-8">
            <CTAButton>QUERO ELIMINAR 5KG EM 7 DIAS</CTAButton>
          </div>
        </div>
      </section>

      {/* IDENTIFICATION */}
      <section className="py-12 sm:py-16 px-4 bg-background">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-4xl font-black text-center mb-3">
            Se isso parece com você, tem solução 💜
          </h2>
          <p className="text-center text-muted-foreground mb-8">A boa notícia: dá pra mudar em 7 dias.</p>
          <div className="space-y-3">
            {[
              "Sua barriga não diminui por nada",
              "Você começa dieta e para no meio",
              "Vive cansado(a) e sem energia",
              "Já tentou academia, remédio, dieta… e nada funciona",
              "Seu peso sobe e desce (efeito sanfona)",
            ].map((t, i) => (
              <div key={i} className="flex items-start gap-3 bg-secondary rounded-xl p-4 shadow-soft">
                <div className="w-6 h-6 rounded border-2 border-primary flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-4 h-4 text-primary" />
                </div>
                <span className="font-medium text-sm sm:text-base">{t}</span>
              </div>
            ))}
          </div>
          <p className="text-center mt-8 font-bold text-base sm:text-lg">
            Calma — não é sua culpa. E em 7 dias você pode virar esse jogo. 👇
          </p>
        </div>
      </section>

      {/* TRUTH */}
      <section className="py-12 sm:py-16 px-4 bg-gradient-soft">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-destructive/10 text-destructive px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold mb-4">
            <AlertTriangle className="w-4 h-4" /> A VERDADE QUE NÃO TE CONTAM
          </div>
          <h2 className="text-2xl sm:text-4xl font-black mb-5 leading-tight">
            O problema <u className="decoration-accent decoration-4">não é</u> falta de força de vontade.
          </h2>
          <p className="text-lg sm:text-2xl mb-4">
            👉 O seu metabolismo está <span className="text-primary font-black">TRAVADO.</span>
          </p>
          <p className="text-base sm:text-lg text-muted-foreground">
            E enquanto ele estiver assim, você pode fazer dieta, academia, o que for…
            <br />
            <strong className="text-foreground">Você NÃO vai emagrecer de verdade.</strong>
          </p>
        </div>
      </section>

      {/* DOCTOR BIO */}
      <section className="py-12 sm:py-20 px-4 bg-doctor-soft relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-72 h-72 bg-doctor/10 rounded-full blur-3xl" aria-hidden />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-doctor/10 rounded-full blur-3xl" aria-hidden />
        <div className="max-w-4xl mx-auto relative">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="order-2 md:order-1">
              <div className="inline-flex items-center gap-2 bg-doctor text-white px-3 py-1.5 rounded-full text-xs font-black mb-4">
                <BadgeCheck className="w-4 h-4" /> QUEM CRIOU O MÉTODO
              </div>
              <h2 className="text-3xl sm:text-5xl font-black mb-3 leading-tight">
                Sou <span className="text-doctor">Dr. Renan Botelho</span>
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground mb-6">
                Médico especialista em <strong className="text-foreground">emagrecimento feminino há mais de 6 anos</strong>, transformando a vida de mulheres que lutavam contra a balança há décadas.
              </p>

              <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-6">
                {[
                  { n: "50.000+", l: "Atendimentos realizados" },
                  { n: "80.000kg", l: "De gordura eliminados" },
                  { n: "50.000+", l: "Alunas transformadas" },
                ].map((s, i) => (
                  <div key={i} className="bg-white rounded-xl p-3 sm:p-4 border-2 border-doctor/15 text-center shadow-soft">
                    <div className="font-black text-doctor text-base sm:text-2xl leading-tight">{s.n}</div>
                    <div className="text-[10px] sm:text-xs text-muted-foreground mt-1 leading-tight">{s.l}</div>
                  </div>
                ))}
              </div>

              <div className="bg-white rounded-2xl p-5 border-l-4 border-doctor shadow-soft">
                <p className="text-sm sm:text-base">
                  Criador do método exclusivo <strong className="text-doctor">PEF-360</strong> (Programa de Emagrecimento Feminino 360º) que trata a base hormonal e metabólica das mulheres, permitindo emagrecer até <strong>20kg em 45 dias</strong> de forma 100% natural.
                </p>
              </div>
            </div>

            <div className="order-1 md:order-2 relative">
              <div className="absolute inset-0 bg-doctor/20 rounded-full blur-3xl scale-90" aria-hidden />
              <div className="relative">
                <img
                  src={renanPerfil}
                  alt="Dr. Renan Botelho — perfil"
                  loading="lazy"
                  decoding="async"
                  width={720}
                  height={760}
                  className="w-full h-auto max-w-sm mx-auto"
                />
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-white rounded-full px-4 py-2 shadow-card flex items-center gap-2 whitespace-nowrap border border-doctor/20">
                  <div className="w-8 h-8 rounded-full bg-doctor flex items-center justify-center">
                    <Stethoscope className="w-4 h-4 text-white" />
                  </div>
                  <div className="text-left">
                    <div className="text-xs font-black leading-tight">Dr. Renan Botelho</div>
                    <div className="text-[10px] text-muted-foreground leading-tight">Especialista em emagrecimento</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="max-w-md mx-auto mt-10">
            <CTAButton>COMEÇAR AGORA COM O DR. RENAN</CTAButton>
          </div>
        </div>
      </section>

      {/* MECHANISM */}
      <section className="py-12 sm:py-16 px-4 bg-background">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <span className="text-xs sm:text-sm font-bold text-primary uppercase tracking-wider">🧠 Por que não emagrece</span>
            <h2 className="text-2xl sm:text-4xl font-black mt-2">
              Seu corpo está <span className="text-primary">guardando gordura</span> em vez de queimar
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground mt-3">É um “botão travado” no metabolismo — e o jejum certo destrava em poucos dias.</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              "Armazenar gordura o tempo todo",
              "Sentir fome mesmo depois de comer",
              "Ter dificuldade extrema pra emagrecer",
            ].map((t, i) => (
              <div key={i} className="bg-card rounded-2xl p-5 shadow-card border border-border text-center">
                <div className="w-12 h-12 rounded-full bg-destructive/10 text-destructive flex items-center justify-center mx-auto mb-3">
                  <X className="w-6 h-6" />
                </div>
                <p className="font-semibold text-sm sm:text-base">Faz seu corpo {t.toLowerCase()}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOLUTION */}
      <section className="py-12 sm:py-20 px-4 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-4 py-1.5 rounded-full text-xs sm:text-sm font-black mb-4">
              <Flame className="w-4 h-4" /> A SOLUÇÃO
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black leading-tight tracking-tight">
              O Que Você Vai Conseguir em <span className="text-pink">Apenas 7 Dias</span>
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground mt-3 max-w-2xl mx-auto">
              Tudo que vem com o <strong className="text-foreground">Desafio Jejum 5 em 7</strong> ao garantir seu acesso hoje.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {[
              {
                icon: Zap,
                color: "accent",
                title: "Energia Explosiva",
                desc: "Sinta sua energia, concentração e disposição atingirem um novo nível desde o primeiro dia.",
              },
              {
                icon: Ban,
                color: "primary",
                title: "Controle Total dos Desejos",
                desc: "Aprenda a controlar o desejo por doces e carboidratos vazios de forma natural.",
              },
              {
                icon: TrendingUp,
                color: "success",
                title: "Metabolismo Acelerado",
                desc: "Destrave seu emagrecimento e acelere seu metabolismo para queimar gordura 24h.",
              },
              {
                icon: Utensils,
                color: "doctor",
                title: "Sem Passar Fome",
                desc: "Coma comida de verdade, sem gastos extras e sem necessidade de remédios ou suplementos.",
              },
              {
                icon: Headphones,
                color: "pink",
                title: "Suporte Completo",
                desc: "Acesso vitalício + material completo + suporte para integrar o jejum à sua rotina.",
              },
              {
                icon: ClipboardList,
                color: "primary",
                title: "Pré-Diagnóstico Médico",
                desc: "Avaliação personalizada com dieta específica para seu estado atual de vida.",
              },
            ].map((b, i) => {
              const Icon = b.icon;
              const ring: Record<string, string> = {
                accent: "border-accent/30 hover:border-accent",
                primary: "border-primary/20 hover:border-primary",
                success: "border-success/30 hover:border-success",
                doctor: "border-doctor/25 hover:border-doctor",
                pink: "border-pink/30 hover:border-pink",
              };
              const tint: Record<string, string> = {
                accent: "bg-accent/10 text-accent-foreground",
                primary: "bg-primary/10 text-primary",
                success: "bg-success/10 text-success",
                doctor: "bg-doctor-soft text-doctor",
                pink: "bg-pink-soft text-pink",
              };
              const iconColor: Record<string, string> = {
                accent: "text-accent",
                primary: "text-primary",
                success: "text-success",
                doctor: "text-doctor",
                pink: "text-pink",
              };
              return (
                <div
                  key={i}
                  className={`bg-card rounded-2xl p-6 sm:p-7 border-2 ${ring[b.color]} shadow-soft hover:shadow-card transition-all hover:-translate-y-1 text-center animate-fade-in`}
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <div className={`w-14 h-14 rounded-2xl ${tint[b.color]} flex items-center justify-center mx-auto mb-4`}>
                    <Icon className={`w-7 h-7 ${iconColor[b.color]}`} strokeWidth={2.2} />
                  </div>
                  <h3 className="font-black text-lg sm:text-xl mb-2">{b.title}</h3>
                  <p className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed">{b.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="max-w-md mx-auto mt-10">
            <CTAButton large>GARANTIR MINHA VAGA AGORA</CTAButton>
            <p className="text-xs text-center text-muted-foreground mt-3">
              ✅ Acesso imediato • 🔒 Pagamento seguro • 💸 7 dias de garantia
            </p>
          </div>
        </div>
      </section>

      {/* BONUS */}
      <section className="py-12 sm:py-16 px-4 bg-background">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <span className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-4 py-1.5 rounded-full text-xs sm:text-sm font-black">
              🎁 BÔNUS EXCLUSIVOS
            </span>
            <h2 className="text-2xl sm:text-4xl font-black mt-3">Você ainda leva grátis:</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { t: "Ebook: Aceleração do Emagrecimento", d: "Técnicas extras para potencializar resultados." },
              { t: "Áudios de Mentalidade", d: "Pra você não desistir no meio do caminho." },
            ].map((b, i) => (
              <div key={i} className="bg-gradient-soft rounded-2xl p-5 sm:p-6 shadow-card border-2 border-accent/30">
                <Gift className="w-8 h-8 text-primary mb-3" />
                <h3 className="font-black text-base sm:text-lg mb-1">{b.t}</h3>
                <p className="text-sm text-muted-foreground">{b.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OFFER */}
      <section className="py-12 sm:py-16 px-4 bg-gradient-soft">
        <div className="max-w-lg mx-auto">
          <div className="bg-card rounded-3xl shadow-card border-2 border-primary/20 overflow-hidden">
            {/* Top red banner */}
            <div className="bg-destructive text-destructive-foreground py-3 px-4 text-center">
              <span className="font-black text-sm sm:text-base tracking-wide uppercase">
                🔥 Oferta Especial — Lote 0
              </span>
            </div>

            <div className="p-6 sm:p-8 text-center">
              <h2 className="text-2xl sm:text-3xl font-black mb-5 text-primary-deep tracking-tight">
                O QUE VOCÊ VAI RECEBER:
              </h2>

              <ul className="space-y-3 mb-6 text-left">
                {[
                  "Curso completo Desafio Jejum 5 em 7 (acesso vitalício)",
                  "Dieta personalizada baseada no seu perfil",
                  "Pré-diagnóstico médico individualizado",
                  "E-book: O Plano Perfeito do Emagrecimento Definitivo",
                  "Áudios transformadores do Dr. Renan",
                  "Suporte completo durante o desafio",
                  "Protocolo para eliminar até 5kg em 7 dias",
                ].map((t, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full border-2 border-success flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-success" strokeWidth={3} />
                    </div>
                    <span className="text-sm sm:text-[15px] text-foreground/90">{t}</span>
                  </li>
                ))}
              </ul>

              {/* Price anchoring */}
              <div className="border-t border-border pt-5 mb-5">
                <p className="text-base text-muted-foreground mb-2">
                  De <span className="line-through">R$ 167,00</span> por
                </p>
                <div className="flex items-baseline justify-center gap-2 mb-1">
                  <span className="text-2xl sm:text-3xl font-bold text-primary">12x de</span>
                  <span className="text-4xl sm:text-5xl font-black text-success leading-none">R$3,16</span>
                </div>
                <p className="text-base sm:text-lg text-muted-foreground mt-2">
                  ou <strong className="text-foreground">R$ 37,90 à vista</strong>
                </p>
                <p className="text-xs font-bold text-primary mt-2">
                  ⚡ Menos de R$ 0,10 por dia para mudar seu corpo
                </p>
              </div>

              <div className="mb-5">
                <p className="text-xs font-bold text-muted-foreground mb-2">⏰ A oferta termina em:</p>
                <Countdown />
              </div>

              <CTAButton large>COMEÇAR AGORA E ELIMINAR ATÉ 5KG</CTAButton>
              <p className="text-xs text-muted-foreground mt-3">🔒 Compra 100% segura • Acesso imediato</p>
            </div>
          </div>
        </div>
      </section>

      {/* GUARANTEE */}
      <section className="py-12 sm:py-16 px-4 bg-background">
        <div className="max-w-2xl mx-auto">
          <div className="bg-gradient-soft rounded-3xl p-6 sm:p-10 border-2 border-primary/20 shadow-card text-center">
            <div className="w-20 h-20 rounded-full bg-gradient-primary flex items-center justify-center mx-auto mb-4 animate-float">
              <Shield className="w-10 h-10 text-primary-foreground" />
            </div>
            <h2 className="text-2xl sm:text-4xl font-black mb-2">Garantia Incondicional de 7 Dias</h2>
            <p className="text-base sm:text-lg text-muted-foreground">
              Se você não gostar ou não ver resultado, devolvemos <strong className="text-foreground">100% do seu dinheiro.</strong> Sem perguntas.
            </p>
          </div>
        </div>
      </section>

      {/* OBJECTIONS */}
      <section className="py-12 sm:py-16 px-4 bg-gradient-soft">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-4xl font-black text-center mb-8">Funciona pra você porque:</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              "Não precisa academia",
              "Não precisa passar fome",
              "Não precisa cortar tudo que gosta",
              "Funciona mesmo se já tentou de tudo",
            ].map((t, i) => (
              <div key={i} className="flex items-center gap-3 bg-card rounded-xl p-4 shadow-soft">
                <div className="w-8 h-8 rounded-full bg-success/15 flex items-center justify-center shrink-0">
                  <Check className="w-5 h-5 text-success" />
                </div>
                <span className="font-bold text-sm sm:text-base">{t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-12 sm:py-20 px-4 bg-gradient-primary text-primary-foreground">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-4 py-1.5 rounded-full text-xs sm:text-sm font-black mb-5">
            <Clock className="w-4 h-4" /> ÚLTIMA CHANCE
          </div>
          <h2 className="text-3xl sm:text-5xl font-black mb-6 leading-tight">
            Você tem 2 escolhas agora:
          </h2>
          <div className="grid sm:grid-cols-2 gap-4 mb-8 text-left">
            <div className="bg-primary-deep/40 rounded-2xl p-5 border border-primary-foreground/10">
              <X className="w-6 h-6 text-destructive mb-2" />
              <p className="font-bold">Deixar pra segunda</p>
              <p className="text-sm opacity-80 mt-1">…que nunca chega. E nada muda.</p>
            </div>
            <div className="bg-accent text-accent-foreground rounded-2xl p-5 border-2 border-accent-glow">
              <Heart className="w-6 h-6 mb-2" />
              <p className="font-bold">Começar hoje, sem risco</p>
              <p className="text-sm mt-1">7 dias pra ver resultado — ou seu dinheiro de volta.</p>
            </div>
          </div>
          <CTAButton large>SIM, QUERO MINHA TRANSFORMAÇÃO</CTAButton>
          <p className="text-xs sm:text-sm opacity-90 mt-4">
            R$37,90 à vista • 7 dias de garantia • Acesso vitalício
          </p>
        </div>
      </section>

      {/* FOOTER */}
      {/* TRUST STRIP */}
      <section className="py-8 sm:py-10 px-4 bg-background border-t border-border">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {[
              { icon: Shield, t: "Garantia de 7 dias", s: "100% do dinheiro de volta" },
              { icon: Zap, t: "Acesso imediato", s: "Login por e-mail na hora" },
              { icon: BadgeCheck, t: "Compra protegida", s: "Pagamento criptografado SSL" },
              { icon: Stethoscope, t: "Aprovado pelo Dr. Renan", s: "CRM-MG 71.025" },
            ].map((b, i) => {
              const Ic = b.icon;
              return (
                <div key={i} className="flex items-start gap-2.5 bg-card rounded-xl p-3 border border-border">
                  <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Ic className="w-4.5 h-4.5 text-primary" strokeWidth={2} />
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-xs sm:text-sm leading-tight">{b.t}</p>
                    <p className="text-[11px] text-muted-foreground leading-snug mt-0.5">{b.s}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Payment methods + processor */}
          <div className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-3 bg-muted/40 rounded-xl px-4 py-3 border border-border">
            <div className="flex items-center gap-2 text-[11px] sm:text-xs text-muted-foreground">
              <Shield className="w-3.5 h-3.5 text-success shrink-0" />
              <span>Pagamento processado por <strong className="text-foreground">PerfectPay</strong> · Ambiente 100% seguro</span>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] font-bold">
              <span className="bg-card border border-border rounded px-1.5 py-1 text-foreground">VISA</span>
              <span className="bg-card border border-border rounded px-1.5 py-1 text-foreground">MASTER</span>
              <span className="bg-card border border-border rounded px-1.5 py-1 text-foreground">ELO</span>
              <span className="bg-card border border-border rounded px-1.5 py-1 text-foreground">HIPER</span>
              <span className="bg-card border border-border rounded px-1.5 py-1 text-foreground">PIX</span>
              <span className="bg-card border border-border rounded px-1.5 py-1 text-foreground">BOLETO</span>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-8 px-4 bg-background border-t border-border">
        <div className="max-w-3xl mx-auto text-center text-xs text-muted-foreground space-y-1.5 pb-20 sm:pb-0">
          <p className="font-bold text-foreground">Desafio Jejum 5 em 7 — Dr. Renan Botelho</p>
          <p>CNPJ 48.231.704/0001-58 · Suporte: contato@desafiojejumrenan.store</p>
          <p>
            Este produto não substitui acompanhamento médico ou nutricional. Resultados podem variar de pessoa para pessoa.
          </p>
          <p>© 2026 Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;

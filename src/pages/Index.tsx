import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Check, X, Zap, Shield, Clock, Star, Flame, Gift, AlertTriangle,
  TrendingDown, Heart, Users, Award, ChevronRight, Stethoscope, BadgeCheck,
  Quote, MapPin, ThumbsUp, MessageCircle
} from "lucide-react";
import heroImg from "@/assets/hero-transformation.jpg";
import productImg from "@/assets/product-mockup.jpg";
import renanHero from "@/assets/renan-hero.webp";
import renanPerfil from "@/assets/renan-perfil.webp";

const CHECKOUT_URL = "https://go.perfectpay.com.br/PPU38CQBC7U";

const CTAButton = ({ children, large = false }: { children: React.ReactNode; large?: boolean }) => (
  <a
    href={CHECKOUT_URL}
    target="_blank"
    rel="noopener noreferrer"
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
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top fixed banner */}
      <div className="sticky top-0 z-50 bg-gradient-banner text-primary-foreground py-2 px-3 text-center text-xs sm:text-sm font-semibold overflow-hidden">
        <div className="flex items-center justify-center gap-2 flex-wrap">
          <Flame className="w-4 h-4 text-accent shrink-0" />
          <span>Sua melhor chance de emagrecer por menos de <span className="text-accent font-black">R$ 0,25 por dia</span> em 2026</span>
        </div>
      </div>

      {/* HERO */}
      <header className="bg-gradient-pink-soft pt-8 sm:pt-12 pb-10 px-4 relative overflow-hidden">
        <div className="absolute -top-24 -left-24 w-80 h-80 bg-pink/20 rounded-full blur-3xl" aria-hidden />
        <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-pink-glow/30 rounded-full blur-3xl" aria-hidden />
        <div className="max-w-3xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 bg-pink text-white px-4 py-1.5 rounded-full text-xs sm:text-sm font-black mb-5 shadow-soft animate-fade-in">
            <Zap className="w-4 h-4" /> DESAFIO JEJUM 5 EM 7
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black leading-[1.05] tracking-tight mb-5 animate-fade-in">
            Elimine até <span className="text-pink">5kg em apenas 7 dias</span> mesmo que você já tenha tentado de tudo
          </h1>
          <p className="text-base sm:text-xl text-muted-foreground mb-7 max-w-2xl mx-auto">
            Descubra o método simples que está destravando o metabolismo de milhares de pessoas comuns — <strong className="text-foreground">sem dietas malucas, sem academia e sem passar fome.</strong>
          </p>

          <div className="relative max-w-md mx-auto mb-7">
            <div className="absolute inset-0 bg-gradient-pink rounded-3xl blur-2xl opacity-40" aria-hidden />
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-b from-pink-soft to-background border-4 border-card shadow-card animate-scale-in">
              <img
                src={renanHero}
                alt="Dr. Renan Botelho — especialista em emagrecimento feminino"
                width={720}
                height={720}
                className="w-full h-auto"
              />
              <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 bg-pink text-white px-3 py-1 rounded-full text-xs font-black shadow-lg">
                <Stethoscope className="w-3.5 h-3.5" /> DR. RENAN BOTELHO
              </div>
            </div>
          </div>

          <div className="max-w-md mx-auto mb-4">
            <CTAButton large>QUERO COMEÇAR POR R$47</CTAButton>
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground">
            ✅ Acesso imediato • 🔒 Pagamento seguro • 💸 7 dias de garantia
          </p>

          {/* Social proof */}
          <div className="grid grid-cols-3 gap-3 sm:gap-6 mt-10 max-w-2xl mx-auto">
            {[
              { icon: Users, n: "300mil+", l: "Pessoas impactadas" },
              { icon: TrendingDown, n: "1Mi+ kg", l: "Eliminados" },
              { icon: Star, n: "4.9/5", l: "Avaliação média" },
            ].map((s, i) => (
              <div key={i} className="bg-card rounded-xl p-3 sm:p-4 shadow-soft border border-pink/15">
                <s.icon className="w-5 h-5 sm:w-6 sm:h-6 text-pink mx-auto mb-1" />
                <div className="font-black text-sm sm:text-xl">{s.n}</div>
                <div className="text-[10px] sm:text-xs text-muted-foreground leading-tight">{s.l}</div>
              </div>
            ))}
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
            <h2 className="text-2xl sm:text-4xl font-black mb-2">
              Mais de <span className="text-pink">300.000 mulheres</span> já transformaram o corpo
            </h2>
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <div className="flex">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              <span><strong className="text-foreground">4.9/5</strong> · 12.847 avaliações verificadas</span>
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

          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                n: "Carla Mendes", c: "São Paulo, SP", d: "há 3 dias",
                t: "Gente, eu chorei. Perdi 4kg em 6 dias sem passar fome nenhuma. Já tinha tentado TUDO, até remédio. Esse foi o único que funcionou de verdade.",
                kg: "-4kg", days: "6 dias",
                color: "from-pink to-pink-glow",
              },
              {
                n: "Juliana Ribeiro", c: "Belo Horizonte, MG", d: "há 1 semana",
                t: "Foi a primeira vez que algo realmente funcionou pra mim. A barriga começou a sumir já no terceiro dia, parecia mentira. Recomendo de olhos fechados! 💜",
                kg: "-3,5kg", days: "7 dias",
                color: "from-primary to-primary-glow",
              },
              {
                n: "Renata Souza", c: "Curitiba, PR", d: "há 2 semanas",
                t: "Minha barriga começou a sumir já no terceiro dia. O cardápio é simples, sem complicação. Voltei a usar roupas que estavam guardadas há 2 anos!",
                kg: "-5kg", days: "7 dias",
                color: "from-accent to-accent-glow",
              },
            ].map((d, i) => (
              <div key={i} className="bg-card rounded-2xl p-5 shadow-card border border-border relative animate-fade-in hover:scale-[1.02] transition-transform">
                <Quote className="absolute top-4 right-4 w-8 h-8 text-pink/15" />
                <div className="flex gap-0.5 mb-3">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>
                <div className="flex gap-2 mb-3">
                  <span className="inline-flex items-center gap-1 bg-success/15 text-success px-2 py-0.5 rounded-full text-xs font-black">
                    <TrendingDown className="w-3 h-3" /> {d.kg}
                  </span>
                  <span className="inline-flex items-center gap-1 bg-pink-soft text-pink-deep px-2 py-0.5 rounded-full text-xs font-black">
                    <Clock className="w-3 h-3" /> {d.days}
                  </span>
                </div>
                <p className="text-sm sm:text-[15px] mb-4 leading-relaxed">"{d.t}"</p>
                <div className="flex items-center gap-3 pt-3 border-t border-border">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${d.color} text-white flex items-center justify-center font-black text-sm shrink-0`}>
                    {d.n[0]}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1">
                      <span className="font-bold text-sm truncate">{d.n}</span>
                      <BadgeCheck className="w-4 h-4 text-doctor shrink-0" />
                    </div>
                    <div className="text-[11px] text-muted-foreground flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> {d.c} · {d.d}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 mt-3 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1"><ThumbsUp className="w-3 h-3" /> {120 + i * 47}</span>
                  <span className="inline-flex items-center gap-1"><MessageCircle className="w-3 h-3" /> {18 + i * 6}</span>
                  <span className="ml-auto inline-flex items-center gap-1 text-success font-semibold">
                    <Check className="w-3 h-3" /> Compra verificada
                  </span>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-xs text-muted-foreground mt-6">
            * Resultados podem variar de pessoa para pessoa. Depoimentos reais de clientes que seguiram o protocolo completo.
          </p>
        </div>
      </section>

      {/* IDENTIFICATION */}
      <section className="py-12 sm:py-16 px-4 bg-background">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-4xl font-black text-center mb-3">
            Você se identifica com isso? 😣
          </h2>
          <p className="text-center text-muted-foreground mb-8">Marque tudo que acontece com você:</p>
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
            Se você marcou pelo menos UM, continue lendo — isso é pra você. 👇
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
        </div>
      </section>

      {/* MECHANISM */}
      <section className="py-12 sm:py-16 px-4 bg-background">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <span className="text-xs sm:text-sm font-bold text-primary uppercase tracking-wider">🧠 O Mecanismo</span>
            <h2 className="text-2xl sm:text-4xl font-black mt-2">
              Existe um processo silencioso no seu corpo:
            </h2>
            <p className="text-xl sm:text-3xl font-black text-primary mt-3">Resistência Insulínica</p>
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
      <section className="py-12 sm:py-16 px-4 bg-gradient-primary text-primary-foreground">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-4 py-1.5 rounded-full text-xs sm:text-sm font-black mb-4">
            <Flame className="w-4 h-4" /> A SOLUÇÃO
          </div>
          <h2 className="text-3xl sm:text-5xl font-black leading-tight mb-4">
            DESAFIO JEJUM 5 EM 7
          </h2>
          <p className="text-lg sm:text-xl opacity-95 mb-8">
            Um método simples, direto e testado pra <strong>destravar seu metabolismo em apenas 7 dias.</strong>
          </p>

          <div className="bg-card text-card-foreground rounded-2xl p-6 sm:p-8 shadow-card text-left">
            <h3 className="text-xl sm:text-2xl font-black mb-5 text-center">📦 O que você vai receber:</h3>
            <ul className="space-y-3 mb-6">
              {[
                "Protocolo completo de 7 dias",
                "Passo a passo diário fácil de seguir",
                "Cardápio simples e acessível",
                "Lista de alimentos permitidos",
                "Estratégia para acelerar a queima de gordura",
              ].map((t, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-success/20 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-success" />
                  </div>
                  <span className="font-medium text-sm sm:text-base">{t}</span>
                </li>
              ))}
            </ul>
            <img
              src={productImg}
              alt="Material do Desafio Jejum 5 em 7"
              loading="lazy"
              width={1024}
              height={1024}
              className="w-full rounded-xl"
            />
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
        <div className="max-w-md mx-auto">
          <div className="bg-card rounded-3xl p-6 sm:p-8 shadow-card border-4 border-primary text-center">
            <div className="inline-block bg-destructive text-destructive-foreground px-3 py-1 rounded-full text-xs font-black mb-4">
              OFERTA POR TEMPO LIMITADO
            </div>
            <p className="text-muted-foreground line-through text-lg mb-1">De R$197,00</p>
            <p className="text-sm text-muted-foreground mb-2">Por apenas:</p>
            <div className="flex items-baseline justify-center gap-2 mb-1">
              <span className="text-2xl font-bold text-primary">R$</span>
              <span className="text-6xl sm:text-7xl font-black text-primary leading-none">47</span>
            </div>
            <p className="text-sm text-muted-foreground mb-2">Pagamento único • Acesso imediato</p>
            <p className="text-xs font-bold text-primary mb-6">
              ⚡ Menos de R$ 0,25 por dia em 2026
            </p>

            <div className="mb-5">
              <p className="text-xs font-bold text-muted-foreground mb-2">⏰ A oferta termina em:</p>
              <Countdown />
            </div>

            <CTAButton large>QUERO ACESSAR AGORA</CTAButton>
            <p className="text-xs text-muted-foreground mt-3">🔒 Compra 100% segura</p>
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

      {/* TESTIMONIALS */}
      <section className="py-12 sm:py-16 px-4 bg-background">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-4xl font-black text-center mb-2">Quem testou, aprovou 💜</h2>
          <p className="text-center text-muted-foreground mb-8">Resultados reais de pessoas comuns</p>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { n: "Carla M.", t: "Perdi 4kg em 6 dias, sem sofrimento nenhum." },
              { n: "João P.", t: "Foi a primeira vez que algo realmente funcionou pra mim." },
              { n: "Renata S.", t: "Minha barriga começou a sumir já no terceiro dia." },
            ].map((d, i) => (
              <div key={i} className="bg-card rounded-2xl p-5 shadow-card border border-border">
                <div className="flex gap-0.5 mb-3">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-sm sm:text-base italic mb-4">"{d.t}"</p>
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-full bg-gradient-primary text-primary-foreground flex items-center justify-center font-black text-sm">
                    {d.n[0]}
                  </div>
                  <div>
                    <div className="font-bold text-sm">{d.n}</div>
                    <div className="text-xs text-muted-foreground flex items-center gap-1">
                      <Award className="w-3 h-3" /> Cliente verificada
                    </div>
                  </div>
                </div>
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
              <p className="font-bold">Continuar do jeito que está</p>
              <p className="text-sm opacity-80 mt-1">Frustrado, cansado, sem energia.</p>
            </div>
            <div className="bg-accent text-accent-foreground rounded-2xl p-5 border-2 border-accent-glow">
              <Heart className="w-6 h-6 mb-2" />
              <p className="font-bold">Testar um método simples</p>
              <p className="text-sm mt-1">Que pode mudar seu corpo em 7 dias.</p>
            </div>
          </div>
          <CTAButton large>SIM, EU QUERO COMEÇAR AGORA</CTAButton>
          <p className="text-xs sm:text-sm opacity-90 mt-4">
            R$47 à vista • 7 dias de garantia • Acesso vitalício
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 px-4 bg-background border-t border-border">
        <div className="max-w-3xl mx-auto text-center text-xs text-muted-foreground space-y-2">
          <p className="font-bold text-foreground">Desafio Jejum 5 em 7</p>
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

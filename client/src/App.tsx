import React, { useEffect, useRef, useState } from "react";
import logo from "./assets/Logotipo.webp";
import hero from "./assets/hero.webp";
import hero2 from "./assets/hero2.webp";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Droplets,
  Gift,
  Heart,
  Instagram,
  Leaf,
  Menu,
  Package,
  Sparkles,
  Sprout,
  Sun,
  Truck,
  X,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Jornada from "./guia/Jornada";
import Descubra from "./guia/Descubra";
import NaMesa from "./guia/NaMesa";

/**
 * ManjeriCo — página institucional da marca (sem preço; a venda acontece nos marketplaces)
 * Stack: React + TypeScript + Tailwind CSS + lucide-react
 */

const MERCADO_LIVRE_URL = "https://www.mercadolivre.com.br/kit-jardinagem-iniciante-com-vasos-e-ferramentas/up/MLBU5565398724";
const INSTAGRAM_URL = "https://www.instagram.com/manjerico.oficial/";

const faqs = [
  {
    question: "Nunca plantei nada. Vou conseguir?",
    answer: "Sim, a ManjeriCo foi pensada para quem está começando. O guia de cultivo acompanha você passo a passo, e mostra o que fazer se algo der errado.",
  },
  {
    question: "O que vem no Kit Iniciante?",
    answer: "Um vaso de aproximadamente 13 × 10 cm, substrato para hortaliças, três ferramentas de jardinagem e sementes de manjericão ou pimenta malagueta, à sua escolha.",
  },
  {
    question: "Funciona em apartamento?",
    answer: "Em geral, sim. Escolha um lugar bem claro, como uma janela ou varanda. Quanto mais sol, melhor para a malagueta.",
  },
  {
    question: "Onde encontro os kits?",
    answer: "Nos marketplaces. Hoje você encontra o Kit Iniciante no Mercado Livre, com pagamento e entrega pela própria plataforma.",
  },
];

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

/** Fade-up ao entrar na tela */
function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        visible
          ? "translate-y-0 opacity-100"
          : "translate-y-8 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
      } ${className}`}
    >
      {children}
    </div>
  );
}

function FontStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..600;1,9..144,300..600&family=Inter:wght@400;500;600;700&display=swap');
      .mc-sans { font-family: 'Inter', ui-sans-serif, system-ui, sans-serif; }
      .mc-display { font-family: 'Fraunces', Georgia, 'Times New Roman', serif; font-optical-sizing: auto; }
      html { scroll-behavior: smooth; }
      @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
      .mc-grain::after {
        content: ""; position: absolute; inset: 0; pointer-events: none; opacity: .05; mix-blend-mode: multiply;
        background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
      }
      @keyframes mc-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
      .mc-marquee { animation: mc-marquee 38s linear infinite; }
      @keyframes mc-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
      .mc-float { animation: mc-float 7s ease-in-out infinite; }
      @keyframes mc-spin { to { transform: rotate(360deg); } }
      .mc-spin-slow { animation: mc-spin 28s linear infinite; }
      @media (prefers-reduced-motion: reduce) {
        .mc-marquee, .mc-float, .mc-spin-slow { animation: none; }
      }
    `}</style>
  );
}

function BrandMark({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  return (
    <a
      href="#inicio"
      className={`inline-flex items-center ${light ? "rounded-2xl bg-white px-4 py-3" : ""}`}
      aria-label="ManjeriCo — início"
    >
      <img
        src={logo}
        alt="ManjeriCo"
        className={`w-auto object-contain transition-all duration-300 ${
          light
            ? "h-24 max-w-[260px] sm:h-28"
            : compact
            ? "h-16 max-w-[260px] sm:h-[4.5rem]"
            : "h-20 max-w-[300px] sm:h-28 sm:max-w-[340px]"
        }`}
      />
    </a>
  );
}

function SectionLabel({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p
      className={`mb-5 inline-flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.28em] ${
        light ? "text-[#D98A60]" : "text-[#C96A3B]"
      }`}
    >
      <span className={`h-px w-8 ${light ? "bg-[#D98A60]" : "bg-[#C96A3B]"}`} />
      {children}
    </p>
  );
}

function PrimaryButton({
  onClick,
  children,
  tone = "forest",
  className = "",
}: {
  onClick: () => void;
  children: React.ReactNode;
  tone?: "forest" | "terracotta" | "cream";
  className?: string;
}) {
  const tones = {
    forest: "bg-[#173D2B] text-white hover:bg-[#28563C] shadow-[0_14px_32px_-14px_rgba(23,61,43,0.6)]",
    terracotta: "bg-[#C96A3B] text-white hover:bg-[#B75B32] shadow-[0_14px_32px_-14px_rgba(201,106,59,0.65)]",
    cream: "bg-[#F8F4E9] text-[#173D2B] hover:bg-white",
  };
  return (
    <button
      onClick={onClick}
      className={`group inline-flex items-center justify-center gap-3 rounded-full px-8 py-4 text-sm font-semibold tracking-wide transition duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C96A3B] focus-visible:ring-offset-2 ${tones[tone]} ${className}`}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
    </button>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "ManjeriCo | Sua primeira colheita começa aqui";
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(y > 24);
      setProgress(max > 0 ? Math.min(100, (y / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  
const buy = () => {
  // Registra o clique no Pixel da Meta
  const fbq = (window as any).fbq;

  if (typeof fbq === "function") {
    fbq("trackCustom", "CliqueMercadoLivre");
  }

  // Abre o anúncio do Mercado Livre
  window.open(
    MERCADO_LIVRE_URL,
    "_blank",
    "noopener,noreferrer"
  );
};


  const navItems = [
    { label: "A marca", id: "sobre" },
    { label: "O ciclo", id: "como-funciona" },
    { label: "Do dia 1 à colheita", id: "jornada" },
    { label: "O kit", id: "o-kit" },
    { label: "Comunidade", id: "comunidade" },
    { label: "Dúvidas", id: "duvidas" },
  ];

  const marqueeItems = [
    "Sua primeira colheita começa aqui",
    "Plante",
    "Cuide",
    "Colha",
    "Compartilhe",
  ];

  const kitItems = [
    { icon: Sprout, tone: "bg-[#E8EDE4]", iconColor: "text-[#47734C]", title: "Sementes", text: "Manjericão ou pimenta malagueta, você escolhe.", tag: "01" },
    { icon: Package, tone: "bg-[#F0E1D4]", iconColor: "text-[#C96A3B]", title: "Substrato para Hortaliças", text: "A base certa para o plantio.", tag: "02" },
    { icon: Leaf, tone: "bg-[#E5D7BE]", iconColor: "text-[#173D2B]", title: "Vaso 13 × 10 cm", text: "Espaço para a planta se desenvolver.", tag: "03" },
    { icon: Check, tone: "bg-[#DCE6D8]", iconColor: "text-[#47734C]", title: "3 ferramentas", text: "Praticidade em cada etapa do cuidado.", tag: "04" },
  ];

  const steps = [
    { number: "01", icon: Sprout, title: "Plante", text: "Prepare o vaso e coloque suas primeiras sementes na terra." },
    { number: "02", icon: Droplets, title: "Cuide", text: "Água, luz e paciência. Acompanhe o primeiro broto aparecer." },
    { number: "03", icon: Leaf, title: "Colha", text: "Leve o que você cultivou para a sua mesa." },
  ];

  const occasions = ["Aniversário", "Chá de casa nova", "Amigo secreto", "Dia das Mães", "Natal", "Agradecimento"];

  return (
    <div
      id="inicio"
      className="mc-sans min-h-screen bg-[#F8F4E9] text-[#24382B] antialiased selection:bg-[#D6E0D0]"
    >
      <FontStyles />

      {/* Barra de progresso */}
      <div className="fixed inset-x-0 top-0 z-50 h-[3px] bg-transparent">
        <div className="h-full bg-[#C96A3B] transition-[width] duration-150" style={{ width: `${progress}%` }} />
      </div>

      {/* Barra superior */}
      <div className="bg-[#173D2B] px-4 py-2.5 text-center text-[0.7rem] font-medium uppercase tracking-[0.22em] text-[#F8F4E9]/90 sm:text-xs">
        Plante <span className="mx-3 text-[#C96A3B]">✳</span> Cuide <span className="mx-3 text-[#C96A3B]">✳</span> Colha
      </div>

      {/* Header */}
      <header
        className={`sticky top-0 z-40 border-b bg-white transition-all duration-300 ${
          scrolled
            ? "border-[#173D2B]/10 shadow-[0_8px_30px_-18px_rgba(23,61,43,0.35)]"
            : "border-[#173D2B]/5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-2 sm:px-8">
          <BrandMark compact={scrolled} />
          <nav className="hidden items-center gap-9 lg:flex" aria-label="Navegação principal">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="group relative text-sm font-medium text-[#173D2B]/75 transition hover:text-[#173D2B]"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#C96A3B] transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
            <a href="/guias" className="text-sm font-medium text-[#173D2B]/75 transition hover:text-[#173D2B]">Guias</a>
            <a href="/receitas" className="text-sm font-medium text-[#173D2B]/75 transition hover:text-[#173D2B]">Receitas</a>
          </nav>
          <div className="hidden lg:block">
            <PrimaryButton onClick={() => navigate("/guias")} className="!px-6 !py-3">
              Meu guia
            </PrimaryButton>
          </div>
          <button
            className="rounded-full p-2 text-[#173D2B] lg:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        {menuOpen && (
          <div className="border-t border-[#173D2B]/10 bg-white px-5 pb-5 pt-3 lg:hidden">
            <div className="flex flex-col">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    scrollToSection(item.id);
                    setMenuOpen(false);
                  }}
                  className="mc-display border-b border-[#173D2B]/10 py-4 text-left text-xl text-[#173D2B]"
                >
                  {item.label}
                </button>
              ))}
              <a href="/guias" className="mc-display border-b border-[#173D2B]/10 py-4 text-left text-xl text-[#173D2B]">
                Guias de cultivo
              </a>
              <a href="/receitas" className="mc-display border-b border-[#173D2B]/10 py-4 text-left text-xl text-[#173D2B]">
                Receitas
              </a>
              <PrimaryButton
                onClick={() => {
                  navigate("/guias");
                }}
                className="mt-5"
              >
                Abrir meu guia
              </PrimaryButton>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* ===== HERO ===== */}
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-[#E8EDE4]" />
          <div className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-[#F0E1D4]/60" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-10 sm:px-8 sm:pt-16 lg:grid-cols-[1.02fr_1fr] lg:gap-16 lg:pb-32 lg:pt-20">
            <div className="max-w-xl">
              <Reveal>
                <SectionLabel>ManjeriCo</SectionLabel>
              </Reveal>
              <Reveal delay={80}>
                <h1 className="mc-display text-[3rem] font-light leading-[0.98] tracking-[-0.035em] text-[#173D2B] sm:text-6xl lg:text-[4.9rem]">
                  Sua primeira colheita <span className="italic text-[#C96A3B]">começa aqui.</span>
                </h1>
              </Reveal>
              <Reveal delay={160}>
                <p className="mt-7 max-w-lg text-base leading-8 text-[#526354] sm:text-lg">
                  Da semente à colheita, a ManjeriCo acompanha quem está começando a própria horta, em casa ou no apartamento.
                </p>
              </Reveal>
              <Reveal delay={240}>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <PrimaryButton onClick={() => navigate("/guias")}>Abrir meu guia</PrimaryButton>
                  <button
                    onClick={() => scrollToSection("sobre")}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#173D2B]/20 px-8 py-4 text-sm font-semibold text-[#173D2B] transition hover:border-[#173D2B]/50 hover:bg-white/60"
                  >
                    Conheça a marca
                  </button>
                </div>
              </Reveal>
            </div>

            {/* Imagem principal em arco */}
            <Reveal delay={200} className="relative">
              <div className="relative mx-auto w-full max-w-md lg:max-w-none">
                <div className="absolute -inset-3 translate-x-4 translate-y-4 rounded-t-[999px] rounded-b-[2rem] border border-[#C96A3B]/40 sm:-inset-4 sm:translate-x-6 sm:translate-y-6" />
                <div className="mc-grain relative overflow-hidden rounded-t-[999px] rounded-b-[2rem] bg-[#E8EDE4] shadow-[0_50px_90px_-35px_rgba(23,61,43,0.55)]">
                  <img
                    src={hero}
                    alt="Kit Iniciante ManjeriCo para jardinagem"
                    className="aspect-[4/5] h-full w-full object-cover"
                    loading="eager"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#173D2B]/30 via-transparent to-transparent" />
                </div>

                {/* selo giratório */}
                <div className="absolute -left-4 top-14 hidden h-28 w-28 sm:block">
                  <svg viewBox="0 0 120 120" className="mc-spin-slow h-full w-full">
                    <defs>
                      <path id="mc-circle" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
                    </defs>
                    <circle cx="60" cy="60" r="58" fill="#173D2B" />
                    <text fill="#F8F4E9" fontSize="9.5" letterSpacing="3.2" fontWeight="600">
                      <textPath href="#mc-circle">SUA PRIMEIRA COLHEITA ✳ COMEÇA AQUI ✳ MANJERICO ✳</textPath>
                    </text>
                  </svg>
                  <Sprout className="absolute left-1/2 top-1/2 h-7 w-7 -translate-x-1/2 -translate-y-1/2 text-[#D98A60]" />
                </div>

                {/* mini card presente (usa hero2) */}
                <button
                  onClick={() => scrollToSection("presente")}
                  className="mc-float group absolute -bottom-6 right-0 flex items-center gap-3 rounded-2xl bg-white p-2.5 pr-5 text-left shadow-[0_24px_50px_-20px_rgba(23,61,43,0.5)] sm:-right-6"
                  aria-label="Ver a versão para presente"
                >
                  <img src={hero2} alt="" className="h-16 w-16 rounded-xl object-cover sm:h-20 sm:w-20" />
                  <span>
                    <span className="block text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[#C96A3B]">Também para presente</span>
                    <span className="mc-display mt-0.5 block text-base leading-tight text-[#173D2B]">Ver versão<br />presenteável</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#173D2B] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ===== MARQUEE ===== */}
        <section className="overflow-hidden border-y border-white/10 bg-[#173D2B] py-5 text-[#F8F4E9]" aria-hidden="true">
          <div className="mc-marquee flex w-max items-center whitespace-nowrap">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center">
                {marqueeItems.map((item) => (
                  <span key={`${dup}-${item}`} className="mc-display flex items-center text-xl font-light italic sm:text-2xl">
                    <span className="px-8">{item}</span>
                    <span className="text-[#C96A3B]">✳</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* ===== ATALHOS ===== */}
        <section className="mx-auto grid max-w-7xl gap-4 px-5 py-16 sm:px-8 md:grid-cols-3">
          {[
            { href: "/guias", icon: Sprout, title: "Guias de cultivo", text: "Passo a passo do seu kit." },
            { href: "/receitas", icon: Leaf, title: "Receitas", text: "Do vaso para a mesa." },
            { href: INSTAGRAM_URL, icon: Instagram, title: "Comunidade", text: "Mostre o que está crescendo." },
          ].map(({ href, icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 90}>
              <a href={href} className="flex h-full items-center gap-4 rounded-[1.75rem] bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg">
                <Icon className="h-7 w-7 shrink-0 text-[#47734C]" />
                <span className="flex-1">
                  <span className="mc-display block text-2xl text-[#173D2B]">{title}</span>
                  <span className="text-sm text-[#526354]">{text}</span>
                </span>
                <ArrowRight className="h-4 w-4 text-[#C96A3B]" />
              </a>
            </Reveal>
          ))}
        </section>

        {/* ===== SOBRE ===== */}
        <section id="sobre" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 sm:px-8 lg:py-36">
          <div className="mx-auto max-w-2xl">
            <Reveal>
              <div>
                <SectionLabel>Sobre a ManjeriCo</SectionLabel>
                <h2 className="mc-display text-4xl font-light leading-[1.03] tracking-[-0.03em] text-[#173D2B] sm:text-5xl lg:text-[3.6rem]">
                  Começar uma horta <span className="italic text-[#C96A3B]">pode ser simples.</span>
                </h2>
                <p className="mt-6 leading-8 text-[#526354]">
                  A ManjeriCo nasceu para quem quer ter a primeira planta e não sabe por onde começar. Reunimos o necessário e acompanhamos o caminho, da semente à colheita.
                </p>
                <p className="mt-4 leading-8 text-[#526354]">
                  E quando alguma coisa cresce pelas suas mãos, a próxima fica mais fácil.
                </p>
                <button
                  onClick={() => navigate("/guias")}
                  className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#173D2B] underline decoration-[#C96A3B] decoration-2 underline-offset-8 transition hover:text-[#C96A3B]"
                >
                  Ver os guias <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ===== JORNADA INTERATIVA ===== */}
        <section id="jornada" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 sm:px-8 lg:py-28">
          <Reveal>
            <div className="mb-10 max-w-2xl">
              <SectionLabel>Do dia 1 à colheita</SectionLabel>
              <h2 className="mc-display text-4xl font-light leading-[1.05] tracking-[-0.03em] text-[#173D2B] sm:text-5xl">
                Veja sua planta <span className="italic text-[#C96A3B]">crescer.</span>
              </h2>
              <p className="mt-5 leading-8 text-[#526354]">Escolha a semente e arraste os dias. Os prazos são aproximados e mudam com a luz e o clima.</p>
            </div>
          </Reveal>
          <Jornada />
        </section>

        {/* ===== COMO FUNCIONA ===== */}
        <section id="como-funciona" className="relative scroll-mt-24 overflow-hidden bg-[#173D2B] px-5 py-24 text-[#F8F4E9] sm:px-8 lg:py-36">
          <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-40 -left-20 h-[28rem] w-[28rem] rounded-full border border-white/10" />
          <div className="relative mx-auto max-w-7xl">
            <Reveal>
              <div className="max-w-2xl">
                <SectionLabel light>O ciclo ManjeriCo</SectionLabel>
                <h2 className="mc-display text-4xl font-light leading-[1.03] tracking-[-0.03em] sm:text-5xl lg:text-[3.6rem]">
                  Plante, cuide e <span className="italic text-[#D98A60]">colha.</span>
                </h2>
                <p className="mt-6 max-w-xl leading-8 text-white/70">
                  A jardinagem se aprende aos poucos. Cada etapa é uma pequena conquista.
                </p>
              </div>
            </Reveal>

            <div className="relative mt-16 grid gap-5 md:grid-cols-3">
              <div className="pointer-events-none absolute left-[16%] right-[16%] top-[3.1rem] hidden h-px bg-gradient-to-r from-transparent via-white/25 to-transparent md:block" />
              {steps.map((step, i) => (
                <Reveal key={step.number} delay={i * 120}>
                  <article className="group relative h-full rounded-[1.75rem] border border-white/15 bg-white/[0.04] p-8 transition duration-500 hover:border-[#D98A60]/60 hover:bg-white/[0.07] sm:p-10">
                    <div className="flex items-center justify-between">
                      <p className="mc-display text-6xl font-light italic text-[#D98A60]">{step.number}</p>
                      <step.icon className="h-6 w-6 text-white/45 transition group-hover:text-[#D98A60]" />
                    </div>
                    <h3 className="mc-display mt-10 text-3xl">{step.title}</h3>
                    <p className="mt-3 leading-7 text-white/70">{step.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal delay={200}>
              <div className="mt-12 grid gap-6 rounded-[1.75rem] border border-white/15 p-7 sm:grid-cols-3 sm:p-9">
                {[
                  { icon: Sun, title: "Luz", text: "Observe a luminosidade que cada espécie pede." },
                  { icon: Droplets, title: "Água", text: "Regue com atenção, sem excessos." },
                  { icon: Heart, title: "Paciência", text: "Plantas têm tempo próprio. Aproveite o caminho." },
                ].map(({ icon: Icon, title, text }) => (
                  <div key={title} className="flex items-start gap-4">
                    <Icon className="mt-1 h-5 w-5 shrink-0 text-[#D98A60]" />
                    <div>
                      <p className="font-semibold">{title}</p>
                      <p className="mt-1 text-sm leading-6 text-white/65">{text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ===== CITAÇÃO ===== */}
        <section className="bg-[#E8EDE4] px-5 py-24 sm:px-8 lg:py-32">
          <Reveal>
            <div className="mx-auto max-w-4xl text-center">
              <Leaf className="mx-auto h-6 w-6 text-[#C96A3B]" />
              <p className="mc-display mt-8 text-3xl font-light italic leading-[1.2] text-[#173D2B] sm:text-5xl lg:text-6xl">
                “Cultivar é abrir espaço para algo novo crescer.”
              </p>
              <div className="mx-auto mt-8 h-px w-16 bg-[#C96A3B]" />
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.26em] text-[#526354]">ManjeriCo</p>
            </div>
          </Reveal>
        </section>

        {/* ===== TESTE ===== */}
        <section id="teste" className="bg-[#E8EDE4] px-5 py-20 sm:px-8 lg:py-28">
          <Reveal>
            <div className="mb-10 text-center">
              <SectionLabel>Teste rápido</SectionLabel>
              <h2 className="mc-display text-4xl font-light leading-[1.05] tracking-[-0.03em] text-[#173D2B] sm:text-5xl">
                Qual semente <span className="italic text-[#C96A3B]">combina com você?</span>
              </h2>
            </div>
          </Reveal>
          <Descubra />
        </section>

        {/* ===== NA MESA ===== */}
        <section className="mx-auto max-w-7xl px-5 pt-20 sm:px-8 lg:pt-28">
          <Reveal>
            <SectionLabel>Na mesa</SectionLabel>
            <h2 className="mc-display text-4xl font-light leading-[1.05] tracking-[-0.03em] text-[#173D2B] sm:text-5xl">
              O sabor do que <span className="italic text-[#C96A3B]">você plantou.</span>
            </h2>
            <Link to="/receitas" className="mb-8 mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#173D2B] underline decoration-[#C96A3B] decoration-2 underline-offset-8">
              Todas as receitas <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
          <NaMesa />
        </section>

        {/* ===== O KIT ===== */}
        <section id="o-kit" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 sm:px-8 lg:py-36">
          <div className="grid items-start gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
            <div className="lg:sticky lg:top-32">
              <Reveal>
                <SectionLabel>O kit iniciante</SectionLabel>
                <h2 className="mc-display text-4xl font-light leading-[1.03] tracking-[-0.03em] text-[#173D2B] sm:text-5xl lg:text-[3.6rem]">
                  Tudo para dar o <span className="italic text-[#C96A3B]">primeiro passo.</span>
                </h2>
                <p className="mt-6 max-w-md leading-8 text-[#526354]">
                  Você não precisa saber tudo sobre jardinagem para começar. A ManjeriCo reúne os materiais essenciais em uma experiência simples, para que você aprenda fazendo.
                </p>
              </Reveal>

              <Reveal delay={120}>
                <PrimaryButton onClick={buy} tone="forest" className="mt-9">
                  Onde encontrar
                </PrimaryButton>
              </Reveal>
            </div>

            <div>
              <div className="grid gap-4 sm:grid-cols-2">
                {kitItems.map(({ icon: Icon, tone, iconColor, title, text, tag }, i) => (
                  <Reveal key={title} delay={i * 90}>
                    <div
                      className={`group relative flex min-h-56 flex-col justify-between overflow-hidden rounded-[1.75rem] ${tone} p-7 transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_28px_44px_-26px_rgba(23,61,43,0.5)]`}
                    >
                      <span className="mc-display absolute right-6 top-5 text-5xl font-light italic text-[#173D2B]/10">{tag}</span>
                      <span className="grid h-12 w-12 place-items-center rounded-full bg-[#F8F4E9]/85">
                        <Icon className={`h-5 w-5 ${iconColor}`} />
                      </span>
                      <div>
                        <p className="mc-display text-2xl text-[#173D2B]">{title}</p>
                        <p className="mt-1.5 text-sm leading-6 text-[#526354]">{text}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ===== PRESENTE (hero2) ===== */}
        <section id="presente" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 sm:px-8 lg:py-36">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-[#F0E1D4]">
            <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#F8F4E9]/60" />
            <div className="relative grid items-center gap-12 p-6 sm:p-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:p-14">
              {/* Imagem */}
              <Reveal>
                <div className="relative">
                  <div className="mc-grain relative overflow-hidden rounded-[2rem] bg-[#E5D7BE] shadow-[0_50px_90px_-40px_rgba(23,61,43,0.6)]">
                    <img
                      src={hero2}
                      alt="Kit Iniciante ManjeriCo em versão para presente"
                      className="aspect-[4/5] w-full object-cover transition duration-[1400ms] ease-out hover:scale-[1.04]"
                      loading="lazy"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#173D2B]/25 via-transparent to-transparent" />
                  </div>
                  <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-[#F8F4E9]/95 px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[#173D2B] backdrop-blur">
                    <Gift className="h-3.5 w-3.5 text-[#C96A3B]" /> Versão presente
                  </span>
                  <div className="mc-float absolute -bottom-5 right-4 rounded-2xl bg-white px-5 py-4 shadow-[0_24px_50px_-20px_rgba(23,61,43,0.5)] sm:-right-5">
                    <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[#C96A3B]">Um presente que</p>
                    <p className="mc-display text-xl italic leading-tight text-[#173D2B]">cresce com o tempo</p>
                  </div>
                </div>
              </Reveal>

              {/* Conteúdo */}
              <div>
                <Reveal>
                  <SectionLabel>Um presente diferente</SectionLabel>
                  <h2 className="mc-display text-4xl font-light leading-[1.03] tracking-[-0.03em] text-[#173D2B] sm:text-5xl lg:text-[3.4rem]">
                    Presenteie alguém com um <span className="italic text-[#C96A3B]">novo hobby.</span>
                  </h2>
                  <p className="mt-6 max-w-xl leading-8 text-[#526354]">
                    Em vez de mais um objeto, uma experiência. O kit chega pronto para a pessoa começar, sem exigir nenhuma experiência, e vira um momento de calma para quem ama plantas ou quer aprender algo novo.
                  </p>
                </Reveal>

                <Reveal delay={100}>
                  <div className="mt-8 flex flex-wrap gap-2.5">
                    {occasions.map((o) => (
                      <span key={o} className="rounded-full border border-[#173D2B]/15 bg-[#F8F4E9]/70 px-4 py-2 text-xs font-medium text-[#173D2B]">
                        {o}
                      </span>
                    ))}
                  </div>
                </Reveal>

                <Reveal delay={260}>
                  <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <PrimaryButton onClick={buy} tone="forest">Onde encontrar</PrimaryButton>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* ===== COMUNIDADE ===== */}
        <section id="comunidade" className="scroll-mt-24 bg-[#E8EDE4] px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto max-w-5xl">
            <Reveal>
              <div className="max-w-2xl">
                <SectionLabel>Comunidade</SectionLabel>
                <h2 className="mc-display text-4xl font-light leading-[1.05] tracking-[-0.03em] text-[#173D2B] sm:text-5xl">
                  Toda primeira colheita <span className="italic text-[#C96A3B]">tem uma história.</span>
                </h2>
                <p className="mt-6 leading-8 text-[#526354]">
                  Registre cada momento e publique com #MinhaPrimeiraColheita, marcando a @manjerico.oficial.
                </p>
              </div>
            </Reveal>
            <ol className="mt-12 grid gap-4 sm:grid-cols-4">
              {["Plantei", "Nasceu", "Cresceu", "Colhi"].map((moment, i) => (
                <Reveal key={moment} delay={i * 90}>
                  <li className="rounded-[1.75rem] bg-[#F8F4E9] p-7">
                    <span className="mc-display text-4xl font-light italic text-[#C96A3B]">0{i + 1}</span>
                    <p className="mc-display mt-4 text-2xl text-[#173D2B]">{moment}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
            <Reveal delay={200}>
              <PrimaryButton onClick={() => window.open(INSTAGRAM_URL, "_blank", "noopener,noreferrer")} className="mt-10">
                Ver no Instagram
              </PrimaryButton>
            </Reveal>
          </div>
        </section>

        {/* ===== FAQ ===== */}
        <section id="duvidas" className="scroll-mt-24 bg-white/60 px-5 py-24 sm:px-8 lg:py-36">
          <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <Reveal>
              <div className="lg:sticky lg:top-32">
                <SectionLabel>Dúvidas frequentes</SectionLabel>
                <h2 className="mc-display text-4xl font-light leading-[1.05] tracking-[-0.03em] text-[#173D2B] sm:text-5xl">
                  Antes de <span className="italic text-[#C96A3B]">começar.</span>
                </h2>
                <p className="mt-5 max-w-sm text-sm leading-7 text-[#526354]">
                  Reunimos as respostas para as perguntas mais comuns.
                </p>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="divide-y divide-[#173D2B]/10 border-y border-[#173D2B]/10">
                {faqs.map((faq, index) => {
                  const open = openFaq === index;
                  return (
                    <div key={faq.question}>
                      <button
                        className="flex w-full items-center justify-between gap-6 py-6 text-left"
                        onClick={() => setOpenFaq(open ? null : index)}
                        aria-expanded={open}
                      >
                        <span className="mc-display text-lg text-[#173D2B] sm:text-xl">{faq.question}</span>
                        <span
                          className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition ${
                            open ? "border-[#C96A3B] bg-[#C96A3B] text-white" : "border-[#173D2B]/20 text-[#173D2B]"
                          }`}
                        >
                          <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
                        </span>
                      </button>
                      <div className={`grid transition-all duration-300 ease-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                        <div className="overflow-hidden">
                          <p className="max-w-2xl pb-6 pr-12 text-sm leading-7 text-[#526354]">{faq.answer}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ===== CTA FINAL ===== */}
        <section className="px-5 py-24 sm:px-8 lg:py-32">
          <Reveal>
            <div className="mc-grain relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-[#173D2B] text-[#F8F4E9]">
              <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full border border-white/10" />
              <div className="pointer-events-none absolute -bottom-24 left-1/3 h-80 w-80 rounded-full border border-white/10" />
              <div className="relative grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
                <div className="px-7 py-16 sm:px-16 sm:py-20">
                  <Sparkles className="h-7 w-7 text-[#D98A60]" />
                  <h2 className="mc-display mt-6 text-4xl font-light leading-[1.03] tracking-[-0.03em] sm:text-6xl">
                    O que você vai <span className="italic text-[#D98A60]">colher primeiro?</span>
                  </h2>
                  <p className="mt-6 max-w-md leading-8 text-white/70">
                    Plantou? Mostre para a gente. Sua planta também faz parte da história da ManjeriCo.
                  </p>
                  <div className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
                    <PrimaryButton onClick={() => window.open(INSTAGRAM_URL, "_blank", "noopener,noreferrer")} tone="terracotta">Seguir no Instagram</PrimaryButton>
                  </div>
                </div>
                <div className="relative hidden h-full min-h-[26rem] lg:block">
                  <img src={hero} alt="" className="absolute inset-0 h-full w-full object-cover opacity-90" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#173D2B] via-[#173D2B]/30 to-transparent" />
                </div>
              </div>
            </div>
          </Reveal>
        </section>

      </main>

      {/* ===== FOOTER ===== */}
      <footer className="bg-[#0F2B1E] px-5 py-16 text-[#F8F4E9] sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <BrandMark light />
            <p className="mc-display mt-6 max-w-xs text-xl italic text-white/70">Sua primeira colheita começa aqui.</p>
          </div>
          <div>
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-[#D98A60]">Explorar</p>
            <ul className="mt-5 space-y-3 text-sm text-white/75">
              <li>
                <Link to="/guias" className="transition hover:text-white">Guias de cultivo</Link>
              </li>
              <li>
                <Link to="/receitas" className="transition hover:text-white">Receitas</Link>
              </li>
              {navItems.map((item) => (
                <li key={item.id}>
                  <button onClick={() => scrollToSection(item.id)} className="transition hover:text-white">
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-[#D98A60]">Fale com a gente</p>
            <ul className="mt-5 space-y-3 text-sm text-white/75">
              <li>
                <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition hover:text-white">
                  <Instagram className="h-4 w-4" /> Instagram
                </a>
              </li>
              <li>
                <button onClick={buy} className="inline-flex items-center gap-2 transition hover:text-white">
                  <Truck className="h-4 w-4" /> Onde encontrar
                </button>
              </li>
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-14 max-w-7xl border-t border-white/10 pt-6 text-xs leading-6 text-white/45">
          © {new Date().getFullYear()} ManjeriCo. Todos os direitos reservados. 
        </div>
      </footer>

    </div>
  );
}
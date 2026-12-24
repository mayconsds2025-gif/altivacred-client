import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { Instagram } from "lucide-react";
import logo from "../assets/Logotipo.webp";

export const INSTAGRAM_URL = "https://www.instagram.com/manjerico.oficial/";

export function track(event: string) {
  const fbq = (window as any).fbq;
  if (typeof fbq === "function") fbq("trackCustom", event);
}

export function InstagramCta({ text }: { text: string }) {
  return (
    <a
      href={INSTAGRAM_URL}
      target="_blank"
      rel="noreferrer"
      className="flex w-full items-center justify-center gap-3 rounded-full bg-[var(--accent,#C96A3B)] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#B75B32]"
    >
      <Instagram className="h-4 w-4" /> {text}
    </a>
  );
}

export default function Layout({ title, children }: { title: string; children: React.ReactNode }) {
  useEffect(() => {
    document.title = `${title} | ManjeriCo`;
    window.scrollTo(0, 0);
  }, [title]);

  return (
    <div className="mc-sans min-h-screen bg-[#F8F4E9] text-[#24382B] antialiased">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..600;1,9..144,300..600&family=Inter:wght@400;500;600;700&display=swap');
        .mc-sans { font-family: 'Inter', ui-sans-serif, system-ui, sans-serif; }
        .mc-display { font-family: 'Fraunces', Georgia, 'Times New Roman', serif; }
        @keyframes mc-enter { from { opacity: 0; transform: translateY(14px); } }
        .mc-enter { animation: mc-enter .55s cubic-bezier(.22,1,.36,1); }
        @media (prefers-reduced-motion: reduce) { .mc-enter { animation: none; } }
      `}</style>
      <header className="sticky top-0 z-30 border-b border-[#173D2B]/10 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-xl items-center justify-between px-5 py-2">
          <Link to="/" aria-label="ManjeriCo — início">
            <img src={logo} alt="ManjeriCo" className="h-14 w-auto object-contain" />
          </Link>
          <nav className="flex gap-5 text-sm font-medium text-[#173D2B]">
            <Link to="/guias">Guias</Link>
            <Link to="/receitas">Receitas</Link>
          </nav>
        </div>
      </header>
      <main key={title} className="mc-enter mx-auto max-w-xl px-5 py-8">{children}</main>
    </div>
  );
}

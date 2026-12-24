import React, { useState } from "react";
import { Check, Instagram, Share2 } from "lucide-react";
import { INSTAGRAM_URL, track } from "./Layout";
import { HASHTAG } from "./Momento";
import Planta from "./Planta";
import { Plant, plants } from "./dados";

// Tela de comemoração no fim do guia: parabeniza e leva ao Instagram da marca.
export default function Parabens({ plant }: { plant: Plant }) {
  const [copied, setCopied] = useState(false);
  const caption = `Plantei minha primeira planta: ${plants[plant].name.toLowerCase()}! ${HASHTAG} @manjerico.oficial`;

  const copy = async () => {
    try { await navigator.clipboard.writeText(caption); setCopied(true); } catch {}
  };
  const share = async () => {
    track("CompartilharConclusao");
    try {
      if (navigator.share) await navigator.share({ text: caption });
      else await copy();
    } catch {}
  };

  return (
    <div className="text-center">
      <style>{`
        @keyframes mc-fall { 0% { transform: translateY(-20px) rotate(0); opacity: 0 } 15% { opacity: 1 } 100% { transform: translateY(230px) rotate(300deg); opacity: 0 } }
        .mc-fall { animation: mc-fall 2.8s ease-in forwards; opacity: 0 }
        @media (prefers-reduced-motion: reduce) { .mc-fall { display: none } }
      `}</style>
      <div className="relative h-52 overflow-hidden rounded-[2rem] bg-[var(--deep)] p-2">
        <Planta stage={4} plant={plant} />
        {Array.from({ length: 16 }, (_, i) => (
          <span key={i} aria-hidden="true" className="mc-fall pointer-events-none absolute top-0 h-3 w-2 rounded-[100%_0]"
            style={{ left: `${(i * 37) % 96 + 2}%`, animationDelay: `${(i % 6) * 0.18}s`, background: ["var(--accent)", "#8FBF87", "#E5D7BE"][i % 3] }} />
        ))}
      </div>
      <p className="mt-5 text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-[var(--accent)]">Parabéns!</p>
      <h1 className="mc-display mt-2 text-[2rem] font-light leading-tight text-[var(--title)]">
        Você plantou sua <span className="italic text-[var(--accent)]">primeira planta.</span>
      </h1>
      <p className="mt-3 text-sm leading-6 text-[var(--muted)]">Isso merece ser visto. Poste uma foto e marque a ManjeriCo.</p>

      <div className="mt-4 rounded-2xl bg-[var(--card)] p-4 text-left">
        <p className="text-xs font-semibold text-[var(--muted)]">Sua legenda pronta</p>
        <p className="mt-1 select-text text-sm leading-6">{caption}</p>
      </div>

      <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" onClick={() => { copy(); track("InstagramConclusao"); }}
        className="mt-4 flex w-full items-center justify-center gap-3 rounded-full bg-[var(--accent)] px-6 py-4 text-sm font-semibold text-white">
        <Instagram className="h-4 w-4" /> Ir para o Instagram da ManjeriCo
      </a>
      <p className="mt-2 text-xs text-[var(--muted)]" aria-live="polite">{copied ? <span className="inline-flex items-center gap-1"><Check className="h-3 w-3" /> Legenda copiada. É só colar no seu post.</span> : "Ao tocar, a legenda é copiada."}</p>
      <button onClick={share} className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-[var(--line)] px-6 py-3 text-sm font-semibold text-[var(--title)]">
        <Share2 className="h-4 w-4" /> Compartilhar em outro app
      </button>
    </div>
  );
}

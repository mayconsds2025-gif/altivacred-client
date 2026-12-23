import React, { useState } from "react";
import { Camera, Check, Share2 } from "lucide-react";
import { track } from "./Layout";

export const HASHTAG = "#MinhaPrimeiraColheita";

export default function Momento({ title, ask, caption }: { title: string; ask: string; caption: string }) {
  const [copied, setCopied] = useState(false);
  const text = `${caption} ${HASHTAG} @manjerico.oficial`;

  const share = async () => {
    track("CompartilharMomento");
    try {
      if (navigator.share) await navigator.share({ text });
      else { await navigator.clipboard.writeText(text); setCopied(true); }
    } catch {}
  };

  return (
    <div className="mt-5 rounded-2xl bg-[var(--deep,#173D2B)] p-5 text-[var(--onDeep,#F8F4E9)]">
      <p className="flex items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[var(--accent,#D98A60)]"><Camera className="h-4 w-4" /> Momento para registrar</p>
      <p className="mc-display mt-2 text-2xl">{title}</p>
      <p className="mt-1 text-sm leading-6 opacity-80">{ask}</p>
      <button onClick={share} className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent,#C96A3B)] px-5 py-3 text-sm font-semibold">
        {copied ? <><Check className="h-4 w-4" /> Legenda copiada</> : <><Share2 className="h-4 w-4" /> Compartilhar este momento</>}
      </button>
    </div>
  );
}

export const momentos = [
  { title: "O dia em que tudo começou", ask: "Fotografe o vaso recém-plantado. É o seu antes.", caption: "Plantei hoje!" },
  { title: "Ele nasceu", ask: "De perto, com luz natural: o primeiro broto merece.", caption: "Meu primeiro broto nasceu!" },
  { title: "Já tem cara de planta", ask: "Compare com a foto do primeiro dia.", caption: "Olha o quanto cresceu." },
  { title: "Cresceu com você", ask: "Mostre o tamanho dela ao lado da sua mão.", caption: "Cuidando e vendo crescer." },
  { title: "Sua primeira colheita", ask: "Fotografe o que colheu, e depois o prato.", caption: "Colhi o que eu plantei!" },
];

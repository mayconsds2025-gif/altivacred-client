import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, RotateCcw } from "lucide-react";
import { track } from "./Layout";
import Planta from "./Planta";
import { Plant, plants } from "./dados";
import { fichas } from "./temas";

// Teste de três perguntas; cada resposta soma um ponto para uma das sementes.
const perguntas: { q: string; a: [string, Plant][] }[] = [
  { q: "Na sua mesa, o que não pode faltar?", a: [["Uma massa bem perfumada", "manjericao"], ["Um prato com ardor", "malagueta"]] },
  { q: "Quanto você quer esperar pela primeira colheita?", a: [["Quero ver resultado logo", "manjericao"], ["Posso esperar alguns meses", "malagueta"]] },
  { q: "Como é o sol onde o vaso vai ficar?", a: [["Algumas horas por dia", "manjericao"], ["Sol forte por boa parte do dia", "malagueta"]] },
];

export default function Descubra() {
  const [respostas, setRespostas] = useState<Plant[]>([]);
  const fim = respostas.length === perguntas.length;
  const planta: Plant = respostas.filter((r) => r === "malagueta").length >= 2 ? "malagueta" : "manjericao";

  return (
    <div className="mx-auto max-w-xl rounded-[2rem] bg-white p-6 shadow-[0_40px_80px_-50px_rgba(23,61,43,0.6)] sm:p-9" aria-live="polite">
      {!fim ? (
        <>
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[#C96A3B]">Pergunta {respostas.length + 1} de {perguntas.length}</p>
          <p className="mc-display mt-3 text-2xl text-[#173D2B] sm:text-3xl">{perguntas[respostas.length].q}</p>
          <div className="mt-6 space-y-3">
            {perguntas[respostas.length].a.map(([texto, valor]) => (
              <button key={texto} onClick={() => { const next = [...respostas, valor]; setRespostas(next); if (next.length === perguntas.length) track("TesteSemente"); }}
                className="flex w-full items-center justify-between gap-4 rounded-2xl border border-[#173D2B]/15 p-5 text-left font-semibold text-[#173D2B] transition hover:border-[#C96A3B] hover:bg-[#F8F4E9]">
                {texto}<ArrowRight className="h-4 w-4 shrink-0 text-[#C96A3B]" />
              </button>
            ))}
          </div>
        </>
      ) : (
        <div className="text-center">
          <div className="rounded-[1.5rem] bg-[#173D2B] py-4"><Planta stage={4} plant={planta} /></div>
          <p className="mt-5 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[#C96A3B]">Sua semente é</p>
          <p className="mc-display mt-2 text-3xl text-[#173D2B]">{plants[planta].name}</p>
          <p className="mc-display mt-1 text-lg italic text-[#526354]">{fichas[planta].frase}</p>
          <p className="mt-3 text-sm leading-6 text-[#526354]">{plants[planta].tagline} Colheita em {plants[planta].harvest}.</p>
          <Link to="/guia/iniciante" className="mt-6 flex items-center justify-center gap-2 rounded-full bg-[#173D2B] px-6 py-4 text-sm font-semibold text-white">Ver como cultivar <ArrowRight className="h-4 w-4" /></Link>
          <button onClick={() => setRespostas([])} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#526354]"><RotateCcw className="h-4 w-4" /> Refazer</button>
        </div>
      )}
    </div>
  );
}

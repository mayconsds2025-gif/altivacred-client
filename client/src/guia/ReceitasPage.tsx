import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Clock } from "lucide-react";
import Layout, { InstagramCta } from "./Layout";
import { Plant, launched, plants, recipes } from "./dados";

export default function ReceitasPage() {
  const [filter, setFilter] = useState<Plant | "todas">("todas");
  const list = recipes
    .filter((r) => launched.includes(r.plant) && (filter === "todas" || r.plant === filter))
    .sort((a, b) => Number(!!b.first) - Number(!!a.first));
  const options: [Plant | "todas", string][] = [["todas", "Todas"], ["manjericao", "Manjericão"], ["malagueta", "Malagueta"]];

  return (
    <Layout title="Receitas">
      <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#C96A3B]">Cozinha ManjeriCo</p>
      <h1 className="mc-display mt-3 text-4xl font-light text-[#173D2B] sm:text-5xl">
        Da colheita <span className="italic text-[#C96A3B]">para a mesa.</span>
      </h1>
      <p className="mt-4 leading-7 text-[#526354]">Receitas para dar destino ao que você cultivou.</p>
      <div className="mt-6 flex gap-2">
        {options.map(([key, label]) => (
          <button key={key} onClick={() => setFilter(key)} aria-pressed={filter === key} className={`rounded-full border px-4 py-2 text-sm font-semibold ${filter === key ? "border-[#173D2B] bg-[#173D2B] text-white" : "border-[#173D2B]/20 bg-white text-[#173D2B]"}`}>{label}</button>
        ))}
      </div>
      <div className="mt-5 space-y-4">
        {list.map((r) => (
          <Link key={r.slug} to={`/receitas/${r.slug}`} className="block overflow-hidden rounded-[1.75rem] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <div className={`px-6 py-3 text-[0.65rem] font-semibold uppercase tracking-[0.2em] ${r.plant === "manjericao" ? "bg-[#DCE6D8] text-[#173D2B]" : "bg-[#F0E1D4] text-[#B75B32]"}`}>{plants[r.plant].name} · {r.first ? "Primeira colheita" : "Colheita farta"}</div>
            <div className="p-6">
              <h2 className="mc-display text-2xl text-[#173D2B]">{r.title}</h2>
              <p className="mt-2 text-sm leading-6 text-[#526354]">{r.summary}</p>
              <p className="mt-4 flex items-center gap-2 text-xs font-semibold text-[#173D2B]"><Clock className="h-4 w-4" /> {r.time} · {r.level}<ArrowRight className="ml-auto h-4 w-4 text-[#C96A3B]" /></p>
            </div>
          </Link>
        ))}
      </div>
      <div className="mt-10"><InstagramCta text="Poste seu prato no Instagram" /></div>
    </Layout>
  );
}

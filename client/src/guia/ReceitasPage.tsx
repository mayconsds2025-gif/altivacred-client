import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Clock, Search } from "lucide-react";
import Layout, { InstagramCta } from "./Layout";
import { Plant, launched, plants, recipes } from "./dados";
import ArteReceita from "./ArteReceita";

const momentos = [["todas", "Tudo"], ["primeira", "Primeira colheita"], ["rapida", "Até 15 min"], ["farta", "Colheita farta"]] as const;
const semAcento = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export default function ReceitasPage() {
  const [filter, setFilter] = useState<Plant | "todas">("todas");
  const [momento, setMomento] = useState<(typeof momentos)[number][0]>("todas");
  const [busca, setBusca] = useState("");
  const disponiveis = recipes.filter((r) => launched.includes(r.plant));
  const list = disponiveis
    .filter((r) => filter === "todas" || r.plant === filter)
    .filter((r) => momento === "todas" || (momento === "primeira" ? r.first : momento === "farta" ? !r.first : parseInt(r.time, 10) <= 15))
    .filter((r) => semAcento([r.title, ...r.ingredients.map(([, t]) => t)].join(" ")).includes(semAcento(busca.trim())))
    .sort((a, b) => Number(!!b.first) - Number(!!a.first));
  const options: [Plant | "todas", string][] = [["todas", "Todas"], ["manjericao", "Manjericão"], ["malagueta", "Malagueta"]];
  const destaque = disponiveis.find((r) => r.slug === "pesto")!;
  const chip = (ativo: boolean) => `shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition ${ativo ? "border-[#173D2B] bg-[#173D2B] text-white" : "border-[#173D2B]/20 bg-white text-[#173D2B]"}`;

  return (
    <Layout title="Receitas">
      <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#C96A3B]">Cozinha ManjeriCo</p>
      <h1 className="mc-display mt-3 text-4xl font-light text-[#173D2B] sm:text-5xl">
        Da colheita <span className="italic text-[#C96A3B]">para a mesa.</span>
      </h1>
      <p className="mt-4 leading-7 text-[#526354]">Do primeiro ramo à colheita farta: {disponiveis.length} jeitos de provar o que você plantou.</p>

      <Link to={`/receitas/${destaque.slug}`} className="mt-6 block overflow-hidden rounded-[2rem] bg-[#173D2B] text-[#F8F4E9] shadow-lg transition hover:-translate-y-1">
        <ArteReceita slug={destaque.slug} className="h-56 w-full" />
        <span className="block p-6">
          <span className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-[#D98A60]">Receita em destaque</span>
          <span className="mc-display mt-2 block text-3xl">{destaque.title}</span>
          <span className="mt-2 block text-sm leading-6 opacity-75">{destaque.summary}</span>
        </span>
      </Link>

      <label className="mt-6 flex items-center gap-3 rounded-full border border-[#173D2B]/15 bg-white px-5 py-3">
        <Search className="h-4 w-4 text-[#C96A3B]" />
        <input value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="O que você tem em casa? Ex.: tomate" aria-label="Buscar receita ou ingrediente" className="w-full bg-transparent text-base outline-none" />
      </label>
      <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
        {options.map(([key, label]) => <button key={key} onClick={() => setFilter(key)} aria-pressed={filter === key} className={chip(filter === key)}>{label}</button>)}
      </div>
      <div className="mt-2 flex gap-2 overflow-x-auto pb-1">
        {momentos.map(([key, label]) => <button key={key} onClick={() => setMomento(key)} aria-pressed={momento === key} className={chip(momento === key)}>{label}</button>)}
      </div>

      <p className="mt-4 text-xs font-semibold text-[#526354]" aria-live="polite">{list.length} {list.length === 1 ? "receita" : "receitas"}</p>
      <div className="mt-2 grid grid-cols-2 gap-3">
        {list.map((r) => (
          <Link key={r.slug} to={`/receitas/${r.slug}`} className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <ArteReceita slug={r.slug} className="h-28 w-full sm:h-36" />
            <span className="flex flex-1 flex-col p-4">
              <span className={`text-[0.6rem] font-semibold uppercase tracking-[0.16em] ${r.plant === "manjericao" ? "text-[#47734C]" : "text-[#B75B32]"}`}>{plants[r.plant].name}</span>
              <span className="mc-display mt-1 flex-1 text-lg leading-tight text-[#173D2B]">{r.title}</span>
              <span className="mt-3 flex items-center gap-1.5 text-xs text-[#526354]"><Clock className="h-3.5 w-3.5" />{r.time}<ArrowRight className="ml-auto h-4 w-4 text-[#C96A3B]" /></span>
            </span>
          </Link>
        ))}
      </div>
      {!list.length && <p className="mt-4 rounded-2xl bg-white p-5 text-sm">Nada por aqui ainda. Tente outro ingrediente ou toque em "Tudo".</p>}
      <div className="mt-10"><InstagramCta text="Poste seu prato no Instagram" /></div>
    </Layout>
  );
}

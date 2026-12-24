import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Clock } from "lucide-react";
import { plants, recipes } from "./dados";
import ArteReceita from "./ArteReceita";

const destaques = ["limonada", "ovos-com-malagueta", "pesto", "geleia", "bruschetta", "molho-de-pimenta"];

export default function NaMesa() {
  return (
    <div className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:scroll-px-8 sm:px-8">
      {destaques.map((slug) => recipes.find((r) => r.slug === slug)).map((r) => r && (
        <Link key={r.slug} to={`/receitas/${r.slug}`} className="flex w-64 shrink-0 snap-start flex-col overflow-hidden rounded-[1.75rem] bg-white transition hover:-translate-y-1 hover:shadow-lg sm:w-72">
          <ArteReceita slug={r.slug} className="h-40 w-full" />
          <span className="flex flex-1 flex-col p-6">
          <span className={`self-start rounded-full px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] ${r.plant === "manjericao" ? "bg-[#DCE6D8] text-[#173D2B]" : "bg-[#F0E1D4] text-[#B75B32]"}`}>{plants[r.plant].name}</span>
          <span className="mc-display mt-4 text-2xl text-[#173D2B]">{r.title}</span>
          <span className="mt-2 flex-1 text-sm leading-6 text-[#526354]">{r.summary}</span>
          <span className="mt-5 flex items-center gap-2 text-xs font-semibold text-[#173D2B]"><Clock className="h-4 w-4" />{r.time} · {r.level}<ArrowRight className="ml-auto h-4 w-4 text-[#C96A3B]" /></span>
          </span>
        </Link>
      ))}
    </div>
  );
}

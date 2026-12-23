import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CalendarDays, ChefHat, ChevronDown, LifeBuoy } from "lucide-react";
import Layout, { InstagramCta } from "./Layout";
import Planta from "./Planta";
import { problems } from "./dados";

export default function GuiasPage() {
  const [aberto, setAberto] = useState<string | null>(null);
  return (
    <Layout title="Guias de cultivo">
      <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#C96A3B]">Guias ManjeriCo</p>
      <h1 className="mc-display mt-3 text-4xl font-light text-[#173D2B] sm:text-5xl">
        Qual é o <span className="italic text-[#C96A3B]">seu kit?</span>
      </h1>
      <p className="mt-4 leading-7 text-[#526354]">Do primeiro dia à colheita, no seu ritmo.</p>
      <Link to="/guia/iniciante" className="mt-6 block overflow-hidden rounded-[1.75rem] bg-[#173D2B] text-[#F8F4E9] shadow-lg transition hover:-translate-y-1">
        <div className="pt-4"><Planta stage={3} plant="manjericao" /></div>
        <div className="flex items-center justify-between p-6">
          <span>
            <span className="mc-display block text-3xl">Kit Iniciante</span>
            <span className="mt-1 block text-sm opacity-70">Manjericão ou pimenta malagueta</span>
          </span>
          <ArrowRight className="h-6 w-6 text-[#D98A60]" />
        </div>
      </Link>
      <ul className="mt-6 space-y-3">
        {[
          { icon: CalendarDays, text: "Acompanhe a etapa em que sua planta está" },
          { icon: LifeBuoy, text: "Resolva os problemas mais comuns" },
          { icon: ChefHat, text: "Descubra o que fazer com a colheita" },
        ].map(({ icon: Icon, text }) => (
          <li key={text} className="flex items-center gap-4 rounded-2xl bg-white p-4 text-sm font-semibold text-[#173D2B]"><Icon className="h-5 w-5 shrink-0 text-[#47734C]" />{text}</li>
        ))}
      </ul>
      <h2 className="mc-display mt-12 text-3xl font-light text-[#173D2B]">Algo não saiu <span className="italic text-[#C96A3B]">como esperado?</span></h2>
      <p className="mt-2 text-sm leading-6 text-[#526354]">Toque no que você está vendo.</p>
      <div className="mt-4 space-y-2">
        {problems.map((p) => {
          const open = aberto === p.label;
          return (
            <div key={p.label} className="rounded-2xl bg-white">
              <button aria-expanded={open} onClick={() => setAberto(open ? null : p.label)} className="flex w-full items-center justify-between p-4 text-left text-sm font-semibold text-[#173D2B]">
                {p.label}<ChevronDown className={`h-4 w-4 text-[#C96A3B] transition-transform ${open ? "rotate-180" : ""}`} />
              </button>
              {open && (
                <div className="mc-enter px-4 pb-4 text-sm leading-6 text-[#526354]">
                  <p><strong className="text-[#173D2B]">Causas comuns:</strong> {p.causes.join("; ")}.</p>
                  <p className="mt-2 rounded-xl bg-[#E8EDE4] p-3">{p.fix}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div className="mt-10"><InstagramCta text="Acompanhe a ManjeriCo" /></div>
    </Layout>
  );
}

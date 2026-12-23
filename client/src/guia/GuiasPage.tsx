import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CalendarDays, ChefHat, LifeBuoy } from "lucide-react";
import Layout, { InstagramCta } from "./Layout";
import Planta from "./Planta";

export default function GuiasPage() {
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
      <div className="mt-10"><InstagramCta text="Acompanhe a ManjeriCo" /></div>
    </Layout>
  );
}

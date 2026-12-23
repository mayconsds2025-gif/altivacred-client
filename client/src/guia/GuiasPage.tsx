import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sprout } from "lucide-react";
import Layout from "./Layout";

export default function GuiasPage() {
  return (
    <Layout title="Guias de cultivo">
      <h1 className="mc-display text-4xl font-light text-[#173D2B]">
        Qual é o <span className="italic text-[#C96A3B]">seu kit?</span>
      </h1>
      <Link
        to="/guia/iniciante"
        className="mt-8 flex items-center gap-4 rounded-3xl bg-white p-6 shadow-sm"
      >
        <Sprout className="h-8 w-8 text-[#47734C]" />
        <span className="mc-display flex-1 text-2xl text-[#173D2B]">Kit Iniciante</span>
        <ArrowRight className="h-5 w-5 text-[#C96A3B]" />
      </Link>
    </Layout>
  );
}

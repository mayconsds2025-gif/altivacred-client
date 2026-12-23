import React from "react";
import Layout, { InstagramCta } from "./Layout";

const recipes = [
  { title: "Pesto de manjericão", ingredients: "Um punhado de manjericão, 1 dente de alho, queijo ralado, castanhas, azeite e sal.", how: "Bata tudo até virar um creme. Sirva com massa ou torrada." },
  { title: "Malagueta em conserva", ingredients: "Pimentas malagueta, vinagre e uma pitada de sal.", how: "Lave e seque as pimentas, coloque em um pote limpo, cubra com vinagre e guarde na geladeira." },
];

export default function ReceitasPage() {
  return (
    <Layout title="Receitas">
      <h1 className="mc-display text-4xl font-light text-[#173D2B]">
        Da colheita <span className="italic text-[#C96A3B]">para a mesa.</span>
      </h1>
      {recipes.map((r) => (
        <details key={r.title} className="mt-4 rounded-3xl bg-white p-6 shadow-sm">
          <summary className="mc-display cursor-pointer text-2xl text-[#173D2B]">{r.title}</summary>
          <p className="mt-4 leading-7">{r.ingredients}</p>
          <p className="mt-2 leading-7 text-[#526354]">{r.how}</p>
        </details>
      ))}
      <div className="mt-10">
        <InstagramCta text="Poste seu prato no Instagram" />
      </div>
    </Layout>
  );
}

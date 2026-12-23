import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Droplets, Package, Scissors, Sprout, Sun } from "lucide-react";
import Layout, { InstagramCta, track } from "./Layout";

type Plant = "manjericao" | "malagueta";

const plants: Record<Plant, { name: string; light: string; lightMore: string; sprout: string; harvest: string; harvestMore: string }> = {
  manjericao: {
    name: "Manjericão",
    light: "Deixe o vaso perto de uma janela com sol por 4 a 6 horas.",
    lightMore: "Manjericão gosta de calor. Evite vento frio.",
    sprout: "Costuma nascer em 1 a 2 semanas.",
    harvest: "Em cerca de 2 meses, colha as pontas, logo acima de um par de folhas.",
    harvestMore: "Retire as flores quando aparecerem, para a planta continuar dando folhas.",
  },
  malagueta: {
    name: "Pimenta malagueta",
    light: "Deixe o vaso no lugar com mais sol da casa.",
    lightMore: "A malagueta gosta de calor e sol direto. Se a planta ficar grande, passe para um vaso maior.",
    sprout: "Costuma levar de 2 a 4 semanas. Tenha paciência.",
    harvest: "Depois de alguns meses, colha as pimentas quando ficarem vermelhas.",
    harvestMore: "Lave as mãos depois de colher, não toque nos olhos e deixe longe de crianças e animais.",
  },
};

// Cada tela: uma frase de ação e, se precisar, um "saiba mais".
const buildSteps = (plant: (typeof plants)[Plant]) => [
  { icon: Package, title: "Prepare o vaso", text: "Coloque o substrato, deixando um dedo abaixo da borda.", more: "Se o vaso tiver furo no fundo, apoie em um pratinho para a água escorrer." },
  { icon: Sprout, title: "Plante", text: "Espalhe poucas sementes e cubra com uma camada fina de substrato.", more: "Semente muito funda demora ou não nasce." },
  { icon: Droplets, title: "Regue", text: "Deixe a terra úmida, sem encharcar.", more: "Toque na terra com o dedo: se estiver seca, regue. Borrifar evita que as sementes saiam do lugar." },
  { icon: Sun, title: "Dê luz", text: plant.light, more: plant.lightMore },
  { icon: Sprout, title: "Primeiro broto", text: plant.sprout, more: "Continue mantendo a terra úmida. Nasceu? Comemore e registre esse momento." },
  { icon: Scissors, title: "Primeira colheita", text: plant.harvest, more: plant.harvestMore },
];

const problems = [
  { label: "Não nasceu", answer: "Espere o prazo do sachê, mantendo a terra úmida e em lugar claro. Passou muito do prazo? Plante de novo, mais raso." },
  { label: "Folha amarela", answer: "Geralmente é água demais. Espere a superfície secar antes de regar de novo." },
  { label: "Planta murcha", answer: "Toque na terra. Seca: regue. Encharcada: pare de regar e deixe escorrer." },
  { label: "Caule fino e comprido", answer: "Está faltando luz. Leve o vaso para um lugar mais claro." },
  { label: "Mofo na terra", answer: "Regue menos e deixe o vaso em um lugar ventilado." },
];

export default function GuiaIniciante() {
  const [plant, setPlant] = useState<Plant | null>(null);
  const [index, setIndex] = useState(0);
  const [problem, setProblem] = useState<number | null>(null);
  const steps = buildSteps(plants[plant ?? "manjericao"]);
  const step = steps[index];
  const Icon = step.icon;

  useEffect(() => track("AbriuGuiaIniciante"), []);

  const navButton = "flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold disabled:opacity-30";

  return (
    <Layout title="Guia do Kit Iniciante">
      <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#C96A3B]">Kit Iniciante</p>

      <h2 className="mc-display mt-2 text-2xl text-[#173D2B]">O que você vai plantar?</h2>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {(Object.keys(plants) as Plant[]).map((key) => (
          <button
            key={key}
            onClick={() => {
              setPlant(key);
              setIndex(0);
              track(key === "manjericao" ? "GuiaManjericao" : "GuiaMalagueta");
            }}
            aria-pressed={plant === key}
            className={`rounded-2xl border px-3 py-4 text-sm font-semibold ${plant === key ? "border-[#173D2B] bg-[#173D2B] text-white" : "border-[#173D2B]/20 bg-white text-[#173D2B]"}`}
          >
            {plants[key].name}
          </button>
        ))}
      </div>

      {plant && (
      <>
      <div className="mt-5 flex gap-1.5">
        {steps.map((s, i) => (
          <button
            key={s.title}
            onClick={() => setIndex(i)}
            aria-label={`Passo ${i + 1}: ${s.title}`}
            className={`h-2 flex-1 rounded-full ${i <= index ? "bg-[#47734C]" : "bg-[#173D2B]/15"}`}
          />
        ))}
      </div>

      <section key={index} className="mt-5 flex min-h-[20rem] flex-col items-center rounded-3xl bg-white p-7 text-center shadow-sm">
        <span className="rounded-full bg-[#E8EDE4] p-5">
          <Icon className="h-10 w-10 text-[#47734C]" />
        </span>
        <h1 className="mc-display mt-5 text-3xl text-[#173D2B]">{step.title}</h1>
        <p className="mt-3 text-lg leading-8">{step.text}</p>
        <details className="mt-4 text-sm leading-6 text-[#526354]">
          <summary className="cursor-pointer font-semibold text-[#C96A3B]">Saiba mais</summary>
          <p className="mt-2">{step.more}</p>
        </details>
      </section>

      <div className="mt-4 flex justify-between">
        <button onClick={() => setIndex(index - 1)} disabled={index === 0} className={`${navButton} border border-[#173D2B]/20 text-[#173D2B]`}>
          <ArrowLeft className="h-4 w-4" /> Voltar
        </button>
        <button onClick={() => setIndex(index + 1)} disabled={index === steps.length - 1} className={`${navButton} bg-[#173D2B] text-white`}>
          Próximo <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      </>
      )}

      <h2 className="mc-display mt-12 text-2xl text-[#173D2B]">Algo deu errado?</h2>
      <div className="mt-4 flex flex-wrap gap-2">
        {problems.map((p, i) => (
          <button
            key={p.label}
            onClick={() => setProblem(problem === i ? null : i)}
            aria-expanded={problem === i}
            className={`rounded-full border px-4 py-2.5 text-sm font-medium ${problem === i ? "border-[#173D2B] bg-[#173D2B] text-white" : "border-[#173D2B]/20 bg-white text-[#173D2B]"}`}
          >
            {p.label}
          </button>
        ))}
      </div>
      {problem !== null && <p className="mt-4 rounded-2xl bg-[#F0E1D4] p-5 leading-7">{problems[problem].answer}</p>}

      <div className="mt-12">
        <InstagramCta text="Mostre sua planta no Instagram" />
        <Link to="/receitas" className="mt-4 block text-center text-sm font-semibold text-[#173D2B] underline decoration-[#D98A60] decoration-2 underline-offset-8">
          Ver receitas
        </Link>
      </div>
    </Layout>
  );
}

import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, ArrowLeft, ArrowRight, CalendarDays, Check, ChevronDown, Droplets, Eye, Sun, Thermometer, Timer } from "lucide-react";
import Layout, { InstagramCta, track } from "./Layout";
import Planta from "./Planta";
import Momento, { momentos } from "./Momento";
import { Plant, plants, problems, recipes } from "./dados";

// Guarda as escolhas só no aparelho da pessoa (sem banco de dados).
function useSaved<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try { const raw = localStorage.getItem(key); return raw ? (JSON.parse(raw) as T) : initial; } catch { return initial; }
  });
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} }, [key, value]);
  return [value, setValue] as const;
}

const today = () => {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};

export default function GuiaIniciante() {
  const [plant, setPlant] = useSaved<Plant | null>("mc-planta", null);
  const [date, setDate] = useSaved<string>("mc-plantio", "");
  const [done, setDone] = useSaved<Record<string, boolean>>("mc-tarefas", {});
  const [chosen, setChosen] = useState<number | null>(null);
  const [problem, setProblem] = useState<number | null>(null);

  useEffect(() => track("AbriuGuiaIniciante"), []);

  const data = plant ? plants[plant] : null;
  const days = date ? Math.max(0, Math.floor((Date.parse(today()) - Date.parse(date)) / 86400000)) : null;
  const current = data && days !== null ? data.stages.reduce((acc, s, i) => (days >= s.from ? i : acc), 0) : 0;
  const index = chosen ?? current;
  const stage = data?.stages[index];
  const completed = stage ? stage.tasks.filter((_, i) => done[`${plant}-${index}-${i}`]).length : 0;

  return (
    <Layout title="Guia do Kit Iniciante">
      <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#C96A3B]">Kit Iniciante · Guia de cultivo</p>
      <h1 className="mc-display mt-3 text-4xl font-light leading-tight text-[#173D2B] sm:text-5xl">
        Sua primeira colheita <span className="italic text-[#C96A3B]">começa aqui.</span>
      </h1>

      <div className="mt-6 grid grid-cols-2 gap-3">
        {(Object.keys(plants) as Plant[]).map((key) => (
          <button
            key={key}
            onClick={() => { setPlant(key); setChosen(null); track(key === "manjericao" ? "GuiaManjericao" : "GuiaMalagueta"); }}
            aria-pressed={plant === key}
            className={`rounded-3xl border p-4 text-left transition ${plant === key ? "border-[#173D2B] bg-[#173D2B] text-white shadow-lg" : "border-[#173D2B]/15 bg-white text-[#173D2B]"}`}
          >
            <span className="mc-display block text-xl leading-tight">{plants[key].name}</span>
            <span className="mt-1 block text-xs italic opacity-70">{plants[key].latin}</span>
            <span className="mt-3 block text-[0.65rem] font-semibold uppercase tracking-[0.18em] opacity-80">{plants[key].level}</span>
          </button>
        ))}
      </div>

      {!data && <p className="mt-6 text-center leading-7 text-[#526354]">Escolha a semente que você vai plantar para montar o seu guia.</p>}

      {data && stage && plant && (
        <>
          <p className="mt-6 leading-7 text-[#526354]">{data.tagline}</p>
          <div className="mt-5 grid grid-cols-2 gap-3">
            {[
              { icon: Timer, label: "Germina em", value: data.germination },
              { icon: CalendarDays, label: "Colhe em", value: data.harvest },
              { icon: Sun, label: "Sol", value: data.sun },
              { icon: Droplets, label: "Água", value: data.water },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="rounded-2xl bg-white p-4">
                <Icon className="h-5 w-5 text-[#47734C]" />
                <p className="mt-2 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-[#526354]">{label}</p>
                <p className="mt-0.5 text-sm font-semibold text-[#173D2B]">{value}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 flex items-center gap-2 text-xs text-[#526354]"><Thermometer className="h-4 w-4" /> {data.climate}. Prazos são médias e variam com clima e luz.</p>

          <section className="mt-8 rounded-[1.75rem] bg-[#173D2B] p-6 text-[#F8F4E9]">
            <label className="block text-sm font-semibold" htmlFor="plantio">Quando você plantou?</label>
            <div className="mt-3 flex gap-2">
              <input id="plantio" type="date" max={today()} value={date} onChange={(e) => { setDate(e.target.value); setChosen(null); }} className="min-w-0 flex-1 rounded-full bg-[#F8F4E9] px-4 py-3 text-sm text-[#173D2B]" />
              <button onClick={() => { setDate(today()); setChosen(null); }} className="rounded-full bg-[#C96A3B] px-5 text-sm font-semibold">Hoje</button>
            </div>
            <Planta stage={index} plant={plant} />
            <p className="mc-display text-center text-2xl">
              {days === null ? "Sua jornada em 5 etapas" : <>Dia {days + 1}: <span className="italic text-[#D98A60]">{data.stages[current].title.toLowerCase()}</span></>}
            </p>
          </section>

          <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
            {data.stages.map((s, i) => (
              <button key={s.title} onClick={() => setChosen(i)} aria-pressed={index === i} className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold ${index === i ? "border-[#173D2B] bg-[#173D2B] text-white" : "border-[#173D2B]/20 bg-white text-[#173D2B]"}`}>
                {i + 1}. {s.title}{days !== null && i === current ? " •" : ""}
              </button>
            ))}
          </div>

          <section className="mt-3 rounded-[1.75rem] bg-white p-6 shadow-sm">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[#C96A3B]">{stage.when}</p>
            <h2 className="mc-display mt-1 text-3xl text-[#173D2B]">{stage.title}</h2>
            <p className="mt-3 leading-7 text-[#526354]">{stage.intro}</p>

            <div className="mt-5 flex items-center justify-between text-sm font-semibold text-[#173D2B]">
              <span>O que fazer</span><span>{completed} de {stage.tasks.length}</span>
            </div>
            <div className="mt-2 h-1.5 rounded-full bg-[#173D2B]/10"><div className="h-full rounded-full bg-[#47734C] transition-all" style={{ width: `${(completed / stage.tasks.length) * 100}%` }} /></div>
            <ul className="mt-3 space-y-2">
              {stage.tasks.map((t, i) => {
                const id = `${plant}-${index}-${i}`;
                return (
                  <li key={id}>
                    <button onClick={() => setDone({ ...done, [id]: !done[id] })} aria-pressed={!!done[id]} className="flex w-full items-start gap-3 rounded-2xl bg-[#F8F4E9] p-3 text-left text-sm leading-6">
                      <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border ${done[id] ? "border-[#47734C] bg-[#47734C] text-white" : "border-[#173D2B]/30"}`}>{done[id] && <Check className="h-3 w-3" />}</span>
                      {t}
                    </button>
                  </li>
                );
              })}
            </ul>

            {completed === stage.tasks.length && <p role="status" className="mc-display mt-4 text-center text-xl italic text-[#47734C]">Etapa concluída. Sua colheita está mais perto!</p>}

            <div className="mt-5 rounded-2xl bg-[#E8EDE4] p-4 text-sm leading-6"><p className="flex items-center gap-2 font-semibold text-[#173D2B]"><Eye className="h-4 w-4" /> O que esperar</p><p className="mt-1">{stage.expect}</p></div>
            <div className="mt-3 rounded-2xl bg-[#F0E1D4] p-4 text-sm leading-6"><p className="flex items-center gap-2 font-semibold text-[#173D2B]"><AlertTriangle className="h-4 w-4" /> Evite</p><p className="mt-1">{stage.avoid}</p></div>

            <Momento key={`${plant}-${index}`} {...momentos[index]} />

            <div className="mt-5 flex justify-between text-sm font-semibold text-[#173D2B]">
              <button disabled={index === 0} onClick={() => setChosen(index - 1)} className="flex items-center gap-2 disabled:opacity-30"><ArrowLeft className="h-4 w-4" /> Anterior</button>
              <button disabled={index === data.stages.length - 1} onClick={() => setChosen(index + 1)} className="flex items-center gap-2 disabled:opacity-30">Próxima <ArrowRight className="h-4 w-4" /></button>
            </div>
          </section>
        </>
      )}

      <h2 className="mc-display mt-12 text-3xl text-[#173D2B]">Algo deu <span className="italic text-[#C96A3B]">errado?</span></h2>
      <p className="mt-2 text-sm text-[#526354]">Toque no que você está vendo.</p>
      <div className="mt-4 space-y-2">
        {problems.map((p, i) => (
          <div key={p.label} className="rounded-2xl bg-white">
            <button onClick={() => setProblem(problem === i ? null : i)} aria-expanded={problem === i} className="flex w-full items-center justify-between p-4 text-left font-semibold text-[#173D2B]">
              {p.label}<ChevronDown className={`h-4 w-4 transition ${problem === i ? "rotate-180" : ""}`} />
            </button>
            {problem === i && (
              <div className="px-4 pb-4 text-sm leading-6">
                <p className="font-semibold text-[#526354]">Causas comuns</p>
                <ul className="mt-1 list-disc pl-5">{p.causes.map((c) => <li key={c}>{c}</li>)}</ul>
                <p className="mt-3 rounded-xl bg-[#F0E1D4] p-3">{p.fix}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {plant && (
        <>
          <h2 className="mc-display mt-12 text-3xl text-[#173D2B]">Para a sua <span className="italic text-[#C96A3B]">colheita</span></h2>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {recipes.filter((r) => r.plant === plant).sort((a, b) => Number(!!b.first) - Number(!!a.first)).map((r) => (
              <Link key={r.slug} to={`/receitas/${r.slug}`} className="rounded-2xl bg-white p-4">
                <span className="mc-display block text-lg leading-tight text-[#173D2B]">{r.title}</span>
                <span className="mt-2 block text-xs text-[#526354]">{r.first ? "Primeira colheita" : "Colheita farta"} · {r.time}</span>
              </Link>
            ))}
          </div>
        </>
      )}

      <div className="mt-12"><InstagramCta text="Mostre sua planta no Instagram" /></div>
    </Layout>
  );
}

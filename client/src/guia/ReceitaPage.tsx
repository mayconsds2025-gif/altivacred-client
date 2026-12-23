import React, { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, Check, Clock, Minus, Plus } from "lucide-react";
import Layout, { InstagramCta } from "./Layout";
import { plants, recipes } from "./dados";

const format = (n: number) => (Math.round(n * 4) / 4).toLocaleString("pt-BR");

export default function ReceitaPage() {
  const { slug } = useParams();
  const recipe = recipes.find((r) => r.slug === slug);
  const [times, setTimes] = useState(1);
  const [marked, setMarked] = useState<Record<string, boolean>>({});
  const [done, setDone] = useState<number[]>([]);
  useEffect(() => { setDone([]); setMarked({}); setTimes(1); }, [slug]);
  if (!recipe) return <Navigate to="/receitas" replace />;

  return (
    <Layout title={recipe.title}>
      <Link to="/receitas" className="flex items-center gap-2 text-sm font-semibold text-[#173D2B]"><ArrowLeft className="h-4 w-4" /> Receitas</Link>
      <p className="mt-6 text-xs font-semibold uppercase tracking-[0.26em] text-[#C96A3B]">{plants[recipe.plant].name}</p>
      <h1 className="mc-display mt-2 text-4xl font-light text-[#173D2B]">{recipe.title}</h1>
      <p className="mt-3 leading-7 text-[#526354]">{recipe.summary}</p>
      <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-[#173D2B]"><Clock className="h-4 w-4" /> {recipe.time} · {recipe.level}</p>

      <p className="mt-4 rounded-2xl bg-[#E8EDE4] p-4 text-sm leading-6">{recipe.first ? "Dá para fazer com a sua primeira colheita." : "Pede uma colheita farta. Se a sua ainda é pequena, complete com o que comprar na feira."}</p>

      <section className="mt-8 rounded-[1.75rem] bg-white p-6">
        <div className="flex items-center justify-between">
          <h2 className="mc-display text-2xl text-[#173D2B]">Ingredientes</h2>
          <div className="flex items-center gap-3 text-sm font-semibold">
            <button aria-label="Diminuir receita" disabled={times === 1} onClick={() => setTimes(times - 1)} className="rounded-full border p-2 disabled:opacity-30"><Minus className="h-4 w-4" /></button>
            {times}x
            <button aria-label="Aumentar receita" disabled={times === 4} onClick={() => setTimes(times + 1)} className="rounded-full border p-2 disabled:opacity-30"><Plus className="h-4 w-4" /></button>
          </div>
        </div>
        <p className="mt-1 text-xs text-[#526354]">{recipe.serves > 1 ? `Serve ${recipe.serves * times} pessoas` : `${times} ${times > 1 ? "potes" : "pote"}`}</p>
        <ul className="mt-4 space-y-2">
          {recipe.ingredients.map(([qty, text]) => (
            <li key={text}>
              <button onClick={() => setMarked({ ...marked, [text]: !marked[text] })} aria-pressed={!!marked[text]} className="flex w-full items-center gap-3 py-1 text-left text-sm">
                <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border ${marked[text] ? "border-[#47734C] bg-[#47734C] text-white" : "border-[#173D2B]/30"}`}>{marked[text] && <Check className="h-3 w-3" />}</span>
                <span className={marked[text] ? "line-through opacity-50" : ""}>{qty ? `${format(qty * times)} ` : ""}{text}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <h2 className="mc-display mt-10 text-2xl text-[#173D2B]">Modo de preparo</h2>
      <p className="mt-1 text-sm text-[#526354]" aria-live="polite">{done.length === recipe.steps.length ? "Pronto. Bom apetite!" : "Toque em cada passo quando terminar."}</p>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#173D2B]/10"><div className="h-full bg-[#C96A3B] transition-all duration-500" style={{ width: `${(done.length / recipe.steps.length) * 100}%` }} /></div>
      <ol className="mt-4 space-y-3">
        {recipe.steps.map((s, i) => (
          <li key={s}>
            <button aria-pressed={done.includes(i)} onClick={() => setDone(done.includes(i) ? done.filter((d) => d !== i) : [...done, i])} className={`flex w-full gap-4 rounded-2xl p-4 text-left transition ${done.includes(i) ? "bg-[#E8EDE4]" : "bg-white"}`}>
              <span className={`mc-display grid h-9 w-9 shrink-0 place-items-center rounded-full italic text-white ${done.includes(i) ? "bg-[#47734C]" : "bg-[#173D2B]"}`}>{done.includes(i) ? <Check className="h-4 w-4" /> : i + 1}</span>
              <span className="pt-1 leading-7">{s}</span>
            </button>
          </li>
        ))}
      </ol>
      <p className="mt-8 rounded-2xl bg-[#F0E1D4] p-4 text-sm leading-6"><strong>Como guardar:</strong> {recipe.storage}</p>
      <div className="mt-8"><InstagramCta text="Poste seu prato no Instagram" /></div>
    </Layout>
  );
}

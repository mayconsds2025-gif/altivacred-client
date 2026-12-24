import React, { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, Check, ChefHat, Copy, Minus, Plus, Share2 } from "lucide-react";
import Layout, { InstagramCta } from "./Layout";
import { plants, recipes } from "./dados";
import ArteReceita from "./ArteReceita";
import { extras } from "./extras";
import { preparo } from "./preparo";
import Cozinhar, { Cronometro, useCronos } from "./Cozinhar";

const format = (n: number) => (Math.round(n * 4) / 4).toLocaleString("pt-BR");

export default function ReceitaPage() {
  const { slug } = useParams();
  const recipe = recipes.find((r) => r.slug === slug);
  const [times, setTimes] = useState(1);
  const [marked, setMarked] = useState<Record<string, boolean>>({});
  const [done, setDone] = useState<number[]>([]);
  const [cozinhando, setCozinhando] = useState(false);
  const [aviso, setAviso] = useState("");
  const cronos = useCronos(slug ?? "");
  useEffect(() => { setDone([]); setMarked({}); setTimes(1); setCozinhando(false); setAviso(""); }, [slug]);
  if (!recipe) return <Navigate to="/receitas" replace />;

  const extra = extras[recipe.slug];
  const outras = recipes.filter((r) => r.plant === recipe.plant && r.slug !== recipe.slug).slice(0, 3);

  const prep = preparo[recipe.slug];
  const lista = recipe.ingredients.map(([qty, text]) => `${qty ? `${format(qty * times)} ` : ""}${text}`);
  const rende = recipe.serves > 1 ? `${recipe.serves * times} pessoas` : `${times} ${times > 1 ? "potes" : "pote"}`;
  const copiar = (texto: string, ok: string) => navigator.clipboard?.writeText(texto).then(() => setAviso(ok)).catch(() => setAviso("Não deu para copiar neste navegador."));
  const compartilhar = () => {
    const url = window.location.href;
    if (navigator.share) navigator.share({ title: recipe.title, text: recipe.summary, url }).catch(() => {});
    else copiar(url, "Link copiado.");
  };

  return (
    <Layout title={recipe.title}>
      <Link to="/receitas" className="flex items-center gap-2 text-sm font-semibold text-[#173D2B]"><ArrowLeft className="h-4 w-4" /> Receitas</Link>
      <ArteReceita slug={recipe.slug} className="mt-4 aspect-[4/3] w-full rounded-[1.75rem] shadow-lg" />
      <p className="mt-6 text-xs font-semibold uppercase tracking-[0.26em] text-[#C96A3B]">{plants[recipe.plant].name}</p>
      <h1 className="mc-display mt-2 text-4xl font-light text-[#173D2B]">{recipe.title}</h1>
      <p className="mt-3 leading-7 text-[#526354]">{recipe.summary}</p>

      <dl className="mt-5 grid grid-cols-4 divide-x divide-[#173D2B]/10 rounded-2xl bg-white py-3 text-center">
        {([["Tempo", recipe.time], ["Nível", recipe.level], ["Rende", rende], ["Colheita", recipe.first ? "Primeira" : "Farta"]]).map(([nome, valor]) => (
          <div key={nome} className="px-1">
            <dt className="text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-[#C96A3B]">{nome}</dt>
            <dd className="mt-1 text-sm font-semibold text-[#173D2B]">{valor}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-3 flex gap-2">
        <button onClick={() => setCozinhando(true)} className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#C96A3B] py-4 font-semibold text-white"><ChefHat className="h-5 w-5" /> Começar a cozinhar</button>
        <button onClick={compartilhar} aria-label="Compartilhar receita" className="rounded-full border border-[#173D2B]/20 bg-white px-5 text-[#173D2B]"><Share2 className="h-5 w-5" /></button>
      </div>
      <p className="mt-2 text-center text-xs text-[#526354]" aria-live="polite">{aviso || "Um passo por vez, em letras grandes, com cronômetro."}</p>

      {extra && <p className="mc-display mt-5 text-lg italic leading-7 text-[#526354]">{extra.historia}</p>}

      <p className="mt-4 rounded-2xl bg-[#E8EDE4] p-4 text-sm leading-6">{recipe.first ? "Dá para fazer com a sua primeira colheita." : "Pede uma colheita farta. Se a sua ainda é pequena, complete com o que comprar na feira."}</p>

      <nav aria-label="Partes da receita" className="sticky top-[72px] z-20 -mx-5 mt-6 flex justify-center gap-2 bg-[#F8F4E9]/95 px-5 py-2 backdrop-blur">
        {([["ingredientes", "Ingredientes"], ["preparo", "Preparo"], ["dicas", "Dicas"]]).map(([id, nome]) => (
          <button key={id} onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })} className="rounded-full border border-[#173D2B]/15 bg-white px-4 py-2 text-sm font-semibold text-[#173D2B]">{nome}</button>
        ))}
      </nav>

      <section id="ingredientes" className="mt-4 scroll-mt-32 rounded-[1.75rem] bg-white p-6">
        <div className="flex items-center justify-between">
          <h2 className="mc-display text-2xl text-[#173D2B]">Ingredientes</h2>
          <div className="flex items-center gap-3 text-sm font-semibold">
            <button aria-label="Diminuir receita" disabled={times === 1} onClick={() => setTimes(times - 1)} className="rounded-full border p-2 disabled:opacity-30"><Minus className="h-4 w-4" /></button>
            {times}x
            <button aria-label="Aumentar receita" disabled={times === 4} onClick={() => setTimes(times + 1)} className="rounded-full border p-2 disabled:opacity-30"><Plus className="h-4 w-4" /></button>
          </div>
        </div>
        <p className="mt-1 text-xs text-[#526354]">Para {rende}. Toque no que já separou.</p>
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
        <button onClick={() => copiar(`${recipe.title}\n${lista.map((l) => `- ${l}`).join("\n")}`, "Lista copiada.")} className="mt-4 flex items-center gap-2 text-sm font-semibold text-[#173D2B] underline"><Copy className="h-4 w-4" /> Copiar lista de compras</button>
        <p className="mt-1 text-xs text-[#526354]" aria-live="polite">{aviso === "Lista copiada." ? aviso : ""}</p>
      </section>

      {prep && (
        <div className="mt-5">
          <h2 className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[#C96A3B]">Separe antes</h2>
          <ul className="mt-2 flex flex-wrap gap-2">{prep.utensilios.map((u) => <li key={u} className="rounded-full bg-white px-3 py-1.5 text-sm">{u}</li>)}</ul>
        </div>
      )}

      <h2 id="preparo" className="mc-display mt-10 scroll-mt-32 text-2xl text-[#173D2B]">Modo de preparo</h2>
      <p className="mt-1 text-sm text-[#526354]" aria-live="polite">{done.length === recipe.steps.length ? "Pronto. Bom apetite!" : "Toque em cada passo quando terminar."}</p>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#173D2B]/10"><div className="h-full bg-[#C96A3B] transition-all duration-500" style={{ width: `${(done.length / recipe.steps.length) * 100}%` }} /></div>
      <ol className="mt-4 space-y-3">
        {recipe.steps.map((s, i) => (
          <li key={s}>
            <button aria-pressed={done.includes(i)} onClick={() => setDone(done.includes(i) ? done.filter((d) => d !== i) : [...done, i])} className={`flex w-full gap-4 rounded-2xl p-4 text-left transition ${done.includes(i) ? "bg-[#E8EDE4]" : "bg-white"}`}>
              <span className={`mc-display grid h-9 w-9 shrink-0 place-items-center rounded-full italic text-white ${done.includes(i) ? "bg-[#47734C]" : "bg-[#173D2B]"}`}>{done.includes(i) ? <Check className="h-4 w-4" /> : i + 1}</span>
              <span className="pt-1 leading-7">{s}</span>
            </button>
            <span className="mt-2 flex justify-end empty:hidden"><Cronometro i={i} passo={s} cronos={cronos} /></span>
          </li>
        ))}
      </ol>
      <div id="dicas" className="scroll-mt-32" />
      {prep && <p className="mt-8 rounded-2xl border-l-4 border-[#C96A3B] bg-white p-4 text-sm leading-6"><strong>Onde costuma dar errado:</strong> {prep.atencao}</p>}
      {extra && (
        <dl className="mt-8 space-y-3">
          {([["Dica de quem planta", extra.dica], ["Para variar", extra.variacao], ["Combina com", extra.combina]]).map(([titulo, texto]) => (
            <div key={titulo} className="rounded-2xl bg-white p-4">
              <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[#C96A3B]">{titulo}</dt>
              <dd className="mt-1 text-sm leading-6">{texto}</dd>
            </div>
          ))}
        </dl>
      )}
      <p className="mt-3 rounded-2xl bg-[#F0E1D4] p-4 text-sm leading-6"><strong>Como guardar:</strong> {recipe.storage}</p>
      <h2 className="mc-display mt-10 text-2xl text-[#173D2B]">Continue cozinhando</h2>
      <div className="mt-4 space-y-3">
        {outras.map((r) => (
          <Link key={r.slug} to={`/receitas/${r.slug}`} className="flex items-center gap-4 overflow-hidden rounded-2xl bg-white pr-4 transition hover:shadow-lg">
            <ArteReceita slug={r.slug} className="h-20 w-28 shrink-0" />
            <span className="mc-display text-lg leading-tight text-[#173D2B]">{r.title}</span>
          </Link>
        ))}
      </div>
      <div className="mt-8"><InstagramCta text="Poste seu prato no Instagram" /></div>
      {cozinhando && <Cozinhar titulo={recipe.title} passos={recipe.steps} ingredientes={lista} cronos={cronos} fechar={() => setCozinhando(false)} />}
    </Layout>
  );
}

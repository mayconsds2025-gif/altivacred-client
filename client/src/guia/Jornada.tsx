import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Droplets, Pause, Play, Sun } from "lucide-react";
import Planta from "./Planta";
import { Plant, plants } from "./dados";

const opcoes: [Plant, string][] = [["manjericao", "Manjericão"], ["malagueta", "Pimenta malagueta"]];

// Linha do tempo interativa: a pessoa arrasta os dias e vê a planta crescer.
export default function Jornada() {
  const [plant, setPlant] = useState<Plant>("manjericao");
  const [day, setDay] = useState(1);
  const [playing, setPlaying] = useState(false);
  const p = plants[plant];
  const max = p.stages[p.stages.length - 1].from + 20;
  const index = p.stages.reduce((found, s, i) => ((s.from <= 1 ? day > s.from : day >= s.from) ? i : found), 0);
  const stage = p.stages[index];

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setDay((d) => Math.min(max, d + Math.ceil(max / 80))), 110);
    return () => clearInterval(id);
  }, [playing, max]);
  useEffect(() => { if (day >= max) setPlaying(false); }, [day, max]);

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr] lg:gap-10">
      <div className="flex flex-col rounded-[2rem] bg-[#173D2B] p-6 text-[#F8F4E9] sm:p-8">
        <div className="flex flex-wrap gap-2">
          {opcoes.map(([key, label]) => (
            <button key={key} aria-pressed={plant === key} onClick={() => { setPlant(key); setDay(1); setPlaying(false); }}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${plant === key ? "border-[#F8F4E9] bg-[#F8F4E9] text-[#173D2B]" : "border-white/30"}`}>{label}</button>
          ))}
        </div>
        <div className="flex flex-1 items-center justify-center py-4 [&>svg]:max-h-72"><Planta stage={index} plant={plant} /></div>
        <p className="mc-display text-center text-4xl font-light italic text-[#D98A60]">Dia {day}</p>
        <div className="mt-4 flex items-center gap-4">
          <button aria-label={playing ? "Pausar" : "Ver crescer"} onClick={() => { if (day >= max) setDay(1); setPlaying(!playing); }}
            className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#C96A3B] transition hover:scale-105">
            {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
          </button>
          <input type="range" min={1} max={max} value={day} aria-label="Dias desde o plantio"
            onChange={(e) => { setPlaying(false); setDay(Number(e.target.value)); }} className="h-10 w-full accent-[#D98A60]" />
        </div>
      </div>

      <div className="rounded-[2rem] bg-white p-6 sm:p-9">
        <ol className="flex gap-1.5" aria-label="Etapas">
          {p.stages.map((s, i) => (
            <li key={s.title} className="flex-1">
              <button aria-label={s.title} aria-current={i === index} onClick={() => { setPlaying(false); setDay(s.from <= 1 ? s.from + 1 : s.from); }} className="block w-full py-3">
                <span className={`block h-1.5 rounded-full transition ${i <= index ? "bg-[#C96A3B]" : "bg-[#173D2B]/15"}`} />
              </button>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[#C96A3B]">{stage.when}</p>
        <h3 className="mc-display mt-2 text-3xl text-[#173D2B]">{stage.title}</h3>
        <p className="mt-3 leading-7 text-[#526354]">{stage.intro}</p>
        <dl className="mt-5 space-y-3 text-sm leading-6">
          <div className="rounded-2xl bg-[#E8EDE4] p-4"><dt className="font-semibold text-[#173D2B]">O que esperar</dt><dd>{stage.expect}</dd></div>
          <div className="rounded-2xl bg-[#F0E1D4] p-4"><dt className="font-semibold text-[#B75B32]">O erro a evitar</dt><dd>{stage.avoid}</dd></div>
        </dl>
        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-[#173D2B]">
          <span className="flex items-center gap-2"><Sun className="h-4 w-4 text-[#C96A3B]" />{p.sun}</span>
          <span className="flex items-center gap-2"><Droplets className="h-4 w-4 text-[#C96A3B]" />{p.water}</span>
        </div>
        <Link to="/guia/iniciante" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#173D2B] underline decoration-[#C96A3B] decoration-2 underline-offset-8">
          Abrir o guia completo <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

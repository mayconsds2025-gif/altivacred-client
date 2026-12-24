import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowLeft, ArrowRight, Pause, Play, RotateCcw, Timer, X } from "lucide-react";

export type Cronos = Record<number, { fim?: number; resta: number }>;
export const minutosDo = (passo: string) => Number(passo.match(/(\d+) minutos/)?.[1] ?? 0);
const relogio = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

// Cronômetros de um passo, compartilhados entre a página e o modo cozinha.
export function useCronos(slug: string) {
  const [cronos, setCronos] = useState<Cronos>({});
  const [agora, setAgora] = useState(Date.now());
  useEffect(() => setCronos({}), [slug]);
  const rodando = Object.values(cronos).some((c) => c.fim && c.fim > agora);
  useEffect(() => {
    if (!rodando) return;
    const id = window.setInterval(() => setAgora(Date.now()), 250);
    return () => { window.clearInterval(id); setAgora(Date.now()); navigator.vibrate?.(400); };
  }, [rodando]);
  const resta = (i: number, total: number) => {
    const c = cronos[i];
    if (!c) return total;
    return c.fim ? Math.max(0, Math.ceil((c.fim - agora) / 1000)) : c.resta;
  };
  const alternar = (i: number, total: number) => {
    const now = Date.now();
    setAgora(now);
    const r = resta(i, total);
    const ativo = cronos[i]?.fim && r > 0;
    setCronos({ ...cronos, [i]: ativo ? { resta: r } : { resta: r || total, fim: now + (r || total) * 1000 } });
  };
  const zerar = (i: number, total: number) => setCronos({ ...cronos, [i]: { resta: total } });
  return { resta, alternar, zerar, ativo: (i: number) => !!cronos[i]?.fim && cronos[i].fim! > agora };
}

export function Cronometro({ i, passo, cronos }: { i: number; passo: string; cronos: ReturnType<typeof useCronos> }) {
  const total = minutosDo(passo) * 60;
  if (!total) return null;
  const r = cronos.resta(i, total);
  const rodando = cronos.ativo(i);
  return (
    <span className="flex items-center gap-2">
      <button onClick={() => cronos.alternar(i, total)} className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold tabular-nums ${r === 0 ? "bg-[#C96A3B] text-white" : "bg-[#F0E1D4] text-[#8A4424]"}`}>
        {rodando ? <Pause className="h-4 w-4" /> : r === total ? <Timer className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        {r === 0 ? "Tempo! Repetir" : relogio(r)}
      </button>
      {r !== total && <button aria-label="Zerar cronômetro" onClick={() => cronos.zerar(i, total)} className="p-2 text-[#526354]"><RotateCcw className="h-4 w-4" /></button>}
    </span>
  );
}

type Props = { titulo: string; passos: string[]; ingredientes: string[]; cronos: ReturnType<typeof useCronos>; fechar: () => void };

export default function Cozinhar({ titulo, passos, ingredientes, cronos, fechar }: Props) {
  const [i, setI] = useState(0);
  const [lista, setLista] = useState(false);
  useEffect(() => {
    // Mantém a tela acesa enquanto a pessoa cozinha (quando o navegador permite).
    let trava: any;
    let saiu = false;
    const pedir = () => (navigator as any).wakeLock?.request("screen").then((t: any) => { if (saiu) t.release(); else trava = t; }).catch(() => {});
    const voltar = () => document.visibilityState === "visible" && pedir();
    pedir();
    document.addEventListener("visibilitychange", voltar);
    const antes = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { saiu = true; trava?.release(); document.removeEventListener("visibilitychange", voltar); document.body.style.overflow = antes; };
  }, []);
  const ultimo = i === passos.length - 1;

  return createPortal(
    <div role="dialog" aria-modal="true" aria-label={`Modo cozinha: ${titulo}`} className="fixed inset-0 z-50 flex flex-col bg-[#173D2B] text-[#F8F4E9]">
      <div className="flex gap-1.5 px-5 pt-4">{passos.map((p, n) => <span key={p} className={`h-1 flex-1 rounded-full ${n <= i ? "bg-[#D98A60]" : "bg-white/20"}`} />)}</div>
      <div className="flex items-center justify-between px-5 py-3">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] opacity-70">Passo {i + 1} de {passos.length}</span>
        <button aria-label="Sair do modo cozinha" onClick={fechar} className="rounded-full border border-white/25 p-2"><X className="h-5 w-5" /></button>
      </div>
      <div className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center overflow-y-auto px-6">
        <p className="mc-display text-3xl leading-snug sm:text-4xl" aria-live="polite">{passos[i]}</p>
        <div className="mt-8"><Cronometro i={i} passo={passos[i]} cronos={cronos} /></div>
      </div>
      {lista && <ul className="mx-5 max-h-48 space-y-1 overflow-y-auto rounded-2xl bg-white/10 p-4 text-sm">{ingredientes.map((t) => <li key={t}>{t}</li>)}</ul>}
      <button onClick={() => setLista(!lista)} className="mx-auto mt-3 text-sm font-semibold underline">{lista ? "Esconder ingredientes" : "Ver ingredientes"}</button>
      <div className="mx-auto flex w-full max-w-xl gap-3 p-5">
        <button aria-label="Passo anterior" disabled={i === 0} onClick={() => setI(i - 1)} className="rounded-full border border-white/25 px-5 py-4 disabled:opacity-30"><ArrowLeft className="h-5 w-5" /></button>
        <button onClick={() => (ultimo ? fechar() : setI(i + 1))} className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#C96A3B] py-4 font-semibold">{ultimo ? "Terminei" : "Próximo passo"} <ArrowRight className="h-5 w-5" /></button>
      </div>
    </div>,
    document.body
  );
}

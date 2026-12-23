import React, { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, ArrowRight, Check, ChevronDown, ChevronLeft, Eye, LifeBuoy, List, X } from "lucide-react";
import { InstagramCta, track } from "./Layout";
import Cena from "./Cena";
import Planta from "./Planta";
import Momento, { momentos } from "./Momento";
import { Card, Plant, Stage, plants, problems, recipes } from "./dados";
import { Kit } from "./kits";
import { fichas, tema } from "./temas";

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

type Slide =
  | { kind: "escolha" }
  | { kind: "ficha" }
  | { kind: "data" }
  | { kind: "capitulo"; s: number; stage: Stage }
  | { kind: "passo"; s: number; n: number; card: Card; stage: Stage }
  | { kind: "terra"; s: number }
  | { kind: "espere"; s: number; stage: Stage }
  | { kind: "momento"; s: number }
  | { kind: "final" };

function build(plant: Plant | null): Slide[] {
  if (!plant) return [{ kind: "escolha" }];
  const list: Slide[] = [{ kind: "escolha" }, { kind: "ficha" }, { kind: "data" }];
  plants[plant].stages.forEach((stage, s) => {
    list.push({ kind: "capitulo", s, stage });
    stage.cards.forEach((card, n) => list.push({ kind: "passo", s, n, card, stage }));
    if (s === 1) list.push({ kind: "terra", s });
    list.push({ kind: "espere", s, stage }, { kind: "momento", s });
  });
  list.push({ kind: "final" });
  return list;
}

const soil = [
  { label: "Seca e clara", answer: "Hora de regar, devagar, até ficar úmida por igual." },
  { label: "Úmida, sem poça", answer: "Perfeito. Não precisa fazer nada hoje." },
  { label: "Encharcada", answer: "Pare de regar, esvazie o pratinho e espere secar um pouco." },
];

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-[var(--accent)]">{children}</p>
);
const Title = ({ children }: { children: React.ReactNode }) => (
  <h1 className="mc-display mt-2 text-[2rem] font-light leading-tight text-[var(--title)]">{children}</h1>
);
const Stageframe = ({ children, small = false }: { children: React.ReactNode; small?: boolean }) => (
  <div className={`mb-5 shrink-0 overflow-hidden rounded-[2rem] bg-[var(--deep)] p-2 ${small ? "h-[20dvh]" : "h-[34dvh] min-h-[11rem]"}`}>{children}</div>
);

export default function GuiaKit({ kit }: { kit: Kit }) {
  const [plant, setPlant] = useSaved<Plant | null>(`mc-${kit.id}-planta`, null);
  const [dates, setDates] = useSaved<Record<string, string>>(`mc-${kit.id}-plantio`, {});
  const date = (plant && dates[plant]) || "";
  const setDate = (d: string) => { if (plant) setDates({ ...dates, [plant]: d }); };
  const [done, setDone] = useSaved<Record<string, boolean>>("mc-passos", {});
  const [pos, setPos] = useSaved<number>(`mc-${kit.id}-posicao`, 0);
  const [panel, setPanel] = useState<"ajuda" | "indice" | null>(null);
  const [problem, setProblem] = useState<number | null>(null);
  const [terra, setTerra] = useState<number | null>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);

  const slides = build(plant);
  const index = Math.min(Math.max(pos, 0), slides.length - 1);
  const slide = slides[index];
  const s = "s" in slide ? slide.s : -1;

  const go = useCallback((i: number) => { setPos(Math.min(Math.max(i, 0), slides.length - 1)); setTerra(null); setPanel(null); }, [slides.length, setPos]);

  useEffect(() => { document.title = `Guia do ${kit.name} | ManjeriCo`; track(`AbriuGuia_${kit.id}`); }, [kit]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === "INPUT") return;
      if (e.key === "ArrowRight" && plant) go(index + 1);
      if (e.key === "ArrowLeft") go(index - 1);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [go, index, plant]);

  const up = (e: React.PointerEvent) => {
    if (!start.current) return;
    const dx = e.clientX - start.current.x;
    const dy = e.clientY - start.current.y;
    start.current = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) && (dx > 0 || plant)) { swiped.current = true; go(index + (dx < 0 ? 1 : -1)); }
  };
  const tap = (e: React.MouseEvent<HTMLDivElement>) => {
    if (swiped.current) { swiped.current = false; return; }
    if ((e.target as HTMLElement).closest("button,a,input,label,summary") || !plant) return;
    const box = e.currentTarget.getBoundingClientRect();
    go(index + (e.clientX - box.left < box.width * 0.25 ? -1 : 1));
  };

  const currentStage = () => {
    if (!plant || !date) return 0;
    const days = Math.floor((Date.parse(today()) - Date.parse(date)) / 86400000);
    return plants[plant].stages.reduce((acc, st, i) => (days >= st.from ? i : acc), 0);
  };
  const chapterStart = (i: number) => slides.findIndex((x) => x.kind === "capitulo" && x.s === i);
  const chapter = slides.filter((x) => "s" in x && x.s === s);
  const inChapter = chapter.indexOf(slide);

  return (
    <div className="mc-sans flex justify-center bg-[var(--outer)]" style={tema(kit.id, plant)}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..600;1,9..144,300..600&family=Inter:wght@400;500;600;700&display=swap');
        .mc-sans { font-family: 'Inter', ui-sans-serif, system-ui, sans-serif; }
        .mc-display { font-family: 'Fraunces', Georgia, 'Times New Roman', serif; ${kit.id === "pimentas" ? "font-weight: 600 !important; letter-spacing: -.01em;" : ""} }
        @keyframes mc-in { from { opacity: 0; transform: translateX(22px) } to { opacity: 1; transform: none } }
        .mc-in { animation: mc-in .35s ease-out }
      `}</style>
      <div className="relative flex h-[100dvh] w-full max-w-md flex-col overflow-hidden bg-[var(--paper)] text-[var(--ink)]">
        <header className="px-4 pt-3">
          <div className="flex gap-1" aria-hidden="true">
            {(s >= 0 ? chapter : slides.slice(0, 3)).map((_, i) => (
              <span key={i} className={`h-1 flex-1 rounded-full ${i <= (s >= 0 ? inChapter : index) ? "bg-[var(--deep)]" : "bg-[var(--track)]"}`} />
            ))}
          </div>
          <div className="mt-2 flex items-center justify-between text-[var(--title)]">
            <Link to="/guias" aria-label="Fechar o guia" className="p-2"><X className="h-5 w-5" /></Link>
            <p className="text-xs font-semibold">{s >= 0 && plant ? `${s + 1} de 5 · ${plants[plant].stages[s].title}` : kit.name}</p>
            <button onClick={() => setPanel("indice")} disabled={!plant} aria-label="Ver etapas" className="p-2 disabled:opacity-20"><List className="h-5 w-5" /></button>
          </div>
        </header>

        <div
          key={index}
          onPointerDown={(e) => { swiped.current = false; start.current = { x: e.clientX, y: e.clientY }; }}
          onPointerUp={up}
          onClick={tap}
          style={{ touchAction: "pan-y" }}
          className="mc-in flex flex-1 select-none flex-col overflow-y-auto px-6 pb-4 pt-3"
        >
          {slide.kind === "escolha" && (
            <>
              {kit.plants.length > 2 ? (
                <div className="mb-5 flex h-[22dvh] shrink-0 items-end justify-center overflow-hidden rounded-[2rem] bg-[var(--deep)] px-2 pt-2">
                  {kit.plants.map((key) => <div key={key} className="h-full w-1/3"><Planta stage={4} plant={key} /></div>)}
                </div>
              ) : (
                <Stageframe><Planta stage={4} plant={plant ?? kit.plants[0]} /></Stageframe>
              )}
              <Eyebrow>Guia de cultivo · {kit.name}</Eyebrow>
              <Title>Sua primeira colheita <span className="italic text-[var(--accent)]">começa aqui.</span></Title>
              <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{kit.question}</p>
              <div className={`mt-3 grid gap-3 ${kit.plants.length > 2 ? "grid-cols-1" : "grid-cols-2"}`}>
                {kit.plants.map((key) => (
                  <button key={key} onClick={() => { setPlant(key); setPos(1); track(`Guia_${key}`); }} className={`rounded-3xl border p-4 text-left ${plant === key ? "border-[var(--deep)] bg-[var(--deep)] text-[var(--onDeep)]" : "border-[var(--line)] bg-[var(--card)] text-[var(--title)]"}`}>
                    <span className="mc-display block text-lg leading-tight">{plants[key].name}</span>
                    <span className="mt-2 block text-xs opacity-70">{plants[key].level} · colhe em {plants[key].harvest}</span>
                  </button>
                ))}
              </div>
            </>
          )}

          {slide.kind === "ficha" && plant && (
            <>
              <Stageframe small><Planta stage={4} plant={plant} /></Stageframe>
              <Eyebrow>{plants[plant].name} · {plants[plant].latin}</Eyebrow>
              <Title>{fichas[plant].frase}</Title>
              <div className="mt-4">
                <p className="text-xs font-semibold text-[var(--muted)]">{fichas[plant].medidor}</p>
                <div role="img" aria-label={`${fichas[plant].nivel} de 5`} className="mt-2 flex gap-1.5">
                  {[1, 2, 3, 4, 5].map((n) => <span key={n} className={`h-2.5 flex-1 rounded-full ${n <= fichas[plant].nivel ? "bg-[var(--accent)]" : "bg-[var(--track)]"}`} />)}
                </div>
              </div>
              <dl className="mt-4 space-y-2">
                {fichas[plant].itens.map(([k, v]) => (
                  <div key={k} className="rounded-2xl bg-[var(--card)] px-4 py-3">
                    <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">{k}</dt>
                    <dd className="mt-1 text-sm leading-6">{v}</dd>
                  </div>
                ))}
              </dl>
            </>
          )}

          {slide.kind === "data" && plant && (
            <>
              <Stageframe><Planta stage={currentStage()} plant={plant} /></Stageframe>
              <Eyebrow>{plants[plant].name} · {plants[plant].latin}</Eyebrow>
              <Title>Quando você plantou?</Title>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{plants[plant].tagline}</p>
              <div className="mt-4 flex gap-2">
                <input type="date" aria-label="Data do plantio" style={{ colorScheme: kit.id === "pimentas" ? "dark" : "light" }} max={today()} value={date} onChange={(e) => setDate(e.target.value)} className="min-w-0 flex-1 rounded-full border border-[var(--line)] bg-[var(--card)] px-4 py-3 text-sm" />
                <button onClick={() => { setDate(today()); go(chapterStart(0)); }} className="rounded-full bg-[var(--accent)] px-5 text-sm font-semibold text-white">Hoje</button>
              </div>
              <button onClick={() => go(chapterStart(currentStage()))} className="mt-3 flex items-center justify-center gap-2 rounded-full bg-[var(--deep)] py-4 text-sm font-semibold text-[var(--onDeep)]">
                {date ? "Ir para a minha etapa" : "Ainda vou plantar"} <ArrowRight className="h-4 w-4" />
              </button>
              <p className="mt-3 text-center text-xs text-[var(--muted)]">Sol: {plants[plant].sun} · Germina em {plants[plant].germination}</p>
            </>
          )}

          {slide.kind === "capitulo" && plant && (
            <>
              <Stageframe><Planta stage={slide.s} plant={plant} /></Stageframe>
              <Eyebrow>Etapa {slide.s + 1} · {slide.stage.when}</Eyebrow>
              <Title>{slide.stage.title}</Title>
              <p className="mt-3 leading-7 text-[var(--muted)]">{slide.stage.intro}</p>
              {date && currentStage() === slide.s && <p className="mt-4 self-start rounded-full bg-[var(--soft)] px-4 py-2 text-xs font-semibold text-[var(--title)]">Sua planta está aqui</p>}
            </>
          )}

          {slide.kind === "passo" && plant && (() => {
            const id = `${plant}-${slide.s}-${slide.n}`;
            return (
              <>
                <Stageframe><Cena scene={slide.card.scene} plant={plant} /></Stageframe>
                <Eyebrow>Passo {slide.n + 1} de {slide.stage.cards.length}</Eyebrow>
                <Title>{slide.card.title}</Title>
                <p className="mt-3 text-lg leading-8">{slide.card.text}</p>
                <p className="mt-3 rounded-2xl bg-[var(--soft)] p-4 text-sm leading-6"><strong className="block text-[var(--title)]">Por quê</strong>{slide.card.why}</p>
                <button onClick={() => setDone({ ...done, [id]: !done[id] })} aria-pressed={!!done[id]} className={`mt-4 flex shrink-0 items-center justify-center gap-2 rounded-full border py-3 text-sm font-semibold ${done[id] ? "border-[var(--accent)] bg-[var(--accent)] text-white" : "border-[var(--line)] text-[var(--title)]"}`}>
                  <Check className="h-4 w-4" /> {done[id] ? "Feito!" : "Marcar como feito"}
                </button>
              </>
            );
          })()}

          {slide.kind === "terra" && plant && (
            <>
              <Stageframe><Cena scene="dedo" plant={plant} /></Stageframe>
              <Eyebrow>Teste do dedo</Eyebrow>
              <Title>Como está a terra agora?</Title>
              <div className="mt-4 space-y-2">
                {soil.map((o, i) => (
                  <button key={o.label} onClick={() => setTerra(i)} aria-pressed={terra === i} className={`w-full rounded-2xl border px-4 py-3 text-left text-sm font-semibold ${terra === i ? "border-[var(--deep)] bg-[var(--deep)] text-[var(--onDeep)]" : "border-[var(--line)] bg-[var(--card)]"}`}>{o.label}</button>
                ))}
              </div>
              {terra !== null && <p role="status" className="mt-4 rounded-2xl bg-[var(--warn)] p-4 leading-7">{soil[terra].answer}</p>}
            </>
          )}

          {slide.kind === "espere" && plant && (
            <>
              <Stageframe><Planta stage={Math.min(slide.s + 1, 4)} plant={plant} /></Stageframe>
              <Title>Fique de olho.</Title>
              <div className="mt-4 rounded-3xl bg-[var(--soft)] p-5 [&>p]:text-sm"><p className="flex items-center gap-2 font-semibold text-[var(--title)]"><Eye className="h-5 w-5" /> O que esperar</p><p className="mt-2 leading-6">{slide.stage.expect}</p></div>
              <div className="mt-3 rounded-3xl bg-[var(--warn)] p-5"><p className="flex items-center gap-2 font-semibold text-[var(--title)]"><AlertTriangle className="h-5 w-5" /> Evite</p><p className="mt-2 leading-7">{slide.stage.avoid}</p></div>
            </>
          )}

          {slide.kind === "momento" && (
            <div className="my-auto">
              <Eyebrow>Etapa {slide.s + 1} de 5</Eyebrow>
              <Title>Guarde este momento.</Title>
              <Momento {...momentos[slide.s]} />
            </div>
          )}

          {slide.kind === "final" && plant && (
            <>
              <Stageframe small><Planta stage={4} plant={plant} /></Stageframe>
              <Eyebrow>Da planta para a mesa</Eyebrow>
              <Title>Agora, <span className="italic text-[var(--accent)]">saboreie.</span></Title>
              <div className="mt-4 space-y-2">
                {recipes.filter((r) => r.plant === plant).sort((a, b) => Number(!!b.first) - Number(!!a.first)).slice(0, 3).map((r) => (
                  <Link key={r.slug} to={`/receitas/${r.slug}`} className="flex items-center justify-between rounded-2xl bg-[var(--card)] p-4 text-sm font-semibold text-[var(--title)]">{r.title}<ArrowRight className="h-4 w-4 shrink-0 text-[var(--accent)]" /></Link>
                ))}
              </div>
              <div className="mt-4"><InstagramCta text="Mostre sua colheita" /></div>
              <button onClick={() => go(0)} className="mt-4 text-sm font-semibold text-[var(--title)] underline">Voltar ao começo</button>
            </>
          )}
        </div>

        <footer className="flex items-center gap-3 border-t border-[var(--track)] px-4 py-3">
          <button onClick={() => go(index - 1)} disabled={index === 0} aria-label="Cartão anterior" className="rounded-full border border-[var(--line)] p-3 disabled:opacity-25"><ChevronLeft className="h-5 w-5" /></button>
          <button onClick={() => setPanel("ajuda")} className="flex items-center gap-2 rounded-full bg-[var(--warn)] px-4 py-3 text-sm font-semibold text-[var(--title)]"><LifeBuoy className="h-4 w-4" /> Deu errado?</button>
          {plant && index > 0 && index < slides.length - 1 && (
            <button onClick={() => go(index + 1)} className="ml-auto flex items-center gap-2 rounded-full bg-[var(--deep)] px-6 py-3 text-sm font-semibold text-[var(--onDeep)]">Avançar <ArrowRight className="h-4 w-4" /></button>
          )}
        </footer>

        {panel && (
          <div className="absolute inset-0 z-10 flex flex-col justify-end bg-black/50" onClick={() => setPanel(null)}>
            <div role="dialog" aria-modal="true" aria-label={panel === "ajuda" ? "Algo deu errado?" : "Etapas"} onClick={(e) => e.stopPropagation()} className="mc-in max-h-[80%] overflow-y-auto rounded-t-[2rem] bg-[var(--paper)] p-6">
              <div className="flex items-center justify-between">
                <h2 className="mc-display text-2xl text-[var(--title)]">{panel === "ajuda" ? "O que você está vendo?" : "Etapas"}</h2>
                <button onClick={() => setPanel(null)} aria-label="Fechar" className="p-2"><X className="h-5 w-5" /></button>
              </div>
              {panel === "indice" && plant && (
                <div className="mt-4 space-y-2">
                  {plants[plant].stages.map((st, i) => (
                    <button key={st.title} onClick={() => go(chapterStart(i))} className="flex w-full items-center justify-between rounded-2xl bg-[var(--card)] p-4 text-left">
                      <span><span className="block font-semibold text-[var(--title)]">{i + 1}. {st.title}</span><span className="text-xs text-[var(--muted)]">{st.when}</span></span>
                      <span className="text-xs font-semibold text-[var(--accent)]">{st.cards.filter((_, n) => done[`${plant}-${i}-${n}`]).length}/{st.cards.length}</span>
                    </button>
                  ))}
                  <button onClick={() => go(0)} className="w-full py-3 text-sm font-semibold underline">Trocar de semente</button>
                </div>
              )}
              {panel === "ajuda" && (
                <div className="mt-4 space-y-2">
                  {problems.map((p, i) => (
                    <div key={p.label} className="rounded-2xl bg-[var(--card)]">
                      <button onClick={() => setProblem(problem === i ? null : i)} aria-expanded={problem === i} className="flex w-full items-center justify-between p-4 text-left font-semibold text-[var(--title)]">
                        {p.label}<ChevronDown className={`h-4 w-4 transition ${problem === i ? "rotate-180" : ""}`} />
                      </button>
                      {problem === i && (
                        <div className="px-4 pb-4 text-sm leading-6">
                          <p className="text-[var(--muted)]">Causas comuns: {p.causes.join("; ").toLowerCase()}.</p>
                          <p className="mt-2 rounded-xl bg-[var(--warn)] p-3">{p.fix}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

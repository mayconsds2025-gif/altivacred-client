import React from "react";
import { Plant } from "./dados";
import { Folhas, Fruto } from "./Especie";

// Ilustrações animadas de cada passo (desenhadas em SVG, sem imagens externas).
const css = `
@keyframes c-fall { 0% { transform: translateY(-34px); opacity: 0 } 30% { opacity: 1 } 100% { transform: translateY(34px); opacity: 0 } }
@keyframes c-pulse { 0%,100% { transform: scale(1) } 50% { transform: scale(1.14) } }
@keyframes c-sway { 0%,100% { transform: rotate(-3deg) } 50% { transform: rotate(3deg) } }
@keyframes c-press { 0%,100% { transform: translateY(-10px) } 50% { transform: translateY(8px) } }
@keyframes c-snip { 0%,100% { transform: rotate(14deg) } 50% { transform: rotate(0deg) } }
@keyframes c-spin { to { transform: rotate(360deg) } }
.c-box { transform-box: fill-box; transform-origin: center }
.c-base { transform-box: fill-box; transform-origin: bottom }
@media (prefers-reduced-motion: reduce) { .c-anim { animation: none !important } }
`;
const anim = (name: string, s: number, delay = 0, ease = "ease-in-out"): React.CSSProperties => ({ animation: `${name} ${s}s ${ease} ${delay}s infinite` });

function Leaves({ y, plant, k = 1 }: { y: number; plant: Plant; k?: number }) {
  return <g transform={`translate(120 ${y}) scale(${k})`}><Folhas plant={plant} /></g>;
}

const Pot = ({ big = false }) => (
  <g transform={big ? "translate(120 150) scale(1.25) translate(-120 -150)" : undefined}>
    <path d="M76 138 H164 L152 188 H88 Z" fill="#C96A3B" />
    <rect x="70" y="130" width="100" height="14" rx="5" fill="#D98A60" />
    <ellipse cx="120" cy="132" rx="44" ry="4" fill="#4A2F22" />
  </g>
);

const Plantinha = ({ plant, tall = 3 }: { plant: Plant; tall?: number }) => (
  <g className="c-anim c-base" style={anim("c-sway", 4)}>
    <path d={`M120 132 V${132 - tall * 24}`} stroke="#8FBF87" strokeWidth="4" strokeLinecap="round" />
    {Array.from({ length: tall }, (_, i) => <Leaves key={i} plant={plant} y={132 - (i + 1) * 22} k={0.95 - i * 0.14} />)}
  </g>
);

export default function Cena({ scene, plant }: { scene: string; plant: Plant }) {
  const drops = [96, 120, 144].map((x, i) => <path key={x} className="c-anim" style={anim("c-fall", 1.4, i * 0.35, "linear")} d={`M${x} 70 q9 13 0 18 q-9 -5 0 -18z`} fill="#8CC7E8" />);
  const fruit = (x: number, y: number) => <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}><Fruto plant={plant} /></g>;
  const scissors = (
    <g transform="translate(168 76)" stroke="#F8F4E9" strokeWidth="4" fill="none" strokeLinecap="round">
      <g className="c-anim" style={{ ...anim("c-snip", 1.1), transformOrigin: "0 0" }}><path d="M0 0 L-38 -8" /><path d="M0 0 L22 10" /><circle cx="28" cy="14" r="7" /></g>
      <g className="c-anim" style={{ ...anim("c-snip", 1.1), transformOrigin: "0 0", animationDirection: "reverse" }}><path d="M0 0 L-38 8" /><path d="M0 0 L22 -10" /><circle cx="28" cy="-14" r="7" /></g>
    </g>
  );

  return (
    <svg viewBox="0 0 240 200" className="h-full w-full" role="img" aria-label="Ilustração do passo">
      <style>{css}</style>
      <circle cx="120" cy="100" r="86" fill="#F8F4E9" opacity=".07" />
      {scene === "furo" && <><g transform="translate(0 -20)"><Pot /></g><circle className="c-anim c-box" style={anim("c-pulse", 1.4)} cx="120" cy="162" r="9" fill="#173D2B" stroke="#F8F4E9" strokeWidth="3" /><path className="c-anim" style={anim("c-fall", 1.6, 0, "linear")} d="M120 180 q7 10 0 14 q-7 -4 0 -14z" fill="#8CC7E8" /></>}
      {scene === "substrato" && <><Pot />{[92, 108, 120, 133, 148].map((x, i) => <circle key={x} className="c-anim" style={anim("c-fall", 1.3, i * 0.2, "linear")} cx={x} cy="82" r="6" fill="#7A513A" />)}</>}
      {scene === "agua" && <><Pot />{drops}<path d="M60 50 h44 v30 h-44z M104 58 l28 -12 4 6 -32 18z" fill="#D98A60" /></>}
      {scene === "semente" && <><Pot />{[104, 120, 136].map((x, i) => <ellipse key={x} className="c-anim" style={anim("c-fall", 1.8, i * 0.4, "ease-in")} cx={x} cy="92" rx="5" ry="3.5" fill="#E5D7BE" />)}</>}
      {scene === "sol" && <><g className="c-anim c-box" style={anim("c-spin", 18, 0, "linear")}>{Array.from({ length: 8 }, (_, i) => <path key={i} d="M60 22 V8" stroke="#F2C14E" strokeWidth="4" strokeLinecap="round" transform={`rotate(${i * 45} 60 52)`} />)}<circle cx="60" cy="52" r="19" fill="#F2C14E" /></g><Pot /><Plantinha plant={plant} tall={2} /></>}
      {scene === "dedo" && <><Pot /><g className="c-anim" style={anim("c-press", 1.8)}><rect x="110" y="52" width="20" height="72" rx="10" fill="#E8B08C" /><rect x="113" y="108" width="14" height="12" rx="6" fill="#F3CDB4" /></g></>}
      {scene === "desbaste" && <><Pot /><Plantinha plant={plant} tall={3} /><g transform="translate(-30 20) scale(.8)" opacity=".45"><Plantinha plant={plant} tall={1} /></g><path d="M62 112 l24 24 m0 -24 l-24 24" stroke="#F8F4E9" strokeWidth="4" strokeLinecap="round" /></>}
      {scene === "gira" && <><Pot /><Plantinha plant={plant} /><path className="c-anim" style={anim("c-pulse", 1.6)} d="M62 172 Q120 204 178 172 m0 0 l-14 0 m14 0 l-3 13" stroke="#F8F4E9" strokeWidth="4" fill="none" strokeLinecap="round" /></>}
      {scene === "tesoura" && <><Pot /><Plantinha plant={plant} />{scissors}</>}
      {scene === "lupa" && <><Pot /><Plantinha plant={plant} /><g className="c-anim" style={anim("c-press", 2.6)} stroke="#F8F4E9" strokeWidth="5" fill="none"><circle cx="152" cy="80" r="22" /><path d="M168 96 l20 20" strokeLinecap="round" /></g></>}
      {scene === "colheita" && <><Pot /><Plantinha plant={plant} tall={4} />{[60, 180].map((x, i) => <g key={x} className="c-anim" style={anim("c-fall", 2.2, i * 0.8, "linear")} transform={`translate(${x - 120} 0)`}><Leaves plant={plant} y={100} k={0.5} /></g>)}</>}
      {scene === "flor" && <><Pot /><Plantinha plant={plant} />{[[104, 62], [138, 78], [120, 50]].map(([x, y], i) => <circle key={x} className="c-anim c-box" style={anim("c-pulse", 1.6, i * 0.3)} cx={x} cy={y} r="8" fill="#fff" />)}{(plant === "manjericao" || plant === "coentro") && scissors}</>}
      {scene === "transplante" && <><Pot big /><Plantinha plant={plant} /><path className="c-anim" style={anim("c-press", 1.8)} d="M196 110 V70 m0 0 l-10 12 m10 -12 l10 12" stroke="#F8F4E9" strokeWidth="5" fill="none" strokeLinecap="round" /></>}
      {scene === "apoio" && <><Pot /><path d="M134 132 V42" stroke="#E5D7BE" strokeWidth="5" strokeLinecap="round" /><Plantinha plant={plant} tall={4} /><path d="M118 84 h18" stroke="#D98A60" strokeWidth="4" /></>}
      {scene === "maos" && <>{drops}<path d="M70 150 q10 -34 24 -10 l6 -26 q10 -8 12 6 l2 22 q22 2 28 -4 q22 4 -2 26 q-30 26 -70 -14z" fill="#E8B08C" /></>}
      {scene === "fruto" && <><Pot /><Plantinha plant={plant} />{fruit(96, 70)}{fruit(148, 92)}{fruit(112, 98)}{fruit(138, 54)}</>}
    </svg>
  );
}

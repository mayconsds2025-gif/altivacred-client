import React from "react";
import { Plant } from "./dados";
import { Folhas, Fruto, pimentasList } from "./Especie";

// Ilustração que cresce conforme a etapa (0 a 4).
export default function Planta({ stage, plant }: { stage: number; plant: Plant }) {
  const height = [0, 10, 40, 80, 100][stage];
  const top = 150 - height;
  const pepper = pimentasList.includes(plant);
  const pairs = [0, 1, 2, 3, 4].slice(0, [0, 1, 2, 4, 5][stage]);
  return (
    <svg viewBox="0 0 200 220" className="h-full max-h-48 w-full" role="img" aria-label="Ilustração do crescimento da planta">
      <circle cx="100" cy="100" r="90" fill="#F8F4E9" opacity=".08" />
      <path d={`M100 152 L100 ${top}`} stroke="#8FBF87" strokeWidth="5" strokeLinecap="round" style={{ transition: "all .7s ease", opacity: stage ? 1 : 0 }} />
      {pairs.map((i) => {
        const y = top + (i * height) / 5 + 4;
        const k = stage === 1 ? 0.55 : 0.75 + i * 0.08;
        return (
          <g key={i} transform={`translate(100 ${y}) scale(${k})`}>
            <Folhas plant={plant} />
          </g>
        );
      })}
      {pepper && stage === 3 && <><circle cx="78" cy={top + 14} r="6" fill="#fff" /><circle cx="122" cy={top + 34} r="6" fill="#fff" /></>}
      {pepper && stage === 4 && [[74, 34], [126, 48], [86, 68], [116, 22]].map(([x, y]) => (
        <g key={x} transform={`translate(${x} ${top + y})`}><Fruto plant={plant} /></g>
      ))}
      {stage === 0 && <ellipse cx="100" cy="148" rx="5" ry="3.5" fill="#E5D7BE" />}
      <path d="M52 152 H148 L136 210 H64 Z" fill="#C96A3B" />
      <rect x="46" y="146" width="108" height="14" rx="5" fill="#D98A60" />
    </svg>
  );
}

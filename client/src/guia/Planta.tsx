import React from "react";
import { Plant } from "./dados";

// Ilustração que cresce conforme a etapa (0 a 4).
export default function Planta({ stage, plant }: { stage: number; plant: Plant }) {
  const height = [0, 10, 40, 80, 100][stage];
  const top = 150 - height;
  const pepper = ["malagueta", "biquinho", "jalapeno"].includes(plant);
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
            <path d="M0 0 C-14 -20 -40 -14 -44 2 C-28 14 -8 12 0 0Z" fill="#6FA568" />
            <path d="M0 0 C14 -20 40 -14 44 2 C28 14 8 12 0 0Z" fill="#8FBF87" />
          </g>
        );
      })}
      {pepper && stage === 3 && <><circle cx="78" cy={top + 14} r="6" fill="#fff" /><circle cx="122" cy={top + 34} r="6" fill="#fff" /></>}
      {pepper && stage === 4 && [[76, 30], [124, 46], [84, 66], [116, 20]].map(([x, y]) => (
        <path key={x} d={`M${x} ${top + y} q7 2 5 12 q-3 10 -10 12 q4 -9 1 -16 q-2 -7 4 -8z`} fill={plant === "jalapeno" ? "#4E8A3A" : "#E0452B"} stroke={plant === "jalapeno" ? "#C7E2B8" : "none"} />
      ))}
      {stage === 0 && <ellipse cx="100" cy="148" rx="5" ry="3.5" fill="#E5D7BE" />}
      <path d="M52 152 H148 L136 210 H64 Z" fill="#C96A3B" />
      <rect x="46" y="146" width="108" height="14" rx="5" fill="#D98A60" />
    </svg>
  );
}

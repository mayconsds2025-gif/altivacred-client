import React from "react";
import { Plant } from "./dados";

export const pimentasList: Plant[] = ["malagueta", "biquinho", "jalapeno"];

// Par de folhas com o formato de cada espécie, a partir do ponto (0,0) no caule.
export function Folhas({ plant }: { plant: Plant }) {
  const lado = (dir: number) => {
    const fill = dir < 0 ? "#6FA568" : "#8FBF87";
    if (plant === "coentro") return <g fill={fill}><path d="M0 0 Q14 -4 24 -12" stroke={fill} strokeWidth="2.5" fill="none" />{[[24, -18, 8], [34, -8, 8], [22, -5, 7], [36, -20, 6]].map(([x, y, r]) => <path key={`${x}${y}`} d={`M${x - r} ${y} q0 ${-r} ${r} ${-r * 0.6} q${r} ${-r * 0.4} ${r} ${r * 0.6} q0 ${r} ${-r} ${r * 0.6} q${-r} ${r * 0.4} ${-r} ${-r * 0.6}z`} />)}</g>;
    if (plant === "salsinha") return <g fill={dir < 0 ? "#4F9140" : "#6CAF52"}><path d="M0 0 Q12 -6 22 -12" stroke="#6CAF52" strokeWidth="2.5" fill="none" />{[[24, -16], [33, -11], [29, -22], [20, -12], [37, -19], [31, -4]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="6.5" />)}</g>;
    if (pimentasList.includes(plant)) return <path d="M0 0 C10 -16 30 -18 46 -8 C34 6 14 10 0 0Z" fill={fill} />;
    return <path d="M0 0 C12 -18 36 -12 40 2 C26 13 8 10 0 0Z" fill={fill} />;
  };
  return <>{[-1, 1].map((d) => <g key={d} transform={`scale(${d} 1)`}>{lado(d)}</g>)}</>;
}

// Fruto de cada pimenta, a partir do cabinho em (0,0).
export function Fruto({ plant }: { plant: Plant }) {
  return (
    <g>
      <path d="M0 -5 v6" stroke="#8FBF87" strokeWidth="3" strokeLinecap="round" />
      {plant === "biquinho" && <path d="M0 0 C11 0 13 10 7 16 C4 19 2 20 1 27 C0 20 -5 19 -8 16 C-13 9 -10 0 0 0Z" fill="#F0432C" />}
      {plant === "jalapeno" && <><path d="M-6 0 C8 -3 12 10 9 24 C7 36 -5 36 -7 26 C-9 14 -9 4 -6 0Z" fill="#5C9E3F" stroke="#CDEAB4" strokeWidth="1.5" /><path d="M1 8 l1 10" stroke="#CDEAB4" strokeWidth="1.2" /></>}
      {plant !== "biquinho" && plant !== "jalapeno" && <path d="M-3 0 C6 -1 7 9 4 18 C2 25 -3 29 -8 31 C-3 24 -1 18 -3 10 C-5 5 -6 1 -3 0Z" fill="#E0342B" />}
    </g>
  );
}

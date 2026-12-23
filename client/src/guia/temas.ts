import React from "react";
import { Plant } from "./dados";

// Visual de cada kit e ficha de cada planta.
type Cores = { outer: string; paper: string; card: string; ink: string; muted: string; title: string; deep: string; onDeep: string; accent: string; soft: string; warn: string; line: string; track: string };

const iniciante: Cores = { outer: "#0F2B1E", paper: "#F8F4E9", card: "#FFFFFF", ink: "#24382B", muted: "#526354", title: "#173D2B", deep: "#173D2B", onDeep: "#F8F4E9", accent: "#C96A3B", soft: "#E8EDE4", warn: "#F0E1D4", line: "rgba(23,61,43,.18)", track: "rgba(23,61,43,.15)" };
const ervas: Cores = { outer: "#1F2A18", paper: "#F3F1E4", card: "#FDFCF5", ink: "#2C3522", muted: "#5F6A4C", title: "#34461F", deep: "#3F5426", onDeep: "#F6F3DF", accent: "#8A6D1D", soft: "#E3E7CF", warn: "#F1E8C8", line: "rgba(63,84,38,.22)", track: "rgba(63,84,38,.16)" };
const pimentas: Cores = { outer: "#0D0605", paper: "#1B0E0C", card: "#2A1714", ink: "#F6E9E2", muted: "#C9AEA3", title: "#FFF3EC", deep: "#8E1F14", onDeep: "#FFF3EC", accent: "#FF7A45", soft: "#301B16", warn: "#43200F", line: "rgba(255,233,224,.2)", track: "rgba(255,233,224,.16)" };

const porPlanta: Partial<Record<Plant, Partial<Cores>>> = {
  coentro: { deep: "#2F5D45" },
  salsinha: { deep: "#24502A" },
  biquinho: { deep: "#A8261B", accent: "#FF8A5C" },
  jalapeno: { deep: "#2E5A24", accent: "#A6D46B" },
  malagueta: { deep: "#8E1F14", accent: "#FF7A45" },
};

export function tema(kit: string, plant: Plant | null): React.CSSProperties {
  const base = kit === "pimentas" ? pimentas : kit === "ervas" ? ervas : iniciante;
  const c = { ...base, ...(kit !== "iniciante" && plant ? porPlanta[plant] : {}) };
  return Object.fromEntries(Object.entries(c).map(([k, v]) => [`--${k}`, v])) as React.CSSProperties;
}

export type Ficha = { frase: string; medidor: string; nivel: number; itens: [string, string][] };

export const fichas: Record<Plant, Ficha> = {
  manjericao: { frase: "O perfume da cozinha italiana.", medidor: "Intensidade do aroma", nivel: 4, itens: [["Sabor", "Adocicado e fresco, com um toque de cravo"], ["Combina com", "Tomate, muçarela, massas e limão"], ["Na cozinha", "Entra no final, fora do fogo, para não perder o perfume"]] },
  coentro: { frase: "Ame ou estranhe, nunca passa despercebido.", medidor: "Intensidade do aroma", nivel: 5, itens: [["Sabor", "Cítrico e marcante"], ["Combina com", "Peixe, feijão, limão e pimenta"], ["Na cozinha", "Os talos também têm muito sabor"]] },
  salsinha: { frase: "A base discreta que melhora quase tudo.", medidor: "Intensidade do aroma", nivel: 3, itens: [["Sabor", "Fresco e levemente amargo"], ["Combina com", "Alho, azeite, ovos e legumes"], ["Na cozinha", "Pique na hora de usar"]] },
  biquinho: { frase: "Aroma de pimenta, ardor quase nenhum.", medidor: "Ardor", nivel: 1, itens: [["Sabor", "Frutado e adocicado"], ["Combina com", "Queijos, petiscos e saladas"], ["Na cozinha", "Brilha em conserva"]] },
  jalapeno: { frase: "Carnuda, crocante e de ardor médio.", medidor: "Ardor", nivel: 3, itens: [["Sabor", "Vegetal e fresco quando verde"], ["Combina com", "Queijo, carnes, milho e limão"], ["Na cozinha", "Sem sementes e sem as partes brancas, arde menos"]] },
  malagueta: { frase: "Pequena e brava. Um clássico brasileiro.", medidor: "Ardor", nivel: 5, itens: [["Sabor", "Picante e direto"], ["Combina com", "Feijoada, moqueca e acarajé"], ["Na cozinha", "Comece com pouco. Sempre dá para colocar mais"]] },
};

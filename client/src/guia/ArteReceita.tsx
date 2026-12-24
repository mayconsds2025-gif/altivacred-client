import React from "react";
import { fotos } from "./fotos";

// Ilustrações próprias dos pratos, vistas de cima (sem fotos de terceiros).
type Tipo = "tigela" | "prato" | "copo" | "pote" | "torrada" | "frigideira" | "doce";
type Arte = { tipo: Tipo; fundo: string; comida: string; pecas: string[] };

const artes: Record<string, Arte> = {
  pesto: { tipo: "tigela", fundo: "#DCE6D8", comida: "#6E8F3A", pecas: ["folha", "noz", "folha"] },
  caprese: { tipo: "prato", fundo: "#F0E1D4", comida: "#FBF7EC", pecas: ["tomate", "queijo", "folha"] },
  "molho-de-tomate": { tipo: "frigideira", fundo: "#E5D7BE", comida: "#C8402C", pecas: ["folha", "alho", "folha"] },
  limonada: { tipo: "copo", fundo: "#F6E8B8", comida: "#F2D65A", pecas: ["limao", "folha"] },
  conserva: { tipo: "pote", fundo: "#F0E1D4", comida: "#E9C9A0", pecas: ["pimenta"] },
  "molho-de-pimenta": { tipo: "tigela", fundo: "#F3D9CF", comida: "#B52A17", pecas: ["pimenta", "alho", "pimenta"] },
  geleia: { tipo: "pote", fundo: "#E8EDE4", comida: "#C2452A", pecas: ["gomo"] },
  vinagrete: { tipo: "tigela", fundo: "#E5D7BE", comida: "#E9D9B4", pecas: ["cubo", "pimenta", "salsa"] },
  bruschetta: { tipo: "torrada", fundo: "#E8EDE4", comida: "#C8402C", pecas: ["folha"] },
  "ovos-com-malagueta": { tipo: "frigideira", fundo: "#DCE6D8", comida: "#F4C84A", pecas: ["pimenta", "salsa", "salsa"] },
  "manteiga-de-manjericao": { tipo: "pote", fundo: "#DCE6D8", comida: "#F1DC85", pecas: ["folha"] },
  "espaguete-alho-manjericao": { tipo: "prato", fundo: "#E8EDE4", comida: "#EBCB74", pecas: ["folha", "alho", "folha"] },
  "pasta-cremosa-malagueta": { tipo: "tigela", fundo: "#F0E1D4", comida: "#F6E5D3", pecas: ["pimenta", "salsa", "pimenta"] },
  "brigadeiro-de-pimenta": { tipo: "doce", fundo: "#F3D9CF", comida: "#4A2618", pecas: ["pimenta"] },
  "vinagrete-de-coentro": { tipo: "tigela", fundo: "#E8EDE4", comida: "#E9D9B4", pecas: ["cubo", "salsa", "salsa"] },
  "molho-verde-de-salsinha": { tipo: "tigela", fundo: "#DCE6D8", comida: "#4F7A2E", pecas: ["salsa", "salsa"] },
  "biquinho-em-conserva": { tipo: "pote", fundo: "#F0E1D4", comida: "#E9C9A0", pecas: ["biquinho"] },
  "jalapeno-recheado": { tipo: "prato", fundo: "#E5D7BE", comida: "#F6E5D3", pecas: ["jalapeno", "jalapeno", "jalapeno"] },
};

function Peca({ nome }: { nome: string }) {
  switch (nome) {
    case "folha": return <><path d="M-17 4C-8-14 10-14 19-3C9 12-7 14-17 4Z" fill="#3F7D3A" /><path d="M-15 4Q2 2 17-3" stroke="#A9D18E" strokeWidth="1.5" fill="none" /></>;
    case "salsa": return <g fill="#4C8C35"><circle r="6" /><circle cx="8" cy="-4" r="5" /><circle cx="6" cy="6" r="4" /><circle cx="-7" cy="-5" r="4" /></g>;
    case "pimenta": return <><path d="M-18-6C-4-10 10-2 20 14C4 12-12 8-18-6Z" fill="#D3311F" /><path d="M-18-6q-5-3-6-9" stroke="#3F7D3A" strokeWidth="3.5" fill="none" strokeLinecap="round" /></>;
    case "biquinho": return <g fill="#D3311F"><path d="M-16-4a10 10 0 1 1 14 12l-4 9-3-9a10 10 0 0 1-7-12Z" /><path d="M6 2a9 9 0 1 1 13 11l-4 8-3-8a9 9 0 0 1-6-11Z" /></g>;
    case "jalapeno": return <><path d="M-30-9C-6-16 22-10 34 4C20 18-14 16-30-9Z" fill="#3E7A2C" /><path d="M-22-6C-4-10 18-5 27 4C14 11-9 9-22-6Z" fill="#F6E5D3" /></>;
    case "tomate": return <><circle r="21" fill="#D4402B" /><circle r="14" fill="#E8705A" /><g fill="#F6D9A8"><circle cx="-6" r="3" /><circle cx="5" cy="-6" r="3" /><circle cx="5" cy="7" r="3" /></g></>;
    case "queijo": return <circle r="19" fill="#FFFDF5" stroke="#E5D7BE" strokeWidth="2" />;
    case "limao": return <><circle r="20" fill="#8DB33F" /><circle r="16" fill="#EAF2B8" /><path d="M-15 0H15M0-15V15M-11-11 11 11M-11 11 11-11" stroke="#8DB33F" strokeWidth="1.5" /></>;
    case "alho": return <path d="M0-13c12 8 12 22 0 22s-12-14 0-22Z" fill="#FBF3DF" stroke="#D8C39A" />;
    case "noz": return <g fill="#B98552"><ellipse rx="10" ry="7" /><ellipse cx="14" cy="9" rx="7" ry="5" /></g>;
    case "gomo": return <><path d="M-18 0a18 18 0 0 0 36 0Z" fill="#F4E3B5" stroke="#B5402A" strokeWidth="3" /></>;
    default: return <g><rect x="-12" y="-10" width="13" height="13" rx="3" fill="#D4402B" /><rect x="3" y="-3" width="12" height="12" rx="3" fill="#FBF3DF" /><rect x="-8" y="6" width="11" height="11" rx="3" fill="#D4402B" /></g>;
  }
}

const Pecas = ({ lista, pontos }: { lista: string[]; pontos: [number, number, number][] }) => (
  <>{pontos.map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><Peca nome={lista[i % lista.length]} /></g>)}</>
);

export default function ArteReceita({ slug, className = "" }: { slug: string; className?: string }) {
  const foto = fotos[slug];
  if (foto) return <img src={foto} alt="" loading="lazy" className={`object-cover ${className}`} />;
  const a = artes[slug] ?? artes.pesto;
  const sombra = <ellipse cx="206" cy="128" rx="100" ry="96" fill="#173D2B" opacity=".12" />;
  return (
    <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <rect width="400" height="240" fill={a.fundo} />
      <path d="M0 180Q110 150 200 190T400 170V240H0Z" fill="#fff" opacity=".25" />
      <g transform="translate(55 62) rotate(-35) scale(1.3)" opacity=".9"><Peca nome={a.pecas[0]} /></g>
      <g transform="translate(350 185) rotate(140) scale(1.2)" opacity=".9"><Peca nome={a.pecas[a.pecas.length - 1]} /></g>

      {(a.tipo === "tigela" || a.tipo === "prato") && <>
        {sombra}
        <circle cx="200" cy="120" r="102" fill={a.tipo === "tigela" ? "#C96A3B" : "#FFFDF8"} />
        <circle cx="200" cy="120" r="86" fill={a.tipo === "tigela" ? "#A9552E" : "#F3EDE0"} />
        <circle cx="200" cy="120" r={a.tipo === "tigela" ? 78 : 66} fill={a.comida} />
        {slug === "espaguete-alho-manjericao" && <g stroke="#C99F3F" strokeWidth="3" fill="none"><circle cx="190" cy="115" r="40" /><circle cx="214" cy="126" r="34" /><circle cx="198" cy="128" r="50" strokeDasharray="90 30" /><circle cx="204" cy="112" r="26" /></g>}
        <path d="M145 108q20-38 66-34" stroke="#fff" strokeWidth="7" opacity=".3" fill="none" strokeLinecap="round" />
        {slug === "caprese"
          ? <Pecas lista={["tomate", "queijo"]} pontos={[0, 1, 2, 3, 4, 5, 6, 7].map((i) => [200 + 44 * Math.cos((i * Math.PI) / 4), 120 + 44 * Math.sin((i * Math.PI) / 4), 0])} />
          : <Pecas lista={a.pecas} pontos={[[172, 100, -20], [228, 112, 50], [194, 152, 160]]} />}
        {slug === "caprese" && <Pecas lista={["folha"]} pontos={[[186, 112, -30], [216, 130, 60]]} />}
      </>}

      {a.tipo === "frigideira" && <>
        {sombra}
        <rect x="268" y="108" width="120" height="24" rx="12" transform="rotate(-18 268 120)" fill="#5A3A28" />
        <circle cx="196" cy="122" r="100" fill="#2E2A27" /><circle cx="196" cy="122" r="84" fill="#45403B" />
        <path d="M128 118c-6-44 50-66 80-48s62 4 58 46-34 70-78 62-56-30-60-60Z" fill={a.comida} />
        <Pecas lista={a.pecas} pontos={[[170, 108, -25], [226, 124, 30], [190, 154, 100]]} />
      </>}

      {a.tipo === "copo" && <>
        <ellipse cx="204" cy="212" rx="70" ry="14" fill="#173D2B" opacity=".14" />
        <path d="M228 20 208 110" stroke="#C96A3B" strokeWidth="9" strokeLinecap="round" />
        <path d="M145 56H255L240 205q-1 9-12 9h-56q-11 0-12-9Z" fill="#fff" opacity=".55" />
        <path d="M150 86H250L238 202q-1 6-8 6h-60q-7 0-8-6Z" fill={a.comida} />
        <g fill="#fff" opacity=".55"><rect x="168" y="96" width="30" height="30" rx="7" transform="rotate(14 183 111)" /><rect x="205" y="130" width="28" height="28" rx="7" transform="rotate(-18 219 144)" /></g>
        <Pecas lista={["limao"]} pontos={[[255, 62, 0]]} />
        <Pecas lista={["folha"]} pontos={[[180, 150, -40], [215, 178, 30], [174, 70, -60]]} />
        <path d="M162 70 170 190" stroke="#fff" strokeWidth="7" opacity=".7" strokeLinecap="round" />
      </>}

      {a.tipo === "pote" && <>
        <ellipse cx="204" cy="214" rx="84" ry="14" fill="#173D2B" opacity=".14" />
        <rect x="150" y="24" width="100" height="30" rx="8" fill="#C96A3B" />
        <rect x="134" y="50" width="132" height="166" rx="28" fill="#fff" opacity=".6" />
        <rect x="142" y="76" width="116" height="132" rx="22" fill={a.comida} />
        <Pecas lista={a.pecas} pontos={[[170, 104, 20], [222, 116, -50], [188, 144, 110], [232, 172, 15], [172, 184, -30]]} />
        <path d="M148 80v106" stroke="#fff" strokeWidth="8" opacity=".75" strokeLinecap="round" />
      </>}

      {a.tipo === "torrada" && <>
        {[[142, 126, -12], [258, 116, 10]].map(([x, y, r]) => (
          <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}>
            <rect x="-52" y="-72" width="112" height="152" rx="50" fill="#173D2B" opacity=".12" />
            <rect x="-56" y="-78" width="112" height="152" rx="50" fill="#C78A45" /><rect x="-47" y="-69" width="94" height="134" rx="42" fill="#EBC784" />
            <Pecas lista={["cubo"]} pontos={[[-10, -30, 10], [14, 4, 70], [-14, 32, 130]]} />
            <Pecas lista={a.pecas} pontos={[[16, -34, -30], [-18, 2, 40]]} />
          </g>
        ))}
      </>}

      {a.tipo === "doce" && <>
        {[[150, 92], [250, 96], [198, 164]].map(([x, y]) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <circle cx="4" cy="7" r="46" fill="#173D2B" opacity=".12" />
            <path d="M0-48 14-44 29-39 39-28 47-15 48 0 46 16 38 30 28 40 14 47 0 48-15 45-29 39-40 28-46 15-48 0-45-16-39-29-28-40-14-46Z" fill="#FFF3E6" />
            <circle r="33" fill={a.comida} />
            <g stroke="#C98A5B" strokeWidth="3" strokeLinecap="round"><path d="M-18-6l7 3M2-20l5 6M12 4l8-2M-6 14l4 7M-16 12l5-2" /></g>
            <g transform="scale(.55) translate(0 -10)"><Peca nome="pimenta" /></g>
          </g>
        ))}
      </>}
    </svg>
  );
}

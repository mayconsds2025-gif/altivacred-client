import { Plant } from "./dados";

export type Kit = { id: string; name: string; question: string; plants: Plant[] };

export const kits: Record<"iniciante" | "ervas" | "pimentas", Kit> = {
  iniciante: { id: "iniciante", name: "Kit Iniciante", question: "O que você vai plantar?", plants: ["manjericao", "malagueta"] },
  ervas: { id: "ervas", name: "Kit 3 Ervas", question: "Qual erva você quer acompanhar?", plants: ["manjericao", "coentro", "salsinha"] },
  pimentas: { id: "pimentas", name: "Kit 3 Pimentas", question: "Qual pimenta você quer acompanhar?", plants: ["biquinho", "jalapeno", "malagueta"] },
};

// O que separar antes de começar e onde as pessoas costumam errar.
export const preparo: Record<string, { utensilios: string[]; atencao: string }> = {
  pesto: { utensilios: ["Processador ou pilão", "Pote com tampa"], atencao: "Processar por muito tempo esquenta as folhas e escurece o pesto. Use pulsos curtos." },
  caprese: { utensilios: ["Faca afiada", "Prato raso"], atencao: "Sal cedo demais solta a água do tomate. Tempere só na mesa." },
  "molho-de-tomate": { utensilios: ["Panela média", "Colher de pau"], atencao: "Alho queimado amarga o molho todo. Doure em fogo baixo." },
  limonada: { utensilios: ["Jarra", "Espremedor", "Peneira"], atencao: "Limão espremido com força e casca parada na jarra amargam. Esprema e sirva." },
  conserva: { utensilios: ["Pote de vidro com tampa", "Panela pequena", "Luvas"], atencao: "Pimenta ou pote molhados estragam a conserva. Seque tudo antes de fechar." },
  "molho-de-pimenta": { utensilios: ["Panela", "Liquidificador", "Luvas", "Pote de vidro"], atencao: "Líquido quente no liquidificador pode espirrar. Espere amornar e não encha." },
  geleia: { utensilios: ["Panela de fundo grosso", "Colher de pau", "Pote de vidro"], atencao: "Fogo alto queima o açúcar no fundo. Mexa sempre no final." },
  vinagrete: { utensilios: ["Tigela", "Faca afiada"], atencao: "Cubos grandes não misturam os sabores. Pique pequeno e por igual." },
  bruschetta: { utensilios: ["Frigideira ou forno", "Tigela"], atencao: "Tomate com muito líquido amolece o pão. Escorra antes de montar." },
  "ovos-com-malagueta": { utensilios: ["Frigideira antiaderente", "Espátula"], atencao: "Fogo alto resseca os ovos. Tire do fogo ainda brilhando." },
  "manteiga-de-manjericao": { utensilios: ["Tigela", "Garfo", "Pote pequeno"], atencao: "Manteiga derretida não incorpora as folhas. Ela deve estar só macia." },
  "espaguete-alho-manjericao": { utensilios: ["Panela grande", "Frigideira", "Escorredor"], atencao: "Cozinhe a massa um pouco menos que o pacote pede: ela termina na frigideira." },
  "pasta-cremosa-malagueta": { utensilios: ["Tigela", "Espátula", "Luvas"], atencao: "O ardor aumenta depois de alguns minutos. Prove antes de pôr mais pimenta." },
  "brigadeiro-de-pimenta": { utensilios: ["Panela de fundo grosso", "Colher de silicone", "Prato untado"], atencao: "Parar de mexer faz empelotar e grudar. Fique no fogão até o ponto." },
};

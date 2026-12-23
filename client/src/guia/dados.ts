export type Plant = "manjericao" | "malagueta";

export type Stage = {
  title: string;
  from: number; // dia a partir do plantio
  when: string;
  intro: string;
  tasks: string[];
  expect: string;
  avoid: string;
};

const preparo = (depth: string): Stage => ({
  title: "Preparo e plantio",
  from: 0,
  when: "Dia 1",
  intro: "Um bom começo vale mais que qualquer correção depois. Separe uns quinze minutos e faça com calma.",
  tasks: [
    "Confira se o vaso tem furo no fundo para a água escorrer",
    "Coloque o substrato sem apertar, deixando um dedo abaixo da borda",
    "Umedeça o substrato antes de semear",
    depth,
    "Apoie o vaso em um pratinho, em um lugar claro",
  ],
  expect: "Por enquanto, só terra úmida. O trabalho está acontecendo por baixo.",
  avoid: "Enterrar demais as sementes. Sem força para chegar à superfície, elas não nascem.",
});

export const plants: Record<Plant, {
  name: string; latin: string; tagline: string; level: string; germination: string; harvest: string; sun: string; water: string; climate: string; stages: Stage[];
}> = {
  manjericao: {
    name: "Manjericão",
    latin: "Ocimum basilicum",
    tagline: "Perfumado, rápido e generoso. Quanto mais você colhe do jeito certo, mais ele ramifica.",
    level: "Fácil",
    germination: "1 a 2 semanas",
    harvest: "cerca de 2 meses",
    sun: "4 a 6 h por dia",
    water: "Terra sempre levemente úmida",
    climate: "Gosta de calor",
    stages: [
      preparo("Espalhe 4 a 6 sementes e cubra com uma camada bem fina"),
      {
        title: "Germinação", from: 1, when: "Dias 2 a 14",
        intro: "A fase da paciência. A semente precisa de umidade constante e calor para acordar.",
        tasks: ["Toque na terra todos os dias", "Se a superfície secar, borrife ou regue devagar", "Mantenha longe de vento frio e chuva forte"],
        expect: "Dois cotilédones: as primeiras folhinhas, arredondadas, diferentes das folhas adultas.",
        avoid: "Jato forte de água, que desloca ou afunda as sementes.",
      },
      {
        title: "Mudinha", from: 15, when: "Semanas 3 e 4",
        intro: "Agora a planta começa a ter cara de manjericão e precisa de luz de verdade.",
        tasks: ["Leve para o lugar com sol da manhã", "Deixe só as 2 ou 3 mudas mais fortes", "Gire o vaso a cada poucos dias para crescer reto", "Regue quando a superfície começar a secar"],
        expect: "Pares de folhas verdadeiras, já com o perfume característico.",
        avoid: "Ter pena de desbastar. Muda demais no mesmo vaso disputa água, luz e espaço.",
      },
      {
        title: "Crescimento", from: 30, when: "Semanas 5 a 8",
        intro: "É a hora de dar forma à planta. Um corte no lugar certo vira dois ramos novos.",
        tasks: ["Quando houver 3 ou 4 pares de folhas, corte a ponta logo acima de um par", "Garanta de 4 a 6 horas de sol", "Observe o verso das folhas uma vez por semana"],
        expect: "Planta mais cheia, com ramos saindo dos pontos onde você podou.",
        avoid: "Deixar crescer só para cima. Fica alta, fina e com poucas folhas.",
      },
      {
        title: "Colheita", from: 60, when: "A partir de 2 meses",
        intro: "Colher é também cuidar. Pouco e sempre mantém a planta produzindo.",
        tasks: ["Colha as pontas, logo acima de um par de folhas", "Retire no máximo um terço da planta por vez", "Corte as flores assim que aparecerem", "Use as folhas frescas, no mesmo dia"],
        expect: "Novas brotações alguns dias depois de cada colheita.",
        avoid: "Arrancar só as folhas de baixo e deixar o talo pelado.",
      },
    ],
  },
  malagueta: {
    name: "Pimenta malagueta",
    latin: "Capsicum frutescens",
    tagline: "Pede mais tempo e mais sol, e recompensa com frutos vermelhos e ardidos.",
    level: "Intermediário",
    germination: "2 a 4 semanas",
    harvest: "4 a 5 meses",
    sun: "6 h ou mais por dia",
    water: "Regar quando a superfície secar",
    climate: "Precisa de calor",
    stages: [
      preparo("Espalhe 3 a 5 sementes e cubra com cerca de meio centímetro"),
      {
        title: "Germinação", from: 1, when: "Semanas 1 a 4",
        intro: "A malagueta é lenta para acordar. Demorar não quer dizer que deu errado.",
        tasks: ["Mantenha o substrato úmido, sem encharcar", "Deixe no cômodo mais quente e claro", "Não revire a terra para procurar a semente"],
        expect: "Um caule curvado rompendo a terra, seguido de duas folhinhas estreitas.",
        avoid: "Desistir antes de quatro semanas ou afogar a semente tentando apressar.",
      },
      {
        title: "Mudinha", from: 30, when: "2º mês",
        intro: "A muda cresce devagar enquanto forma raízes. Sol é o principal alimento agora.",
        tasks: ["Leve para o lugar com mais sol", "Deixe apenas a muda mais forte", "Regue direto na terra, sem molhar as folhas"],
        expect: "Folhas verdadeiras, lisas e pontudas, e um caule cada vez mais firme.",
        avoid: "Pouca luz. O caule estica e a planta tomba.",
      },
      {
        title: "Crescimento e flores", from: 60, when: "3º e 4º meses",
        intro: "A planta vira um pequeno arbusto. É o momento de dar mais espaço.",
        tasks: ["Passe para um vaso maior, de pelo menos 5 litros", "Mantenha o torrão inteiro na mudança", "Toque de leve nas flores para ajudar na polinização", "Coloque um apoio se o caule pesar"],
        expect: "Pequenas flores brancas. Depois delas vêm os frutos.",
        avoid: "Manter no vaso pequeno. A planta vive, mas produz pouco.",
      },
      {
        title: "Colheita", from: 120, when: "A partir do 4º ou 5º mês",
        intro: "Os frutos começam verdes e ficam vermelhos quando maduros.",
        tasks: ["Colha cortando o cabinho com tesoura", "Lave as mãos logo depois e não toque nos olhos", "Guarde as pimentas secas na geladeira", "Deixe os frutos longe de crianças e animais"],
        expect: "Com sol e cuidado, novas levas de flores e frutos.",
        avoid: "Puxar o fruto com a mão e quebrar o galho.",
      },
    ],
  },
};

export const problems = [
  { label: "Não nasceu", causes: ["Semente funda demais", "Terra secou durante a germinação", "Frio ou pouca claridade"], fix: "Espere o prazo completo da sua planta. Passou? Semeie de novo, mais raso, e mantenha a umidade constante." },
  { label: "Folha amarela", causes: ["Água demais", "Vaso sem drenagem", "Folha velha, na base da planta"], fix: "Deixe a superfície secar antes de regar e confira se o furo está livre. Uma folha velha isolada é normal." },
  { label: "Planta murcha", causes: ["Falta de água", "Raízes encharcadas", "Sol forte logo após mudar de lugar"], fix: "Toque na terra. Seca: regue devagar. Encharcada: pare de regar e esvazie o pratinho." },
  { label: "Caule fino e comprido", causes: ["Pouca luz"], fix: "Leve para mais perto da janela, aumentando o sol aos poucos. Gire o vaso a cada poucos dias." },
  { label: "Mofo na terra", causes: ["Umidade parada", "Pouca ventilação"], fix: "Retire a camada com mofo, regue menos e deixe o ar circular." },
  { label: "Bichinhos ou furos", causes: ["Pulgões, lagartas ou mosquitinhos"], fix: "Retire à mão o que der e lave as folhas com água. Se persistir, procure orientação em uma loja de jardinagem." },
];

export type Recipe = { first?: boolean; slug: string; plant: Plant; title: string; summary: string; time: string; level: string; serves: number; ingredients: [number, string][]; steps: string[]; storage: string };

export const recipes: Recipe[] = [
  { slug: "pesto", plant: "manjericao", title: "Pesto de manjericão", summary: "O clássico que transforma massa, pão e legumes.", time: "10 min", level: "Fácil", serves: 4,
    ingredients: [[2, "xícaras de folhas de manjericão"], [1, "dente(s) de alho"], [50, "g de queijo parmesão ralado"], [30, "g de castanhas ou nozes"], [100, "ml de azeite"], [0, "Sal a gosto"]],
    steps: ["Lave e seque muito bem as folhas.", "Bata as castanhas com o alho.", "Junte o manjericão e o queijo, pulsando para não aquecer.", "Acrescente o azeite aos poucos e acerte o sal."], storage: "Na geladeira, em pote fechado, por até 3 dias. Para durar mais, congele em forminhas de gelo." },
  { slug: "caprese", plant: "manjericao", title: "Salada caprese", summary: "Três ingredientes principais e sua primeira colheita em destaque.", time: "10 min", level: "Fácil", serves: 2,
    ingredients: [[2, "tomates maduros"], [200, "g de muçarela de búfala"], [12, "folhas de manjericão"], [2, "colheres de sopa de azeite"], [0, "Sal e pimenta-do-reino a gosto"]],
    steps: ["Fatie os tomates e a muçarela na mesma espessura.", "Intercale as fatias em um prato.", "Distribua o manjericão inteiro.", "Tempere só na hora de servir."], storage: "Sirva na hora." },
  { slug: "molho-de-tomate", plant: "manjericao", title: "Molho de tomate fresco", summary: "O manjericão entra no final para manter o perfume.", time: "35 min", level: "Fácil", serves: 4,
    ingredients: [[1, "kg de tomates maduros"], [2, "dentes de alho"], [3, "colheres de sopa de azeite"], [15, "folhas de manjericão"], [0, "Sal a gosto"]],
    steps: ["Pique os tomates.", "Doure o alho no azeite em fogo baixo.", "Junte os tomates e o sal e cozinhe por cerca de 25 minutos.", "Desligue o fogo e misture o manjericão rasgado."], storage: "Na geladeira por até 3 dias, ou congelado." },
  { slug: "limonada", first: true, plant: "manjericao", title: "Limonada com manjericão", summary: "Refrescante, para colher e beber na mesma tarde.", time: "5 min", level: "Fácil", serves: 4,
    ingredients: [[3, "limões"], [1, "litro(s) de água gelada"], [10, "folhas de manjericão"], [3, "colheres de sopa de açúcar"], [0, "Gelo a gosto"]],
    steps: ["Macere de leve as folhas com o açúcar.", "Esprema os limões sobre elas.", "Junte a água, misture e coe se quiser.", "Sirva com gelo."], storage: "Beba no mesmo dia." },
  { slug: "conserva", plant: "malagueta", title: "Malagueta em conserva", summary: "A pimenta da sua planta disponível por mais tempo.", time: "15 min", level: "Fácil", serves: 1,
    ingredients: [[1, "xícara(s) de pimentas malagueta"], [200, "ml de vinagre"], [1, "colher(es) de chá de sal"]],
    steps: ["Ferva o pote e a tampa e deixe secar.", "Lave as pimentas, retire os cabos e seque.", "Aqueça o vinagre com o sal.", "Coloque as pimentas no pote, cubra com o vinagre e feche."], storage: "Sempre na geladeira, com as pimentas cobertas. Descarte se houver mofo, cheiro estranho ou tampa estufada." },
  { slug: "molho-de-pimenta", plant: "malagueta", title: "Molho de pimenta caseiro", summary: "Cozido, encorpado e no seu ponto de ardor.", time: "30 min", level: "Médio", serves: 1,
    ingredients: [[15, "pimentas malagueta"], [1, "tomate(s)"], [2, "dentes de alho"], [100, "ml de vinagre"], [100, "ml de água"], [1, "colher(es) de chá de sal"]],
    steps: ["Use luvas e abra a janela.", "Cozinhe tudo em fogo baixo por 15 minutos.", "Espere amornar e bata sem encostar o rosto no vapor.", "Volte ao fogo por 5 minutos e envase em pote limpo."], storage: "Na geladeira por até 2 semanas." },
  { slug: "geleia", plant: "malagueta", title: "Geleia de pimenta", summary: "Doce com ardor, ótima com queijos.", time: "45 min", level: "Médio", serves: 1,
    ingredients: [[4, "maçãs"], [6, "pimentas malagueta"], [300, "g de açúcar"], [200, "ml de água"], [2, "colheres de sopa de suco de limão"]],
    steps: ["Pique as maçãs e as pimentas, já sem sementes.", "Cozinhe com a água até a maçã desmanchar.", "Junte o açúcar e o limão.", "Mexa em fogo baixo até encorpar."], storage: "Na geladeira por até 2 semanas." },
  { slug: "vinagrete", plant: "malagueta", title: "Vinagrete apimentado", summary: "Para o churrasco, com o ardor na medida.", time: "15 min", level: "Fácil", serves: 4,
    ingredients: [[2, "tomates"], [1, "cebola(s)"], [2, "pimentas malagueta"], [50, "ml de vinagre"], [50, "ml de azeite"], [0, "Cheiro-verde e sal a gosto"]],
    steps: ["Pique tomate e cebola em cubos pequenos.", "Pique a pimenta sem as sementes.", "Misture tudo com vinagre, azeite e sal.", "Descanse 10 minutos na geladeira."], storage: "Consuma no mesmo dia." },
  { slug: "bruschetta", first: true, plant: "manjericao", title: "Bruschetta da primeira colheita", summary: "Poucas folhas bastam para celebrar.", time: "15 min", level: "Fácil", serves: 2,
    ingredients: [[4, "fatias de pão italiano"], [2, "tomate(s)"], [6, "folhas de manjericão"], [2, "colheres de sopa de azeite"], [0, "Alho e sal a gosto"]],
    steps: ["Toste o pão e esfregue o alho.", "Pique os tomates e tempere com azeite e sal.", "Cubra o pão com os tomates.", "Finalize com o manjericão que você colheu."], storage: "Sirva na hora." },
  { slug: "ovos-com-malagueta", first: true, plant: "malagueta", title: "Ovos mexidos com malagueta", summary: "Uma única pimenta já muda o café da manhã.", time: "10 min", level: "Fácil", serves: 2,
    ingredients: [[4, "ovos"], [1, "pimenta(s) malagueta"], [1, "colher(es) de sopa de manteiga"], [0, "Sal e cheiro-verde a gosto"]],
    steps: ["Pique a pimenta sem as sementes.", "Derreta a manteiga em fogo baixo com a pimenta.", "Junte os ovos e mexa devagar.", "Desligue ainda cremoso e acerte o sal."], storage: "Sirva na hora." },
];

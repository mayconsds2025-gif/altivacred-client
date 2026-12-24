export type Plant = "manjericao" | "malagueta" | "coentro" | "salsinha" | "biquinho" | "jalapeno";

// Só estas aparecem na página pública de receitas (os outros kits ainda não foram lançados).
export const launched: Plant[] = ["manjericao", "malagueta"];

export type Card = { title: string; text: string; why: string; scene: string };

export type Stage = {
  title: string;
  from: number; // dia a partir do plantio
  when: string;
  intro: string;
  cards: Card[];
  expect: string;
  avoid: string;
};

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
      {
        title: 'Preparo e plantio', from: 0, when: 'Dia 1',
        intro: 'Um bom começo vale mais que qualquer correção depois. Separe uns quinze minutos, forre a mesa e faça com calma.',
        cards: [
          { title: 'Confira o fundo', text: 'Veja se o vaso tem furo para a água sair.', why: 'Raiz parada em água fica sem ar e apodrece. Sem furo, regue com muito menos água.', scene: 'furo' },
          { title: 'Coloque o substrato', text: 'Encha sem apertar e pare um dedo abaixo da borda.', why: 'Terra fofa deixa a raiz avançar. A folga evita que tudo transborde na rega.', scene: 'substrato' },
          { title: 'Umedeça antes', text: 'Regue devagar até a terra ficar úmida por igual.', why: 'Semear em terra já molhada evita que a rega leve as sementes para o fundo.', scene: 'agua' },
          { title: 'Semeie', text: 'Espalhe 4 a 6 sementes e cubra com uma camada bem fina.', why: 'Sementes pequenas têm pouca reserva. Se ficam fundas, não alcançam a superfície.', scene: 'semente' },
          { title: 'Escolha a casa dela', text: 'Deixe o vaso, com pratinho se tiver, em lugar claro e protegido.', why: 'Vento e chuva forte deslocam as sementes. Esvazie o pratinho se juntar água.', scene: 'sol' },
        ],
        expect: 'Por enquanto, só terra úmida. O trabalho está acontecendo por baixo.',
        avoid: 'Enterrar demais as sementes.',
      },
      {
        title: 'Germinação', from: 1, when: 'Dias 2 a 14',
        intro: 'A fase da paciência. A semente precisa de umidade constante e calor para acordar.',
        cards: [
          { title: 'Toque na terra', text: 'Uma vez por dia, encoste o dedo na superfície.', why: 'O dedo diz mais que o calendário: cada casa seca em um ritmo.', scene: 'dedo' },
          { title: 'Regue com delicadeza', text: 'Se secou, borrife ou regue em fio fino.', why: 'Jato forte abre buracos e afunda as sementes.', scene: 'agua' },
          { title: 'Proteja do frio', text: 'Deixe longe de vento frio e chuva forte.', why: 'Manjericão é de clima quente. No frio, a germinação demora muito mais.', scene: 'sol' },
        ],
        expect: 'Duas folhinhas arredondadas, diferentes das folhas adultas.',
        avoid: 'Encharcar para apressar.',
      },
      {
        title: 'Mudinha', from: 15, when: 'Semanas 3 e 4',
        intro: 'Agora a planta começa a ter cara de manjericão e precisa de luz de verdade.',
        cards: [
          { title: 'Apresente ao sol', text: 'Leve para onde bate o sol da manhã.', why: 'Faça a mudança aos poucos, ao longo de alguns dias, para não queimar as folhas.', scene: 'sol' },
          { title: 'Escolha as mais fortes', text: 'Deixe 2 ou 3 mudas e corte as outras rente à terra.', why: 'Cortar em vez de arrancar não mexe na raiz de quem fica.', scene: 'desbaste' },
          { title: 'Gire o vaso', text: 'A cada poucos dias, vire um quarto de volta.', why: 'A planta se inclina para a luz. Girar faz o caule crescer reto.', scene: 'gira' },
        ],
        expect: 'Pares de folhas verdadeiras, já com perfume.',
        avoid: 'Ter pena de desbastar. Muda demais disputa água e luz.',
      },
      {
        title: 'Crescimento', from: 30, when: 'Semanas 5 a 8',
        intro: 'Hora de dar forma à planta. Um corte no lugar certo vira dois ramos novos.',
        cards: [
          { title: 'Primeira poda', text: 'Com 3 ou 4 pares de folhas, corte a ponta logo acima de um par.', why: 'Dos dois cantinhos abaixo do corte nascem dois ramos.', scene: 'tesoura' },
          { title: 'Garanta o sol', text: 'De 4 a 6 horas por dia.', why: 'Pouca luz deixa o caule fino e as folhas pequenas e sem aroma.', scene: 'sol' },
          { title: 'Olhe por baixo', text: 'Uma vez por semana, vire as folhas com cuidado.', why: 'Pulgões se escondem no verso. No começo, saem só com água.', scene: 'lupa' },
        ],
        expect: 'Planta mais cheia, ramificando onde você podou.',
        avoid: 'Deixar crescer só para cima.',
      },
      {
        title: 'Colheita', from: 60, when: 'A partir de 2 meses',
        intro: 'Colher é também cuidar. Pouco e sempre mantém a planta produzindo.',
        cards: [
          { title: 'Colha pelas pontas', text: 'Corte logo acima de um par de folhas.', why: 'Assim cada colheita funciona como uma poda e a planta se enche.', scene: 'tesoura' },
          { title: 'Deixe a maior parte', text: 'Tire no máximo um terço por vez.', why: 'A planta precisa das folhas para se recuperar.', scene: 'colheita' },
          { title: 'Corte as flores', text: 'Assim que aparecerem, tire a espiga.', why: 'Depois de florescer, ela gasta energia em sementes e as folhas perdem sabor.', scene: 'flor' },
        ],
        expect: 'Novas brotações alguns dias depois de cada colheita.',
        avoid: 'Tirar só as folhas de baixo e deixar o talo pelado.',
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
      {
        title: 'Preparo e plantio', from: 0, when: 'Dia 1',
        intro: 'Um bom começo vale mais que qualquer correção depois. Separe uns quinze minutos, forre a mesa e faça com calma.',
        cards: [
          { title: 'Confira o fundo', text: 'Veja se o vaso tem furo para a água sair.', why: 'Raiz parada em água fica sem ar e apodrece. Sem furo, regue com muito menos água.', scene: 'furo' },
          { title: 'Coloque o substrato', text: 'Encha sem apertar e pare um dedo abaixo da borda.', why: 'Terra fofa deixa a raiz avançar. A folga evita que tudo transborde na rega.', scene: 'substrato' },
          { title: 'Umedeça antes', text: 'Regue devagar até a terra ficar úmida por igual.', why: 'Semear em terra já molhada evita que a rega leve as sementes para o fundo.', scene: 'agua' },
          { title: 'Semeie', text: 'Espalhe 3 a 5 sementes e cubra com cerca de meio centímetro.', why: 'Sementes pequenas têm pouca reserva. Se ficam fundas, não alcançam a superfície.', scene: 'semente' },
          { title: 'Escolha a casa dela', text: 'Deixe o vaso, com pratinho se tiver, em lugar claro e protegido.', why: 'Vento e chuva forte deslocam as sementes. Esvazie o pratinho se juntar água.', scene: 'sol' },
        ],
        expect: 'Por enquanto, só terra úmida. O trabalho está acontecendo por baixo.',
        avoid: 'Enterrar demais as sementes.',
      },
      {
        title: 'Germinação', from: 1, when: 'Semanas 1 a 4',
        intro: 'A malagueta é lenta para acordar. Demorar não quer dizer que deu errado.',
        cards: [
          { title: 'Umidade constante', text: 'A terra deve ficar úmida, nunca encharcada.', why: 'Secar uma vez no meio do processo pode interromper a germinação.', scene: 'dedo' },
          { title: 'Calor ajuda', text: 'Deixe no cômodo mais quente e claro.', why: 'Quanto mais frio, mais demorado. No inverno, tenha paciência extra.', scene: 'sol' },
          { title: 'Não revire a terra', text: 'Resista à vontade de procurar a semente.', why: 'A primeira raiz é muito frágil e quebra fácil.', scene: 'semente' },
        ],
        expect: 'Um caule curvado rompendo a terra e duas folhinhas estreitas.',
        avoid: 'Desistir antes de quatro semanas.',
      },
      {
        title: 'Mudinha', from: 30, when: '2º mês',
        intro: 'A muda cresce devagar enquanto forma raízes. Sol é o principal alimento agora.',
        cards: [
          { title: 'Muito sol', text: 'Leve para o lugar mais ensolarado da casa.', why: 'Aumente o tempo de sol aos poucos para as folhas se adaptarem.', scene: 'sol' },
          { title: 'Fique com uma', text: 'Deixe só a muda mais forte e corte as outras rente à terra.', why: 'Um vaso pequeno sustenta bem uma pimenteira de cada vez.', scene: 'desbaste' },
          { title: 'Regue na terra', text: 'Evite molhar as folhas.', why: 'Folha molhada por muito tempo favorece fungos.', scene: 'agua' },
        ],
        expect: 'Folhas lisas e pontudas, com o caule cada vez mais firme.',
        avoid: 'Pouca luz. O caule estica e a planta tomba.',
      },
      {
        title: 'Crescimento e flores', from: 60, when: '3º e 4º meses',
        intro: 'A planta ganha forma de arbusto e começa a se preparar para dar frutos.',
        cards: [
          { title: 'Regue de olho na terra', text: 'Toque na terra todos os dias e regue quando a superfície secar.', why: 'O vaso do kit seca rápido, principalmente nos dias quentes e de sol forte.', scene: 'dedo' },
          { title: 'Ajude as flores', text: 'Toque de leve nas flores a cada poucos dias.', why: 'Dentro de casa há menos vento e insetos para levar o pólen.', scene: 'flor' },
          { title: 'Dê apoio', text: 'Se o caule pesar, amarre sem apertar a um palito.', why: 'Galho carregado pode quebrar antes de amadurecer os frutos.', scene: 'apoio' },
        ],
        expect: 'Pequenas flores brancas. Depois delas vêm os frutos.',
        avoid: 'Deixar a terra secar por completo.',
      },
      {
        title: 'Colheita', from: 120, when: 'A partir do 4º ou 5º mês',
        intro: 'Os frutos começam verdes e ficam vermelhos quando maduros.',
        cards: [
          { title: 'Corte o cabinho', text: 'Use tesoura em vez de puxar.', why: 'Puxar pode quebrar o galho inteiro.', scene: 'tesoura' },
          { title: 'Proteja as mãos', text: 'Lave logo depois e não toque nos olhos.', why: 'A ardência passa da pele para os olhos com facilidade. Luvas ajudam.', scene: 'maos' },
          { title: 'Guarde com cuidado', text: 'Seque e leve à geladeira, longe de crianças e animais.', why: 'Fruto seco por fora dura mais.', scene: 'fruto' },
        ],
        expect: 'Com sol e cuidado, novas levas de flores e frutos.',
        avoid: 'Deixar fruto maduro ao alcance de quem não sabe que arde.',
      },
    ],
  },
  coentro: {
    name: 'Coentro', latin: 'Coriandrum sativum',
    tagline: 'Rápido e cheio de personalidade. Vive pouco, então vale semear de novo para nunca faltar.',
    level: 'Fácil', germination: '1 a 3 semanas', harvest: '6 a 8 semanas',
    sun: '4 a 6 h por dia', water: 'Terra levemente úmida', climate: 'Prefere clima ameno',
    stages: [
      {
        title: 'Preparo e plantio', from: 0, when: 'Dia 1',
        intro: 'Um bom começo vale mais que qualquer correção depois. Separe uns quinze minutos, forre a mesa e faça com calma.',
        cards: [
          { title: 'Confira o fundo', text: 'Veja se o vaso tem furo para a água sair.', why: 'Raiz parada em água fica sem ar e apodrece. Sem furo, regue com muito menos água.', scene: 'furo' },
          { title: 'Coloque o substrato', text: 'Encha sem apertar e pare um dedo abaixo da borda.', why: 'Terra fofa deixa a raiz avançar. A folga evita que tudo transborde na rega.', scene: 'substrato' },
          { title: 'Umedeça a terra', text: 'Regue devagar até ficar úmida por igual.', why: 'Semear em terra já molhada evita que a rega leve as sementes para o fundo.', scene: 'agua' },
          { title: 'Semeie', text: 'Espalhe 6 a 8 sementes e cubra com cerca de 1 centímetro.', why: 'O coentro não gosta de mudar de lugar: semeie já no vaso definitivo.', scene: 'semente' },
          { title: 'Escolha a casa dela', text: 'Deixe o vaso, com pratinho se tiver, em lugar claro e protegido.', why: 'Vento e chuva forte deslocam as sementes. Esvazie o pratinho se juntar água.', scene: 'sol' },
        ],
        expect: 'Por enquanto, só terra úmida. O trabalho está acontecendo por baixo.',
        avoid: 'Enterrar demais as sementes.',
      },
      {
        title: 'Germinação', from: 1, when: 'Semanas 1 a 3',
        intro: 'Cada bolinha do coentro guarda duas sementes. Elas acordam no próprio tempo.',
        cards: [
          { title: 'Toque na terra', text: 'Uma vez por dia, encoste o dedo na superfície.', why: 'O dedo diz mais que o calendário: cada casa seca em um ritmo.', scene: 'dedo' },
          { title: 'Regue com delicadeza', text: 'Se secou, borrife ou regue em fio fino.', why: 'Jato forte abre buracos e afunda as sementes.', scene: 'agua' },
          { title: 'Não transplante', text: 'Deixe cada muda onde nasceu.', why: 'A raiz principal é sensível e a planta costuma sofrer quando é mexida.', scene: 'semente' },
        ],
        expect: 'Folhinhas compridas e finas, bem diferentes das folhas de coentro.',
        avoid: 'Arrancar as primeiras folhas achando que são mato.',
      },
      {
        title: 'Mudinha', from: 21, when: 'Semanas 4 e 5',
        intro: 'As folhas recortadas aparecem e o perfume também.',
        cards: [
          { title: 'Dê luz', text: 'Leve para onde bate o sol da manhã.', why: 'Com pouca luz os talos ficam finos e caem.', scene: 'sol' },
          { title: 'Abra espaço', text: 'Corte rente à terra as mudas mais fracas e deixe 3 ou 4.', why: 'Cortar não mexe na raiz das vizinhas.', scene: 'desbaste' },
          { title: 'Gire o vaso', text: 'A cada poucos dias, um quarto de volta.', why: 'Assim a planta cresce reta.', scene: 'gira' },
        ],
        expect: 'Folhas recortadas, já com cheiro de coentro.',
        avoid: 'Deixar a terra secar por completo.',
      },
      {
        title: 'Crescimento', from: 35, when: 'Semanas 6 e 7',
        intro: 'A planta se enche. Calor e terra seca fazem o coentro querer florir cedo.',
        cards: [
          { title: 'Fuja do sol forte', text: 'Em dias muito quentes, proteja do sol da tarde.', why: 'No calor intenso o coentro floresce antes da hora e as folhas perdem sabor.', scene: 'sol' },
          { title: 'Mantenha a umidade', text: 'Toque na terra e regue antes de secar fundo.', why: 'Falta de água também adianta a floração.', scene: 'dedo' },
          { title: 'Olhe por baixo', text: 'Uma vez por semana, confira o verso das folhas.', why: 'No começo, bichinhos saem só com água.', scene: 'lupa' },
        ],
        expect: 'Várias hastes com folhas cheias.',
        avoid: 'Esperar demais para começar a colher.',
      },
      {
        title: 'Colheita', from: 45, when: 'A partir de 6 semanas',
        intro: 'Colha de fora para dentro e aproveite logo: o ciclo é curto.',
        cards: [
          { title: 'Comece por fora', text: 'Corte os talos externos rente à base.', why: 'As folhas do centro continuam crescendo.', scene: 'tesoura' },
          { title: 'Tire aos poucos', text: 'No máximo um terço por vez.', why: 'A planta precisa de folhas para se refazer.', scene: 'colheita' },
          { title: 'Semeie de novo', text: 'Quando surgirem flores, plante uma nova leva.', why: 'Depois de florir, as folhas rareiam. Se deixar, você colhe sementes.', scene: 'flor' },
        ],
        expect: 'Algumas colheitas antes da floração.',
        avoid: 'Contar com a mesma planta o ano todo.',
      },
    ],
  },
  salsinha: {
    name: 'Salsinha', latin: 'Petroselinum crispum',
    tagline: 'Discreta no começo e generosa depois. Uma vez estabelecida, rende por meses.',
    level: 'Intermediário', germination: '2 a 5 semanas', harvest: '2 a 3 meses',
    sun: '4 a 6 h por dia', water: 'Terra sempre levemente úmida', climate: 'Prefere clima ameno',
    stages: [
      {
        title: 'Preparo e plantio', from: 0, when: 'Dia 1',
        intro: 'Um bom começo vale mais que qualquer correção depois. Separe uns quinze minutos, forre a mesa e faça com calma.',
        cards: [
          { title: 'Confira o fundo', text: 'Veja se o vaso tem furo para a água sair.', why: 'Raiz parada em água fica sem ar e apodrece. Sem furo, regue com muito menos água.', scene: 'furo' },
          { title: 'Coloque o substrato', text: 'Encha sem apertar e pare um dedo abaixo da borda.', why: 'Terra fofa deixa a raiz avançar. A folga evita que tudo transborde na rega.', scene: 'substrato' },
          { title: 'Deixe de molho', text: 'Se quiser, deixe as sementes em água de um dia para o outro.', why: 'A casca é dura. O molho ajuda a semente a acordar.', scene: 'agua' },
          { title: 'Umedeça a terra', text: 'Regue devagar até ficar úmida por igual.', why: 'Semear em terra já molhada evita que a rega leve as sementes para o fundo.', scene: 'agua' },
          { title: 'Semeie', text: 'Espalhe 6 a 8 sementes e cubra com meio centímetro.', why: 'Cobertura fina ajuda a manter a umidade sem dificultar o broto.', scene: 'semente' },
          { title: 'Escolha a casa dela', text: 'Deixe o vaso, com pratinho se tiver, em lugar claro e protegido.', why: 'Vento e chuva forte deslocam as sementes. Esvazie o pratinho se juntar água.', scene: 'sol' },
        ],
        expect: 'Por enquanto, só terra úmida. O trabalho está acontecendo por baixo.',
        avoid: 'Enterrar demais as sementes.',
      },
      {
        title: 'Germinação', from: 1, when: 'Semanas 2 a 5',
        intro: 'A salsinha é a mais lenta das três. Demora é o normal, não é erro.',
        cards: [
          { title: 'Toque na terra', text: 'Uma vez por dia, encoste o dedo na superfície.', why: 'O dedo diz mais que o calendário: cada casa seca em um ritmo.', scene: 'dedo' },
          { title: 'Regue com delicadeza', text: 'Se secou, borrife ou regue em fio fino.', why: 'Jato forte abre buracos e afunda as sementes.', scene: 'agua' },
          { title: 'Segure a ansiedade', text: 'Não revire a terra para procurar.', why: 'A primeira raiz é frágil e quebra fácil.', scene: 'semente' },
        ],
        expect: 'Duas folhinhas estreitas, antes das folhas recortadas.',
        avoid: 'Desistir antes de cinco semanas.',
      },
      {
        title: 'Mudinha', from: 36, when: '2º mês',
        intro: 'As primeiras folhas de verdade aparecem.',
        cards: [
          { title: 'Dê luz', text: 'Leve para onde bate o sol da manhã.', why: 'Com pouca luz a planta estica e fica fraca.', scene: 'sol' },
          { title: 'Abra espaço', text: 'Corte rente à terra as mudas mais fracas e deixe 3.', why: 'Menos plantas no vaso, hastes mais fortes.', scene: 'desbaste' },
          { title: 'Regue na terra', text: 'Evite encharcar as folhas.', why: 'Folha molhada por muito tempo favorece fungos.', scene: 'agua' },
        ],
        expect: 'Folhas recortadas, em hastes separadas.',
        avoid: 'Deixar a terra secar por completo.',
      },
      {
        title: 'Crescimento', from: 60, when: '2º e 3º meses',
        intro: 'A touceira se forma e começa a brotar pelo centro.',
        cards: [
          { title: 'Gire o vaso', text: 'A cada poucos dias, um quarto de volta.', why: 'Todos os lados recebem luz.', scene: 'gira' },
          { title: 'Tire as amarelas', text: 'Corte folhas velhas na base.', why: 'A planta gasta energia com o que é novo.', scene: 'tesoura' },
          { title: 'Olhe por baixo', text: 'Uma vez por semana, confira o verso.', why: 'No começo, bichinhos saem só com água.', scene: 'lupa' },
        ],
        expect: 'Muitas hastes e brotos novos no meio.',
        avoid: 'Cortar o centro da planta.',
      },
      {
        title: 'Colheita', from: 80, when: 'A partir de 3 meses',
        intro: 'Colha sempre por fora e ela continua produzindo.',
        cards: [
          { title: 'Haste inteira', text: 'Corte as hastes externas perto da base.', why: 'Cortar só as folhas deixa talos que não brotam de novo.', scene: 'tesoura' },
          { title: 'Deixe o miolo', text: 'Preserve os brotos do centro.', why: 'É dali que vem a próxima colheita.', scene: 'colheita' },
          { title: 'Guarde fresca', text: 'Ponha as hastes em um copo com um pouco de água.', why: 'Duram mais na geladeira, cobertas de leve.', scene: 'agua' },
        ],
        expect: 'Novas hastes a cada colheita.',
        avoid: 'Tirar mais de um terço de uma vez.',
      },
    ],
  },
  biquinho: {
    name: 'Pimenta biquinho', latin: 'Capsicum chinense',
    tagline: 'Pequena, perfumada e quase sem ardor. A queridinha dos petiscos.',
    level: 'Intermediário', germination: '2 a 4 semanas', harvest: '4 a 5 meses',
    sun: '6 h ou mais por dia', water: 'Regar quando a superfície secar', climate: 'Precisa de calor',
    stages: [
      {
        title: 'Preparo e plantio', from: 0, when: 'Dia 1',
        intro: 'Um bom começo vale mais que qualquer correção depois. Separe uns quinze minutos, forre a mesa e faça com calma.',
        cards: [
          { title: 'Confira o fundo', text: 'Veja se o vaso tem furo para a água sair.', why: 'Raiz parada em água fica sem ar e apodrece. Sem furo, regue com muito menos água.', scene: 'furo' },
          { title: 'Coloque o substrato', text: 'Encha sem apertar e pare um dedo abaixo da borda.', why: 'Terra fofa deixa a raiz avançar. A folga evita que tudo transborde na rega.', scene: 'substrato' },
          { title: 'Umedeça a terra', text: 'Regue devagar até ficar úmida por igual.', why: 'Semear em terra já molhada evita que a rega leve as sementes para o fundo.', scene: 'agua' },
          { title: 'Semeie', text: 'Espalhe 3 a 5 sementes e cubra com cerca de meio centímetro.', why: 'Sementes pequenas têm pouca reserva. Se ficam fundas, não alcançam a superfície.', scene: 'semente' },
          { title: 'Escolha a casa dela', text: 'Deixe o vaso, com pratinho se tiver, em lugar claro e protegido.', why: 'Vento e chuva forte deslocam as sementes. Esvazie o pratinho se juntar água.', scene: 'sol' },
        ],
        expect: 'Por enquanto, só terra úmida. O trabalho está acontecendo por baixo.',
        avoid: 'Enterrar demais as sementes.',
      },
      {
        title: 'Germinação', from: 1, when: 'Semanas 2 a 4',
        intro: 'Pimentas demoram a acordar e gostam de calor. Paciência faz parte.',
        cards: [
          { title: 'Toque na terra', text: 'Uma vez por dia, encoste o dedo na superfície.', why: 'O dedo diz mais que o calendário: cada casa seca em um ritmo.', scene: 'dedo' },
          { title: 'Regue com delicadeza', text: 'Se secou, borrife ou regue em fio fino.', why: 'Jato forte abre buracos e afunda as sementes.', scene: 'agua' },
          { title: 'Calor ajuda', text: 'Deixe no canto mais quente e claro.', why: 'Quanto mais frio, mais demorada a germinação.', scene: 'sol' },
        ],
        expect: 'Um caule curvado rompendo a terra e duas folhinhas estreitas.',
        avoid: 'Desistir antes do prazo.',
      },
      {
        title: 'Mudinha', from: 30, when: 'Depois que nascer',
        intro: 'A muda cresce devagar enquanto forma raízes. Sol é o principal alimento agora.',
        cards: [
          { title: 'Muito sol', text: 'Leve aos poucos para o lugar mais ensolarado.', why: 'A mudança gradual evita folhas queimadas.', scene: 'sol' },
          { title: 'Fique com uma', text: 'Deixe a muda mais forte e corte as outras rente à terra.', why: 'Um vaso pequeno sustenta bem uma pimenteira.', scene: 'desbaste' },
          { title: 'Regue na terra', text: 'Evite molhar as folhas.', why: 'Folha molhada por muito tempo favorece fungos.', scene: 'agua' },
        ],
        expect: 'Folhas lisas e pontudas, com caule cada vez mais firme.',
        avoid: 'Pouca luz. O caule estica e a planta tomba.',
      },
      {
        title: 'Crescimento e flores', from: 60, when: 'Antes dos frutos',
        intro: 'A planta ganha forma de arbusto e começa a se preparar para dar frutos.',
        cards: [
          { title: 'Regue de olho na terra', text: 'Toque na terra todos os dias e regue quando secar.', why: 'O vaso do kit seca rápido, principalmente em dias quentes.', scene: 'dedo' },
          { title: 'Ajude as flores', text: 'Toque de leve nas flores a cada poucos dias.', why: 'Isso ajuda o pólen a circular quando há pouco vento e poucos insetos.', scene: 'flor' },
          { title: 'Dê apoio', text: 'Se o caule pesar, amarre sem apertar a um palito.', why: 'Galho carregado pode quebrar.', scene: 'apoio' },
        ],
        expect: 'Pequenas flores brancas. Depois delas vêm os frutos.',
        avoid: 'Deixar a terra secar por completo.',
      },
      {
        title: 'Colheita', from: 120, when: 'A partir do 4º ou 5º mês',
        intro: 'O biquinho começa verde e vai ganhando cor.',
        cards: [
          { title: 'No ponto', text: 'Colha quando estiver com a cor final, firme e brilhante.', why: 'Vermelha ou amarela, conforme a variedade.', scene: 'fruto' },
          { title: 'Corte o cabinho', text: 'Use tesoura em vez de puxar.', why: 'Puxar pode quebrar o galho inteiro.', scene: 'tesoura' },
          { title: 'Lave as mãos', text: 'Lave as mãos depois de colher.', why: 'Mesmo suave, ela pode incomodar os olhos.', scene: 'maos' },
        ],
        expect: 'Com sol e cuidado, novas levas de frutos.',
        avoid: 'Deixar frutos ao alcance de crianças e animais.',
      },
    ],
  },
  jalapeno: {
    name: 'Pimenta jalapeño', latin: 'Capsicum annuum',
    tagline: 'Carnuda e de ardor médio. Ótima para rechear e fatiar.',
    level: 'Intermediário', germination: '1 a 3 semanas', harvest: '3 a 4 meses',
    sun: '6 h ou mais por dia', water: 'Regar quando a superfície secar', climate: 'Precisa de calor',
    stages: [
      {
        title: 'Preparo e plantio', from: 0, when: 'Dia 1',
        intro: 'Um bom começo vale mais que qualquer correção depois. Separe uns quinze minutos, forre a mesa e faça com calma.',
        cards: [
          { title: 'Confira o fundo', text: 'Veja se o vaso tem furo para a água sair.', why: 'Raiz parada em água fica sem ar e apodrece. Sem furo, regue com muito menos água.', scene: 'furo' },
          { title: 'Coloque o substrato', text: 'Encha sem apertar e pare um dedo abaixo da borda.', why: 'Terra fofa deixa a raiz avançar. A folga evita que tudo transborde na rega.', scene: 'substrato' },
          { title: 'Umedeça a terra', text: 'Regue devagar até ficar úmida por igual.', why: 'Semear em terra já molhada evita que a rega leve as sementes para o fundo.', scene: 'agua' },
          { title: 'Semeie', text: 'Espalhe 3 a 5 sementes e cubra com cerca de meio centímetro.', why: 'Sementes pequenas têm pouca reserva. Se ficam fundas, não alcançam a superfície.', scene: 'semente' },
          { title: 'Escolha a casa dela', text: 'Deixe o vaso, com pratinho se tiver, em lugar claro e protegido.', why: 'Vento e chuva forte deslocam as sementes. Esvazie o pratinho se juntar água.', scene: 'sol' },
        ],
        expect: 'Por enquanto, só terra úmida. O trabalho está acontecendo por baixo.',
        avoid: 'Enterrar demais as sementes.',
      },
      {
        title: 'Germinação', from: 1, when: 'Semanas 1 a 3',
        intro: 'Pimentas demoram a acordar e gostam de calor. Paciência faz parte.',
        cards: [
          { title: 'Toque na terra', text: 'Uma vez por dia, encoste o dedo na superfície.', why: 'O dedo diz mais que o calendário: cada casa seca em um ritmo.', scene: 'dedo' },
          { title: 'Regue com delicadeza', text: 'Se secou, borrife ou regue em fio fino.', why: 'Jato forte abre buracos e afunda as sementes.', scene: 'agua' },
          { title: 'Calor ajuda', text: 'Deixe no canto mais quente e claro.', why: 'Quanto mais frio, mais demorada a germinação.', scene: 'sol' },
        ],
        expect: 'Um caule curvado rompendo a terra e duas folhinhas estreitas.',
        avoid: 'Desistir antes do prazo.',
      },
      {
        title: 'Mudinha', from: 25, when: 'Depois que nascer',
        intro: 'A muda cresce devagar enquanto forma raízes. Sol é o principal alimento agora.',
        cards: [
          { title: 'Muito sol', text: 'Leve aos poucos para o lugar mais ensolarado.', why: 'A mudança gradual evita folhas queimadas.', scene: 'sol' },
          { title: 'Fique com uma', text: 'Deixe a muda mais forte e corte as outras rente à terra.', why: 'Um vaso pequeno sustenta bem uma pimenteira.', scene: 'desbaste' },
          { title: 'Regue na terra', text: 'Evite molhar as folhas.', why: 'Folha molhada por muito tempo favorece fungos.', scene: 'agua' },
        ],
        expect: 'Folhas lisas e pontudas, com caule cada vez mais firme.',
        avoid: 'Pouca luz. O caule estica e a planta tomba.',
      },
      {
        title: 'Crescimento e flores', from: 50, when: 'Antes dos frutos',
        intro: 'A planta ganha forma de arbusto e começa a se preparar para dar frutos.',
        cards: [
          { title: 'Regue de olho na terra', text: 'Toque na terra todos os dias e regue quando secar.', why: 'O vaso do kit seca rápido, principalmente em dias quentes.', scene: 'dedo' },
          { title: 'Ajude as flores', text: 'Toque de leve nas flores a cada poucos dias.', why: 'Isso ajuda o pólen a circular quando há pouco vento e poucos insetos.', scene: 'flor' },
          { title: 'Dê apoio', text: 'Se o caule pesar, amarre sem apertar a um palito.', why: 'Galho carregado pode quebrar.', scene: 'apoio' },
        ],
        expect: 'Pequenas flores brancas. Depois delas vêm os frutos.',
        avoid: 'Deixar a terra secar por completo.',
      },
      {
        title: 'Colheita', from: 100, when: 'A partir do 3º ou 4º mês',
        intro: 'O jalapeño costuma ser colhido ainda verde.',
        cards: [
          { title: 'No ponto', text: 'Colha verde, firme e com cerca de 5 a 8 centímetros.', why: 'Pequenos riscos claros na casca são normais. Deixada no pé, ela fica vermelha.', scene: 'fruto' },
          { title: 'Corte o cabinho', text: 'Use tesoura em vez de puxar.', why: 'Puxar pode quebrar o galho inteiro.', scene: 'tesoura' },
          { title: 'Proteja as mãos', text: 'Lave logo depois e não toque nos olhos.', why: 'A ardência passa da pele para os olhos com facilidade. Luvas ajudam.', scene: 'maos' },
        ],
        expect: 'Com sol e cuidado, novas levas de frutos.',
        avoid: 'Deixar frutos ao alcance de crianças e animais.',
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
  { slug: "manteiga-de-manjericao", first: true, plant: "manjericao", title: "Manteiga de manjericão", summary: "Perfume de horta em cada fatia de pão.", time: "10 min", level: "Fácil", serves: 1,
    ingredients: [[100, "g de manteiga em ponto de pomada"], [10, "folhas de manjericão"], [1, "pitada(s) de sal"]],
    steps: ["Lave e seque as folhas.", "Pique bem miúdo.", "Misture à manteiga com o sal.", "Leve à geladeira por 30 minutos para firmar."], storage: "Na geladeira, em pote fechado, por até 3 dias, ou congelada." },
  { slug: "espaguete-alho-manjericao", plant: "manjericao", title: "Espaguete ao alho e manjericão", summary: "O jantar rápido que mostra o que sua planta sabe fazer.", time: "20 min", level: "Fácil", serves: 2,
    ingredients: [[200, "g de espaguete"], [3, "dentes de alho"], [4, "colheres de sopa de azeite"], [20, "folhas de manjericão"], [0, "Sal e queijo ralado a gosto"]],
    steps: ["Cozinhe o espaguete em água com sal.", "Doure o alho fatiado no azeite em fogo baixo.", "Junte a massa escorrida e um pouco da água do cozimento.", "Desligue, misture o manjericão e sirva."], storage: "Melhor na hora." },
  { slug: "pasta-cremosa-malagueta", first: true, plant: "malagueta", title: "Pasta cremosa de malagueta", summary: "Petisco de cinco minutos para dividir.", time: "5 min", level: "Fácil", serves: 4,
    ingredients: [[150, "g de cream cheese"], [1, "pimenta(s) malagueta"], [1, "colher(es) de sopa de azeite"], [0, "Cheiro-verde e sal a gosto"]],
    steps: ["Pique a pimenta sem as sementes.", "Misture ao cream cheese com o azeite.", "Acerte o sal e junte o cheiro-verde.", "Sirva com torradas."], storage: "Na geladeira por até 3 dias." },
  { slug: "brigadeiro-de-pimenta", plant: "malagueta", title: "Brigadeiro de pimenta", summary: "Chocolate primeiro, calor depois.", time: "25 min", level: "Médio", serves: 1,
    ingredients: [[1, "lata(s) de leite condensado"], [3, "colheres de sopa de cacau em pó"], [1, "colher(es) de sopa de manteiga"], [1, "pimenta(s) malagueta"], [0, "Granulado a gosto"]],
    steps: ["Pique a pimenta bem miúdo, sem as sementes.", "Leve tudo ao fogo baixo, mexendo sempre.", "Quando soltar do fundo, passe para um prato untado.", "Depois de frio, enrole e passe no granulado."], storage: "Em pote fechado, na geladeira, por até 3 dias." },
  { slug: 'vinagrete-de-coentro', first: true, plant: 'coentro', title: 'Vinagrete de coentro', summary: 'Frescor para peixes, carnes e feijão.', time: '15 min', level: 'Fácil', serves: 4,
    ingredients: [[2, 'tomates'], [1, 'cebola roxa'], [1, 'punhado(s) de coentro'], [2, 'colheres de sopa de limão'], [3, 'colheres de sopa de azeite'], [0, 'Sal a gosto']],
    steps: ['Pique tomate e cebola em cubos pequenos.', 'Pique o coentro com os talos finos.', 'Tempere com limão, azeite e sal.', 'Sirva logo.'], storage: 'Consuma no mesmo dia.' },
  { slug: 'molho-verde-de-salsinha', first: true, plant: 'salsinha', title: 'Molho verde de salsinha', summary: 'Vai bem com legumes, pão e grelhados.', time: '10 min', level: 'Fácil', serves: 4,
    ingredients: [[1, 'xícara(s) de folhas de salsinha'], [1, 'dente(s) de alho'], [100, 'ml de azeite'], [1, 'colher(es) de sopa de vinagre'], [0, 'Sal a gosto']],
    steps: ['Lave e seque as folhas.', 'Pique tudo bem miúdo ou pulse no processador.', 'Misture o azeite, o vinagre e o sal.', 'Descanse alguns minutos antes de servir.'], storage: 'Na geladeira, em pote fechado, por até 2 dias.' },
  { slug: 'biquinho-em-conserva', first: true, plant: 'biquinho', title: 'Biquinho em conserva', summary: 'O petisco clássico, feito com a sua colheita.', time: '20 min', level: 'Fácil', serves: 1,
    ingredients: [[1, 'xícara(s) de pimentas biquinho'], [150, 'ml de vinagre'], [50, 'ml de água'], [1, 'colher(es) de chá de sal'], [1, 'colher(es) de chá de açúcar']],
    steps: ['Ferva o pote e a tampa e deixe secar.', 'Lave as pimentas, retire os cabos e seque.', 'Ferva o vinagre com a água, o sal e o açúcar.', 'Cubra as pimentas no pote, feche e leve à geladeira.'], storage: 'Sempre na geladeira, com as pimentas cobertas. Descarte se houver mofo ou cheiro estranho.' },
  { slug: 'jalapeno-recheado', first: true, plant: 'jalapeno', title: 'Jalapeño recheado', summary: 'Cremoso por dentro e tostado por fora.', time: '30 min', level: 'Fácil', serves: 2,
    ingredients: [[6, 'pimentas jalapeño'], [100, 'g de cream cheese'], [50, 'g de queijo ralado'], [0, 'Sal a gosto']],
    steps: ['Use luvas. Corte ao meio e retire as sementes.', 'Misture os queijos e o sal.', 'Recheie as metades.', 'Asse a 200 °C por cerca de 20 minutos, até dourar.'], storage: 'Sirva na hora.' },
];

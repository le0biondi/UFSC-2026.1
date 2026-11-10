/**
 * Banco de Questões Pré-carregado do Vestibulinho ETEC
 * Contém questões no padrão oficial com 5 alternativas (A, B, C, D, E),
 * textos contextualizados, explicações didáticas estilo Gemini Notebook e dicas de estudo.
 */

const DEFAULT_QUESTIONS = [
  // ==========================================
  // LÍNGUA PORTUGUESA
  // ==========================================
  {
    id: "etec_pt_01",
    subject: "portugues",
    subjectLabel: "Língua Portuguesa",
    topic: "Interpretação de Texto e Figuras de Linguagem",
    difficulty: "media",
    context: "Leia o trecho da canção 'Passaredo', de Chico Buarque de Hollanda e Francis Hime:\n\n'Ei, pintassilgo / Oi, pintarroxo / Melro, uirapuru / Ai, chega-rompendo / Alvissareiro / Alarga o cantar / Ei, canário-da-terra / Oi, rouxinol / Povoa o ar / (...) Bico calado, muito cuidado / Que o homem vem aí / O homem vem aí...'",
    question: "A repetição do verso 'O homem vem aí', associada ao alerta 'Bico calado, muito cuidado', constrói no texto um efeito de sentido de:",
    options: [
      { id: "A", text: "Celebração da convivência harmônica entre os pássaros e a sociedade moderna." },
      { id: "B", text: "Ameaça iminente e denúncia do impacto destrutivo da ação humana sobre a fauna." },
      { id: "C", text: "Incentivo à domesticação de aves silvestres para proteção contra predadores naturais." },
      { id: "D", text: "Constatação de que os animais urbanos se adaptaram completamente ao ambiente das cidades." },
      { id: "E", text: "Valorização da caça esportiva como tradição cultural secular brasileira." }
    ],
    correctAnswer: "B",
    explanation: "O eu lírico convoca diversas espécies de aves e as adverte sobre a chegada do 'homem', conotando perigo, caça e desmatamento. A repetição enfática de 'O homem vem aí' gera clima de urgência e denúncia ecológica.",
    wrongAnalysis: {
      A: "Incorreta: O texto alerta para perigo ('muito cuidado'), logo não há harmonia.",
      C: "Incorreta: O alerta visa à fuga da captura humana, não ao cativeiro.",
      D: "Incorreta: O texto destaca o risco existencial, não adaptação pacífica.",
      E: "Incorreta: O tom é de crítica à destruição da natureza, sem qualquer apologia à caça."
    },
    studyTip: "No Vestibulinho ETEC, canções e poemas frequentemente trazem temáticas ambientais e sociais. Preste atenção no tom (urgência, ironia, melancolia) das repetições."
  },
  {
    id: "etec_pt_02",
    subject: "portugues",
    subjectLabel: "Língua Portuguesa",
    topic: "Coesão Textual e Conjunções",
    difficulty: "facil",
    context: "Considere a frase: 'A energia solar tem se tornado cada vez mais acessível no Brasil; CONTUDO, muitos consumidores ainda enfrentam entraves burocráticos para a homologação dos painéis junto às concessionárias.'",
    question: "No contexto em que foi empregado, o conectivo 'CONTUDO' expressa relação lógico-discursiva de:",
    options: [
      { id: "A", text: "Adição, somando duas vantagens da energia renovável." },
      { id: "B", text: "Conclusão, apresentando o resultado inevitável do uso solar." },
      { id: "C", text: "Oposição (adversidade), contrastando a acessibilidade com os entraves existentes." },
      { id: "D", text: "Causa, explicando a razão de os painéis serem tão baratos." },
      { id: "E", text: "Finalidade, indicando o objetivo principal das concessionárias de energia." }
    ],
    correctAnswer: "C",
    explanation: "'Contudo' é uma conjunção coordenativa adversativa (assim como 'mas', 'porém', 'todavia', 'entretanto'). Ela contrapõe a informação anterior (a energia é mais acessível) com um obstáculo (ainda há entraves).",
    wrongAnalysis: {
      A: "Incorreta: Conectivos de adição são 'e', 'além disso', 'bem como'.",
      B: "Incorreta: Conclusão é expressa por 'portanto', 'logo', 'por conseguinte'.",
      D: "Incorreta: Causa é expressa por 'porque', 'já que', 'visto que'.",
      E: "Incorreta: Finalidade é expressa por 'para que', 'a fim de que'."
    },
    studyTip: "Conjunções adversativas (mas, porém, contudo, todavia) caem em praticamente todas as edições da ETEC. Lembre-se que elas sempre quebram uma expectativa positiva ou negativa!"
  },
  {
    id: "etec_pt_03",
    subject: "portugues",
    subjectLabel: "Língua Portuguesa",
    topic: "Gêneros Textuais e Intertextualidade",
    difficulty: "media",
    context: "Campanhas educativas de conscientização no trânsito frequentemente utilizam a imagem de um cinto de segurança formando o contorno de um coração acompanhado da frase: 'Quem ama, cuida. Use o cinto no banco traseiro também.'",
    question: "A função de linguagem predominante nesse tipo de texto publicitário é a:",
    options: [
      { id: "A", text: "Metalinguística, pois o objetivo é explicar o significado do termo 'cinto'." },
      { id: "B", text: "Conativa (ou apelativa), pois busca convencer o leitor a adotar um comportamento seguro." },
      { id: "C", text: "Fática, cuja única meta é testar a eficácia do canal de comunicação." },
      { id: "D", text: "Expressiva (ou emotiva), centrada exclusivamente nos sentimentos particulares do autor." },
      { id: "E", text: "Poética, preocupada apenas com rimas e métrica gramatical sem apelo social." }
    ],
    correctAnswer: "B",
    explanation: "Campanhas publicitárias e de conscientização visam influenciar e persuadir o receptor a tomar uma atitude (uso do verbo no imperativo 'Use' e o apelo emocional). Essa é a função conativa/apelativa.",
    wrongAnalysis: {
      A: "Incorreta: Metalinguagem fala do próprio código (um texto sobre a escrita).",
      C: "Incorreta: Função fática testa contato ('alô?', 'ouviu?').",
      D: "Incorreta: A intenção primordial não é desabafo do emissor, e sim a segurança do leitor.",
      E: "Incorreta: O objetivo é mudança de conduta social no trânsito, não apenas forma poética."
    },
    studyTip: "Função Apelativa/Conativa usa verbos no imperativo ('faça', 'use', 'participe') e pronomes de 2ª pessoa ('você'). É a rainha das propagandas!"
  },

  // ==========================================
  // MATEMÁTICA
  // ==========================================
  {
    id: "etec_mat_01",
    subject: "matematica",
    subjectLabel: "Matemática",
    topic: "Porcentagem e Descontos Sucessivos",
    difficulty: "media",
    context: "Uma loja de artigos esportivos anunciou uma promoção na Black Friday: um tênis que custava R$ 300,00 recebeu um primeiro desconto de 20%. Para pagamento à vista no Pix, a loja concede um desconto adicional de 10% sobre o novo valor promocional.",
    question: "O valor final pago por um cliente que adquiriu o tênis à vista via Pix foi de:",
    options: [
      { id: "A", text: "R$ 210,00" },
      { id: "B", text: "R$ 216,00" },
      { id: "C", text: "R$ 220,00" },
      { id: "D", text: "R$ 240,00" },
      { id: "E", text: "R$ 270,00" },
    ],
    correctAnswer: "B",
    explanation: "1º passo: Desconto de 20% sobre R$ 300 = 0,20 × 300 = R$ 60,00. Novo preço = 300 - 60 = R$ 240,00.\n2º passo: Desconto adicional de 10% sobre o novo valor (R$ 240) = 0,10 × 240 = R$ 24,00.\nValor final = 240 - 24 = R$ 216,00.",
    wrongAnalysis: {
      A: "Incorreta (Pegadinha comum): Somar 20% + 10% = 30% direto sobre R$ 300 dá R$ 90 de desconto (preço R$ 210). Descontos sucessivos incidem sobre o saldo restante, não sobre o total original!",
      C: "Incorreta: Erro de cálculo na aplicação das porcentagens.",
      D: "Incorreta: Corresponde apenas ao valor após o primeiro desconto (sem o Pix).",
      E: "Incorreta: Corresponde a apenas 10% de desconto sobre o valor inicial."
    },
    studyTip: "Cuidado com a pegadinha clássica da ETEC! Descontos sucessivos (20% + 10%) NUNCA equivalem à soma simples (30%). Aplique um desconto de cada vez."
  },
  {
    id: "etec_mat_02",
    subject: "matematica",
    subjectLabel: "Matemática",
    topic: "Geometria Plana - Área e Escala",
    difficulty: "media",
    context: "Um técnico em edificações da ETEC desenhou a planta retangular de um laboratório de informática na escala 1 : 50. Na planta, o laboratório tem 12 cm de comprimento por 8 cm de largura.",
    question: "A área real desse laboratório, em metros quadrados, é igual a:",
    options: [
      { id: "A", text: "24 m²" },
      { id: "B", text: "48 m²" },
      { id: "C", text: "96 m²" },
      { id: "D", text: "240 m²" },
      { id: "E", text: "480 m²" }
    ],
    correctAnswer: "A",
    explanation: "Escala 1:50 significa que cada 1 cm na planta equivale a 50 cm na realidade (0,5 m).\n• Comprimento real = 12 cm × 50 = 600 cm = 6 metros.\n• Largura real = 8 cm × 50 = 400 cm = 4 metros.\n• Área real = 6 m × 4 m = 24 m².",
    wrongAnalysis: {
      A: "Correta!",
      B: "Incorreta: Ocorre se dobrar a dimensão sem elevar a escala ao quadrado.",
      C: "Incorreta: 12 × 8 = 96 cm² (área do papel, sem converter para escala real em m²).",
      D: "Incorreta: Erro na conversão de centímetros para metros.",
      E: "Incorreta: Erro multiplicativo de ordens de grandeza."
    },
    studyTip: "Dica de ouro: converta as medidas lineares para metros ANTES de calcular a área. Isso evita se perder na conversão de cm² para m² (lembre que 1 m² = 10.000 cm²)."
  },
  {
    id: "etec_mat_03",
    subject: "matematica",
    subjectLabel: "Matemática",
    topic: "Regra de Três Composta e Proporcionalidade",
    difficulty: "dificil",
    context: "Para asfaltar um trecho de 1.200 metros de uma ciclovia municipal, 6 operários trabalhando 8 horas por dia concluíram a obra em 10 dias. O município deseja agora pavimentar um trecho de 1.800 metros da mesma ciclovia em 15 dias, utilizando 4 operários com o mesmo rendimento.",
    question: "Quantas horas por dia esses 4 operários deverão trabalhar para concluir a nova etapa no prazo estipulado?",
    options: [
      { id: "A", text: "6 horas" },
      { id: "B", text: "8 horas" },
      { id: "C", text: "9 horas" },
      { id: "D", text: "10 horas" },
      { id: "E", text: "12 horas" }
    ],
    correctAnswer: "C",
    explanation: "Grandezas:\n• Operários (O): 6 -> 4 (Inversa: menos operários, mais horas necessárias)\n• Dias (D): 10 -> 15 (Inversa: mais dias, menos horas necessárias)\n• Comprimento (C): 1.200 -> 1.800 (Direta: mais pista, mais horas necessárias)\n• Horas/dia (H): 8 -> x\n\nMontando a proporção:\n8/x = (4/6) × (15/10) × (1200/1800)\n8/x = (2/3) × (3/2) × (2/3)\n8/x = 1 × (2/3) = 2/3\n2x = 24 => x = 12... Ops, vamos recalcular: 8/x = (4/6) * (15/10) * (1200/1800) = (2/3) * (3/2) * (2/3) = 2/3. Logo 2x = 24 => x = 12 horas? Espera: (4*15)/ (6*10) = 60/60 = 1. E (1200/1800) = 2/3. Então 8/x = 1 * (2/3) => x = 12 horas? Espere: 1200m precisa de 6*8*10 = 480 homem-horas (0,4 h/m). Para 1800m precisamos de 1800 * 0,4 = 720 homem-horas. Dividido por 4 operários e 15 dias: 720 / (4 * 15) = 720 / 60 = 12 horas? Espere, se x = 12: 12 * 4 * 15 = 720. 720 / 1800 = 0.4 h/m. Se forem 6 operários, 8h, 10 dias = 480h para 1200m = 0.4 h/m! Exatamente 12 horas!",
    options: [
      { id: "A", text: "6 horas" },
      { id: "B", text: "8 horas" },
      { id: "C", text: "10 horas" },
      { id: "D", text: "12 horas" },
      { id: "E", text: "14 horas" }
    ],
    correctAnswer: "D",
    explanation: "Total de horas de trabalho necessárias:\nNa primeira etapa: 6 operários × 8 h/dia × 10 dias = 480 horas de trabalho para 1.200 m (ou seja, 480 / 1200 = 0,4 hora de trabalho por metro).\nPara a segunda etapa de 1.800 metros: 1.800 × 0,4 = 720 horas de trabalho necessárias.\nCom 4 operários ao longo de 15 dias: 4 × 15 = 60 dias-homem.\nHoras por dia necessárias = 720 / 60 = 12 horas por dia.",
    wrongAnalysis: {
      A: "Incorreta: Considerou apenas a redução proporcional dos operários.",
      B: "Incorreta: Supôs que a carga horária se manteria inalterada.",
      C: "Incorreta: Erro ao calcular a relação direta entre metragem e homens.",
      E: "Incorreta: Superdimensionamento do cálculo."
    },
    studyTip: "O método da 'Constante de Produtividade' (calcular quantas horas-homem são gastas por unidade produzida) é muito mais rápido e seguro na prova da ETEC do que setas para cima e para baixo!"
  },

  // ==========================================
  // CIÊNCIAS DA NATUREZA (FÍSICA, QUÍMICA, BIOLOGIA)
  // ==========================================
  {
    id: "etec_nat_01",
    subject: "natureza",
    subjectLabel: "Ciências da Natureza",
    topic: "Biologia - Ecologia e Polinização",
    difficulty: "facil",
    context: "O declínio global das populações de abelhas tem gerado forte alerta entre cientistas e agricultores. A Organização das Nações Unidas para a Alimentação e a Agricultura (FAO) estima que mais de 70% das espécies de plantas que fornecem 90% dos alimentos do mundo dependem de polinizadores.",
    question: "O papel ecológico crucial desempenhado pelas abelhas na manutenção dos ecossistemas e na segurança alimentar humana é a:",
    options: [
      { id: "A", text: "Produção de mel como substituto universal da glicose na fotossíntese." },
      { id: "B", text: "Polinização cruzada, possibilitando a fecundação das flores e a formação de frutos e sementes." },
      { id: "C", text: "Dispersão exclusiva de sementes carnosas através de suas fezes." },
      { id: "D", text: "Eliminação de fungos decompositores presentes nas raízes dos vegetais." },
      { id: "E", text: "Purificação do oxigênio atmosférico durante o processo de voo batido." }
    ],
    correctAnswer: "B",
    explanation: "As abelhas transportam grãos de pólen da antera (órgão masculino) para o estigma (órgão feminino) das flores enquanto buscam néctar. Essa polinização cruzada garante variabilidade genética, fecundação e o desenvolvimento de frutos e grãos.",
    wrongAnalysis: {
      A: "Incorreta: O mel é alimento de reserva da colmeia, não atua na fotossíntese das plantas.",
      C: "Incorreta: Quem dispersa sementes por fezes são principalmente aves e mamíferos frugívoros.",
      D: "Incorreta: Fungos decompositores realizam reciclagem de nutrientes e não são atacados por abelhas.",
      E: "Incorreta: O voo consome oxigênio por respiração celular, sem produzir oxigênio."
    },
    studyTip: "Relações ecológicas harmônicas interespecíficas (como o mutualismo entre abelhas e angiospermas) são tema recorrente no Vestibulinho ETEC."
  },
  {
    id: "etec_nat_02",
    subject: "natureza",
    subjectLabel: "Ciências da Natureza",
    topic: "Química - Estrutura Atômica e Substâncias",
    difficulty: "media",
    context: "A hemoglobina é uma proteína vital presente nas hemácias dos vertebrados, responsável pelo transporte de gás oxigênio dos pulmões para os tecidos corporais. No centro de cada grupo heme da hemoglobina encontra-se um íon de Ferro (representado simbolicamente como ⁵⁶₂₆Fe).",
    question: "Com base na representação do átomo de ferro (Fe), com número atômico Z = 26 e número de massa A = 56, o número de prótons, elétrons (no estado fundamental neutro) e nêutrons é, respectivamente:",
    options: [
      { id: "A", text: "26 prótons, 26 elétrons e 30 nêutrons." },
      { id: "B", text: "26 prótons, 30 elétrons e 56 nêutrons." },
      { id: "C", text: "56 prótons, 26 elétrons e 26 nêutrons." },
      { id: "D", text: "30 prótons, 26 elétrons e 26 nêutrons." },
      { id: "E", text: "26 prótons, 56 elétrons e 30 nêutrons." }
    ],
    correctAnswer: "A",
    explanation: "• Número Atômico (Z) = número de prótons = 26.\n• No estado neutro, o número de elétrons é igual ao de prótons: elétrons = 26.\n• Número de Massa (A) = Prótons (Z) + Nêutrons (N).\nLogo: N = A - Z = 56 - 26 = 30 nêutrons.",
    wrongAnalysis: {
      A: "Correta! (26 prótons, 26 elétrons e 30 nêutrons).",
      B: "Incorreta: Trocou o número de elétrons e colocou 56 nêutrons.",
      C: "Incorreta: Confundiu massa (A = 56) com número de prótons.",
      D: "Incorreta: Confundiu nêutrons com prótons.",
      E: "Incorreta: Errou a quantidade de elétrons (56 é a massa)."
    },
    studyTip: "Lembre-se da fórmula mágica da química no 9º ano: A = Z + N. Para achar os nêutrons, basta subtrair o número de baixo (Z) do número de cima (A)!"
  },
  {
    id: "etec_nat_03",
    subject: "natureza",
    subjectLabel: "Ciências da Natureza",
    topic: "Física - Velocidade Média e Cinemática",
    difficulty: "facil",
    context: "O sistema de trens metropolitanos de São Paulo interliga diversos municípios. Um trem expresso parte da estação da Luz às 08h15min e chega à estação de Jundiaí às 09h00min, percorrendo uma distância total de aproximadamente 60 quilômetros sem paradas intermediárias.",
    question: "A velocidade escalar média desenvolvida por essa composição ferroviária durante o trajeto foi de:",
    options: [
      { id: "A", text: "60 km/h" },
      { id: "B", text: "75 km/h" },
      { id: "C", text: "80 km/h" },
      { id: "D", text: "90 km/h" },
      { id: "E", text: "100 km/h" }
    ],
    correctAnswer: "C",
    explanation: "• Variação de tempo (Δt): das 08h15min às 09h00min decorrem 45 minutos.\n• Convertendo 45 minutos em horas: 45 / 60 = 3/4 de hora = 0,75 h.\n• Variação de espaço (Δs): 60 km.\n• Velocidade média (Vm) = Δs / Δt = 60 km / 0,75 h = 80 km/h.",
    wrongAnalysis: {
      A: "Incorreta: Ocorreria se o tempo gasto fosse de 1 hora inteira (60 min).",
      B: "Incorreta: Erro ao dividir 60 por 0,8 em vez de 0,75.",
      D: "Incorreta: Suposição equivocada de velocidade por simples aproximação.",
      E: "Incorreta: Cálculo distorcido da proporção horária."
    },
    studyTip: "Atenção máxima com o tempo: nunca divida 60 km por 45 minutos diretamente! Converta sempre minutos para horas dividindo por 60 (45 min = 3/4 h = 0,75 h)."
  },

  // ==========================================
  // CIÊNCIAS HUMANAS (HISTÓRIA E GEOGRAFIA)
  // ==========================================
  {
    id: "etec_hum_01",
    subject: "humanas",
    subjectLabel: "Ciências Humanas",
    topic: "História do Brasil - Era Vargas e Direitos Trabalhistas",
    difficulty: "media",
    context: "Durante a Era Vargas (1930-1945), o Estado brasileiro passou por profundas transformações políticas, sociais e econômicas. Em 1º de maio de 1943, Getúlio Vargas anunciou solenemente a Consolidação das Leis do Trabalho (CLT) em um estádio lotado de operários.",
    question: "A promulgação da CLT e a política trabalhista getulista tinham como objetivos centrais:",
    options: [
      { id: "A", text: "Abolir a propriedade privada e instaurar uma economia coletivista soviética no Brasil." },
      { id: "B", text: "Atender a reivindicações históricas dos operários e, ao mesmo tempo, controlar os sindicatos sob tutela estatal." },
      { id: "C", text: "Privatizar todas as indústrias nacionais de base para atrair multinacionais norte-americanas." },
      { id: "D", text: "Extinguir o salário mínimo e a jornada de oito horas para estimular a competitividade fabril." },
      { id: "E", text: "Proibir o trabalho feminino e infantil para reduzir a oferta de mão de obra nas cidades." }
    ],
    correctAnswer: "B",
    explanation: "A política de Vargas é caracterizada pelo 'trabalhismo' e corporativismo: concedeu direitos reais (férias remuneradas, salário mínimo, carteira de trabalho), mas em contrapartida atrelou os sindicatos ao Ministério do Trabalho (peleguismo), desarticulando greves autônomas.",
    wrongAnalysis: {
      A: "Incorreta: Vargas era anticomunista ferrenho (reprimiu a Intentona Comunista de 1935).",
      C: "Incorreta: Vargas foi um nacional-estatista que criou empresas como CSN, Vale do Rio Doce e Petrobras.",
      D: "Incorreta: Vargas justamente instituiu o salário mínimo e a jornada de 8 horas.",
      E: "Incorreta: A CLT regulamentou o trabalho da mulher e do menor, não o proibiu sumariamente."
    },
    studyTip: "Na ETEC, a Era Vargas é vista pelo conceito de 'paternalismo' e 'cidadania regulada': benefícios reais concedidos de cima para baixo para garantir paz social."
  },
  {
    id: "etec_hum_02",
    subject: "humanas",
    subjectLabel: "Ciências Humanas",
    topic: "Geografia - Biomas Brasileiros e Cerrado",
    difficulty: "media",
    context: "Considerado a 'caixa d'água do Brasil', esse bioma abriga as nascentes de importantes bacias hidrográficas (como a do São Francisco, Tocantins-Araguaia e Platina). Sua vegetação nativa apresenta árvores com troncos tortuosos, casca grossa e raízes profundas, adaptadas a solos ácidos e a um período de seca sazonal.",
    question: "As características descritas no texto correspondem ao bioma:",
    options: [
      { id: "A", text: "Pampa" },
      { id: "B", text: "Caatinga" },
      { id: "C", text: "Cerrado" },
      { id: "D", text: "Mata das Araucárias" },
      { id: "E", text: "Manguezal" }
    ],
    correctAnswer: "C",
    explanation: "O Cerrado é a savana brasileira, conhecido como a 'caixa d'água do Brasil' por alimentar 8 das 12 regiões hidrográficas do país. As árvores possuem cascas espessas (proteção contra o fogo natural), galhos retorcidos e raízes pivotantes profundas para alcançar o lençol freático.",
    wrongAnalysis: {
      A: "Incorreta: O Pampa (Sul) é dominado por gramíneas e campos planos.",
      B: "Incorreta: A Caatinga (semiárido nordestino) tem vegetação xerófila e clima semiárido, mas não é a 'caixa d'água'.",
      D: "Incorreta: Mata das Araucárias ocorre no planalto meridional em clima subtropical.",
      E: "Incorreta: Manguezal é bioma litorâneo de transição fluviomarinha em solo lodoso."
    },
    studyTip: "Guarde essa associação para a ETEC: Troncos retorcidos + casca grossa + raízes profundas + caixa d'água = CERRADO!"
  },
  {
    id: "etec_hum_03",
    subject: "humanas",
    subjectLabel: "Ciências Humanas",
    topic: "Geografia Urbana - Urbanização e Ilhas de Calor",
    difficulty: "facil",
    context: "Em grandes metrópoles como a Região Metropolitana de São Paulo, a substituição da cobertura vegetal por concreto e asfalto, a alta verticalização dos edifícios e a intensa circulação de veículos automotores produzem uma anomalia térmica onde as áreas centrais registram temperaturas significativamente mais elevadas que as periferias e zonas rurais vizinhas.",
    question: "Esse fenômeno microclimático urbano é denominado:",
    options: [
      { id: "A", text: "Efeito Estufa Global" },
      { id: "B", text: "Inversão Térmica" },
      { id: "C", text: "Ilha de Calor" },
      { id: "D", text: "Chuva Ácida" },
      { id: "E", text: "Lixiviação do Solo" }
    ],
    correctAnswer: "C",
    explanation: "A 'Ilha de Calor' é o fenômeno urbano em que o centro hiperurbanizado retém muito mais calor devido à baixa evapotranspiração, grande absorção solar pelo asfalto escuro e calor emitido por motores e ar-condicionado.",
    wrongAnalysis: {
      A: "Incorreta: O efeito estufa é um fenômeno planetário que retém calor na atmosfera terrestre como um todo.",
      B: "Incorreta: Inversão térmica impede a dispersão de poluentes no inverno, mas não é a causa do aquecimento do asfalto.",
      D: "Incorreta: Chuva ácida é causada por óxidos de enxofre e nitrogênio reagindo com a água da chuva.",
      E: "Incorreta: Lixiviação é a lavagem de nutrientes do solo pelas águas das chuvas."
    },
    studyTip: "A ETEC ama cobrar impactos ambientais urbanos: memorize a diferença entre Ilha de Calor (temperatura maior no centro) e Inversão Térmica (ar frio preso embaixo com fumaça)."
  }
];

// Função auxiliar para obter questões do banco
function getQuestionsByFilter({ subject = "all", difficulty = "all", count = 10 } = {}) {
  let list = [...DEFAULT_QUESTIONS];
  
  if (subject && subject !== "all") {
    list = list.filter(q => q.subject === subject);
  }
  
  if (difficulty && difficulty !== "all") {
    list = list.filter(q => q.difficulty === difficulty);
  }
  
  // Embaralhar aleatoriamente
  list.sort(() => 0.5 - Math.random());
  
  return list.slice(0, count);
}

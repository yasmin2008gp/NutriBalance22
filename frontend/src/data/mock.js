// Mock data para o frontend inicial

export const mockRecipes = [
  {
    id: 1,
    name: "Bowl de Aveia com Frutas",
    description: "Rica em carboidratos complexos e fibras para energia sustentada",
    time: "10 min",
    difficulty: "Fácil",
    calories: 320,
    macros: ["Carboidratos", "Fibras", "Proteínas"],
    ingredients: [
      "1 xícara de aveia em flocos",
      "1 banana fatiada",
      "1 colher de sopa de mel",
      "1/4 xícara de amêndoas",
      "200ml de leite vegetal",
      "1 colher de chá de canela"
    ],
    instructions: [
      "Deixe a aveia de molho no leite vegetal por 5 minutos",
      "Adicione o mel e a canela, misture bem",
      "Decore com banana fatiada e amêndoas",
      "Sirva imediatamente"
    ],
    nutritionalInfo: {
      calories: 320,
      protein: 12,
      carbs: 58,
      fat: 8,
      fiber: 10
    }
  },
  {
    id: 2,
    name: "Frango Grelhado com Batata-Doce",
    description: "Proteína magra com carboidratos complexos para recuperação muscular",
    time: "25 min",
    difficulty: "Médio",
    calories: 420,
    macros: ["Proteínas", "Carboidratos", "Baixo Gordura"],
    ingredients: [
      "150g de peito de frango",
      "1 batata-doce média",
      "1 colher de sopa de azeite",
      "Temperos a gosto",
      "Brócolis no vapor",
      "Limão para finalizar"
    ],
    instructions: [
      "Tempere o frango e deixe marinar por 15 minutos",
      "Corte a batata-doce em cubos e tempere",
      "Grelhe o frango por 6 minutos de cada lado",
      "Asse a batata-doce por 20 minutos a 200°C",
      "Cozinhe o brócolis no vapor por 5 minutos",
      "Sirva com limão"
    ],
    nutritionalInfo: {
      calories: 420,
      protein: 35,
      carbs: 45,
      fat: 12,
      fiber: 8
    }
  },
  {
    id: 3,
    name: "Smoothie Verde Energético",
    description: "Blend nutritivo com vegetais e frutas para hidratação e energia",
    time: "5 min",
    difficulty: "Fácil",
    calories: 180,
    macros: ["Vitaminas", "Minerais", "Antioxidantes"],
    ingredients: [
      "1 xícara de espinafre",
      "1/2 abacate",
      "1 banana",
      "1 colher de sopa de sementes de chia",
      "300ml de água gelada",
      "Suco de 1/2 limão"
    ],
    instructions: [
      "Adicione todos os ingredientes no liquidificador",
      "Bata até obter consistência cremosa",
      "Ajuste a água se necessário",
      "Sirva imediatamente com gelo"
    ],
    nutritionalInfo: {
      calories: 180,
      protein: 6,
      carbs: 28,
      fat: 8,
      fiber: 12
    }
  },
  {
    id: 4,
    name: "Omelete com Legumes",
    description: "Proteínas de alta qualidade com vegetais ricos em nutrientes",
    time: "15 min",
    difficulty: "Fácil",
    calories: 290,
    macros: ["Proteínas", "Vitaminas", "Gorduras Saudáveis"],
    ingredients: [
      "3 ovos inteiros",
      "1/4 xícara de espinafre",
      "1 tomate pequeno picado",
      "1/4 cebola fatiada",
      "1 colher de sopa de azeite",
      "Queijo cottage (opcional)"
    ],
    instructions: [
      "Refogue a cebola no azeite até dourar",
      "Adicione o tomate e espinafre, cozinhe por 2 minutos",
      "Bata os ovos e despeje na panela",
      "Cozinhe até firmar, dobre ao meio",
      "Sirva quente"
    ],
    nutritionalInfo: {
      calories: 290,
      protein: 20,
      carbs: 8,
      fat: 20,
      fiber: 3
    }
  },
  {
    id: 5,
    name: "Salada de Quinoa com Abacate",
    description: "Superalimento com gorduras saudáveis e proteínas completas",
    time: "20 min",
    difficulty: "Fácil",
    calories: 350,
    macros: ["Proteínas Completas", "Gorduras Saudáveis", "Fibras"],
    ingredients: [
      "1 xícara de quinoa cozida",
      "1 abacate maduro",
      "1 xícara de rúcula",
      "1/4 xícara de nozes",
      "2 colheres de sopa de azeite extra virgem",
      "Suco de 1 limão"
    ],
    instructions: [
      "Cozinhe a quinoa e deixe esfriar",
      "Corte o abacate em cubos",
      "Misture quinoa, abacate e rúcula",
      "Tempere com azeite e limão",
      "Finalize com nozes picadas"
    ],
    nutritionalInfo: {
      calories: 350,
      protein: 14,
      carbs: 35,
      fat: 18,
      fiber: 10
    }
  },
  {
    id: 6,
    name: "Peixe Assado com Legumes",
    description: "Ômega-3 e vegetais coloridos para saúde cardiovascular",
    time: "30 min",
    difficulty: "Médio",
    calories: 380,
    macros: ["Ômega-3", "Proteínas", "Antioxidantes"],
    ingredients: [
      "150g de salmão ou tilápia",
      "1 abobrinha fatiada",
      "1 pimentão vermelho",
      "1 cenoura em cubos",
      "2 colheres de sopa de azeite",
      "Ervas frescas"
    ],
    instructions: [
      "Pré-aqueça o forno a 200°C",
      "Tempere o peixe com ervas e azeite",
      "Corte os legumes e tempere",
      "Asse tudo junto por 25 minutos",
      "Sirva quente"
    ],
    nutritionalInfo: {
      calories: 380,
      protein: 30,
      carbs: 20,
      fat: 22,
      fiber: 6
    }
  }
];

export const mockWorkouts = [
  {
    id: 1,
    name: "Treino Funcional Iniciante",
    description: "Exercícios básicos para desenvolver força e resistência",
    duration: "30 min",
    difficulty: "Iniciante",
    category: "Funcional",
    exercises: [
      { name: "Agachamento Livre", reps: "3x15", rest: "60s" },
      { name: "Flexão de Braços", reps: "3x10", rest: "60s" },
      { name: "Prancha Isométrica", reps: "3x30s", rest: "45s" },
      { name: "Elevação de Quadril", reps: "3x12", rest: "60s" },
      { name: "Mountain Climbers", reps: "3x20", rest: "60s" }
    ],
    equipment: ["Peso corporal"],
    benefits: ["Fortalecimento geral", "Melhora da postura", "Aumento da resistência"]
  },
  {
    id: 2,
    name: "HIIT Queima Gordura",
    description: "Treino intervalado de alta intensidade para acelerar metabolismo",
    duration: "20 min",
    difficulty: "Intermediário",
    category: "Cardio",
    exercises: [
      { name: "Burpees", reps: "8x20s", rest: "10s" },
      { name: "Polichinelos", reps: "8x30s", rest: "15s" },
      { name: "Agachamento Jump", reps: "8x25s", rest: "10s" },
      { name: "Sprint no Lugar", reps: "8x20s", rest: "15s" },
      { name: "Prancha Dinâmica", reps: "8x30s", rest: "10s" }
    ],
    equipment: ["Peso corporal"],
    benefits: ["Queima de gordura", "Melhora cardiovascular", "Aumento do metabolismo"]
  },
  {
    id: 3,
    name: "Força para Membros Superiores",
    description: "Desenvolvimento muscular para braços, ombros e peito",
    duration: "45 min",
    difficulty: "Intermediário",
    category: "Força",
    exercises: [
      { name: "Flexão Tradicional", reps: "4x12", rest: "90s" },
      { name: "Flexão Diamante", reps: "3x8", rest: "90s" },
      { name: "Pike Push-ups", reps: "3x10", rest: "90s" },
      { name: "Triceps no Solo", reps: "3x12", rest: "90s" },
      { name: "Prancha Lateral", reps: "3x30s cada", rest: "60s" }
    ],
    equipment: ["Peso corporal", "Barra fixa (opcional)"],
    benefits: ["Força nos braços", "Definição muscular", "Melhora da postura"]
  },
  {
    id: 4,
    name: "Mobilidade e Flexibilidade",
    description: "Alongamentos e exercícios para melhorar amplitude de movimento",
    duration: "25 min",
    difficulty: "Iniciante",
    category: "Mobilidade",
    exercises: [
      { name: "Alongamento de Isquiotibiais", reps: "3x30s", rest: "15s" },
      { name: "Rotação de Quadril", reps: "3x10 cada", rest: "30s" },
      { name: "Gato-Vaca", reps: "3x15", rest: "30s" },
      { name: "Alongamento de Peito", reps: "3x30s", rest: "15s" },
      { name: "Torção Espinal", reps: "3x20s cada", rest: "30s" }
    ],
    equipment: ["Tapete de yoga"],
    benefits: ["Maior flexibilidade", "Redução de tensões", "Prevenção de lesões"]
  },
  {
    id: 5,
    name: "Core e Abdominais",
    description: "Fortalecimento do core para estabilidade e força central",
    duration: "35 min",
    difficulty: "Intermediário",
    category: "Core",
    exercises: [
      { name: "Prancha Frontal", reps: "4x45s", rest: "60s" },
      { name: "Bicicleta no Solo", reps: "4x20", rest: "45s" },
      { name: "Dead Bug", reps: "3x12 cada", rest: "60s" },
      { name: "Russian Twist", reps: "4x25", rest: "45s" },
      { name: "Hollow Hold", reps: "3x30s", rest: "60s" }
    ],
    equipment: ["Peso corporal"],
    benefits: ["Core forte", "Melhor estabilidade", "Redução de dores nas costas"]
  },
  {
    id: 6,
    name: "Resistência Cardiovascular",
    description: "Treino para melhorar capacidade cardiovascular e resistência",
    duration: "40 min",
    difficulty: "Avançado",
    category: "Cardio",
    exercises: [
      { name: "Corrida Estacionária", reps: "5x2min", rest: "60s" },
      { name: "Agachamento Pulsante", reps: "4x45s", rest: "45s" },
      { name: "Jumping Jacks", reps: "5x1min", rest: "30s" },
      { name: "High Knees", reps: "4x30s", rest: "45s" },
      { name: "Skaters", reps: "4x40s", rest: "60s" }
    ],
    equipment: ["Peso corporal"],
    benefits: ["Resistência cardiovascular", "Queima calórica", "Condicionamento físico"]
  }
];

export const mockTips = [
  {
    id: 1,
    title: "Hidratação é Fundamental",
    content: "Beba pelo menos 2-3 litros de água por dia. A hidratação adequada melhora o metabolismo, ajuda na digestão e mantém a pele saudável.",
    category: "Hidratação"
  },
  {
    id: 2,
    title: "Carboidratos Complexos",
    content: "Prefira aveia, batata-doce e quinoa. Eles fornecem energia sustentada e ajudam a manter os níveis de açúcar no sangue estáveis.",
    category: "Nutrição"
  },
  {
    id: 3,
    title: "Proteínas em Cada Refeição",
    content: "Inclua uma fonte de proteína magra em cada refeição: ovos, frango, peixe ou leguminosas. Isso ajuda na recuperação muscular e saciedade.",
    category: "Proteínas"
  },
  {
    id: 4,
    title: "Gorduras Saudáveis",
    content: "Não corte as gorduras! Abacate, azeite, nozes e sementes são essenciais para funções hormonais e absorção de vitaminas.",
    category: "Gorduras"
  },
  {
    id: 5,
    title: "Timing dos Exercícios",
    content: "Combine exercícios de força com cardio. Faça força 3x por semana e cardio 2-3x. O descanso é tão importante quanto o treino.",
    category: "Exercícios"
  },
  {
    id: 6,
    title: "Sono e Recuperação",
    content: "Durma 7-9 horas por noite. O sono adequado é crucial para a recuperação muscular, metabolismo e regulação hormonal.",
    category: "Recuperação"
  }
];

export const mockTestimonials = [
  {
    id: 1,
    name: "Maria Silva",
    comment: "Perdi 8kg em 3 meses seguindo as receitas e treinos. Me sinto mais disposta e saudável!",
    rating: 5
  },
  {
    id: 2,
    name: "João Santos",
    comment: "Os treinos são práticos e eficientes. Consegui ganhar massa muscular treinando em casa.",
    rating: 5
  },
  {
    id: 3,
    name: "Ana Costa",
    comment: "As receitas são deliciosas e nutritivas. Finalmente encontrei um estilo de vida sustentável.",
    rating: 5
  }
];
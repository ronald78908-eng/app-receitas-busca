import { Recipe } from './types';

// Dados mock de receitas
export const recipesData: Recipe[] = [
  {
    id: '1',
    name: 'Smoothie Bowl de Frutas Vermelhas',
    description: 'Bowl nutritivo e refrescante com frutas vermelhas, banana e granola crocante',
    image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=800&h=600&fit=crop',
    prepTime: 10,
    servings: 2,
    difficulty: 'Fácil',
    type: 'Lanche',
    category: 'Fitness',
    ingredients: [
      '2 bananas congeladas',
      '1 xícara de frutas vermelhas congeladas',
      '1/2 xícara de leite de amêndoas',
      '1 colher de sopa de mel',
      'Granola para decorar',
      'Frutas frescas para decorar'
    ],
    instructions: [
      'Bata as bananas congeladas, frutas vermelhas e leite de amêndoas no liquidificador até obter consistência cremosa',
      'Adicione o mel e bata mais um pouco',
      'Despeje em bowls',
      'Decore com granola e frutas frescas',
      'Sirva imediatamente'
    ],
    nutrition: {
      calories: 280,
      protein: 6,
      carbs: 58,
      fat: 4,
      fiber: 8
    }
  },
  {
    id: '2',
    name: 'Frango Grelhado com Legumes',
    description: 'Peito de frango suculento acompanhado de legumes assados temperados',
    image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=800&h=600&fit=crop',
    prepTime: 35,
    servings: 4,
    difficulty: 'Médio',
    type: 'Prato Principal',
    category: 'Fitness',
    ingredients: [
      '4 peitos de frango',
      '2 abobrinhas cortadas',
      '2 pimentões variados',
      '1 cebola roxa',
      'Azeite de oliva',
      'Alho, sal e pimenta',
      'Ervas frescas (alecrim, tomilho)'
    ],
    instructions: [
      'Tempere o frango com sal, pimenta, alho e ervas',
      'Corte os legumes em pedaços médios',
      'Regue os legumes com azeite e temperos',
      'Grelhe o frango por 6-7 minutos de cada lado',
      'Asse os legumes a 200°C por 25 minutos',
      'Sirva quente'
    ],
    nutrition: {
      calories: 320,
      protein: 42,
      carbs: 18,
      fat: 9,
      fiber: 5
    }
  },
  {
    id: '3',
    name: 'Brownie de Chocolate Fit',
    description: 'Brownie delicioso feito com ingredientes saudáveis e chocolate amargo',
    image: 'https://images.unsplash.com/photo-1607920591413-4ec007e70023?w=800&h=600&fit=crop',
    prepTime: 40,
    servings: 12,
    difficulty: 'Médio',
    type: 'Sobremesa',
    category: 'Fitness',
    ingredients: [
      '2 xícaras de farinha de aveia',
      '1/2 xícara de cacau em pó',
      '3 ovos',
      '1/2 xícara de mel',
      '1/2 xícara de óleo de coco',
      '1 colher de chá de fermento',
      '100g de chocolate amargo picado'
    ],
    instructions: [
      'Pré-aqueça o forno a 180°C',
      'Misture os ingredientes secos em uma tigela',
      'Em outra tigela, bata os ovos, mel e óleo',
      'Combine as misturas e adicione o chocolate',
      'Despeje em forma untada',
      'Asse por 25-30 minutos',
      'Deixe esfriar antes de cortar'
    ],
    nutrition: {
      calories: 185,
      protein: 5,
      carbs: 22,
      fat: 9,
      fiber: 3
    }
  },
  {
    id: '4',
    name: 'Salada Caesar com Frango',
    description: 'Clássica salada Caesar com frango grelhado e molho cremoso',
    image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=800&h=600&fit=crop',
    prepTime: 20,
    servings: 2,
    difficulty: 'Fácil',
    type: 'Entrada',
    category: 'Fitness',
    ingredients: [
      '2 peitos de frango',
      '1 pé de alface romana',
      'Queijo parmesão ralado',
      'Croutons',
      'Molho Caesar light',
      'Suco de limão',
      'Azeite'
    ],
    instructions: [
      'Tempere e grelhe o frango',
      'Corte a alface em pedaços',
      'Fatie o frango grelhado',
      'Monte a salada com alface, frango e croutons',
      'Regue com molho Caesar',
      'Finalize com parmesão e limão'
    ],
    nutrition: {
      calories: 380,
      protein: 38,
      carbs: 24,
      fat: 15,
      fiber: 4
    }
  },
  {
    id: '5',
    name: 'Panquecas de Banana e Aveia',
    description: 'Panquecas saudáveis e fofas feitas apenas com banana e aveia',
    image: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=800&h=600&fit=crop',
    prepTime: 15,
    servings: 2,
    difficulty: 'Fácil',
    type: 'Lanche',
    category: 'Fitness',
    ingredients: [
      '2 bananas maduras',
      '1 xícara de aveia em flocos',
      '2 ovos',
      '1 colher de chá de canela',
      '1 colher de chá de fermento',
      'Mel para servir',
      'Frutas frescas para decorar'
    ],
    instructions: [
      'Amasse as bananas em uma tigela',
      'Adicione os ovos e misture bem',
      'Acrescente a aveia, canela e fermento',
      'Deixe a massa descansar por 5 minutos',
      'Aqueça uma frigideira antiaderente',
      'Despeje porções da massa e cozinhe até dourar',
      'Sirva com mel e frutas'
    ],
    nutrition: {
      calories: 310,
      protein: 12,
      carbs: 52,
      fat: 7,
      fiber: 7
    }
  },
  {
    id: '6',
    name: 'Salmão ao Forno com Aspargos',
    description: 'Filé de salmão assado com aspargos frescos e limão',
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&h=600&fit=crop',
    prepTime: 25,
    servings: 2,
    difficulty: 'Médio',
    type: 'Prato Principal',
    category: 'Fitness',
    ingredients: [
      '2 filés de salmão',
      '1 maço de aspargos',
      '2 limões',
      'Azeite de oliva',
      'Alho picado',
      'Sal e pimenta',
      'Endro fresco'
    ],
    instructions: [
      'Pré-aqueça o forno a 200°C',
      'Tempere o salmão com sal, pimenta e suco de limão',
      'Disponha os aspargos em uma assadeira',
      'Coloque o salmão sobre os aspargos',
      'Regue com azeite e espalhe o alho',
      'Asse por 15-18 minutos',
      'Finalize com endro fresco e rodelas de limão'
    ],
    nutrition: {
      calories: 340,
      protein: 34,
      carbs: 8,
      fat: 19,
      fiber: 3
    }
  },
  {
    id: '7',
    name: 'Wrap de Frango com Abacate',
    description: 'Wrap leve e saboroso recheado com frango, abacate e vegetais',
    image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800&h=600&fit=crop',
    prepTime: 15,
    servings: 2,
    difficulty: 'Fácil',
    type: 'Lanche',
    category: 'Fitness',
    ingredients: [
      '2 tortillas integrais',
      '1 peito de frango grelhado',
      '1 abacate maduro',
      'Alface',
      'Tomate',
      'Cebola roxa',
      'Iogurte grego',
      'Limão'
    ],
    instructions: [
      'Fatie o frango grelhado',
      'Amasse o abacate com limão',
      'Aqueça as tortillas',
      'Espalhe o abacate nas tortillas',
      'Adicione frango, alface, tomate e cebola',
      'Finalize com iogurte grego',
      'Enrole e corte ao meio'
    ],
    nutrition: {
      calories: 420,
      protein: 32,
      carbs: 38,
      fat: 16,
      fiber: 9
    }
  },
  {
    id: '8',
    name: 'Mousse de Chocolate Proteico',
    description: 'Mousse cremoso e rico em proteínas, perfeito para pós-treino',
    image: 'https://images.unsplash.com/photo-1541599468348-e96984315921?w=800&h=600&fit=crop',
    prepTime: 10,
    servings: 4,
    difficulty: 'Fácil',
    type: 'Sobremesa',
    category: 'Fitness',
    ingredients: [
      '2 abacates maduros',
      '1/4 xícara de cacau em pó',
      '1/4 xícara de mel',
      '1 scoop de whey protein de chocolate',
      '1/2 xícara de leite de amêndoas',
      'Essência de baunilha',
      'Raspas de chocolate amargo'
    ],
    instructions: [
      'Bata todos os ingredientes no liquidificador até ficar cremoso',
      'Ajuste a doçura se necessário',
      'Distribua em taças',
      'Leve à geladeira por 2 horas',
      'Decore com raspas de chocolate',
      'Sirva gelado'
    ],
    nutrition: {
      calories: 220,
      protein: 15,
      carbs: 28,
      fat: 12,
      fiber: 7
    }
  }
];

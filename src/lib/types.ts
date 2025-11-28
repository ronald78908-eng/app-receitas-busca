// Tipos do aplicativo de receitas

export interface Recipe {
  id: string;
  name: string;
  description: string;
  image: string;
  prepTime: number; // em minutos
  servings: number;
  difficulty: 'Fácil' | 'Médio' | 'Difícil';
  type: 'Sobremesa' | 'Entrada' | 'Prato Principal' | 'Lanche';
  category: 'Fitness' | 'Vegetariano' | 'Vegano' | 'Sem Glúten' | 'Tradicional';
  ingredients: string[];
  instructions: string[];
  nutrition: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    fiber: number;
  };
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  favorites: string[]; // IDs das receitas favoritas
  createdAt: string;
}

export interface SearchFilters {
  type?: string;
  category?: string;
  maxPrepTime?: number;
  difficulty?: string;
}

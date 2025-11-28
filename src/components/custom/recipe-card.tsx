'use client';

import { Recipe } from '@/lib/types';
import { Heart, Clock, Users, TrendingUp, ChefHat, ShoppingBasket } from 'lucide-react';
import { useState, useEffect } from 'react';
import { storage } from '@/lib/storage';
import SmartImage from './smart-image';

interface RecipeCardProps {
  recipe: Recipe;
  onFavoriteChange?: () => void;
}

export default function RecipeCard({ recipe, onFavoriteChange }: RecipeCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [activeTab, setActiveTab] = useState<'ingredients' | 'instructions'>('ingredients');

  useEffect(() => {
    setIsFavorite(storage.isFavorite(recipe.id));
  }, [recipe.id]);

  const toggleFavorite = () => {
    if (isFavorite) {
      storage.removeFavorite(recipe.id);
    } else {
      storage.addFavorite(recipe.id);
    }
    setIsFavorite(!isFavorite);
    onFavoriteChange?.();
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Fácil':
        return 'text-green-600 bg-green-50';
      case 'Médio':
        return 'text-yellow-600 bg-yellow-50';
      case 'Difícil':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] group">
      {/* Imagem com Sistema Inteligente */}
      <div className="relative h-48 sm:h-56 overflow-hidden">
        <SmartImage
          src={recipe.image}
          alt={recipe.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          fallbackText="Imagem não disponível"
          maxRetries={3}
        />
        <button
          onClick={toggleFavorite}
          className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-all duration-300 hover:scale-110"
        >
          <Heart
            className={`w-5 h-5 transition-colors ${
              isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'
            }`}
          />
        </button>
        <div className="absolute bottom-3 left-3 flex gap-2">
          <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-gray-700">
            {recipe.type}
          </span>
          <span className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-3 py-1 rounded-full text-xs font-medium">
            {recipe.category}
          </span>
        </div>
      </div>

      {/* Conteúdo */}
      <div className="p-4 sm:p-5">
        <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-2 line-clamp-2">
          {recipe.name}
        </h3>
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
          {recipe.description}
        </p>

        {/* Informações */}
        <div className="flex flex-wrap gap-3 mb-4">
          <div className="flex items-center gap-1.5 text-gray-600">
            <Clock className="w-4 h-4" />
            <span className="text-sm">{recipe.prepTime} min</span>
          </div>
          <div className="flex items-center gap-1.5 text-gray-600">
            <Users className="w-4 h-4" />
            <span className="text-sm">{recipe.servings} porções</span>
          </div>
          <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getDifficultyColor(recipe.difficulty)}`}>
            {recipe.difficulty}
          </span>
        </div>

        {/* Botão Ver Receita Completa */}
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="w-full mb-4 flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white py-2.5 px-4 rounded-xl font-medium hover:from-emerald-600 hover:to-teal-600 transition-all duration-300 shadow-md hover:shadow-lg"
        >
          <ChefHat className="w-5 h-5" />
          {showDetails ? 'Ocultar Receita' : 'Ver Receita Completa'}
        </button>

        {/* Detalhes da Receita - Ingredientes e Modo de Preparo */}
        {showDetails && (
          <div className="mb-4 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl border border-emerald-200 overflow-hidden">
            {/* Tabs */}
            <div className="flex border-b border-emerald-200">
              <button
                onClick={() => setActiveTab('ingredients')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 font-medium text-sm transition-all ${
                  activeTab === 'ingredients'
                    ? 'bg-white text-emerald-600 border-b-2 border-emerald-600'
                    : 'text-gray-600 hover:bg-white/50'
                }`}
              >
                <ShoppingBasket className="w-4 h-4" />
                Ingredientes
              </button>
              <button
                onClick={() => setActiveTab('instructions')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 font-medium text-sm transition-all ${
                  activeTab === 'instructions'
                    ? 'bg-white text-emerald-600 border-b-2 border-emerald-600'
                    : 'text-gray-600 hover:bg-white/50'
                }`}
              >
                <ChefHat className="w-4 h-4" />
                Modo de Preparo
              </button>
            </div>

            {/* Conteúdo das Tabs */}
            <div className="p-4">
              {/* Tab Ingredientes */}
              {activeTab === 'ingredients' && (
                <div className="space-y-2">
                  <h4 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                    <ShoppingBasket className="w-5 h-5 text-emerald-600" />
                    Lista de Ingredientes
                  </h4>
                  <ul className="space-y-2">
                    {recipe.ingredients.map((ingredient, index) => (
                      <li key={index} className="flex items-start gap-3 group/item">
                        <span className="flex-shrink-0 w-5 h-5 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center mt-0.5">
                          <span className="w-2 h-2 bg-white rounded-full"></span>
                        </span>
                        <span className="text-sm text-gray-700 leading-relaxed group-hover/item:text-emerald-700 transition-colors">
                          {ingredient}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Tab Modo de Preparo */}
              {activeTab === 'instructions' && (
                <div className="space-y-3">
                  <h4 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                    <ChefHat className="w-5 h-5 text-emerald-600" />
                    Passo a Passo
                  </h4>
                  <div className="space-y-4">
                    {recipe.instructions.map((instruction, index) => (
                      <div key={index} className="flex gap-3 group/step">
                        <div className="flex-shrink-0">
                          <div className="w-8 h-8 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-full flex items-center justify-center text-sm font-bold shadow-md group-hover/step:scale-110 transition-transform">
                            {index + 1}
                          </div>
                        </div>
                        <div className="flex-1 pt-1">
                          <p className="text-sm text-gray-700 leading-relaxed group-hover/step:text-emerald-700 transition-colors">
                            {instruction}
                          </p>
                          {index < recipe.instructions.length - 1 && (
                            <div className="w-full h-px bg-gradient-to-r from-emerald-200 to-transparent mt-3"></div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 p-3 bg-emerald-100 rounded-lg border border-emerald-300">
                    <p className="text-xs text-emerald-800 font-medium flex items-center gap-2">
                      <span className="text-lg">👨‍🍳</span>
                      Dica: Siga os passos na ordem para obter o melhor resultado!
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Nutrição */}
        <div className="border-t border-gray-100 pt-4">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-emerald-600" />
            <span className="text-sm font-semibold text-gray-700">Informações Nutricionais</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-2 rounded-lg">
              <p className="text-xs text-gray-600">Calorias</p>
              <p className="text-sm font-bold text-orange-700">{recipe.nutrition.calories} kcal</p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-2 rounded-lg">
              <p className="text-xs text-gray-600">Proteína</p>
              <p className="text-sm font-bold text-blue-700">{recipe.nutrition.protein}g</p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-2 rounded-lg">
              <p className="text-xs text-gray-600">Carbos</p>
              <p className="text-sm font-bold text-purple-700">{recipe.nutrition.carbs}g</p>
            </div>
            <div className="bg-gradient-to-br from-pink-50 to-pink-100 p-2 rounded-lg">
              <p className="text-xs text-gray-600">Gordura</p>
              <p className="text-sm font-bold text-pink-700">{recipe.nutrition.fat}g</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

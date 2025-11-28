'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/custom/navbar';
import RecipeCard from '@/components/custom/recipe-card';
import { recipesData } from '@/lib/recipes-data';
import { storage } from '@/lib/storage';
import { Heart } from 'lucide-react';

export default function FavoritesPage() {
  const [favoriteRecipes, setFavoriteRecipes] = useState<typeof recipesData>([]);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    // Carregar favoritos do Local Storage
    const favoriteIds = storage.getFavorites();
    const favorites = recipesData.filter(recipe => favoriteIds.includes(recipe.id));
    setFavoriteRecipes(favorites);
  }, [refreshKey]);

  const handleFavoriteChange = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Heart className="w-8 h-8 text-rose-600 fill-rose-600" />
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
              Receitas Favoritas
            </h1>
          </div>
          <p className="text-gray-600 text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
            Suas receitas salvas para consultar a qualquer momento
          </p>
        </div>

        {/* Contador */}
        <div className="mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">
            {favoriteRecipes.length} {favoriteRecipes.length === 1 ? 'Receita Favorita' : 'Receitas Favoritas'}
          </h2>
        </div>

        {/* Grid de Receitas Favoritas */}
        {favoriteRecipes.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {favoriteRecipes.map((recipe) => (
              <RecipeCard
                key={`${recipe.id}-${refreshKey}`}
                recipe={recipe}
                onFavoriteChange={handleFavoriteChange}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 sm:py-20">
            <div className="bg-white rounded-2xl shadow-lg p-8 sm:p-12 max-w-md mx-auto">
              <div className="w-20 h-20 bg-gradient-to-br from-rose-100 to-pink-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-10 h-10 text-rose-500" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">
                Nenhuma receita favorita ainda
              </h3>
              <p className="text-gray-600 text-sm sm:text-base mb-6">
                Comece a adicionar receitas aos favoritos clicando no ícone de coração
              </p>
              <a
                href="/"
                className="inline-block bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-6 py-3 rounded-xl font-medium hover:shadow-lg transition-all duration-300"
              >
                Explorar Receitas
              </a>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

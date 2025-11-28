'use client';

import { useState, useMemo } from 'react';
import SearchBar from '@/components/custom/search-bar';
import Filters from '@/components/custom/filters';
import RecipeCard from '@/components/custom/recipe-card';
import Navbar from '@/components/custom/navbar';
import { recipesData } from '@/lib/recipes-data';
import { Sparkles } from 'lucide-react';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('Todos');
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [refreshKey, setRefreshKey] = useState(0);

  // Filtrar receitas
  const filteredRecipes = useMemo(() => {
    return recipesData.filter((recipe) => {
      // Filtro de busca (nome ou ingredientes)
      const matchesSearch =
        searchQuery === '' ||
        recipe.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        recipe.ingredients.some((ingredient) =>
          ingredient.toLowerCase().includes(searchQuery.toLowerCase())
        );

      // Filtro de tipo
      const matchesType = selectedType === 'Todos' || recipe.type === selectedType;

      // Filtro de categoria
      const matchesCategory = selectedCategory === 'Todas' || recipe.category === selectedCategory;

      return matchesSearch && matchesType && matchesCategory;
    });
  }, [searchQuery, selectedType, selectedCategory]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="w-8 h-8 text-emerald-600" />
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              Descubra Receitas Saudáveis
            </h1>
          </div>
          <p className="text-gray-600 text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
            Encontre receitas deliciosas e nutritivas baseadas nos ingredientes que você tem em casa
          </p>
        </div>

        {/* Busca */}
        <div className="mb-6 sm:mb-8">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Buscar por receita ou ingrediente (ex: frango, banana, chocolate)..."
          />
        </div>

        {/* Filtros */}
        <div className="mb-8 sm:mb-10">
          <Filters
            selectedType={selectedType}
            selectedCategory={selectedCategory}
            onTypeChange={setSelectedType}
            onCategoryChange={setSelectedCategory}
          />
        </div>

        {/* Resultados */}
        <div className="mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">
            {filteredRecipes.length} {filteredRecipes.length === 1 ? 'Receita Encontrada' : 'Receitas Encontradas'}
          </h2>
          {searchQuery && (
            <p className="text-gray-600 text-sm sm:text-base">
              Resultados para: <span className="font-semibold text-emerald-600">{searchQuery}</span>
            </p>
          )}
        </div>

        {/* Grid de Receitas */}
        {filteredRecipes.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredRecipes.map((recipe) => (
              <RecipeCard
                key={`${recipe.id}-${refreshKey}`}
                recipe={recipe}
                onFavoriteChange={() => setRefreshKey((prev) => prev + 1)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 sm:py-20">
            <div className="bg-white rounded-2xl shadow-lg p-8 sm:p-12 max-w-md mx-auto">
              <div className="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-10 h-10 text-gray-400" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">
                Nenhuma receita encontrada
              </h3>
              <p className="text-gray-600 text-sm sm:text-base">
                Tente ajustar os filtros ou buscar por outros ingredientes
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

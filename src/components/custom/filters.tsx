'use client';

import { Filter } from 'lucide-react';

interface FiltersProps {
  selectedType: string;
  selectedCategory: string;
  onTypeChange: (type: string) => void;
  onCategoryChange: (category: string) => void;
}

export default function Filters({
  selectedType,
  selectedCategory,
  onTypeChange,
  onCategoryChange
}: FiltersProps) {
  const types = ['Todos', 'Prato Principal', 'Entrada', 'Sobremesa', 'Lanche'];
  const categories = ['Todas', 'Fitness', 'Vegetariano', 'Vegano', 'Sem Glúten', 'Tradicional'];

  return (
    <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6">
      <div className="flex items-center gap-2 mb-4">
        <Filter className="w-5 h-5 text-emerald-600" />
        <h3 className="text-lg font-bold text-gray-800">Filtros</h3>
      </div>

      {/* Tipo de Comida */}
      <div className="mb-5">
        <label className="block text-sm font-semibold text-gray-700 mb-3">Tipo de Comida</label>
        <div className="flex flex-wrap gap-2">
          {types.map((type) => (
            <button
              key={type}
              onClick={() => onTypeChange(type)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                selectedType === type
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Categoria */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-3">Categoria</label>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => onCategoryChange(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

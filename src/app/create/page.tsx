'use client';

import { useState } from 'react';
import Navbar from '@/components/custom/navbar';
import { Camera, Upload, Sparkles, Utensils, Clock, ChefHat, Lightbulb, CheckCircle2, AlertCircle } from 'lucide-react';

export default function CreatePage() {
  const [ingredients, setIngredients] = useState('');
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedRecipe, setGeneratedRecipe] = useState<any>(null);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [error, setError] = useState<string>('');

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validar tamanho do arquivo (máx 10MB)
      if (file.size > 10 * 1024 * 1024) {
        setError('A imagem é muito grande. Use uma imagem menor que 10MB.');
        return;
      }

      // Validar tipo do arquivo
      if (!file.type.startsWith('image/')) {
        setError('Por favor, selecione uma imagem válida (PNG, JPG ou JPEG).');
        return;
      }

      setImage(file);
      setError('');
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.onerror = () => {
        setError('Erro ao carregar a imagem. Tente novamente.');
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleStepCompletion = (stepIndex: number) => {
    setCompletedSteps(prev => 
      prev.includes(stepIndex) 
        ? prev.filter(i => i !== stepIndex)
        : [...prev, stepIndex]
    );
  };

  const handleGenerateFromIngredients = async () => {
    if (!ingredients.trim()) {
      setError('Por favor, insira os ingredientes disponíveis.');
      return;
    }
    
    setIsGenerating(true);
    setCompletedSteps([]);
    setError('');
    setGeneratedRecipe(null);

    try {
      const response = await fetch('/api/generate-recipe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          type: 'ingredients',
          ingredients: ingredients.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Erro ao gerar receita. Tente novamente.');
      }

      if (!data.recipe) {
        throw new Error('Nenhuma receita foi gerada. Tente novamente.');
      }

      setGeneratedRecipe(data.recipe);
      
      // Scroll suave até a receita
      setTimeout(() => {
        document.getElementById('generated-recipe')?.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }, 100);
    } catch (err: any) {
      const errorMessage = err.message || 'Erro ao gerar receita. Verifique sua conexão e tente novamente.';
      setError(errorMessage);
      console.error('Erro ao gerar receita:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleGenerateFromImage = async () => {
    if (!image || !imagePreview) {
      setError('Por favor, faça upload de uma imagem primeiro.');
      return;
    }
    
    setIsGenerating(true);
    setCompletedSteps([]);
    setError('');
    setGeneratedRecipe(null);

    try {
      const response = await fetch('/api/generate-recipe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          type: 'image',
          imageData: imagePreview,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Erro ao identificar receita. Tente novamente.');
      }

      if (!data.recipe) {
        throw new Error('Não foi possível identificar a receita na imagem. Tente com outra foto mostrando o prato claramente.');
      }

      setGeneratedRecipe(data.recipe);
      
      // Scroll suave até a receita
      setTimeout(() => {
        document.getElementById('generated-recipe')?.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }, 100);
    } catch (err: any) {
      const errorMessage = err.message || 'Erro ao identificar receita. Verifique se a imagem mostra um prato de comida claramente e tente novamente.';
      setError(errorMessage);
      console.error('Erro ao identificar receita:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const getStepIcon = (iconType: string) => {
    switch (iconType) {
      case 'prep': return '🔪';
      case 'knife': return '🥕';
      case 'fire': return '🔥';
      case 'cook': return '🍳';
      case 'mix': return '🥄';
      case 'drain': return '💧';
      case 'serve': return '🍽️';
      default: return '👨‍🍳';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="w-8 h-8 text-emerald-600" />
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              Criar Receita
            </h1>
          </div>
          <p className="text-gray-600 text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
            Crie receitas a partir dos seus ingredientes ou identifique pratos através de fotos
          </p>
        </div>

        {/* Mensagem de Erro */}
        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 text-red-700 px-4 py-3 rounded-lg mb-6 flex items-start gap-3 shadow-sm">
            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium">Erro</p>
              <p className="text-sm">{error}</p>
            </div>
          </div>
        )}

        {/* Opção 1: Criar por Ingredientes */}
        <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-gradient-to-r from-emerald-500 to-teal-500 p-3 rounded-xl">
              <Utensils className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
              Criar com Ingredientes
            </h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ingredientes disponíveis (separados por vírgula)
              </label>
              <textarea
                value={ingredients}
                onChange={(e) => setIngredients(e.target.value)}
                placeholder="Ex: frango, arroz integral, brócolis, alho, azeite..."
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none"
                rows={4}
              />
            </div>

            <button
              onClick={handleGenerateFromIngredients}
              disabled={!ingredients.trim() || isGenerating}
              className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-6 py-4 rounded-xl font-medium hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isGenerating ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Gerando receita...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Gerar Receita
                </>
              )}
            </button>
          </div>
        </div>

        {/* Opção 2: Identificar por Foto */}
        <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-3 rounded-xl">
              <Camera className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
              Identificar por Foto
            </h2>
          </div>

          <div className="space-y-4">
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-emerald-500 transition-colors">
              {imagePreview ? (
                <div className="space-y-4">
                  <img
                    src={imagePreview}
                    alt="Preview da imagem enviada"
                    className="max-h-64 mx-auto rounded-xl object-cover shadow-md"
                  />
                  <button
                    onClick={() => {
                      setImage(null);
                      setImagePreview('');
                      setError('');
                    }}
                    className="text-sm text-gray-600 hover:text-gray-800 font-medium"
                  >
                    Remover imagem
                  </button>
                </div>
              ) : (
                <label className="cursor-pointer">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-2">
                    Clique para fazer upload de uma foto
                  </p>
                  <p className="text-sm text-gray-500">
                    PNG, JPG ou JPEG (máx. 10MB)
                  </p>
                </label>
              )}
            </div>

            <button
              onClick={handleGenerateFromImage}
              disabled={!image || isGenerating}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-4 rounded-xl font-medium hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isGenerating ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Identificando receita...
                </>
              ) : (
                <>
                  <Camera className="w-5 h-5" />
                  Identificar Receita
                </>
              )}
            </button>
          </div>
        </div>

        {/* Receita Gerada */}
        {generatedRecipe && (
          <div id="generated-recipe" className="bg-white rounded-2xl shadow-lg p-6 sm:p-8">
            {/* Header da Receita */}
            <div className="mb-6">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">
                {generatedRecipe.name}
              </h2>
              <p className="text-gray-600 mb-4">{generatedRecipe.description}</p>
              
              {/* Informações Rápidas */}
              <div className="flex flex-wrap gap-3">
                <div className="flex items-center gap-2 bg-emerald-50 px-4 py-2 rounded-lg">
                  <Clock className="w-4 h-4 text-emerald-600" />
                  <span className="text-sm font-medium text-emerald-700">{generatedRecipe.totalTime}</span>
                </div>
                <div className="flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-lg">
                  <ChefHat className="w-4 h-4 text-blue-600" />
                  <span className="text-sm font-medium text-blue-700">{generatedRecipe.difficulty}</span>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              {/* Ingredientes */}
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-6 border border-emerald-200">
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <span className="text-2xl">🛒</span>
                  Ingredientes
                </h3>
                <ul className="space-y-2">
                  {generatedRecipe.ingredients.map((ingredient: string, index: number) => (
                    <li key={index} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full" />
                      <span className="text-gray-700">{ingredient}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Modo de Preparo Completo */}
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <ChefHat className="w-6 h-6 text-purple-600" />
                  Modo de Preparo Detalhado
                </h3>
                
                <div className="space-y-4">
                  {generatedRecipe.instructions.map((instruction: any, index: number) => (
                    <div 
                      key={index} 
                      className={`bg-white rounded-xl p-4 border-2 transition-all duration-300 ${
                        completedSteps.includes(index) 
                          ? 'border-green-400 bg-green-50' 
                          : 'border-purple-200 hover:border-purple-300'
                      }`}
                    >
                      <div className="flex gap-4">
                        {/* Número do Passo */}
                        <div className="flex-shrink-0">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold shadow-md transition-all ${
                            completedSteps.includes(index)
                              ? 'bg-green-500 text-white'
                              : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                          }`}>
                            {completedSteps.includes(index) ? '✓' : index + 1}
                          </div>
                        </div>

                        {/* Conteúdo do Passo */}
                        <div className="flex-1">
                          <div className="flex items-start justify-between gap-3 mb-2">
                            <p className={`text-gray-800 font-medium leading-relaxed ${
                              completedSteps.includes(index) ? 'line-through text-gray-500' : ''
                            }`}>
                              <span className="text-2xl mr-2">{getStepIcon(instruction.icon)}</span>
                              {instruction.step}
                            </p>
                            <button
                              onClick={() => toggleStepCompletion(index)}
                              className={`flex-shrink-0 p-1 rounded-full transition-all ${
                                completedSteps.includes(index)
                                  ? 'text-green-600 hover:text-green-700'
                                  : 'text-gray-400 hover:text-purple-600'
                              }`}
                            >
                              <CheckCircle2 className="w-6 h-6" />
                            </button>
                          </div>

                          {/* Tempo e Dica */}
                          <div className="space-y-2 mt-3">
                            <div className="flex items-center gap-2 text-sm">
                              <Clock className="w-4 h-4 text-purple-600" />
                              <span className="font-medium text-purple-700">Tempo: {instruction.time}</span>
                            </div>
                            <div className="flex items-start gap-2 bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                              <Lightbulb className="w-4 h-4 text-yellow-600 flex-shrink-0 mt-0.5" />
                              <p className="text-sm text-yellow-800">
                                <span className="font-semibold">Dica:</span> {instruction.tip}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Progresso */}
                <div className="mt-6 bg-white rounded-lg p-4 border border-purple-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Progresso</span>
                    <span className="text-sm font-bold text-purple-600">
                      {completedSteps.length} de {generatedRecipe.instructions.length} passos
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-purple-500 to-pink-500 h-full rounded-full transition-all duration-500"
                      style={{ width: `${(completedSteps.length / generatedRecipe.instructions.length) * 100}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Dicas Extras */}
              {generatedRecipe.tips && generatedRecipe.tips.length > 0 && (
                <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-6 border border-yellow-200">
                  <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <Lightbulb className="w-6 h-6 text-yellow-600" />
                    Dicas Extras do Chef
                  </h3>
                  <ul className="space-y-3">
                    {generatedRecipe.tips.map((tip: string, index: number) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="text-xl flex-shrink-0">💡</span>
                        <span className="text-gray-700 leading-relaxed">{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Informações Nutricionais */}
              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-3">Informações Nutricionais (por porção)</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-xl text-center border border-orange-200">
                    <p className="text-2xl font-bold text-orange-600">{generatedRecipe.nutrition.calories}</p>
                    <p className="text-sm text-gray-600">Calorias</p>
                  </div>
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-xl text-center border border-blue-200">
                    <p className="text-2xl font-bold text-blue-600">{generatedRecipe.nutrition.protein}g</p>
                    <p className="text-sm text-gray-600">Proteínas</p>
                  </div>
                  <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-xl text-center border border-purple-200">
                    <p className="text-2xl font-bold text-purple-600">{generatedRecipe.nutrition.carbs}g</p>
                    <p className="text-sm text-gray-600">Carboidratos</p>
                  </div>
                  <div className="bg-gradient-to-br from-pink-50 to-pink-100 p-4 rounded-xl text-center border border-pink-200">
                    <p className="text-2xl font-bold text-pink-600">{generatedRecipe.nutrition.fat}g</p>
                    <p className="text-sm text-gray-600">Gorduras</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

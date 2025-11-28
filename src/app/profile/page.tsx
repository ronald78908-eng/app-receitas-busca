'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/custom/navbar';
import { storage } from '@/lib/storage';
import { User, Mail, Target, TrendingUp, Award, Calendar } from 'lucide-react';

interface UserProfile {
  name: string;
  email: string;
  goal: string;
  dailyCalories: number;
  dailyProtein: number;
  dailyCarbs: number;
  dailyFat: number;
  currentCalories: number;
  currentProtein: number;
  currentCarbs: number;
  currentFat: number;
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile>({
    name: 'Usuário',
    email: 'usuario@email.com',
    goal: 'Manter peso saudável',
    dailyCalories: 2000,
    dailyProtein: 150,
    dailyCarbs: 250,
    dailyFat: 65,
    currentCalories: 1200,
    currentProtein: 90,
    currentCarbs: 150,
    currentFat: 40
  });

  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState(profile);

  useEffect(() => {
    // Carregar perfil do Local Storage
    const savedProfile = storage.getUser();
    if (savedProfile) {
      setProfile(savedProfile);
      setEditForm(savedProfile);
    }
  }, []);

  const handleSave = () => {
    storage.setUser(editForm);
    setProfile(editForm);
    setIsEditing(false);
  };

  const calculatePercentage = (current: number, total: number) => {
    return Math.min((current / total) * 100, 100);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <User className="w-8 h-8 text-emerald-600" />
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              Meu Perfil
            </h1>
          </div>
          <p className="text-gray-600 text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
            Acompanhe suas metas e progresso nutricional
          </p>
        </div>

        {/* Informações do Perfil */}
        <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 mb-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
              Informações Pessoais
            </h2>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl font-medium hover:shadow-lg transition-all duration-300"
            >
              {isEditing ? 'Cancelar' : 'Editar'}
            </button>
          </div>

          {isEditing ? (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nome
                </label>
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={editForm.email}
                  onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Meta
                </label>
                <select
                  value={editForm.goal}
                  onChange={(e) => setEditForm({ ...editForm, goal: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                >
                  <option>Perder peso</option>
                  <option>Ganhar massa muscular</option>
                  <option>Manter peso saudável</option>
                  <option>Melhorar saúde geral</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Calorias diárias
                  </label>
                  <input
                    type="number"
                    value={editForm.dailyCalories}
                    onChange={(e) => setEditForm({ ...editForm, dailyCalories: Number(e.target.value) })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Proteínas (g)
                  </label>
                  <input
                    type="number"
                    value={editForm.dailyProtein}
                    onChange={(e) => setEditForm({ ...editForm, dailyProtein: Number(e.target.value) })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Carboidratos (g)
                  </label>
                  <input
                    type="number"
                    value={editForm.dailyCarbs}
                    onChange={(e) => setEditForm({ ...editForm, dailyCarbs: Number(e.target.value) })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Gorduras (g)
                  </label>
                  <input
                    type="number"
                    value={editForm.dailyFat}
                    onChange={(e) => setEditForm({ ...editForm, dailyFat: Number(e.target.value) })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  />
                </div>
              </div>

              <button
                onClick={handleSave}
                className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-6 py-4 rounded-xl font-medium hover:shadow-lg transition-all duration-300"
              >
                Salvar Alterações
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <User className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-500">Nome</p>
                  <p className="text-lg font-medium text-gray-800">{profile.name}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="text-lg font-medium text-gray-800">{profile.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Target className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-500">Meta</p>
                  <p className="text-lg font-medium text-gray-800">{profile.goal}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Progresso Diário */}
        <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-gradient-to-r from-emerald-500 to-teal-500 p-3 rounded-xl">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
              Progresso de Hoje
            </h2>
          </div>

          <div className="space-y-6">
            {/* Calorias */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">Calorias</span>
                <span className="text-sm font-bold text-emerald-600">
                  {profile.currentCalories} / {profile.dailyCalories} kcal
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-emerald-500 to-teal-500 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${calculatePercentage(profile.currentCalories, profile.dailyCalories)}%` }}
                />
              </div>
            </div>

            {/* Proteínas */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">Proteínas</span>
                <span className="text-sm font-bold text-blue-600">
                  {profile.currentProtein} / {profile.dailyProtein}g
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${calculatePercentage(profile.currentProtein, profile.dailyProtein)}%` }}
                />
              </div>
            </div>

            {/* Carboidratos */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">Carboidratos</span>
                <span className="text-sm font-bold text-orange-600">
                  {profile.currentCarbs} / {profile.dailyCarbs}g
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-orange-500 to-orange-600 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${calculatePercentage(profile.currentCarbs, profile.dailyCarbs)}%` }}
                />
              </div>
            </div>

            {/* Gorduras */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">Gorduras</span>
                <span className="text-sm font-bold text-purple-600">
                  {profile.currentFat} / {profile.dailyFat}g
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-purple-500 to-purple-600 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${calculatePercentage(profile.currentFat, profile.dailyFat)}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Estatísticas */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <div className="bg-gradient-to-r from-emerald-100 to-teal-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
              <Calendar className="w-6 h-6 text-emerald-600" />
            </div>
            <p className="text-2xl font-bold text-gray-800 mb-1">7</p>
            <p className="text-sm text-gray-600">Dias de Sequência</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <div className="bg-gradient-to-r from-blue-100 to-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
              <Award className="w-6 h-6 text-blue-600" />
            </div>
            <p className="text-2xl font-bold text-gray-800 mb-1">12</p>
            <p className="text-sm text-gray-600">Receitas Favoritas</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <div className="bg-gradient-to-r from-purple-100 to-pink-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
            <p className="text-2xl font-bold text-gray-800 mb-1">85%</p>
            <p className="text-sm text-gray-600">Meta Atingida</p>
          </div>
        </div>
      </main>
    </div>
  );
}

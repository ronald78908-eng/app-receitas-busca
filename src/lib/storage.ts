// Helpers para Local Storage

const FAVORITES_KEY = 'recipe-app-favorites';
const USER_KEY = 'recipe-app-user';

export const storage = {
  // Favoritos
  getFavorites: (): string[] => {
    if (typeof window === 'undefined') return [];
    const favorites = localStorage.getItem(FAVORITES_KEY);
    return favorites ? JSON.parse(favorites) : [];
  },

  addFavorite: (recipeId: string): void => {
    if (typeof window === 'undefined') return;
    const favorites = storage.getFavorites();
    if (!favorites.includes(recipeId)) {
      favorites.push(recipeId);
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    }
  },

  removeFavorite: (recipeId: string): void => {
    if (typeof window === 'undefined') return;
    const favorites = storage.getFavorites();
    const updated = favorites.filter(id => id !== recipeId);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
  },

  isFavorite: (recipeId: string): boolean => {
    return storage.getFavorites().includes(recipeId);
  },

  // Usuário
  getUser: () => {
    if (typeof window === 'undefined') return null;
    const user = localStorage.getItem(USER_KEY);
    return user ? JSON.parse(user) : null;
  },

  setUser: (user: any): void => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  },

  clearUser: (): void => {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(USER_KEY);
  }
};

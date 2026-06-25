import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { Character } from '../interface';

interface FavoritesContextType {
  favorites: Character[];
  toggleFavorite: (character: Character) => void;
  isFavorite: (id: number) => boolean;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export const FavoritesProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [favorites, setFavorites] = useState<Character[]>([]);

  // Agrega o quita un personaje de la lista de favoritos
  const toggleFavorite = (character: Character) => {
    setFavorites((prevFavorites) => {
      const exists = prevFavorites.some((fav) => fav.id === character.id);
      if (exists) {
        return prevFavorites.filter((fav) => fav.id !== character.id);
      } else {
        return [...prevFavorites, character];
      }
    });
  };

  // Función auxiliar para saber si un ID ya es favorito
  const isFavorite = (id: number) => {
    return favorites.some((fav) => fav.id === id);
  };

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites debe ser usado dentro de un FavoritesProvider');
  }
  return context;
};

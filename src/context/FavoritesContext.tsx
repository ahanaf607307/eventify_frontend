'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface SavedEventItem {
  id: string;
  title: string;
  bannerUrl?: string;
  date: string;
  time?: string;
  location: string;
  ticketPrice: number;
  category?: { name: string };
  status?: string;
}

interface FavoritesContextType {
  favorites: SavedEventItem[];
  favoriteCount: number;
  isFavorite: (id: string) => boolean;
  toggleFavorite: (event: SavedEventItem) => void;
  removeFavorite: (id: string) => void;
  clearFavorites: () => void;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

const STORAGE_KEY = 'eventify_favorites_list';

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<SavedEventItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setFavorites(JSON.parse(stored));
      }
    } catch {
      // Storage access fail-safe
    } finally {
      setIsLoaded(true);
    }
  }, []);

  const saveFavorites = (items: SavedEventItem[]) => {
    setFavorites(items);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore
    }
  };

  const isFavorite = (id: string) => {
    return favorites.some((item) => item.id === id);
  };

  const toggleFavorite = (event: SavedEventItem) => {
    if (isFavorite(event.id)) {
      saveFavorites(favorites.filter((item) => item.id !== event.id));
    } else {
      saveFavorites([event, ...favorites]);
    }
  };

  const removeFavorite = (id: string) => {
    saveFavorites(favorites.filter((item) => item.id !== id));
  };

  const clearFavorites = () => {
    saveFavorites([]);
  };

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        favoriteCount: isLoaded ? favorites.length : 0,
        isFavorite,
        toggleFavorite,
        removeFavorite,
        clearFavorites,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
}

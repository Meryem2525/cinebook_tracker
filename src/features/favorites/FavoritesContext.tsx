import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { MediaItem } from "../../types/media";

const STORAGE_KEY = "@cinebook/favorites/v1";

type FavoritesContextValue = {
  favorites: MediaItem[];
  isReady: boolean;
  isFavorite: (id: string) => boolean;
  toggleFavorite: (item: MediaItem) => Promise<void>;
  clearFavorites: () => Promise<void>;
};

const FavoritesContext = createContext<FavoritesContextValue | undefined>(undefined);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<MediaItem[]>([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function hydrate() {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (!mounted) return;
        if (raw) {
          const parsed = JSON.parse(raw) as MediaItem[];
          setFavorites(Array.isArray(parsed) ? parsed : []);
        }
      } catch {
        if (mounted) setFavorites([]);
      } finally {
        if (mounted) setIsReady(true);
      }
    }

    void hydrate();

    return () => {
      mounted = false;
    };
  }, []);

  const persist = useCallback(async (nextFavorites: MediaItem[]) => {
    setFavorites(nextFavorites);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(nextFavorites));
  }, []);

  const isFavorite = useCallback(
    (id: string) => favorites.some((favorite) => favorite.id === id),
    [favorites],
  );

  const toggleFavorite = useCallback(
    async (item: MediaItem) => {
      const exists = favorites.some((favorite) => favorite.id === item.id);
      const nextFavorites = exists
        ? favorites.filter((favorite) => favorite.id !== item.id)
        : [item, ...favorites];

      await persist(nextFavorites);
    },
    [favorites, persist],
  );

  const clearFavorites = useCallback(async () => {
    await persist([]);
  }, [persist]);

  const value = useMemo(
    () => ({ favorites, isReady, isFavorite, toggleFavorite, clearFavorites }),
    [favorites, isReady, isFavorite, toggleFavorite, clearFavorites],
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites, FavoritesProvider içinde kullanılmalıdır.");
  }
  return context;
}

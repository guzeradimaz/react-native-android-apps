import {useState, useEffect, useCallback} from 'react';
import {loadData, saveData} from '@/utils/storage';

const FAVORITES_KEY = '@animal_favorites';

export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    loadData<string[]>(FAVORITES_KEY, []).then(data => {
      setFavorites(data);
      setLoaded(true);
    });
  }, []);

  useEffect(() => {
    if (loaded) {
      saveData(FAVORITES_KEY, favorites);
    }
  }, [favorites, loaded]);

  const toggleFavorite = useCallback((animalId: string) => {
    setFavorites(prev =>
      prev.includes(animalId)
        ? prev.filter(id => id !== animalId)
        : [...prev, animalId],
    );
  }, []);

  const isFavorite = useCallback(
    (animalId: string) => favorites.includes(animalId),
    [favorites],
  );

  return {favorites, toggleFavorite, isFavorite, loaded};
}

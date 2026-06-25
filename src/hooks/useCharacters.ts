import { useState, useEffect } from 'react';
import { getCharacters } from '../services/characterService';
import type { Character } from '../interface';

export const useCharacters = () => {
  const [data, setData] = useState<Character[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCharacters = async (nameStr: string = '') => {
    setLoading(true);
    setError(null);
    try {
      const results = await getCharacters(nameStr);
      setData(results);
    } catch (err) {
      console.error("Error en useCharacters:", err);
      setData([]);
      setError("Error al obtener los personajes");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCharacters();
  }, []);

  return { data, loading, error, fetchCharacters };
};

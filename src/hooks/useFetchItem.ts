import { useState, useEffect } from 'react';
import type { Character } from '../interface';

export const useFetchItem = (id: string | undefined) => {
  const [data, setData] = useState<Character | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchCharacterById = async () => {
      setLoading(true);
      setError(null);
      try {
        const baseUrl = import.meta.env.VITE_API_URL;
        const response = await fetch(`${baseUrl}/${id}`);
        
        if (!response.ok) {
          throw new Error("No se pudo obtener el detalle del personaje");
        }
        
        const result = await response.json();
        setData(result);
      } catch (err) {
        console.error("Error en useFetchItem:", err);
        setError("Error al cargar los detalles del personaje.");
      } finally {
        setLoading(false);
      }
    };

    fetchCharacterById();
  }, [id]);

  return { data, loading, error };
};

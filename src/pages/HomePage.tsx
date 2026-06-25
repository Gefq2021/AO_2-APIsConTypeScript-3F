// src/pages/HomePage.tsx
import { Header } from '../components/Header';
import { SearchBar } from '../components/SearchBar';
import { CharacterGrid } from '../components/CharacterGrid';
import { Footer } from '../components/Footer';
import { useCharacters } from '../hooks/useCharacters';
import '../App.css';

export const HomePage = () => {

  const { data, loading, error, fetchCharacters } = useCharacters();

  return (
    <>
      <Header />
      <SearchBar onSearch={fetchCharacters} />
      
      {loading && <p style={{ textAlign: 'center' }}>Cargando personajes...</p>}
      {error && <p style={{ textAlign: 'center', color: 'red' }}>{error}</p>}
      
      {/* Si no está cargando, mostramos la grilla */}
      {!loading && <CharacterGrid characters={data} />}
      
      <Footer />
    </>
  );
};

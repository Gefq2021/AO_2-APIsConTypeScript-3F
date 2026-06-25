// src/components/CharacterCard.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import type { Character } from '../interface';
import { useFavorites } from '../context/FavoritesContext'; // Importamos el contexto global

interface CharacterCardProps {
  character: Character;
}

export const CharacterCard: React.FC<CharacterCardProps> = ({ character }) => {
  const { toggleFavorite, isFavorite } = useFavorites();
  const fav = isFavorite(character.id);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Alive': return '#55cc44';
      case 'Dead': return '#d63d2e';
      default: return '#9e9e9e';
    }
  };

  return (
    <article className="card" style={{ position: 'relative' }}>
      {/* Botón flotante de favoritos corregido para ser redondo perfecto */}
      <button 
        onClick={() => toggleFavorite(character)}
        style={{
          position: 'absolute',
          top: '10px',
          right: '10px',
          background: 'rgba(0, 0, 0, 0.6)',
          border: 'none',
          borderRadius: '50%',
          width: '35px',
          height: '35px',
          minWidth: '35px',   // Asegura tamaño mínimo
          minHeight: '35px',  // Asegura tamaño mínimo
          flexShrink: 0,      // Evita que flexbox lo deforme
          flexGrow: 0,        // Evita que se estire
          boxSizing: 'border-box',
          cursor: 'pointer',
          fontSize: '1.2rem',
          color: fav ? '#ffc107' : '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 2
        }}
        title={fav ? "Quitar de favoritos" : "Agregar a favoritos"}
      >
        {fav ? '★' : '☆'}
      </button>

      <Link to={`/item/${character.id}`}>
        <img src={character.image} alt={character.name} style={{ width: '100%', cursor: 'pointer' }} />
      </Link>
      <div style={{ padding: '15px' }}>
        <h3 style={{ margin: '0 0 10px 0', color: 'var(--rick-blue)' }}>
          <Link to={`/item/${character.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
            {character.name}
          </Link>
        </h3>
        
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
          <span style={{
            height: '10px',
            width: '10px',
            backgroundColor: getStatusColor(character.status),
            borderRadius: '50%',
            marginRight: '8px'
          }}></span>
          <span>{character.status} - {character.species}</span>
        </div>

        <p style={{ fontSize: '0.85rem', color: '#ccc' }}>Última ubicación:</p>
        <p style={{ fontSize: '0.9rem', margin: '5px 0' }}>{character.location.name}</p>
      </div>
    </article>
  );
};

import { useParams, Link } from 'react-router-dom';
import { useFetchItem } from '../hooks/useFetchItem';
import '../App.css'; 

export const ItemDetailPage = () => {
  // Capturamos el id desde la URL dinámica
  const { id } = useParams<{ id: string }>();
  
  const { data: character, loading, error } = useFetchItem(id);

  if (loading) return <p style={{ textAlign: 'center', marginTop: '50px' }}>Cargando detalles...</p>;
  if (error || !character) return <p style={{ textAlign: 'center', color: 'red', marginTop: '50px' }}>{error || "Personaje no encontrado"}</p>;

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '40px auto', textAlign: 'center' }}>
      
      <div style={{ textAlign: 'left', marginBottom: '20px' }}>
        <Link to="/" style={{ color: '#2094c4', textDecoration: 'none', fontWeight: 'bold' }}>
          ← Volver al inicio
        </Link>
      </div>

      <article className="card" style={{ padding: '20px', display: 'inline-block', width: '100%' }}>
        <img 
          src={character.image} 
          alt={character.name} 
          style={{ width: '250px', borderRadius: '50%', marginBottom: '20px' }} 
        />
        <h2>{character.name}</h2>
        <p style={{ margin: '10px 0' }}><strong>Estado:</strong> {character.status}</p>
        <p style={{ margin: '10px 0' }}><strong>Especie:</strong> {character.species}</p>
        <p style={{ margin: '10px 0' }}><strong>Género:</strong> {character.gender}</p>
        <p style={{ margin: '10px 0' }}><strong>Última ubicación conocida:</strong> {character.location?.name}</p>
      </article>
    </div>
  );
};

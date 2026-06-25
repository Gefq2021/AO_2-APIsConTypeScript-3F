import { Link } from 'react-router-dom';

export const Header = () => {
  return (
    <header className="header" style={{ position: 'relative' }}>
      <Link to="/login" style={{
        position: 'absolute',
        top: '20px',
        right: '20px',
        color: '#2094c4',
        textDecoration: 'none',
        fontWeight: 'bold',
        fontSize: '0.9rem'
      }}>
        Iniciar Sesión →
      </Link>
      <h1>Rick & Morty API Explorer</h1>
      <p>Explora los personajes del multiverso</p>
    </header>
  );
};
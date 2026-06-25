import { Link } from 'react-router-dom';
import '../App.css';

export const NotFoundPage = () => {
  return (
    <div style={{ padding: '20px', maxWidth: '500px', margin: '80px auto', textAlign: 'center' }}>
      <article className="card" style={{ padding: '40px' }}>
        <h1 style={{ fontSize: '72px', margin: '2rem 0', color: '#00b0c8' }}>404</h1>
        <h2 style={{ marginBottom: '20px', color: 'var(--text-h)' }}>¡Dimension Equivocada!</h2>
        <p style={{ fontSize: '1rem', marginBottom: '30px', color: 'var(--text)' }}>
          El portal interdimensional te llevó a una página que no existe en este universo.
        </p>
        
        <Link 
          to="/" 
          style={{
            display: 'inline-block',
            padding: '12px 24px',
            background: '#00b0c8',
            color: '#fff',
            textDecoration: 'none',
            borderRadius: '6px',
            fontWeight: 'bold',
            fontSize: '1rem',
            gap: '1rem'
          }}
        >
          Volver al Inicio
        </Link>
      </article>
    </div>
  );
};

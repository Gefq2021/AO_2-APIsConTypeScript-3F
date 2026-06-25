import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import type { SubmitHandler } from 'react-hook-form';
import './LoginPage.css';

interface LoginInputs {
  email: string;
  password: string;
}

export const LoginPage = () => {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm<LoginInputs>();

  const onSubmit: SubmitHandler<LoginInputs> = (data) => {
    console.log("Datos de ingreso:", data);
    navigate('/');
  };

  return (
    <div className="login-container">
      <article className="card" style={{ padding: '30px' }}>
        <h2 style={{ marginBottom: '20px', color: 'var(--text-h)' }}>Iniciar Sesión</h2>
        <p style={{ fontSize: '0.9rem', marginBottom: '25px', color: 'var(--text)' }}>
          Ingresa tus credenciales de explorador
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="login-form">
          <div className="form-group">
            <label>Correo Electrónico:</label>
            <input 
              type="text"
              placeholder="ejemplo@correo.com"
              style={{ border: errors.email ? '1px solid red' : '1px solid var(--border)' }}
              {...register("email", { 
                required: "El correo electrónico es obligatorio",
                pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                  message: "El formato de correo no es válido"
                }
              })}
            />
            {errors.email && <span className="error-message">{errors.email.message}</span>}
          </div>

          <div className="form-group">
            <label>Contraseña:</label>
            <input 
              type="password"
              placeholder="••••••••"
              style={{ border: errors.password ? '1px solid red' : '1px solid var(--border)' }}
              {...register("password", { 
                required: "La contraseña es obligatoria",
                minLength: { value: 6, message: "La contraseña debe tener al menos 6 caracteres" }
              })}
            />
            {errors.password && <span className="error-message">{errors.password.message}</span>}
          </div>

          <button type="submit" className="btn-submit">Ingresar</button>
        </form>
      </article>
    </div>
  );
};

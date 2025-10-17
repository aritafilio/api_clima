import React, { useState } from 'react';
import { registerUser } from '../firebase/auth';
import './Auth.css';

// Se mantiene la declaración de la función con ambas props.
const Register = ({ onRegisterSuccess, onSwitchToLogin }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Se mantiene la versión más completa (limpia error al cambiar input)
    setError(''); 
  };

  const validateForm = () => {
    if (formData.password !== formData.confirmPassword) {
      // Se mantiene la versión con el emoji para una mejor UX.
      setError('❌ Las contraseñas no coinciden');
      return false;
    }
    if (formData.password.length < 6) {
      // Se mantiene la versión con el emoji para una mejor UX.
      setError('❌ La contraseña debe tener al menos 6 caracteres');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!validateForm()) {
      setLoading(false);
      return;
    }

    // Se mantiene la versión que usa try/catch para un mejor manejo de errores.
    try {
      const result = await registerUser(formData.email, formData.password);

      if (result.success) {
        onRegisterSuccess(result.user);
      } else {
        // Muestra el error exacto que viene del backend
        setError(`❌ Error: ${result.error}`);
      }
    } catch (err) {
      // Error inesperado de la petición
      console.error('Error en registro:', err);
      setError('❌ Error inesperado al registrar');
    }

    setLoading(false);
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Registrarse</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Correo Electrónico</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="tu@email.com"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Contraseña</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="Mínimo 6 caracteres"
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirmar Contraseña</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              placeholder="Repite tu contraseña"
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button
            type="submit"
            className="auth-button"
            disabled={loading}
          >
            {loading ? 'Registrando...' : 'Registrarse'}
          </button>
        </form>

        {/* Se incluye el footer para cambiar a Iniciar Sesión. */}
        <div className="auth-footer">
          <p>¿Ya tienes cuenta?</p>
          <button type="button" onClick={onSwitchToLogin}>
            Iniciar Sesión
          </button>
        </div>
      </div>
    </div>
  );
};

export default Register;
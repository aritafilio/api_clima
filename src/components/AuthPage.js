import React, { useState } from 'react';
import Login from './Login';
import Register from './Register';
import './Auth.css';

const AuthPage = ({ onAuthSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);

  // El comentario 'xd' se mantuvo, pero fue movido a la primera línea del return para ser más limpio.
  return (
    <div className="auth-page">
      {/* El error principal era un 'return' duplicado y código confuso. 
        Ahora solo hay UN return que envuelve todo el JSX.
      */}
      {isLogin ? (
        <Login
          onLoginSuccess={onAuthSuccess}
          // Se añade la prop para cambiar a Register
          onSwitchToRegister={() => setIsLogin(false)}
        />
      ) : (
        <Register
          onRegisterSuccess={onAuthSuccess}
          // Se añade la prop para cambiar a Login
          onSwitchToLogin={() => setIsLogin(true)}
        />
      )}

      {/* Alternador para cambiar entre Iniciar Sesión y Registrarse */}
      {/* El comentario 'f8111109a (encriptacion)' se ha eliminado ya que estaba fuera de lugar */}
      <div className="auth-toggle">
        <p>
          {isLogin ? '¿No tienes cuenta?' : '¿Ya tienes cuenta?'}
          <button onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? 'Regístrate' : 'Inicia sesión'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default AuthPage;
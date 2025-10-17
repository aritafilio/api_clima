// Reemplaza Firebase por JWT propio
import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:3001';

const TOKEN_KEY = 'app.token';
const USER_KEY = 'app.user';

/**
 * Guarda el token y la información del usuario en localStorage
 * @param {string} token 
 * @param {object} user 
 */
function _saveSession(token, user) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

/**
 * Obtiene el token de autenticación de localStorage
 * @returns {string | null}
 */
export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

/**
 * Obtiene el objeto de usuario de localStorage
 * @returns {object | null}
 */
export function getUser() {
  const u = localStorage.getItem(USER_KEY);
  return u ? JSON.parse(u) : null;
}

/**
 * Registra un nuevo usuario y, si es exitoso, inicia sesión.
 */
export async function registerUser(email, password) {
  try {
    // 1. Llama al endpoint de registro
    await axios.post(`${API_BASE}/register`, { email, password });
    
    // 2. Si el registro es exitoso, inicia sesión inmediatamente
    const { data } = await axios.post(`${API_BASE}/login`, { email, password });
    
    if (data?.token) {
      _saveSession(data.token, data.user);
      _notify();
      return { success: true, user: data.user };
    }
    return { success: false, error: 'No se recibió token' };
  } catch (error) {
    return { success: false, error: error?.response?.data?.error || 'Error al registrar' };
  }
}

/**
 * Inicia sesión con credenciales.
 */
export async function loginUser(email, password) {
  try {
    const { data } = await axios.post(`${API_BASE}/login`, { email, password });
    
    if (data?.token) {
      _saveSession(data.token, data.user);
      _notify();
      return { success: true, user: data.user };
    }
    return { success: false, error: 'No se recibió token' };
  } catch (error) {
    return { success: false, error: error?.response?.data?.error || 'Error de login' };
  }
}

/**
 * Cierra la sesión del usuario.
 */
export async function logoutUser() {
  try {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    _notify();
    return { success: true };
  } catch {
    return { success: false, error: 'No se pudo cerrar sesión' };
  }
}

// Emula onAuthStateChanged de Firebase
const listeners = new Set();
export function onAuthStateChange(callback) {
  listeners.add(callback);
  callback(getUser()); // dispara con el estado actual al suscribirse
  return () => listeners.delete(callback);
}

function _notify() {
  const user = getUser();
  listeners.forEach(cb => cb(user));
}
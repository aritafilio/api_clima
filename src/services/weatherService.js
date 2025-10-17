import axios from 'axios';
import { getToken } from '../firebase/auth'; // Nota: Esta función es la que obtienes de tu auth.js (que usa localStorage)

const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:3001';

/**
 * Obtiene el clima por nombre de ciudad, llamando a tu API de backend.
 */
export const getWeatherByCity = async (city) => {
  try {
    const token = getToken();
    const resp = await axios.get(`${API_BASE}/weather`, {
      params: { q: city },
      headers: { Authorization: token ? `Bearer ${token}` : undefined },
      timeout: 8000
    });
    
    // Adaptamos los datos para que coincidan con el formato original de OpenWeatherMap 
    // que esperan tus componentes (Weather.js).
    return { success: true, data: { 
      name: resp.data.name, 
      main: { temp: resp.data.temp, feels_like: resp.data.feels_like, temp_max: resp.data.temp_max, temp_min: resp.data.temp_min, pressure: resp.data.pressure, humidity: resp.data.humidity }, 
      weather: [{ description: resp.data.desc, icon: resp.data.icon }],
      dt: resp.data.dt, // Timestamp
      wind: { speed: resp.data.wind_speed }
    }};
  } catch (error) {
    if (error.response) {
      return { success: false, error: error.response.data?.error || 'Error al obtener datos del clima' };
    } else if (error.request) {
      return { success: false, error: 'Sin conexión a internet. Verifica tu conexión.' };
    } else {
      return { success: false, error: 'Ocurrió un error inesperado.' };
    }
  }
};

/**
 * Obtiene el clima por coordenadas, llamando a tu API de backend (si está implementado).
 */
export const getWeatherByCoords = async (lat, lon) => {
  try {
    const token = getToken();
    const resp = await axios.get(`${API_BASE}/weather/coords`, {
      params: { lat, lon },
      headers: { Authorization: token ? `Bearer ${token}` : undefined },
      timeout: 8000
    });
    
    // Mantener el mismo shape que espera tu UI:
    return { success: true, data: {
      name: resp.data.name,
      main: { temp: resp.data.temp, feels_like: resp.data.feels_like, temp_max: resp.data.temp_max, temp_min: resp.data.temp_min, pressure: resp.data.pressure, humidity: resp.data.humidity },
      weather: [{ description: resp.data.desc, icon: resp.data.icon }],
      dt: resp.data.dt,
      wind: { speed: resp.data.wind_speed }
    }};
  } catch (error) {
    if (error.response) {
      return { success: false, error: error.response.data?.error || 'Error al obtener clima por coordenadas' };
    } else if (error.request) {
      return { success: false, error: 'Sin conexión a internet. Verifica tu conexión.' };
    } else {
      return { success: false, error: 'Ocurrió un error inesperado.' };
    }
  }
};


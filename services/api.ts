// Importamos axios para hacer peticiones HTTP
import axios from 'axios';

// Creamos una instancia de axios con configuración base
const api = axios.create({
    // Usamos la variable de entorno. El || es un "fallback" por si falla en local.
    baseURL: process.env.NEXT_PUBLIC_API_URL || 'https://ehl-backend-production.up.railway.app/api',
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
});

// Interceptor para agregar el token automáticamente
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default api;
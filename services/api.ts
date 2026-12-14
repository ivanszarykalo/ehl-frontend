import axios from 'axios';

// Normalizamos la URL para que siempre termine en /api
// (Funciona tanto si NEXT_PUBLIC_API_URL viene con /api como sin /api)
const rawBaseUrl = (
    process.env.NEXT_PUBLIC_API_URL || 'https://ehl-backend-production.up.railway.app'
).replace(/\/$/, '');

const baseURL = rawBaseUrl.endsWith('/api')
    ? rawBaseUrl
    : `${rawBaseUrl}/api`;

const api = axios.create({
    baseURL,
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
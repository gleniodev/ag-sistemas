import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor de requisições
api.interceptors.request.use(
  (config) => {
    // Adiciona token JWT se disponível
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('admin_token');
      if (token && config.headers) {
        config.headers['Authorization'] = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor de respostas
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Se receber 401, redirecionar para login
    if (error.response?.status === 401 && typeof window !== 'undefined') {
      localStorage.removeItem('admin_token');
      if (window.location.pathname.startsWith('/admin') && window.location.pathname !== '/admin/login') {
        window.location.href = '/admin/login';
      }
    }

    const message = error.response?.data?.message || 'Ocorreu um erro inesperado';
    return Promise.reject(new Error(Array.isArray(message) ? message[0] : message));
  }
);

export default api;

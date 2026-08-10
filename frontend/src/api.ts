import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000', // Alamat Backend NestJS Anda
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor untuk otomatis memasang token pada setiap request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Jika data adalah FormData, hapus Content-Type agar browser set otomatis dengan boundary
    if (config.data instanceof FormData) {
      delete config.headers['Content-Type'];
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle token expiration
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (data: { email: string; username: string; password: string; confirmPassword: string }) =>
    api.post('/auth/register', data),
  login: (data: { email: string; password: string }) =>
    api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
};

export const sweetsAPI = {
  getAll: () => api.get('/sweets'),
  getById: (id: number) => api.get(`/sweets/${id}`),
  search: (query: string, category?: string, minPrice?: number, maxPrice?: number) =>
    api.get('/sweets/search', {
      params: { query, category, minPrice, maxPrice },
    }),
  create: (data: any) => api.post('/sweets', data),
  update: (id: number, data: any) => api.put(`/sweets/${id}`, data),
  delete: (id: number) => api.delete(`/sweets/${id}`),
  purchase: (id: number, quantity: number) =>
    api.post(`/sweets/${id}/purchase`, { quantity }),
  restock: (id: number, quantity: number) =>
    api.post(`/sweets/${id}/restock`, { quantity }),
};

export default api;

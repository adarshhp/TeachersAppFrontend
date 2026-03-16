import axios from 'axios';

// Base API URL - Update this to match your .NET Core API
const API_BASE_URL = 'http://localhost:5103/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if it exists
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Authentication API calls
export const authAPI = {
  register: async (userData) => {
    const response = await api.post('/auth/register', userData);
    return response.data;
  },
  
  login: async (credentials) => {
    const response = await api.post('/auth/login', credentials);
    return response.data;
  },
  
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },
};

// Teachers API calls
export const teacherAPI = {
  getAll: async () => {
    const response = await api.get('/teachers');
    return response.data;
  },
  
  getById: async (id) => {
    const response = await api.get(`/teachers/${id}`);
    return response.data;
  },
  
  create: async (teacherData) => {
    const response = await api.post('/teachers', teacherData);
    return response.data;
  },
  
  update: async (id, teacherData) => {
    const response = await api.put(`/teachers/${id}`, teacherData);
    return response.data;
  },
  
  delete: async (id) => {
    await api.delete(`/teachers/${id}`);
  },
};

export default api;

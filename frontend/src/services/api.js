import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 second timeout
});

// Add response interceptor for better error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.code === 'ECONNREFUSED' || error.message.includes('Network Error')) {
      error.message = 'Cannot connect to backend server. Make sure it is running on port 5001.';
    }
    return Promise.reject(error);
  }
);

// GPS API
export const gpsAPI = {
  getAll: (status) => api.get('/gps', { params: { status } }),
  getById: (id) => api.get(`/gps/${id}`),
  create: (data) => api.post('/gps', data),
  update: (id, data) => api.put(`/gps/${id}`, data),
  delete: (id) => api.delete(`/gps/${id}`),
  getStockSummary: () => api.get('/gps/stock/summary'),
};

// SIM API
export const simAPI = {
  getAll: (status) => api.get('/sim', { params: { status } }),
  getById: (id) => api.get(`/sim/${id}`),
  create: (data) => api.post('/sim', data),
  update: (id, data) => api.put(`/sim/${id}`, data),
  delete: (id) => api.delete(`/sim/${id}`),
  checkExpired: () => api.get('/sim/check/expired'),
};

// Software API
export const softwareAPI = {
  getAll: () => api.get('/software'),
  getById: (id) => api.get(`/software/${id}`),
  create: (data) => api.post('/software', data),
  update: (id, data) => api.put(`/software/${id}`, data),
  delete: (id) => api.delete(`/software/${id}`),
  addInstallation: (id, data) => api.post(`/software/${id}/install`, data),
};

// Users API
export const usersAPI = {
  getAll: () => api.get('/users'),
  getById: (id) => api.get(`/users/${id}`),
  create: (data) => api.post('/users', data),
  update: (id, data) => api.put(`/users/${id}`, data),
  delete: (id) => api.delete(`/users/${id}`),
  search: (query) => api.get(`/users/search/${query}`),
};

// Purchases API
export const purchasesAPI = {
  getAll: () => api.get('/purchases'),
  getById: (id) => api.get(`/purchases/${id}`),
  create: (data) => api.post('/purchases', data),
  update: (id, data) => api.put(`/purchases/${id}`, data),
  delete: (id) => api.delete(`/purchases/${id}`),
};

// Service Calls API
export const serviceCallsAPI = {
  getAll: (status) => api.get('/service-calls', { params: { status } }),
  getById: (id) => api.get(`/service-calls/${id}`),
  create: (data) => api.post('/service-calls', data),
  update: (id, data) => api.put(`/service-calls/${id}`, data),
  delete: (id) => api.delete(`/service-calls/${id}`),
};

// Renewals API
export const renewalsAPI = {
  getUpcoming: (days) => api.get('/renewals/upcoming', { params: { days } }),
  getExpired: () => api.get('/renewals/expired'),
  addRenewal: (userId, data) => api.post(`/renewals/user/${userId}`, data),
};

// Dashboard API
export const dashboardAPI = {
  getStats: () => api.get('/dashboard/stats'),
};

export default api;


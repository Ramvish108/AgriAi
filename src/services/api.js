import axios from 'axios';
import toast from 'react-hot-toast';

// Vite uses import.meta.env instead of process.env
// Also, Vite env variables must be prefixed with VITE_
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // Add timeout for better error handling
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Add loading state if you want to show loading indicators
    // You can emit an event here or use a state management solution
    
    return config;
  },
  (error) => {
    toast.error('Request failed. Please try again.');
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    // Return only the data part of the response
    return response.data;
  },
  (error) => {
    // Handle network errors
    if (!error.response) {
      if (error.code === 'ECONNABORTED') {
        toast.error('Request timeout. Please check your connection.');
      } else {
        toast.error('Network error. Please check your connection.');
      }
      return Promise.reject(error);
    }

    // Handle HTTP errors
    const { status, data } = error.response;
    const errorMessage = data?.message || data?.error || 'An error occurred.';

    switch (status) {
      case 400:
        toast.error(errorMessage || 'Bad request. Please check your input.');
        break;
        
      case 401:
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        toast.error('Session expired. Please login again.');
        // Use setTimeout to avoid redirect during render
        setTimeout(() => {
          window.location.href = '/login';
        }, 1500);
        break;
        
      case 403:
        toast.error('You do not have permission to perform this action.');
        break;
        
      case 404:
        toast.error('Resource not found.');
        break;
        
      case 422:
        // Validation errors
        if (data.errors) {
          Object.values(data.errors).forEach(err => {
            toast.error(Array.isArray(err) ? err[0] : err);
          });
        } else {
          toast.error(errorMessage);
        }
        break;
        
      case 429:
        toast.error('Too many requests. Please try again later.');
        break;
        
      case 500:
        toast.error('Server error. Please try again later.');
        break;
        
      default:
        toast.error(errorMessage || 'An unexpected error occurred.');
    }

    return Promise.reject(error);
  }
);

// Farmer APIs
export const farmerAPI = {
  getAll: (params) => api.get('/farmers', { params }),
  getById: (id) => api.get(`/farmers/${id}`),
  create: (data) => api.post('/farmers', data),
  update: (id, data) => api.put(`/farmers/${id}`, data),
  delete: (id) => api.delete(`/farmers/${id}`),
  getCrops: (id, params) => api.get(`/farmers/${id}/crops`, { params }),
  addCrop: (id, data) => api.post(`/farmers/${id}/crops`, data),
  updateCrop: (farmerId, cropId, data) => api.put(`/farmers/${farmerId}/crops/${cropId}`, data),
  deleteCrop: (farmerId, cropId) => api.delete(`/farmers/${farmerId}/crops/${cropId}`),
  getStats: (id) => api.get(`/farmers/${id}/stats`),
  getRatings: (id) => api.get(`/farmers/${id}/ratings`),
};

// Customer APIs
export const customerAPI = {
  getAll: (params) => api.get('/customers', { params }),
  getById: (id) => api.get(`/customers/${id}`),
  create: (data) => api.post('/customers', data),
  update: (id, data) => api.put(`/customers/${id}`, data),
  delete: (id) => api.delete(`/customers/${id}`),
  getOrders: (id, params) => api.get(`/customers/${id}/orders`, { params }),
  getFavorites: (id) => api.get(`/customers/${id}/favorites`),
  addFavorite: (id, farmerId) => api.post(`/customers/${id}/favorites/${farmerId}`),
  removeFavorite: (id, farmerId) => api.delete(`/customers/${id}/favorites/${farmerId}`),
  getStats: (id) => api.get(`/customers/${id}/stats`),
};

// Order APIs
export const orderAPI = {
  getAll: (params) => api.get('/orders', { params }),
  getById: (id) => api.get(`/orders/${id}`),
  create: (data) => api.post('/orders', data),
  update: (id, data) => api.put(`/orders/${id}`, data),
  delete: (id) => api.delete(`/orders/${id}`),
  updateStatus: (id, status) => api.patch(`/orders/${id}/status`, { status }),
  track: (id) => api.get(`/orders/${id}/track`),
  cancel: (id) => api.post(`/orders/${id}/cancel`),
  getInvoice: (id) => api.get(`/orders/${id}/invoice`, { responseType: 'blob' }),
  getStats: (params) => api.get('/orders/stats', { params }),
};

// Warehouse APIs
export const warehouseAPI = {
  getAll: (params) => api.get('/warehouses', { params }),
  getById: (id) => api.get(`/warehouses/${id}`),
  create: (data) => api.post('/warehouses', data),
  update: (id, data) => api.put(`/warehouses/${id}`, data),
  delete: (id) => api.delete(`/warehouses/${id}`),
  getInventory: (id, params) => api.get(`/warehouses/${id}/inventory`, { params }),
  updateInventory: (id, data) => api.patch(`/warehouses/${id}/inventory`, data),
  addInventory: (id, data) => api.post(`/warehouses/${id}/inventory`, data),
  removeInventory: (warehouseId, inventoryId) => api.delete(`/warehouses/${warehouseId}/inventory/${inventoryId}`),
  checkAvailability: (id, productId, quantity) => api.get(`/warehouses/${id}/check/${productId}/${quantity}`),
  getStats: (id) => api.get(`/warehouses/${id}/stats`),
};

// AI APIs
export const aiAPI = {
  predictCrop: (data) => api.post('/ai/predict-crop', data),
  predictDemand: (data) => api.post('/ai/predict-demand', data),
  predictPrice: (data) => api.post('/ai/predict-price', data),
  predictYield: (data) => api.post('/ai/predict-yield', data),
  matchFarmers: (data) => api.post('/ai/match-farmers', data),
  optimizeRoute: (data) => api.post('/ai/optimize-route', data),
  analyzeMarket: (data) => api.post('/ai/analyze-market', data),
  getRecommendations: (userId, type) => api.get(`/ai/recommendations/${userId}`, { params: { type } }),
  getWeatherForecast: (lat, lng) => api.get('/ai/weather-forecast', { params: { lat, lng } }),
  getSoilAnalysis: (data) => api.post('/ai/soil-analysis', data),
  detectDisease: (image) => {
    const formData = new FormData();
    formData.append('image', image);
    return api.post('/ai/detect-disease', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },
};

// Matching Service APIs
export const matchingAPI = {
  findMatches: (data) => api.post('/matching/find', data),
  getRecommendations: (id, params) => api.get(`/matching/recommendations/${id}`, { params }),
  acceptMatch: (id) => api.post(`/matching/accept/${id}`),
  rejectMatch: (id) => api.post(`/matching/reject/${id}`),
  getMatches: (id, params) => api.get(`/matching/matches/${id}`, { params }),
  getMatchHistory: (id) => api.get(`/matching/history/${id}`),
};

// Logistics APIs
export const logisticsAPI = {
  calculateShipping: (data) => api.post('/logistics/calculate', data),
  trackShipment: (id) => api.get(`/logistics/track/${id}`),
  getRoutes: (data) => api.post('/logistics/routes', data),
  schedulePickup: (data) => api.post('/logistics/schedule', data),
  cancelPickup: (id) => api.post(`/logistics/cancel/${id}`),
  getDeliverySlots: (pincode) => api.get('/logistics/delivery-slots', { params: { pincode } }),
  getShippingRates: (data) => api.post('/logistics/shipping-rates', data),
};

// Payment APIs
export const paymentAPI = {
  createPayment: (data) => api.post('/payments/create', data),
  verifyPayment: (id) => api.get(`/payments/verify/${id}`),
  getHistory: (params) => api.get('/payments/history', { params }),
  refund: (id, data) => api.post(`/payments/refund/${id}`, data),
  getMethods: () => api.get('/payments/methods'),
  addMethod: (data) => api.post('/payments/methods', data),
  removeMethod: (id) => api.delete(`/payments/methods/${id}`),
  processRefund: (id) => api.post(`/payments/process-refund/${id}`),
};

// Auth APIs (if not already present)
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  logout: () => api.post('/auth/logout'),
  refreshToken: () => api.post('/auth/refresh'),
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
  resetPassword: (token, password) => api.post('/auth/reset-password', { token, password }),
  verifyEmail: (token) => api.post('/auth/verify-email', { token }),
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (data) => api.put('/auth/profile', data),
  changePassword: (data) => api.post('/auth/change-password', data),
};

// Analytics APIs
export const analyticsAPI = {
  getDashboardStats: (params) => api.get('/analytics/dashboard', { params }),
  getSalesReport: (params) => api.get('/analytics/sales', { params }),
  getUserAnalytics: (params) => api.get('/analytics/users', { params }),
  getProductAnalytics: (params) => api.get('/analytics/products', { params }),
  getRevenueAnalytics: (params) => api.get('/analytics/revenue', { params }),
  exportReport: (type, format, params) => api.get(`/analytics/export/${type}`, { 
    params, 
    responseType: 'blob',
    headers: { 'Accept': format === 'pdf' ? 'application/pdf' : 'text/csv' }
  }),
};

// Notification APIs
export const notificationAPI = {
  getAll: (params) => api.get('/notifications', { params }),
  markAsRead: (id) => api.patch(`/notifications/${id}/read`),
  markAllAsRead: () => api.patch('/notifications/read-all'),
  delete: (id) => api.delete(`/notifications/${id}`),
  getSettings: () => api.get('/notifications/settings'),
  updateSettings: (data) => api.put('/notifications/settings', data),
  subscribe: (data) => api.post('/notifications/subscribe', data),
  unsubscribe: (type) => api.delete(`/notifications/unsubscribe/${type}`),
};

// Utility function to handle file downloads
export const downloadFile = async (url, filename, params = {}) => {
  try {
    const response = await api.get(url, {
      params,
      responseType: 'blob',
    });
    
    const blob = new Blob([response.data]);
    const downloadUrl = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(downloadUrl);
    
    return true;
  } catch (error) {
    toast.error('Failed to download file');
    return false;
  }
};

export default api;
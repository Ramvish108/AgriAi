export const API_ENDPOINTS = {
  // Auth
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  LOGOUT: '/auth/logout',
  REFRESH_TOKEN: '/auth/refresh',
  
  // Farmers
  FARMERS: '/farmers',
  FARMER_DETAIL: (id) => `/farmers/${id}`,
  FARMER_CROPS: (id) => `/farmers/${id}/crops`,
  
  // Customers
  CUSTOMERS: '/customers',
  CUSTOMER_DETAIL: (id) => `/customers/${id}`,
  CUSTOMER_ORDERS: (id) => `/customers/${id}/orders`,
  
  // Orders
  ORDERS: '/orders',
  ORDER_DETAIL: (id) => `/orders/${id}`,
  ORDER_TRACK: (id) => `/orders/${id}/track`,
  
  // Warehouse
  WAREHOUSES: '/warehouses',
  WAREHOUSE_DETAIL: (id) => `/warehouses/${id}`,
  WAREHOUSE_INVENTORY: (id) => `/warehouses/${id}/inventory`,
  
  // AI Services
  AI_PREDICT_CROP: '/ai/predict-crop',
  AI_PREDICT_DEMAND: '/ai/predict-demand',
  AI_PREDICT_PRICE: '/ai/predict-price',
  AI_PREDICT_YIELD: '/ai/predict-yield',
  AI_MATCH_FARMERS: '/ai/match-farmers',
  AI_OPTIMIZE_ROUTE: '/ai/optimize-route',
};

export const ROLES = {
  FARMER: 'farmer',
  CUSTOMER: 'customer',
  ADMIN: 'admin',
};

export const ORDER_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  PROCESSING: 'processing',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
  REFUNDED: 'refunded',
};

export const PAYMENT_STATUS = {
  PENDING: 'pending',
  COMPLETED: 'completed',
  FAILED: 'failed',
  REFUNDED: 'refunded',
};

export const CROP_CATEGORIES = [
  'Grains',
  'Vegetables',
  'Fruits',
  'Pulses',
  'Oilseeds',
  'Spices',
  'Organic',
  'Others'
];

export const QUALITY_GRADES = [
  'Premium',
  'Grade A',
  'Grade B',
  'Grade C',
  'Organic',
];

export const URGENCY_LEVELS = {
  HIGH: 'high',
  MEDIUM: 'medium',
  LOW: 'low',
};

export const CHART_COLORS = [
  '#22c55e',
  '#3b82f6',
  '#eab308',
  '#ef4444',
  '#8b5cf6',
  '#ec4899',
  '#14b8a6',
  '#f97316',
];

export const DEFAULT_PAGINATION = {
  page: 1,
  limit: 10,
};

export const DATE_FORMATS = {
  DISPLAY: 'DD MMM YYYY',
  API: 'YYYY-MM-DD',
  DATETIME: 'DD MMM YYYY, hh:mm A',
};

export const CURRENCY = {
  SYMBOL: '₹',
  CODE: 'INR',
};

export const WEATHER_CONDITIONS = {
  SUNNY: 'Sunny',
  CLOUDY: 'Cloudy',
  RAINY: 'Rainy',
  STORMY: 'Stormy',
  WINDY: 'Windy',
};

export const NOTIFICATION_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  WARNING: 'warning',
  INFO: 'info',
};

export const STORAGE_KEYS = {
  TOKEN: 'token',
  USER: 'user',
  THEME: 'theme',
  LANGUAGE: 'language',
};

export const ANIMATION_VARIANTS = {
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  },
  slideUp: {
    initial: { y: 50, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    exit: { y: -50, opacity: 0 },
  },
  slideDown: {
    initial: { y: -50, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    exit: { y: 50, opacity: 0 },
  },
  scale: {
    initial: { scale: 0.9, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    exit: { scale: 0.9, opacity: 0 },
  },
};
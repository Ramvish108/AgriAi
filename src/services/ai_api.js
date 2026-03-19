import axios from 'axios';
import toast from 'react-hot-toast';

const AI_API_URL = process.env.REACT_APP_AI_API_URL || 'http://localhost:8001';

const aiApi = axios.create({
  baseURL: AI_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Model endpoints
export const cropRecommendation = {
  predict: async (data) => {
    try {
      const response = await aiApi.post('/predict/crop', data);
      return response.data;
    } catch (error) {
      toast.error('Failed to get crop recommendation');
      throw error;
    }
  },
  
  getFeatures: async () => {
    try {
      const response = await aiApi.get('/features/crop');
      return response.data;
    } catch (error) {
      toast.error('Failed to load model features');
      throw error;
    }
  }
};

export const demandForecast = {
  predict: async (data) => {
    try {
      const response = await aiApi.post('/predict/demand', data);
      return response.data;
    } catch (error) {
      toast.error('Failed to forecast demand');
      throw error;
    }
  },
  
  getHistorical: async (params) => {
    try {
      const response = await aiApi.get('/historical/demand', { params });
      return response.data;
    } catch (error) {
      toast.error('Failed to load historical data');
      throw error;
    }
  }
};

export const pricePrediction = {
  predict: async (data) => {
    try {
      const response = await aiApi.post('/predict/price', data);
      return response.data;
    } catch (error) {
      toast.error('Failed to predict price');
      throw error;
    }
  },
  
  getTrends: async (crop, region) => {
    try {
      const response = await aiApi.get('/trends/price', { params: { crop, region } });
      return response.data;
    } catch (error) {
      toast.error('Failed to load price trends');
      throw error;
    }
  }
};

export const yieldPrediction = {
  predict: async (data) => {
    try {
      const response = await aiApi.post('/predict/yield', data);
      return response.data;
    } catch (error) {
      toast.error('Failed to predict yield');
      throw error;
    }
  },
  
  analyze: async (farmId) => {
    try {
      const response = await aiApi.get(`/analyze/yield/${farmId}`);
      return response.data;
    } catch (error) {
      toast.error('Failed to analyze yield');
      throw error;
    }
  }
};

// Batch predictions
export const batchAI = {
  predictAll: async (data) => {
    try {
      const [crop, demand, price, yield_] = await Promise.all([
        cropRecommendation.predict(data.crop),
        demandForecast.predict(data.demand),
        pricePrediction.predict(data.price),
        yieldPrediction.predict(data.yield)
      ]);
      
      return {
        crop,
        demand,
        price,
        yield: yield_
      };
    } catch (error) {
      toast.error('Failed to get batch predictions');
      throw error;
    }
  }
};

export default aiApi;
import axios from 'axios';

// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
    baseURL: API_BASE_URL,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Response interceptor for error handling
api.interceptors.response.use(
    (response) => response.data,
    (error) => {
        const message = error.response?.data?.message || error.message || 'An error occurred';
        console.error('API Error:', message);
        return Promise.reject(new Error(message));
    }
);

// News API
export const newsApi = {
    // Get all news with filters
    getAll: async (params = {}) => {
        const response = await api.get('/news', { params });
        return response;
    },

    // Get single news by ID
    getById: async (id) => {
        const response = await api.get(`/news/${id}`);
        return response.data;
    },

    // Get featured news
    getFeatured: async () => {
        const response = await api.get('/news/featured');
        return response.data;
    },

    // Get trending news
    getTrending: async (limit = 5) => {
        const response = await api.get('/news/trending', { params: { limit } });
        return response.data;
    },

    // Get related news
    getRelated: async (id, limit = 3) => {
        const response = await api.get(`/news/${id}/related`, { params: { limit } });
        return response.data;
    }
};

// Categories API
export const categoriesApi = {
    getAll: async () => {
        const response = await api.get('/categories');
        return response.data;
    },

    getBySlug: async (slug) => {
        const response = await api.get(`/categories/${slug}`);
        return response.data;
    }
};

// Breaking News API
export const breakingApi = {
    getAll: async () => {
        const response = await api.get('/breaking');
        return response.data;
    }
};

// Market Data API
export const marketApi = {
    getAll: async () => {
        const response = await api.get('/market');
        return response.data;
    },

    getBySymbol: async (symbol) => {
        const response = await api.get(`/market/${symbol}`);
        return response.data;
    }
};

// Health check
export const checkHealth = async () => {
    const response = await api.get('/health');
    return response;
};

export default api;

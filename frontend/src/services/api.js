import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';
const FLASK_API_URL = process.env.REACT_APP_FLASK_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor for JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

/**
 * API Service for AI Ethics & Bias Detection
 */
const ApiService = {
  // Health & Status
  health: () => api.get('/health'),

  // Upload & Analysis
  uploadDataset: (file, sensitiveAttribute) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('sensitive_attribute', sensitiveAttribute);
    return api.post('/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  // Analysis History
  getAnalyses: () => api.get('/analyses'),
  getAnalysis: (id) => api.get(`/analyses/${id}`),
  deleteAnalysis: (id) => api.delete(`/analyses/${id}`),

  // Model Training
  trainModel: (payload) => api.post('/train-model', payload),
  getTrainingStatus: (jobId) => api.get(`/train-model/status/${jobId}`),

  // Bias Detection
  detectBias: (payload) => api.post('/detect-bias', payload),
  getBiasMetrics: (analysisId) => api.get(`/bias-metrics/${analysisId}`),

  // Ethics Evaluation
  evaluateEthics: (payload) => api.post('/evaluate-ethics', payload),
  getEthicsReport: (analysisId) => api.get(`/ethics-report/${analysisId}`),

  // Bias Mitigation
  mitigateBias: (payload) => api.post('/mitigate-bias', payload),
  getMitigationSuggestions: (analysisId) => api.get(`/mitigation-suggestions/${analysisId}`),

  // Report Generation
  generateReport: (payload) => api.post('/generate-report', payload, {
    responseType: 'blob',
  }),

  // Feature Importance (SHAP)
  getFeatureImportance: (analysisId) => api.get(`/feature-importance/${analysisId}`),
  getSHAPValues: (analysisId, sampleId) => api.get(`/shap-values/${analysisId}/${sampleId}`),

  // Authentication (Optional)
  login: (credentials) => api.post('/auth/login', credentials),
  signup: (userData) => api.post('/auth/signup', userData),
  logout: () => {
    localStorage.removeItem('authToken');
    return Promise.resolve();
  },
  getCurrentUser: () => api.get('/auth/me'),

  // Settings & Preferences
  updateSettings: (settings) => api.put('/settings', settings),
  getSettings: () => api.get('/settings'),

  // Export & Download
  exportAnalysis: (analysisId, format = 'json') => 
    api.get(`/export/${analysisId}?format=${format}`, { responseType: 'blob' }),

  downloadDataset: (analysisId) => 
    api.get(`/download/dataset/${analysisId}`, { responseType: 'blob' }),

  downloadModel: (analysisId) => 
    api.get(`/download/model/${analysisId}`, { responseType: 'blob' }),

  downloadReport: (analysisId) => 
    api.get(`/download/report/${analysisId}`, { responseType: 'blob' }),

  // Legacy Flask API support
  flaskApi: {
    preprocess: (config) => axios.post(`${FLASK_API_URL}/preprocess`, config),
    train: (config) => axios.post(`${FLASK_API_URL}/train`, config),
    detect: (data) => axios.post(`${FLASK_API_URL}/detect-bias`, data),
    mitigate: (config) => axios.post(`${FLASK_API_URL}/mitigate-bias`, config),
  }
};

export default ApiService;

import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Base API Configuration
 * Axios instance with default settings and interceptors
 */

// Base URL - Change this to your actual backend URL
const API_BASE_URL = 'http://your-api-url.com/api';

// Create Axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000, // 30 seconds timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Request Interceptor
 * Adds JWT token to all requests
 */
api.interceptors.request.use(
  async (config) => {
    try {
      const token = await AsyncStorage.getItem('userToken');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (error) {
      console.log('Error adding token to request:', error);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/**
 * Response Interceptor
 * Handle global errors and token refresh
 */
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Handle 401 (Unauthorized) errors
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        // Attempt to refresh token (implement based on your backend)
        // const refreshToken = await AsyncStorage.getItem('refreshToken');
        // const response = await refreshTokenAPI(refreshToken);
        // await AsyncStorage.setItem('userToken', response.token);
        // originalRequest.headers.Authorization = `Bearer ${response.token}`;
        // return api(originalRequest);
      } catch (refreshError) {
        // Refresh failed, clear tokens and logout
        await AsyncStorage.removeItem('userToken');
        await AsyncStorage.removeItem('userData');
        // Trigger logout event
      }
    }

    return Promise.reject(error);
  }
);

export default api;

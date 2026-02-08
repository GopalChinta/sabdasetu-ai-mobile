import api from './api';
import { handleApiError } from '../utils/errorHandler';

/**
 * Authentication Service
 * Handles login, registration, and token management
 */

export const authService = {
  /**
   * Login user with email or phone
   */
  login: async (credentials) => {
    try {
      const response = await api.post('/auth/login', credentials);
      return {
        token: response.data.token,
        user: response.data.user,
      };
    } catch (error) {
      throw new Error(handleApiError(error, 'Login'));
    }
  },

  /**
   * Register new user
   */
  register: async (userData) => {
    try {
      const response = await api.post('/auth/register', userData);
      return {
        token: response.data.token,
        user: response.data.user,
      };
    } catch (error) {
      throw new Error(handleApiError(error, 'Register'));
    }
  },

  /**
   * Verify email address
   */
  verifyEmail: async (email, code) => {
    try {
      const response = await api.post('/auth/verify-email', {
        email,
        code,
      });
      return response.data;
    } catch (error) {
      throw new Error(handleApiError(error, 'Email Verification'));
    }
  },

  /**
   * Request password reset
   */
  requestPasswordReset: async (email) => {
    try {
      const response = await api.post('/auth/forgot-password', { email });
      return response.data;
    } catch (error) {
      throw new Error(handleApiError(error, 'Password Reset Request'));
    }
  },

  /**
   * Reset password with token
   */
  resetPassword: async (token, newPassword) => {
    try {
      const response = await api.post('/auth/reset-password', {
        token,
        newPassword,
      });
      return response.data;
    } catch (error) {
      throw new Error(handleApiError(error, 'Password Reset'));
    }
  },

  /**
   * Change password (authenticated user)
   */
  changePassword: async (oldPassword, newPassword) => {
    try {
      const response = await api.post('/auth/change-password', {
        oldPassword,
        newPassword,
      });
      return response.data;
    } catch (error) {
      throw new Error(handleApiError(error, 'Change Password'));
    }
  },

  /**
   * Update user profile
   */
  updateProfile: async (userData) => {
    try {
      const response = await api.put('/auth/profile', userData);
      return response.data;
    } catch (error) {
      throw new Error(handleApiError(error, 'Update Profile'));
    }
  },

  /**
   * Get current user profile
   */
  getProfile: async () => {
    try {
      const response = await api.get('/auth/profile');
      return response.data;
    } catch (error) {
      throw new Error(handleApiError(error, 'Get Profile'));
    }
  },
};

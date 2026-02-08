import api from './api';
import { handleApiError } from '../utils/errorHandler';

/**
 * Translation Service
 * Handles text translation between languages
 */

export const translationService = {
  /**
   * Translate text to target language
   */
  translateText: async (text, targetLanguage, sourceLanguage = 'auto') => {
    try {
      const response = await api.post('/translation/translate', {
        text,
        sourceLanguage,
        targetLanguage,
      });

      return {
        translatedText: response.data.translatedText,
        sourceLanguage: response.data.sourceLanguage,
        targetLanguage: response.data.targetLanguage,
        confidence: response.data.confidence,
      };
    } catch (error) {
      throw new Error(handleApiError(error, 'Translate Text'));
    }
  },

  /**
   * Detect language of text
   */
  detectLanguage: async (text) => {
    try {
      const response = await api.post('/translation/detect', { text });

      return {
        language: response.data.language,
        confidence: response.data.confidence,
      };
    } catch (error) {
      throw new Error(handleApiError(error, 'Detect Language'));
    }
  },

  /**
   * Get supported languages
   */
  getSupportedLanguages: async () => {
    try {
      const response = await api.get('/translation/languages');
      return response.data.languages;
    } catch (error) {
      throw new Error(handleApiError(error, 'Get Languages'));
    }
  },

  /**
   * Get translation history
   */
  getHistory: async () => {
    try {
      const response = await api.get('/translation/history');
      return response.data;
    } catch (error) {
      throw new Error(handleApiError(error, 'Get Translation History'));
    }
  },

  /**
   * Delete translation
   */
  deleteTranslation: async (id) => {
    try {
      await api.delete(`/translation/${id}`);
      return true;
    } catch (error) {
      throw new Error(handleApiError(error, 'Delete Translation'));
    }
  },
};

import api from './api';
import { handleApiError } from '../utils/errorHandler';

/**
 * Text-to-Speech Service
 * Handles text-to-speech conversion
 */

export const ttsService = {
  /**
   * Generate speech from text
   */
  generateSpeech: async (options) => {
    try {
      const { text, language = 'en', voice = 'default', speed = 1 } = options;

      const response = await api.post(
        '/tts/generate',
        {
          text,
          language,
          voice,
          speed,
        },
        {
          responseType: 'blob',
        }
      );

      // Convert blob to URI
      const audioUri = response.data; // Handle based on your backend response

      return {
        audioUri,
        duration: response.data.duration,
        language,
      };
    } catch (error) {
      throw new Error(handleApiError(error, 'Generate Speech'));
    }
  },

  /**
   * Get available voices for a language
   */
  getVoices: async (language = 'en') => {
    try {
      const response = await api.get(`/tts/voices?language=${language}`);
      return response.data.voices;
    } catch (error) {
      throw new Error(handleApiError(error, 'Get Voices'));
    }
  },

  /**
   * Get supported languages for TTS
   */
  getSupportedLanguages: async () => {
    try {
      const response = await api.get('/tts/languages');
      return response.data.languages;
    } catch (error) {
      throw new Error(handleApiError(error, 'Get TTS Languages'));
    }
  },

  /**
   * Get TTS generation history
   */
  getHistory: async () => {
    try {
      const response = await api.get('/tts/history');
      return response.data;
    } catch (error) {
      throw new Error(handleApiError(error, 'Get TTS History'));
    }
  },

  /**
   * Delete TTS generation
   */
  deleteGeneration: async (id) => {
    try {
      await api.delete(`/tts/${id}`);
      return true;
    } catch (error) {
      throw new Error(handleApiError(error, 'Delete Generation'));
    }
  },

  /**
   * Download generated speech
   */
  downloadSpeech: async (id) => {
    try {
      const response = await api.get(`/tts/download/${id}`, {
        responseType: 'blob',
      });
      return response.data;
    } catch (error) {
      throw new Error(handleApiError(error, 'Download Speech'));
    }
  },
};

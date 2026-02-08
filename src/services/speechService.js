import api from './api';
import { handleApiError } from '../utils/errorHandler';

/**
 * Speech Service
 * Handles speech-to-text conversion and audio file uploads
 */

export const speechService = {
  /**
   * Convert speech to text from audio file
   */
  convertSpeechToText: async (audioPath) => {
    try {
      const formData = new FormData();
      formData.append('audio', {
        uri: audioPath,
        type: 'audio/wav',
        name: 'recording.wav',
      });

      const response = await api.post(
        '/speech/convert-to-text',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      return {
        text: response.data.text,
        confidence: response.data.confidence,
      };
    } catch (error) {
      throw new Error(handleApiError(error, 'Speech to Text'));
    }
  },

  /**
   * Upload audio file and transcribe
   */
  uploadAudioFile: async (fileUri, onUploadProgress) => {
    try {
      const formData = new FormData();
      formData.append('audio', {
        uri: fileUri,
        type: 'audio/mpeg',
        name: 'upload.mp3',
      });

      const response = await api.post(
        '/speech/upload',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
          onUploadProgress: (progressEvent) => {
            if (onUploadProgress) {
              onUploadProgress(progressEvent);
            }
          },
        }
      );

      return {
        text: response.data.text,
        duration: response.data.duration,
        language: response.data.language,
      };
    } catch (error) {
      throw new Error(handleApiError(error, 'Audio Upload'));
    }
  },

  /**
   * Get transcription history
   */
  getHistory: async () => {
    try {
      const response = await api.get('/speech/history');
      return response.data;
    } catch (error) {
      throw new Error(handleApiError(error, 'Get History'));
    }
  },

  /**
   * Delete transcription
   */
  deleteTranscription: async (id) => {
    try {
      await api.delete(`/speech/transcription/${id}`);
      return true;
    } catch (error) {
      throw new Error(handleApiError(error, 'Delete Transcription'));
    }
  },
};

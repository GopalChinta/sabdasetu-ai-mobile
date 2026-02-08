/**
 * Error Handling Utilities
 * Common error handling functions
 */

/**
 * Parse error message from different error types
 */
export const getErrorMessage = (error) => {
  if (!error) return 'An unknown error occurred';

  // Axios error
  if (error.response) {
    return error.response.data?.message || error.response.statusText || 'Server error';
  }

  // Network error
  if (error.request) {
    return 'Network error. Please check your connection';
  }

  // Error message string
  if (typeof error === 'string') {
    return error;
  }

  // Error object with message
  if (error.message) {
    return error.message;
  }

  return 'An unknown error occurred';
};

/**
 * Log error to console (development only)
 */
export const logError = (errorName, error) => {
  if (__DEV__) {
    console.error(`[${errorName}]`, error);
  }
};

/**
 * Handle API errors gracefully
 */
export const handleApiError = (error, context = '') => {
  const message = getErrorMessage(error);
  logError(`API Error (${context})`, error);
  return message;
};

/**
 * Validate error is expected type
 */
export const isNetworkError = (error) => {
  if (!error) return false;
  return !error.response && error.request;
};

export const isServerError = (error) => {
  if (!error) return false;
  return error.response && error.response.status >= 500;
};

export const isClientError = (error) => {
  if (!error) return false;
  return error.response && error.response.status >= 400 && error.response.status < 500;
};

export const isUnauthorized = (error) => {
  if (!error) return false;
  return error.response && error.response.status === 401;
};

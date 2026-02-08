/**
 * Dark Theme Configuration
 * Inspired by Instagram dark mode with purple/pink gradients
 */

export const theme = {
  colors: {
    background: '#000000', // Pure black background
    card: '#121212', // Dark gray for cards
    text: '#FFFFFF', // White text
    textSecondary: '#B0B0B0', // Light gray for secondary text
    accent: '#8A2BE2', // Purple/Violet accent
    accentLight: '#DA70D6', // Pink accent
    error: '#FF4444',
    success: '#4CAF50',
    warning: '#FFA726',
  },
  spacing: {
    small: 8,
    medium: 12,
    large: 16,
    xlarge: 24,
  },
  borderRadius: {
    small: 8,
    medium: 12,
    large: 16,
  },
  typography: {
    regular: 400,
    medium: 500,
    bold: 700,
  },
  shadow: {
    small: {
      elevation: 2,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.2,
      shadowRadius: 2,
    },
    medium: {
      elevation: 4,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.25,
      shadowRadius: 4,
    },
    large: {
      elevation: 8,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
    },
  },
};

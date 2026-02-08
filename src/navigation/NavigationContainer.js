import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AuthNavigator from './AuthNavigator';
import AppNavigator from './AppNavigator';
import { theme } from '../theme/theme';

/**
 * Main Navigation Container
 * Routes to Auth or App navigator based on user token
 * Implements protected routing
 */
const NavigationContainerComponent = ({ userToken, setUserToken }) => {
  const navigationTheme = {
    dark: true,
    colors: {
      primary: theme.colors.accent,
      background: theme.colors.background,
      card: theme.colors.card,
      text: theme.colors.text,
      border: 'rgba(255, 255, 255, 0.1)',
      notification: '#FF4444',
    },
  };

  return (
    <NavigationContainer theme={navigationTheme}>
      {/* Conditional rendering based on authentication state */}
      {userToken ? (
        <AppNavigator setUserToken={setUserToken} />
      ) : (
        <AuthNavigator setUserToken={setUserToken} />
      )}
    </NavigationContainer>
  );
};

export default NavigationContainerComponent;

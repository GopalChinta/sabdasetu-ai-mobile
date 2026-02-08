import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import NavigationContainer from './src/navigation/NavigationContainer';
import { ThemeProvider } from './src/theme/ThemeProvider';
import { theme } from './src/theme/theme';

/**
 * Main App Component
 * Handles authentication state and navigation flow
 */
const App = () => {
  const [userToken, setUserToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  /**
   * Bootstrap async data on app start
   * Check if user has valid JWT token in storage
   */
  useEffect(() => {
    const bootstrapAsync = async () => {
      try {
        const token = await AsyncStorage.getItem('userToken');
        if (token) {
          setUserToken(token);
        }
      } catch (e) {
        console.log('Failed to restore token', e);
      } finally {
        setIsLoading(false);
      }
    };

    bootstrapAsync();
  }, []);

  if (isLoading) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: theme.colors.background,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <ActivityIndicator size="large" color={theme.colors.accent} />
      </View>
    );
  }

  return (
    <ThemeProvider>
      <NavigationContainer userToken={userToken} setUserToken={setUserToken} />
    </ThemeProvider>
  );
};

export default App;

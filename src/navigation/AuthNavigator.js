import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import { theme } from '../theme/theme';

const Stack = createNativeStackNavigator();

/**
 * Authentication Navigator
 * Handles login and registration flow
 * Users cannot access main app until authenticated
 */
const AuthNavigator = ({ setUserToken }) => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: theme.colors.background },
        animationEnabled: true,
      }}
    >
      <Stack.Screen
        name="Login"
        options={{
          title: 'Login',
        }}
      >
        {(props) => <LoginScreen {...props} setUserToken={setUserToken} />}
      </Stack.Screen>

      <Stack.Screen
        name="Register"
        options={{
          title: 'Register',
          headerShown: true,
          headerStyle: {
            backgroundColor: theme.colors.background,
          },
          headerTintColor: theme.colors.text,
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        {(props) => <RegisterScreen {...props} setUserToken={setUserToken} />}
      </Stack.Screen>
    </Stack.Navigator>
  );
};

export default AuthNavigator;

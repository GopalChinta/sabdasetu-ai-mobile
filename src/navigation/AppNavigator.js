import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen';
import SpeechToTextScreen from '../screens/SpeechToTextScreen';
import AudioUploadScreen from '../screens/AudioUploadScreen';
import TextToSpeechScreen from '../screens/TextToSpeechScreen';
import ProfileScreen from '../screens/ProfileScreen';
import { theme } from '../theme/theme';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

/**
 * Home Stack Navigator
 * Contains home screen and related screens
 */
const HomeStackNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.colors.background,
        },
        headerTintColor: theme.colors.text,
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen
        name="HomeMain"
        component={HomeScreen}
        options={{
          title: 'Unam AI',
          headerTitleAlign: 'center',
        }}
      />
      <Stack.Screen
        name="SpeechToText"
        component={SpeechToTextScreen}
        options={{
          title: 'Speech to Text',
        }}
      />
      <Stack.Screen
        name="AudioUpload"
        component={AudioUploadScreen}
        options={{
          title: 'Upload Audio',
        }}
      />
      <Stack.Screen
        name="TextToSpeech"
        component={TextToSpeechScreen}
        options={{
          title: 'Text to Speech',
        }}
      />
    </Stack.Navigator>
  );
};

/**
 * Profile Stack Navigator
 * Contains profile and settings screens
 */
const ProfileStackNavigator = ({ setUserToken }) => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.colors.background,
        },
        headerTintColor: theme.colors.text,
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen
        name="ProfileMain"
        options={{
          title: 'Profile',
          headerTitleAlign: 'center',
        }}
      >
        {(props) => <ProfileScreen {...props} setUserToken={setUserToken} />}
      </Stack.Screen>
    </Stack.Navigator>
  );
};

/**
 * App Navigator (Bottom Tab Navigator)
 * Main navigation after user is authenticated
 * Protected routing - users cannot access without valid token
 */
const AppNavigator = ({ setUserToken }) => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme.colors.card,
          borderTopColor: 'rgba(255, 255, 255, 0.1)',
          borderTopWidth: 1,
        },
        tabBarActiveTintColor: theme.colors.accent,
        tabBarInactiveTintColor: theme.colors.textSecondary,
        tabBarLabelStyle: {
          fontSize: 12,
          marginTop: -4,
        },
        tabBarIconStyle: {
          marginTop: 4,
        },
      }}
    >
      {/* Home Tab */}
      <Tab.Screen
        name="HomeTab"
        component={HomeStackNavigator}
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>🏠</Text>,
        }}
      />

      {/* Profile Tab */}
      <Tab.Screen
        name="ProfileTab"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>👤</Text>,
        }}
      >
        {() => <ProfileStackNavigator setUserToken={setUserToken} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
};

import { Text } from 'react-native';

export default AppNavigator;

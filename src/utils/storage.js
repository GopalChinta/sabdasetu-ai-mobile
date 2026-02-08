/**
 * AsyncStorage Utilities
 * Helper functions for secure token and data storage
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

const TOKEN_KEY = 'userToken';
const USER_DATA_KEY = 'userData';

/**
 * Store JWT token securely
 */
export const storeToken = async (token) => {
  try {
    await AsyncStorage.setItem(TOKEN_KEY, token);
  } catch (error) {
    console.log('Error storing token:', error);
    throw error;
  }
};

/**
 * Retrieve JWT token from storage
 */
export const getToken = async () => {
  try {
    const token = await AsyncStorage.getItem(TOKEN_KEY);
    return token;
  } catch (error) {
    console.log('Error retrieving token:', error);
    return null;
  }
};

/**
 * Remove JWT token from storage
 */
export const removeToken = async () => {
  try {
    await AsyncStorage.removeItem(TOKEN_KEY);
  } catch (error) {
    console.log('Error removing token:', error);
    throw error;
  }
};

/**
 * Store user data
 */
export const storeUserData = async (userData) => {
  try {
    await AsyncStorage.setItem(USER_DATA_KEY, JSON.stringify(userData));
  } catch (error) {
    console.log('Error storing user data:', error);
    throw error;
  }
};

/**
 * Retrieve user data from storage
 */
export const getUserData = async () => {
  try {
    const data = await AsyncStorage.getItem(USER_DATA_KEY);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.log('Error retrieving user data:', error);
    return null;
  }
};

/**
 * Remove user data from storage
 */
export const removeUserData = async () => {
  try {
    await AsyncStorage.removeItem(USER_DATA_KEY);
  } catch (error) {
    console.log('Error removing user data:', error);
    throw error;
  }
};

/**
 * Clear all app data (logout)
 */
export const clearAllData = async () => {
  try {
    await AsyncStorage.multiRemove([TOKEN_KEY, USER_DATA_KEY]);
  } catch (error) {
    console.log('Error clearing data:', error);
    throw error;
  }
};

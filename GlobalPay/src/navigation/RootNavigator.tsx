import React, { useCallback, useEffect, useState, useRef } from 'react';
import { NavigationContainer, NavigationState } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';
import { AuthNavigator } from './AuthNavigator';
import { MainNavigator } from './MainNavigator';
import { useAuth } from '../context/AuthContext';
import { Platform, ActivityIndicator, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const NAV_STATE_KEY = '@fluxpay_nav_state';
const Stack = createNativeStackNavigator<RootStackParamList>();

// Web-safe storage helper
const navStorage = {
  getItem: async (key: string): Promise<string | null> => {
    if (Platform.OS === 'web') {
      return localStorage.getItem(key);
    }
    return AsyncStorage.getItem(key);
  },
  setItem: async (key: string, value: string): Promise<void> => {
    if (Platform.OS === 'web') {
      localStorage.setItem(key, value);
      return;
    }
    return AsyncStorage.setItem(key, value);
  },
};

export const RootNavigator = () => {
  const { user, isLoading } = useAuth();
  const [isNavReady, setIsNavReady] = useState(false);
  const [initialState, setInitialState] = useState<NavigationState | undefined>();

  // Restore navigation state on mount
  useEffect(() => {
    const restoreState = async () => {
      try {
        const savedState = await navStorage.getItem(NAV_STATE_KEY);
        if (savedState) {
          setInitialState(JSON.parse(savedState));
        }
      } catch (e) {
        // Ignore errors
      } finally {
        setIsNavReady(true);
      }
    };
    restoreState();
  }, []);

  // Save navigation state on change
  const onStateChange = useCallback((state: NavigationState | undefined) => {
    if (state) {
      navStorage.setItem(NAV_STATE_KEY, JSON.stringify(state));
    }
  }, []);

  if (isLoading || !isNavReady) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' }}>
        <ActivityIndicator size="large" color="#4F46E5" />
      </View>
    );
  }

  const isAuthenticated = !!user;

  return (
    <NavigationContainer
      initialState={isAuthenticated ? initialState : undefined}
      onStateChange={onStateChange}
    >
      <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
        {isAuthenticated ? (
          <Stack.Screen name="Main" component={MainNavigator} />
        ) : (
          <Stack.Screen name="Auth" component={AuthNavigator} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

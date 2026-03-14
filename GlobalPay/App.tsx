import React, { Component } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { RootNavigator } from './src/navigation/RootNavigator';
import { View, StyleSheet, Platform, Text, TouchableOpacity } from 'react-native';
import { AuthProvider } from './src/context/AuthContext';

class ErrorBoundary extends Component<{ children: React.ReactNode }, { hasError: boolean, error: Error | null }> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }
  render() {
    if (this.state.hasError) {
      return (
        <View style={{ flex: 1, padding: 40, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
          <Text style={{ fontSize: 20, fontWeight: 'bold', color: 'red', marginBottom: 10 }}>Something went wrong</Text>
          <Text style={{ color: '#666', textAlign: 'center' }}>{this.state.error?.message}</Text>
          <TouchableOpacity 
            onPress={() => window.location.reload()} 
            style={{ marginTop: 20, padding: 15, backgroundColor: '#4F46E5', borderRadius: 10 }}
          >
            <Text style={{ color: '#fff' }}>Reload App</Text>
          </TouchableOpacity>
        </View>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const isWeb = Platform.OS === 'web';

  return (
    <SafeAreaProvider>
      <ErrorBoundary>
        <AuthProvider>
          <View style={styles.outerContainer}>
            <View style={isWeb ? styles.webWrapper : styles.container}>
              <StatusBar style="auto" />
              <RootNavigator />
            </View>
          </View>
        </AuthProvider>
      </ErrorBoundary>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    backgroundColor: Platform.OS === 'web' ? '#F0F2F5' : 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    flex: 1,
    width: '100%',
  },
  webWrapper: {
    flex: 1,
    width: '100%',
    maxWidth: 420,
    maxHeight: 900,
    backgroundColor: '#fff',
    // Realistic phone shadow/border for web
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 5,
    overflow: 'hidden',
    // Center it on larger screens
    marginVertical: Platform.OS === 'web' ? 20 : 0,
    borderRadius: Platform.OS === 'web' ? 30 : 0,
    borderWidth: Platform.OS === 'web' ? 10 : 0,
    borderColor: '#222',
  },
});

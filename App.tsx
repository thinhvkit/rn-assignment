/**
 * Secure TODO Application
 * A React Native app with biometric authentication and encrypted storage
 *
 * Features:
 * - Biometric authentication using expo-local-authentication
 * - Secure TODO list with add, edit, delete, and toggle functionality
 * - Clean state management using React Context API
 * - Persistent storage with AsyncStorage
 */

import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from './src/context/AuthContext';
import { TodoProvider } from './src/context/TodoContext';
import { AuthGuard } from './src/components/AuthGuard';
import { TodoList } from './src/components/TodoList';

/**
 * Main App component that sets up the provider hierarchy and authentication flow
 */
function App(): React.JSX.Element {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <TodoProvider>
          <AuthGuard>
            <TodoList />
          </AuthGuard>
        </TodoProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}

export default App;

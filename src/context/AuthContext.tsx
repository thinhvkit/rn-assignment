/**
 * AuthContext - Handles biometric authentication using expo-local-authentication
 * Provides authentication state and methods to authenticate users
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import * as LocalAuthentication from 'expo-local-authentication';
import { Alert } from 'react-native';
import { AuthContextType } from '../types';
import { openSecuritySettings } from '../native/SecuritySettings';

// Create context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

/**
 * AuthProvider component that handles authentication state and biometric authentication
 */
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  // Check if biometric authentication is available on app start
  useEffect(() => {
    checkBiometricAvailability();
  }, []);

  /**
   * Check if biometric authentication is available on the device
   */
  const checkBiometricAvailability = async (): Promise<void> => {
    try {
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      const isEnrolled = await LocalAuthentication.isEnrolledAsync();

      if (!hasHardware) {
        Alert.alert(
          'Biometric Authentication Unavailable',
          'This device does not support biometric authentication.',
          [{ text: 'OK' }]
        );
      } else if (!isEnrolled) {
        Alert.alert(
          'No Biometric Records',
          'Please set up biometric authentication in your device settings.',
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Open Settings', onPress: () => openSecuritySettings() }
          ]
        );
      }
    } catch (error) {
      console.error('Error checking biometric availability:', error);
    }
  };

  /**
   * Authenticate user using biometric authentication
   * @returns Promise<boolean> - true if authentication successful, false otherwise
   */
  const authenticate = async (): Promise<boolean> => {
    try {
      // Check if biometric authentication is available
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      const isEnrolled = await LocalAuthentication.isEnrolledAsync();

      if (!hasHardware) {
        Alert.alert(
          'Authentication Unavailable',
          'This device does not support biometric authentication.',
          [{ text: 'OK' }]
        );
        return false;
      }

      if (!isEnrolled) {
        Alert.alert(
          'Authentication Not Set Up',
          'Please set up biometric authentication in your device settings to continue.',
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Open Settings', onPress: () => openSecuritySettings() }
          ]
        );
        return false;
      }

      // Get available authentication types (for future use)
      await LocalAuthentication.supportedAuthenticationTypesAsync();

      // Prepare authentication options
      const authOptions: LocalAuthentication.LocalAuthenticationOptions = {
        promptMessage: 'Authenticate to access your TODO list',
        fallbackLabel: 'Use device passcode',
        cancelLabel: 'Cancel',
        disableDeviceFallback: false,
      };

      // Perform authentication
      const result = await LocalAuthentication.authenticateAsync(authOptions);

      if (result.success) {
        setIsAuthenticated(true);
        return true;
      } else {
        // Handle authentication failure
        if (result.error === 'user_cancel' || result.error === 'app_cancel') {
          // User cancelled authentication
          console.log('Authentication cancelled by user');
        } else if (result.error === 'system_cancel') {
          // System cancelled authentication (e.g., another app came to foreground)
          console.log('Authentication cancelled by system');
        } else if (result.error === 'lockout') {
          // Device is locked out from biometric authentication
          Alert.alert(
            'Authentication Locked',
            'Too many failed attempts. Please try again later or use your device passcode.',
            [{ text: 'OK' }]
          );
        } else if (result.error === 'not_available') {
          // Biometric authentication is not available
          Alert.alert(
            'Authentication Not Available',
            'Biometric authentication is not available. Please use your device passcode.',
            [{ text: 'OK' }]
          );
        } else {
          // Other authentication errors
          Alert.alert(
            'Authentication Failed',
            'Failed to authenticate. Please try again.',
            [{ text: 'OK' }]
          );
        }
        return false;
      }
    } catch (error) {
      console.error('Authentication error:', error);
      Alert.alert(
        'Authentication Error',
        'An error occurred during authentication. Please try again.',
        [{ text: 'OK' }]
      );
      return false;
    }
  };

  /**
   * Logout user and clear authentication state
   */
  const logout = (): void => {
    setIsAuthenticated(false);
  };

  const value: AuthContextType = {
    isAuthenticated,
    authenticate,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

/**
 * Custom hook to use the AuthContext
 */
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

import { NativeModules, Platform } from 'react-native';

const { SecuritySettings } = NativeModules;

export const openSecuritySettings = (): void => {
  if (Platform.OS === 'android' && SecuritySettings) {
    SecuritySettings.openSecuritySettings();
  } else {
    // Fallback to general settings for iOS or if Android module not available
    import('react-native').then(({ Linking }) => {
      Linking.openSettings();
    });
  }
};

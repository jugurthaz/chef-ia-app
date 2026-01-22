import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.chefiaapp.app',
  appName: 'ChefIA',
  webDir: 'dist/public',
  server: {
    androidScheme: 'https',
    iosScheme: 'https',
    cleartext: ['localhost'],
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 3000,
      launchAutoHide: true,
      backgroundColor: '#FFF8F0',
      showSpinner: true,
      spinnerColor: '#FF6B35',
    },
    Camera: {
      permissions: ['photos', 'camera'],
    },
  },
};

export default config;

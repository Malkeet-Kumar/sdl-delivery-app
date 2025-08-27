import { SafeAreaProvider, initialWindowMetrics } from 'react-native-safe-area-context';
import { ThemeProvider } from '@context/ThemeContext';
import { StoreProvider } from '@context/StoreContext';
import AppLoader from '@components/AppLoader';
import ThemedStatusBar from '@components/ThemedStatusBar';
import Location from '@components/Location';
import Toast from 'react-native-toast-message';
import 'react-native-get-random-values';
import '../../global.css';

export default function RootLayout() {
  return (
    <StoreProvider>
      <ThemeProvider>
        <SafeAreaProvider initialMetrics={initialWindowMetrics}>
          <ThemedStatusBar />
          <AppLoader />
          <Location />
          <Toast />
        </SafeAreaProvider>
      </ThemeProvider>
    </StoreProvider>
  );
}

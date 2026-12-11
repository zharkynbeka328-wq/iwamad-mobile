
import { AuthProvider } from '../context/AuthContext';
import { Stack } from 'expo-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
const intentionalError: number = "broken";
const queryClient = new QueryClient();

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <Stack>
            <Stack.Screen
              name="index"
              options={{ title: 'Home' }}
            />
            <Stack.Screen
              name="events/index"
              options={{ title: 'Events' }}
            />
            <Stack.Screen
              name="events/[id]"
              options={{ title: 'Event Details' }}
            />
            <Stack.Screen
              name="login"
              options={{ title: 'Sign in' }}
            />
            <Stack.Screen
              name="account"
              options={{ title: 'Account' }}
            />
            <Stack.Screen
              name="+not-found"
              options={{ title: 'Page Not Found' }}
            />
          </Stack>
        </AuthProvider>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
}

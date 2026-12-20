import { Stack } from 'expo-router';

import { colors } from '@/constants/theme';
import { BookingProvider } from '@/state/booking-context';

export default function RootLayout() {
  return (
    <BookingProvider>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.primary,
          headerTitleStyle: { color: colors.text, fontSize: 20, fontWeight: 'bold' },
          contentStyle: { backgroundColor: colors.background },
        }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="dish/[id]" options={{ title: 'Dish' }} />
        <Stack.Screen name="book" options={{ title: 'Book a table' }} />
        <Stack.Screen name="pre-order" options={{ title: 'Pre-order' }} />
        <Stack.Screen name="kitchen" options={{ title: 'Kitchen orders' }} />
        <Stack.Screen
          name="confirmed"
          options={{ title: 'Booking confirmed', headerBackVisible: false, gestureEnabled: false }}
        />
      </Stack>
    </BookingProvider>
  );
}

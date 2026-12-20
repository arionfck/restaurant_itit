import { Tabs } from 'expo-router/js-tabs';
import { Text } from 'react-native';

import { colors } from '@/constants/theme';

// An emoji as a tab icon: no icon library needed.
function TabIcon({ emoji }: { emoji: string }) {
  return <Text style={{ fontSize: 24 }}>{emoji}</Text>;
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarLabelStyle: { fontSize: 14, fontWeight: 'bold' },
        tabBarStyle: { height: 70, paddingTop: 6, backgroundColor: colors.card },
        headerStyle: { backgroundColor: colors.background },
        headerTitleStyle: { color: colors.text, fontSize: 22, fontWeight: 'bold' },
        sceneStyle: { backgroundColor: colors.background },
      }}>
      <Tabs.Screen
        name="index"
        options={{ title: 'Home', headerShown: false, tabBarIcon: () => <TabIcon emoji="🏠" /> }}
      />
      <Tabs.Screen name="menu" options={{ title: 'Menu', tabBarIcon: () => <TabIcon emoji="📖" /> }} />
      <Tabs.Screen
        name="bookings"
        options={{ title: 'My Bookings', tabBarIcon: () => <TabIcon emoji="📅" /> }}
      />
    </Tabs>
  );
}

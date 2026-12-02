import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { theme } from '@/theme';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.colors.green,
        tabBarInactiveTintColor: theme.colors.muted,
        tabBarStyle: {
          height: 66,
          paddingTop: 7,
          paddingBottom: 8,
          borderTopColor: theme.colors.border,
          backgroundColor: theme.colors.white,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Hoyga', tabBarIcon: ({ color, size }) => <Ionicons name="home-outline" color={typeof color === 'string' ? color : theme.colors.muted} size={size} /> }} />
      <Tabs.Screen name="services" options={{ title: 'Adeegyo', tabBarIcon: ({ color, size }) => <Ionicons name="grid-outline" color={typeof color === 'string' ? color : theme.colors.muted} size={size} /> }} />
      <Tabs.Screen name="jobs" options={{ title: 'Shaqooyin', tabBarIcon: ({ color, size }) => <Ionicons name="briefcase-outline" color={typeof color === 'string' ? color : theme.colors.muted} size={size} /> }} />
      <Tabs.Screen name="support" options={{ title: 'Taageero', tabBarIcon: ({ color, size }) => <Ionicons name="headset-outline" color={typeof color === 'string' ? color : theme.colors.muted} size={size} /> }} />
      <Tabs.Screen name="profile" options={{ title: 'Akoon', tabBarIcon: ({ color, size }) => <Ionicons name="person-circle-outline" color={typeof color === 'string' ? color : theme.colors.muted} size={size} /> }} />
    </Tabs>
  );
}

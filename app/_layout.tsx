import { Ionicons } from '@expo/vector-icons'; // ✅ Better icons than emojis
import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs>
      {/* Home Tab */}
      <Tabs.Screen
        name="index" // This points to app/(tabs)/index.tsx
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" color={color} size={size} />
          ),
        }}
      />

      {/* Explore Tab */}
      <Tabs.Screen
        name="explore" // This points to app/(tabs)/explore.tsx
        options={{
          title: 'Explore',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="search" color={color} size={size} />
          ),
        }}
      />

      {/* Leaderboard Tab */}
      <Tabs.Screen
        name="leaderboard" // This points to app/(tabs)/leaderboard.tsx
        options={{
          title: 'Leaderboard',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="trophy" color={color} size={size} />
          ),
        }}
      />
    </Tabs>
  );
}

import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/theme/colors';
import HomeSearchScreen from '@/screens/search/HomeSearchScreen';
import ChatListScreen from '@/screens/chat/ChatListScreen';
import BookingsListScreen from '@/screens/booking/BookingsListScreen';
import ProfileScreen from '@/screens/profile/ProfileScreen';
import type { RootStackParamList } from '@/navigation/RootNavigator';

export type MainTabParamList = {
  Search: undefined;
  Bookings: undefined;
  Chats: undefined;
  Profile: undefined;
};

export type MainTabScreenProps<T extends keyof MainTabParamList> = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, T>,
  NativeStackScreenProps<RootStackParamList>
>;

const Tab = createBottomTabNavigator<MainTabParamList>();

const ICONS: Record<keyof MainTabParamList, keyof typeof Ionicons.glyphMap> = {
  Search: 'search',
  Bookings: 'calendar',
  Chats: 'chatbubble-ellipses',
  Profile: 'person',
};

export default function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarIcon: ({ color, size }) => (
          <Ionicons name={ICONS[route.name as keyof MainTabParamList]} color={color} size={size - 2} />
        ),
      })}
    >
      <Tab.Screen name="Search" component={HomeSearchScreen} options={{ title: 'Buscar' }} />
      <Tab.Screen name="Bookings" component={BookingsListScreen} options={{ title: 'Reservas' }} />
      <Tab.Screen name="Chats" component={ChatListScreen} options={{ title: 'Mensajes' }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: 'Perfil' }} />
    </Tab.Navigator>
  );
}

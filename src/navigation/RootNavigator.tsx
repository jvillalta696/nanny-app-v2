import React from 'react';
import { NavigationContainer, NavigatorScreenParams } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useApp } from '@/context/AppContext';
import { colors } from '@/theme/colors';

import RoleSelectScreen from '@/screens/auth/RoleSelectScreen';
import RegisterParentScreen from '@/screens/auth/RegisterParentScreen';
import RegisterNannyScreen from '@/screens/auth/RegisterNannyScreen';
import LoginScreen from '@/screens/auth/LoginScreen';
import MainTabNavigator, { MainTabParamList } from '@/navigation/MainTabNavigator';
import NannyProfileScreen from '@/screens/search/NannyProfileScreen';
import BookingScreen from '@/screens/booking/BookingScreen';
import PaymentScreen from '@/screens/booking/PaymentScreen';
import BookingConfirmationScreen from '@/screens/booking/BookingConfirmationScreen';
import ChatScreen from '@/screens/chat/ChatScreen';

export type RootStackParamList = {
  RoleSelect: undefined;
  RegisterParent: undefined;
  RegisterNanny: undefined;
  Login: undefined;
  Main: NavigatorScreenParams<MainTabParamList> | undefined;
  NannyProfile: { nannyId: string };
  Booking: { nannyId: string };
  Payment: undefined;
  BookingConfirmation: { bookingId: string };
  Chat: { nannyId: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  const { isAuthenticated } = useApp();

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerTintColor: colors.primary, headerTitleStyle: { color: colors.text } }}>
        {!isAuthenticated ? (
          <>
            <Stack.Screen name="RoleSelect" component={RoleSelectScreen} options={{ headerShown: false }} />
            <Stack.Screen name="RegisterParent" component={RegisterParentScreen} options={{ headerShown: false }} />
            <Stack.Screen name="RegisterNanny" component={RegisterNannyScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
          </>
        ) : (
          <>
            <Stack.Screen name="Main" component={MainTabNavigator} options={{ headerShown: false }} />
            <Stack.Screen name="NannyProfile" component={NannyProfileScreen} options={{ title: 'Perfil' }} />
            <Stack.Screen name="Booking" component={BookingScreen} options={{ title: 'Reservar' }} />
            <Stack.Screen name="Payment" component={PaymentScreen} options={{ title: 'Pago' }} />
            <Stack.Screen name="BookingConfirmation" component={BookingConfirmationScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Chat" component={ChatScreen} options={{ title: 'Mensajes' }} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

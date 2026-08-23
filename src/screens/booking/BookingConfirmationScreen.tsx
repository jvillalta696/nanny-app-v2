import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing } from '@/theme/colors';
import { useApp } from '@/context/AppContext';
import { PrimaryButton } from '@/components/PrimaryButton';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '@/navigation/RootNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'BookingConfirmation'>;

export default function BookingConfirmationScreen({ route, navigation }: Props) {
  const { bookingId } = route.params;
  const { bookings, getNannyById } = useApp();
  const booking = bookings.find((b) => b.id === bookingId);
  const nanny = booking ? getNannyById(booking.nannyId) : undefined;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.center}>
        <View style={styles.iconCircle}>
          <Ionicons name="checkmark" size={40} color="#FFFFFF" />
        </View>
        <Text style={styles.title}>¡Reserva confirmada!</Text>
        <Text style={styles.subtitle}>
          {nanny?.name} fue notificada y llegará el {booking?.date} a las {booking?.startTime}.
        </Text>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>Total pagado</Text>
          <Text style={styles.cardValue}>
            ${((booking?.totalCost ?? 0) + (booking?.serviceFee ?? 0)).toFixed(2)}
          </Text>
        </View>

        <PrimaryButton
          label="Ir a mis reservas"
          onPress={() => navigation.navigate('Main', { screen: 'Bookings' })}
          style={{ marginTop: spacing.lg, width: '100%' }}
        />
        <PrimaryButton
          label="Volver al inicio"
          variant="outline"
          onPress={() => navigation.navigate('Main', { screen: 'Search' })}
          style={{ marginTop: spacing.sm, width: '100%' }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.lg },
  iconCircle: { width: 72, height: 72, borderRadius: 36, backgroundColor: colors.success, alignItems: 'center', justifyContent: 'center', marginBottom: spacing.md },
  title: { fontSize: 22, fontWeight: '800', color: colors.text },
  subtitle: { color: colors.textMuted, textAlign: 'center', marginTop: spacing.sm, marginBottom: spacing.lg },
  card: { backgroundColor: colors.surface, borderRadius: 12, padding: spacing.lg, alignItems: 'center', width: '100%', borderWidth: 1, borderColor: colors.border },
  cardLabel: { color: colors.textMuted, fontSize: 12 },
  cardValue: { fontSize: 26, fontWeight: '800', color: colors.primary, marginTop: 4 },
});

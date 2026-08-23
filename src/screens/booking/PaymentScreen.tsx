import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing } from '@/theme/colors';
import { useApp } from '@/context/AppContext';
import { PrimaryButton } from '@/components/PrimaryButton';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '@/navigation/RootNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Payment'>;

const METHODS = [
  { id: 'card', label: 'Tarjeta de crédito/débito', icon: 'card' as const },
  { id: 'yappy', label: 'Yappy', icon: 'phone-portrait' as const },
  { id: 'cash', label: 'Efectivo al finalizar', icon: 'cash' as const },
];

export default function PaymentScreen({ navigation }: Props) {
  const { pendingBooking, getNannyById, confirmBooking } = useApp();
  const [method, setMethod] = useState('card');
  const [processing, setProcessing] = useState(false);

  if (!pendingBooking) return null;
  const nanny = getNannyById(pendingBooking.nannyId);
  const total = pendingBooking.totalCost + pendingBooking.serviceFee;

  const handlePay = () => {
    setProcessing(true);
    setTimeout(() => {
      const booking = confirmBooking();
      setProcessing(false);
      if (booking) {
        navigation.replace('BookingConfirmation', { bookingId: booking.id });
      }
    }, 1400);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Confirmar y pagar</Text>

      <View style={styles.summaryCard}>
        <Text style={styles.nannyName}>{nanny?.name}</Text>
        <Text style={styles.summaryText}>{pendingBooking.date} · {pendingBooking.startTime}–{pendingBooking.endTime}</Text>
        <Text style={styles.summaryText}>{pendingBooking.address}</Text>
        <View style={styles.divider} />
        <Row label="Servicio" value={`$${pendingBooking.totalCost.toFixed(2)}`} />
        <Row label="Comisión" value={`$${pendingBooking.serviceFee.toFixed(2)}`} />
        <Row label="Total a pagar" value={`$${total.toFixed(2)}`} bold />
      </View>

      <Text style={styles.sectionTitle}>Método de pago</Text>
      {METHODS.map((m) => (
        <TouchableOpacity key={m.id} style={[styles.methodRow, method === m.id && styles.methodRowActive]} onPress={() => setMethod(m.id)}>
          <Ionicons name={m.icon} size={20} color={method === m.id ? colors.primary : colors.textMuted} />
          <Text style={[styles.methodLabel, method === m.id && { color: colors.primary, fontWeight: '700' }]}>{m.label}</Text>
          {method === m.id && <Ionicons name="checkmark-circle" size={18} color={colors.primary} style={{ marginLeft: 'auto' }} />}
        </TouchableOpacity>
      ))}

      {method === 'card' && (
        <View style={styles.cardFields}>
          <TextInput style={styles.input} placeholder="Número de tarjeta" placeholderTextColor={colors.textMuted} keyboardType="number-pad" />
          <View style={{ flexDirection: 'row', gap: spacing.sm }}>
            <TextInput style={[styles.input, { flex: 1 }]} placeholder="MM/AA" placeholderTextColor={colors.textMuted} />
            <TextInput style={[styles.input, { flex: 1 }]} placeholder="CVV" placeholderTextColor={colors.textMuted} keyboardType="number-pad" />
          </View>
        </View>
      )}

      <View style={styles.escrowNote}>
        <Ionicons name="lock-closed" size={14} color={colors.textMuted} />
        <Text style={styles.escrowText}>El pago se retiene y se libera a la niñera al finalizar el servicio.</Text>
      </View>

      <PrimaryButton label={`Pagar $${total.toFixed(2)}`} onPress={handlePay} loading={processing} style={{ marginTop: spacing.lg }} />
    </SafeAreaView>
  );
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <View style={styles.row}>
      <Text style={[styles.rowLabel, bold && styles.rowBold]}>{label}</Text>
      <Text style={[styles.rowValue, bold && styles.rowBold]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.lg },
  title: { fontSize: 20, fontWeight: '800', color: colors.text, marginBottom: spacing.md },
  summaryCard: { backgroundColor: colors.surface, borderRadius: radius.md, padding: spacing.md, borderWidth: 1, borderColor: colors.border },
  nannyName: { fontWeight: '700', fontSize: 15, color: colors.text },
  summaryText: { color: colors.textMuted, fontSize: 13, marginTop: 2 },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: spacing.sm },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  rowLabel: { color: colors.textMuted, fontSize: 13 },
  rowValue: { color: colors.text, fontSize: 13 },
  rowBold: { fontWeight: '800', fontSize: 15, color: colors.text },
  sectionTitle: { fontSize: 14, fontWeight: '700', color: colors.text, marginTop: spacing.lg, marginBottom: spacing.sm },
  methodRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  methodRowActive: { borderColor: colors.primary },
  methodLabel: { color: colors.text, fontSize: 14 },
  cardFields: { gap: spacing.sm, marginTop: spacing.xs },
  input: {
    backgroundColor: colors.surface,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
    fontSize: 15,
    color: colors.text,
  },
  escrowNote: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: spacing.md },
  escrowText: { color: colors.textMuted, fontSize: 11.5, flex: 1 },
});

import React, { useMemo, useState } from 'react';
import { KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { colors, radius, spacing } from '@/theme/colors';
import { useApp } from '@/context/AppContext';
import { PrimaryButton } from '@/components/PrimaryButton';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '@/navigation/RootNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Booking'>;

const HOUR_OPTIONS = [2, 3, 4, 5, 6, 8];
const START_TIMES = ['08:00', '10:00', '13:00', '15:00', '18:00'];

export default function BookingScreen({ route, navigation }: Props) {
  const { nannyId } = route.params;
  const { getNannyById, parentProfile, setPendingBooking } = useApp();
  const nanny = getNannyById(nannyId);

  const [date, setDate] = useState('Sábado, 15 de agosto');
  const [startTime, setStartTime] = useState(START_TIMES[0]);
  const [hours, setHours] = useState(4);
  const [address, setAddress] = useState(parentProfile?.address ?? '');
  const [kidsCount, setKidsCount] = useState(String(parentProfile?.kidsCount ?? 1));
  const [notes, setNotes] = useState('');

  const endTime = useMemo(() => {
    const [h, m] = startTime.split(':').map(Number);
    const end = new Date();
    end.setHours(h + hours, m);
    return end.toTimeString().slice(0, 5);
  }, [startTime, hours]);

  const subtotal = nanny ? nanny.hourlyRate * hours : 0;
  const serviceFee = subtotal * 0.1;
  const total = subtotal + serviceFee;

  if (!nanny) return null;

  const handleContinue = () => {
    setPendingBooking({
      nannyId: nanny.id,
      date,
      startTime,
      endTime,
      hours,
      address,
      kidsCount: Number(kidsCount) || 1,
      notes,
      totalCost: subtotal,
      serviceFee,
    });
    navigation.navigate('Payment');
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scroll}>
          <Text style={styles.title}>Reservar a {nanny.name.split(' ')[0]}</Text>

          <Label text="Fecha" />
          <TextInput style={styles.input} value={date} onChangeText={setDate} />

          <Label text="Hora de inicio" />
          <View style={styles.chipRow}>
            {START_TIMES.map((t) => (
              <TouchableOpacity key={t} style={[styles.chip, startTime === t && styles.chipActive]} onPress={() => setStartTime(t)}>
                <Text style={[styles.chipText, startTime === t && styles.chipTextActive]}>{t}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Label text="Duración (horas)" />
          <View style={styles.chipRow}>
            {HOUR_OPTIONS.map((h) => (
              <TouchableOpacity key={h} style={[styles.chip, hours === h && styles.chipActive]} onPress={() => setHours(h)}>
                <Text style={[styles.chipText, hours === h && styles.chipTextActive]}>{h}h</Text>
              </TouchableOpacity>
            ))}
          </View>
          <Text style={styles.helper}>Termina aprox. a las {endTime}</Text>

          <Label text="Dirección del servicio" />
          <TextInput style={styles.input} value={address} onChangeText={setAddress} placeholder="Calle, sector, ciudad" />

          <Label text="Cantidad de niños" />
          <TextInput style={styles.input} value={kidsCount} onChangeText={setKidsCount} keyboardType="number-pad" />

          <Label text="Notas para la niñera (opcional)" />
          <TextInput
            style={[styles.input, { height: 80, textAlignVertical: 'top' }]}
            value={notes}
            onChangeText={setNotes}
            multiline
            placeholder="Alergias, rutinas, instrucciones especiales..."
          />

          <View style={styles.summary}>
            <Row label={`Tarifa (${hours}h x $${nanny.hourlyRate.toFixed(2)})`} value={`$${subtotal.toFixed(2)}`} />
            <Row label="Comisión de servicio (10%)" value={`$${serviceFee.toFixed(2)}`} />
            <View style={styles.divider} />
            <Row label="Total estimado" value={`$${total.toFixed(2)}`} bold />
          </View>

          <PrimaryButton label="Continuar al pago" onPress={handleContinue} style={{ marginTop: spacing.lg }} />
        </ScrollView>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

function Label({ text }: { text: string }) {
  return <Text style={styles.label}>{text}</Text>;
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
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { padding: spacing.lg, paddingBottom: spacing.xl },
  title: { fontSize: 20, fontWeight: '800', color: colors.text, marginBottom: spacing.md },
  label: { fontSize: 13, fontWeight: '600', color: colors.text, marginTop: spacing.md, marginBottom: 6 },
  helper: { fontSize: 12, color: colors.textMuted, marginTop: 4 },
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
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { color: colors.text, fontSize: 13 },
  chipTextActive: { color: '#FFFFFF', fontWeight: '600' },
  summary: { backgroundColor: colors.surface, borderRadius: radius.md, padding: spacing.md, marginTop: spacing.lg, borderWidth: 1, borderColor: colors.border },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.sm },
  rowLabel: { color: colors.textMuted, fontSize: 13 },
  rowValue: { color: colors.text, fontSize: 13 },
  rowBold: { fontWeight: '800', fontSize: 15, color: colors.text },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: spacing.sm },
});

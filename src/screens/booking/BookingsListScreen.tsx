import React from 'react';
import { FlatList, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing } from '@/theme/colors';
import { useApp } from '@/context/AppContext';

const STATUS_COLORS: Record<string, string> = {
  pendiente: colors.warning,
  confirmada: colors.primary,
  completada: colors.success,
  cancelada: colors.danger,
};

export default function BookingsListScreen() {
  const { bookings, getNannyById } = useApp();

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Mis reservas</Text>
      <FlatList
        data={bookings}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.empty}>Aún no tienes reservas. Busca una niñera para agendar tu primer servicio.</Text>
        }
        renderItem={({ item }) => {
          const nanny = getNannyById(item.nannyId);
          return (
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.avatar}>{nanny?.avatar}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={styles.name}>{nanny?.name}</Text>
                  <Text style={styles.meta}>{item.date} · {item.startTime}–{item.endTime}</Text>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: STATUS_COLORS[item.status] + '22' }]}>
                  <Text style={[styles.statusText, { color: STATUS_COLORS[item.status] }]}>{item.status}</Text>
                </View>
              </View>
              <Text style={styles.address}>{item.address}</Text>
              <Text style={styles.total}>Total: ${(item.totalCost + item.serviceFee).toFixed(2)}</Text>
            </View>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, paddingTop: spacing.md },
  title: { fontSize: 20, fontWeight: '800', color: colors.text, paddingHorizontal: spacing.lg, marginBottom: spacing.sm },
  list: { padding: spacing.lg },
  empty: { color: colors.textMuted, textAlign: 'center', marginTop: spacing.xl },
  card: { backgroundColor: colors.surface, borderRadius: radius.md, padding: spacing.md, marginBottom: spacing.md, borderWidth: 1, borderColor: colors.border },
  cardHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  avatar: { fontSize: 32 },
  name: { fontWeight: '700', color: colors.text },
  meta: { color: colors.textMuted, fontSize: 12 },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: radius.pill },
  statusText: { fontSize: 11, fontWeight: '700', textTransform: 'capitalize' },
  address: { color: colors.textMuted, fontSize: 13, marginTop: spacing.sm },
  total: { color: colors.text, fontWeight: '700', marginTop: 4 },
});

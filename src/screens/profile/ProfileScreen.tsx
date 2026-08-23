import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing } from '@/theme/colors';
import { useApp } from '@/context/AppContext';
import { PrimaryButton } from '@/components/PrimaryButton';

export default function ProfileScreen() {
  const { parentProfile, bookings, logout } = useApp();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={32} color="#FFFFFF" />
        </View>
        <Text style={styles.name}>{parentProfile?.name ?? 'Usuario'}</Text>
        <Text style={styles.email}>{parentProfile?.email}</Text>
      </View>

      <View style={styles.statsRow}>
        <Stat label="Reservas" value={String(bookings.length)} />
        <Stat label="Niños" value={String(parentProfile?.kidsCount ?? 0)} />
        <Stat label="Sector" value={parentProfile?.address?.split(',')[0] ?? '-'} />
      </View>

      <View style={styles.menu}>
        <MenuItem icon="card-outline" label="Métodos de pago" />
        <MenuItem icon="shield-checkmark-outline" label="Seguridad y verificación" />
        <MenuItem icon="location-outline" label="Direcciones guardadas" />
        <MenuItem icon="notifications-outline" label="Notificaciones" />
        <MenuItem icon="help-circle-outline" label="Ayuda y soporte" />
      </View>

      <PrimaryButton label="Cerrar sesión" variant="outline" onPress={logout} style={{ margin: spacing.lg }} />
    </SafeAreaView>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function MenuItem({ icon, label }: { icon: any; label: string }) {
  return (
    <View style={styles.menuItem}>
      <Ionicons name={icon} size={20} color={colors.text} />
      <Text style={styles.menuLabel}>{label}</Text>
      <Ionicons name="chevron-forward" size={16} color={colors.textMuted} style={{ marginLeft: 'auto' }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { alignItems: 'center', paddingVertical: spacing.xl, backgroundColor: colors.surface, borderBottomWidth: 1, borderBottomColor: colors.border },
  avatar: { width: 64, height: 64, borderRadius: 32, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', marginBottom: spacing.sm },
  name: { fontSize: 18, fontWeight: '800', color: colors.text },
  email: { color: colors.textMuted, fontSize: 13, marginTop: 2 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-around', paddingVertical: spacing.lg },
  stat: { alignItems: 'center' },
  statValue: { fontSize: 18, fontWeight: '800', color: colors.primary },
  statLabel: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
  menu: { paddingHorizontal: spacing.lg },
  menuItem: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.border },
  menuLabel: { fontSize: 14, color: colors.text },
});

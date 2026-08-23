import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Nanny } from '@/types';
import { colors, radius, spacing } from '@/theme/colors';
import { RatingStars } from './RatingStars';

export function NannyCard({ nanny, onPress }: { nanny: Nanny; onPress: () => void }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <Text style={styles.avatar}>{nanny.avatar}</Text>
      <View style={styles.info}>
        <View style={styles.nameRow}>
          <Text style={styles.name}>{nanny.name}</Text>
          {nanny.verified && <Ionicons name="checkmark-circle" size={16} color={colors.primary} />}
        </View>
        <Text style={styles.location}>
          {nanny.neighborhood} · {nanny.distanceKm} km
        </Text>
        <RatingStars rating={nanny.rating} />
        <Text style={styles.skills} numberOfLines={1}>
          {nanny.skills.join(' · ')}
        </Text>
      </View>
      <View style={styles.priceBox}>
        <Text style={styles.price}>${nanny.hourlyRate.toFixed(2)}</Text>
        <Text style={styles.priceLabel}>por hora</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  avatar: { fontSize: 40, marginRight: spacing.md },
  info: { flex: 1 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  name: { fontSize: 16, fontWeight: '700', color: colors.text },
  location: { color: colors.textMuted, fontSize: 12, marginTop: 2, marginBottom: 4 },
  skills: { color: colors.textMuted, fontSize: 12, marginTop: 4 },
  priceBox: { alignItems: 'flex-end' },
  price: { fontSize: 16, fontWeight: '700', color: colors.primary },
  priceLabel: { fontSize: 11, color: colors.textMuted },
});

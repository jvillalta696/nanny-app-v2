import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing } from '@/theme/colors';
import { useApp } from '@/context/AppContext';
import { RatingStars } from '@/components/RatingStars';
import { PrimaryButton } from '@/components/PrimaryButton';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '@/navigation/RootNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'NannyProfile'>;

export default function NannyProfileScreen({ route, navigation }: Props) {
  const { nannyId } = route.params;
  const { getNannyById } = useApp();
  const nanny = getNannyById(nannyId);

  if (!nanny) {
    return (
      <View style={styles.center}>
        <Text>Perfil no encontrado.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: spacing.xl }}>
      <View style={styles.headerCard}>
        <Text style={styles.avatar}>{nanny.avatar}</Text>
        <View style={styles.nameRow}>
          <Text style={styles.name}>{nanny.name}</Text>
          {nanny.verified && <Ionicons name="checkmark-circle" size={18} color={colors.primary} />}
        </View>
        <Text style={styles.location}>{nanny.neighborhood}, {nanny.city}</Text>
        <RatingStars rating={nanny.rating} size={16} />
        <Text style={styles.reviewsCount}>{nanny.reviewsCount} reseñas · {nanny.experienceYears} años de experiencia</Text>

        <View style={styles.badgesRow}>
          {nanny.verified && <Badge icon="shield-checkmark" text="Identidad verificada" color={colors.primary} />}
          {nanny.backgroundCheck && <Badge icon="document-text" text="Antecedentes revisados" color={colors.success} />}
          {!nanny.backgroundCheck && <Badge icon="time" text="Verificación pendiente" color={colors.warning} />}
        </View>
      </View>

      <Section title="Sobre mí">
        <Text style={styles.bio}>{nanny.bio}</Text>
      </Section>

      <Section title="Habilidades">
        <View style={styles.tagRow}>
          {nanny.skills.map((s) => (
            <View key={s} style={styles.tag}>
              <Text style={styles.tagText}>{s}</Text>
            </View>
          ))}
        </View>
      </Section>

      <Section title="Idiomas">
        <Text style={styles.bio}>{nanny.languages.join(', ')}</Text>
      </Section>

      <Section title="Disponibilidad">
        <View style={styles.tagRow}>
          {nanny.availability.map((d) => (
            <View key={d} style={[styles.tag, { backgroundColor: '#E6F7F7' }]}>
              <Text style={[styles.tagText, { color: colors.primaryDark }]}>{d}</Text>
            </View>
          ))}
        </View>
      </Section>

      <Section title={`Reseñas (${nanny.reviews.length})`}>
        {nanny.reviews.length === 0 && <Text style={styles.bio}>Aún no tiene reseñas.</Text>}
        {nanny.reviews.map((r) => (
          <View key={r.id} style={styles.reviewCard}>
            <View style={styles.reviewHeader}>
              <Text style={styles.reviewAuthor}>{r.author}</Text>
              <RatingStars rating={r.rating} size={12} />
            </View>
            <Text style={styles.reviewComment}>{r.comment}</Text>
          </View>
        ))}
      </Section>

      <View style={styles.footer}>
        <View>
          <Text style={styles.footerRate}>${nanny.hourlyRate.toFixed(2)}/hora</Text>
        </View>
        <View style={styles.footerButtons}>
          <PrimaryButton
            label="Mensaje"
            variant="outline"
            onPress={() => navigation.navigate('Chat', { nannyId: nanny.id })}
            style={{ paddingHorizontal: spacing.lg, marginRight: spacing.sm }}
          />
          <PrimaryButton
            label="Reservar"
            onPress={() => navigation.navigate('Booking', { nannyId: nanny.id })}
            style={{ paddingHorizontal: spacing.lg }}
          />
        </View>
      </View>
    </ScrollView>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

function Badge({ icon, text, color }: { icon: any; text: string; color: string }) {
  return (
    <View style={[styles.badge, { borderColor: color }]}>
      <Ionicons name={icon} size={13} color={color} />
      <Text style={[styles.badgeText, { color }]}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  headerCard: { backgroundColor: colors.surface, alignItems: 'center', padding: spacing.lg, borderBottomWidth: 1, borderBottomColor: colors.border },
  avatar: { fontSize: 64 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: spacing.sm },
  name: { fontSize: 20, fontWeight: '800', color: colors.text },
  location: { color: colors.textMuted, marginTop: 2, marginBottom: spacing.sm },
  reviewsCount: { color: colors.textMuted, fontSize: 12, marginTop: 4 },
  badgesRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginTop: spacing.md, justifyContent: 'center' },
  badge: { flexDirection: 'row', alignItems: 'center', gap: 4, borderWidth: 1, borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 5 },
  badgeText: { fontSize: 11, fontWeight: '600' },
  section: { padding: spacing.lg, borderBottomWidth: 1, borderBottomColor: colors.border },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: colors.text, marginBottom: spacing.sm },
  bio: { color: colors.textMuted, lineHeight: 20 },
  tagRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  tag: { backgroundColor: '#F1F2F4', borderRadius: radius.pill, paddingHorizontal: 12, paddingVertical: 6 },
  tagText: { fontSize: 12.5, color: colors.text, fontWeight: '500' },
  reviewCard: { marginBottom: spacing.md },
  reviewHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  reviewAuthor: { fontWeight: '600', color: colors.text, fontSize: 13 },
  reviewComment: { color: colors.textMuted, fontSize: 13 },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
  },
  footerRate: { fontSize: 18, fontWeight: '800', color: colors.primary },
  footerButtons: { flexDirection: 'row' },
});

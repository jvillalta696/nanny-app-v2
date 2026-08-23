import React from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors, radius, spacing } from '@/theme/colors';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '@/navigation/RootNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'RoleSelect'>;

export default function RoleSelectScreen({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.logo}>👶🏽 NannyApp</Text>
        <Text style={styles.tagline}>Niñeras de confianza, cerca de ti en Panamá</Text>
      </View>

      <View style={styles.cards}>
        <TouchableOpacity
          style={[styles.card, { backgroundColor: colors.primary }]}
          onPress={() => navigation.navigate('RegisterParent')}
        >
          <Text style={styles.cardEmoji}>👨‍👩‍👧</Text>
          <Text style={styles.cardTitle}>Busco una niñera</Text>
          <Text style={styles.cardSubtitle}>Soy padre / madre de familia</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.card, { backgroundColor: colors.accent }]}
          onPress={() => navigation.navigate('RegisterNanny')}
        >
          <Text style={styles.cardEmoji}>🧑🏽‍🍼</Text>
          <Text style={styles.cardTitle}>Ofrezco mis servicios</Text>
          <Text style={styles.cardSubtitle}>Soy niñera / cuidador</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity onPress={() => navigation.navigate('Login')} style={styles.loginLink}>
        <Text style={styles.loginText}>Ya tengo cuenta — Iniciar sesión</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.lg, justifyContent: 'space-between' },
  hero: { marginTop: spacing.xl, alignItems: 'center' },
  logo: { fontSize: 28, fontWeight: '800', color: colors.text },
  tagline: { marginTop: spacing.sm, fontSize: 15, color: colors.textMuted, textAlign: 'center' },
  cards: { gap: spacing.md },
  card: { borderRadius: radius.lg, padding: spacing.lg, alignItems: 'center' },
  cardEmoji: { fontSize: 36, marginBottom: spacing.sm },
  cardTitle: { fontSize: 18, fontWeight: '700', color: '#FFFFFF' },
  cardSubtitle: { fontSize: 13, color: '#FFFFFFCC', marginTop: 4 },
  loginLink: { alignItems: 'center', paddingVertical: spacing.md },
  loginText: { color: colors.primary, fontWeight: '600' },
});

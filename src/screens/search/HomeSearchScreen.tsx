import React, { useMemo, useState } from 'react';
import { FlatList, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing } from '@/theme/colors';
import { useApp } from '@/context/AppContext';
import { NannyCard } from '@/components/NannyCard';
import type { MainTabScreenProps } from '@/navigation/MainTabNavigator';

type Props = MainTabScreenProps<'Search'>;

const FILTERS = ['Todas', 'Verificadas', 'Mejor calificadas', 'Más cercanas'] as const;

export default function HomeSearchScreen({ navigation }: Props) {
  const { nannies, parentProfile } = useApp();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('Todas');

  const filtered = useMemo(() => {
    let list = nannies.filter(
      (n) =>
        n.name.toLowerCase().includes(query.toLowerCase()) ||
        n.neighborhood.toLowerCase().includes(query.toLowerCase())
    );
    if (filter === 'Verificadas') list = list.filter((n) => n.verified);
    if (filter === 'Mejor calificadas') list = [...list].sort((a, b) => b.rating - a.rating);
    if (filter === 'Más cercanas') list = [...list].sort((a, b) => a.distanceKm - b.distanceKm);
    return list;
  }, [nannies, query, filter]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Hola, {parentProfile?.name?.split(' ')[0] ?? 'bienvenido'} 👋</Text>
        <Text style={styles.subtitle}>Encuentra niñeras cerca de ti en Ciudad de Panamá</Text>
      </View>

      <View style={styles.searchBar}>
        <Ionicons name="search" size={18} color={colors.textMuted} />
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar por nombre o sector..."
          placeholderTextColor={colors.textMuted}
          value={query}
          onChangeText={setQuery}
        />
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterList}
        contentContainerStyle={styles.filterContent}
      >
        {FILTERS.map((item) => (
          <TouchableOpacity
            key={item}
            style={[styles.filterChip, filter === item && styles.filterChipActive]}
            onPress={() => setFilter(item)}
          >
            <Text style={[styles.filterChipText, filter === item && styles.filterChipTextActive]}>{item}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <NannyCard nanny={item} onPress={() => navigation.navigate('NannyProfile', { nannyId: item.id })} />
        )}
        ListEmptyComponent={<Text style={styles.empty}>No encontramos niñeras con ese criterio.</Text>}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { paddingHorizontal: spacing.lg, paddingTop: spacing.sm },
  greeting: { fontSize: 20, fontWeight: '800', color: colors.text },
  subtitle: { color: colors.textMuted, marginTop: 2, marginBottom: spacing.sm },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    marginHorizontal: spacing.lg,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchInput: { flex: 1, paddingVertical: 8, marginLeft: spacing.sm, color: colors.text },
  filterList: { marginTop: spacing.sm, flexGrow: 0 },
  filterContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xs,
  },
  filterChip: {
    height: 36,
    paddingHorizontal: spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  filterChipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  filterChipText: { color: colors.text, fontSize: 13, fontWeight: '500' },
  filterChipTextActive: { color: '#FFFFFF' },
  list: { padding: spacing.md },
  empty: { textAlign: 'center', color: colors.textMuted, marginTop: spacing.xl },
});

import React from 'react';
import { FlatList, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors, radius, spacing } from '@/theme/colors';
import { useApp } from '@/context/AppContext';
import type { MainTabScreenProps } from '@/navigation/MainTabNavigator';

type Props = MainTabScreenProps<'Chats'>;

export default function ChatListScreen({ navigation }: Props) {
  const { chats } = useApp();

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Mensajes</Text>
      <FlatList
        data={chats}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.empty}>No tienes conversaciones todavía.</Text>}
        renderItem={({ item }) => {
          const last = item.messages[item.messages.length - 1];
          return (
            <TouchableOpacity
              style={styles.row}
              onPress={() => navigation.navigate('Chat', { nannyId: item.nannyId })}
            >
              <Text style={styles.avatar}>{item.nannyAvatar}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.nannyName}</Text>
                <Text style={styles.preview} numberOfLines={1}>
                  {last ? last.text : 'Inicia la conversación'}
                </Text>
              </View>
              {last && <Text style={styles.time}>{last.timestamp}</Text>}
            </TouchableOpacity>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, paddingTop: spacing.md },
  title: { fontSize: 20, fontWeight: '800', color: colors.text, paddingHorizontal: spacing.lg, marginBottom: spacing.sm },
  list: { paddingHorizontal: spacing.lg },
  empty: { color: colors.textMuted, textAlign: 'center', marginTop: spacing.xl },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  avatar: { fontSize: 32 },
  name: { fontWeight: '700', color: colors.text },
  preview: { color: colors.textMuted, fontSize: 12.5, marginTop: 2 },
  time: { color: colors.textMuted, fontSize: 11 },
});

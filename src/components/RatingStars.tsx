import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/theme/colors';

export function RatingStars({ rating, size = 14 }: { rating: number; size?: number }) {
  const fullStars = Math.round(rating);
  return (
    <View style={styles.row}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Ionicons
          key={i}
          name={i <= fullStars ? 'star' : 'star-outline'}
          size={size}
          color={colors.star}
        />
      ))}
      <Text style={[styles.text, { fontSize: size }]}>{rating.toFixed(1)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  text: { marginLeft: 4, color: '#6B7280', fontWeight: '600' },
});

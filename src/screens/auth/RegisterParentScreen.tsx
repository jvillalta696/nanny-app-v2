import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, radius, spacing } from '@/theme/colors';
import { PrimaryButton } from '@/components/PrimaryButton';
import { useApp } from '@/context/AppContext';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '@/navigation/RootNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'RegisterParent'>;

export default function RegisterParentScreen({ navigation }: Props) {
  const { registerParent } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [kidsCount, setKidsCount] = useState('1');

  const canSubmit = name.trim() && email.trim() && phone.trim() && address.trim();

  const handleSubmit = () => {
    registerParent({
      name,
      email,
      phone,
      address,
      kidsCount: Number(kidsCount) || 1,
    });
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scroll}>
          <Text style={styles.title}>Crea tu cuenta de familia</Text>
          <Text style={styles.subtitle}>Para poder contactar y reservar niñeras verificadas</Text>

          <Field label="Nombre completo" value={name} onChangeText={setName} placeholder="María Rodríguez" />
          <Field label="Correo electrónico" value={email} onChangeText={setEmail} placeholder="maria@correo.com" keyboardType="email-address" />
          <Field label="Teléfono" value={phone} onChangeText={setPhone} placeholder="6000-0000" keyboardType="phone-pad" />
          <Field label="Dirección / sector" value={address} onChangeText={setAddress} placeholder="Costa del Este, Panamá" />
          <Field label="Cantidad de niños" value={kidsCount} onChangeText={setKidsCount} keyboardType="number-pad" />

          <PrimaryButton label="Crear cuenta" onPress={handleSubmit} disabled={!canSubmit} style={{ marginTop: spacing.lg }} />
          <PrimaryButton label="Volver" variant="outline" onPress={() => navigation.goBack()} style={{ marginTop: spacing.sm }} />
        </ScrollView>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

function Field(props: {
  label: string;
  value: string;
  onChangeText: (v: string) => void;
  placeholder?: string;
  keyboardType?: 'default' | 'email-address' | 'phone-pad' | 'number-pad';
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{props.label}</Text>
      <TextInput
        style={styles.input}
        value={props.value}
        onChangeText={props.onChangeText}
        placeholder={props.placeholder}
        placeholderTextColor={colors.textMuted}
        keyboardType={props.keyboardType ?? 'default'}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { padding: spacing.lg },
  title: { fontSize: 22, fontWeight: '800', color: colors.text },
  subtitle: { fontSize: 14, color: colors.textMuted, marginTop: 4, marginBottom: spacing.lg },
  field: { marginBottom: spacing.md },
  label: { fontSize: 13, fontWeight: '600', color: colors.text, marginBottom: 6 },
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
});

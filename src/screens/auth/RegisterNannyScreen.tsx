import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, radius, spacing } from '@/theme/colors';
import { PrimaryButton } from '@/components/PrimaryButton';
import { useApp } from '@/context/AppContext';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '@/navigation/RootNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'RegisterNanny'>;

export default function RegisterNannyScreen({ navigation }: Props) {
  const { registerNanny } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [neighborhood, setNeighborhood] = useState('');
  const [experience, setExperience] = useState('');
  const [rate, setRate] = useState('');

  const canSubmit = name.trim() && email.trim() && phone.trim() && neighborhood.trim();

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scroll}>
          <Text style={styles.title}>Regístrate como niñera</Text>
          <Text style={styles.subtitle}>
            Tu perfil pasará por verificación de identidad y antecedentes antes de publicarse
          </Text>

          <Field label="Nombre completo" value={name} onChangeText={setName} placeholder="Ana Pérez" />
          <Field label="Correo electrónico" value={email} onChangeText={setEmail} placeholder="ana@correo.com" keyboardType="email-address" />
          <Field label="Teléfono" value={phone} onChangeText={setPhone} placeholder="6000-0000" keyboardType="phone-pad" />
          <Field label="Sector donde ofreces el servicio" value={neighborhood} onChangeText={setNeighborhood} placeholder="Obarrio, Panamá" />
          <Field label="Años de experiencia" value={experience} onChangeText={setExperience} keyboardType="number-pad" />
          <Field label="Tarifa por hora (USD)" value={rate} onChangeText={setRate} keyboardType="number-pad" placeholder="5.00" />

          <View style={styles.noticeBox}>
            <Text style={styles.noticeText}>
              📎 En la versión final aquí se solicitará cédula, antecedentes penales y referencias para el proceso
              de verificación.
            </Text>
          </View>

          <PrimaryButton
            label="Enviar solicitud"
            onPress={() => registerNanny(name)}
            disabled={!canSubmit}
            variant="secondary"
            style={{ marginTop: spacing.md }}
          />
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
  noticeBox: {
    backgroundColor: '#FFF4E5',
    borderRadius: radius.sm,
    padding: spacing.md,
    marginTop: spacing.sm,
  },
  noticeText: { color: '#92600A', fontSize: 12.5, lineHeight: 18 },
});

import { useState } from 'react';
import { Link, router } from 'expo-router';
import { ActivityIndicator, Alert, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

import { useAuth } from '@/providers/auth-provider';
import { theme } from '@/theme';

export default function LoginScreen() {
  const { signIn, configured } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit() {
    if (!email.trim() || !password) {
      Alert.alert('Xog maqan', 'Geli email-ka iyo password-ka.');
      return;
    }
    setBusy(true);
    try {
      await signIn(email.trim(), password);
      router.replace('/(tabs)/profile');
    } catch (error) {
      Alert.alert('Soo gelid ma suurtagelin', error instanceof Error ? error.message : 'Fadlan mar kale isku day.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.container}>
        <Text style={styles.brand}>TAYO <Text style={styles.gold}>SUPPORT</Text></Text>
        <Text style={styles.title}>Ku soo noqo</Text>
        <Text style={styles.subtitle}>Soo gal akoonkaaga si aad u sii wadato.</Text>
        {!configured && <Text style={styles.warning}>Ku dar EXPO_PUBLIC_SUPABASE_URL iyo EXPO_PUBLIC_SUPABASE_ANON_KEY si login-ku u shaqeeyo.</Text>}
        <Text style={styles.label}>Email</Text>
        <TextInput style={styles.input} value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" placeholder="name@example.com" />
        <Text style={styles.label}>Password</Text>
        <TextInput style={styles.input} value={password} onChangeText={setPassword} secureTextEntry placeholder="Password-kaaga" />
        <TouchableOpacity style={[styles.button, busy && styles.disabled]} onPress={submit} disabled={busy}>
          {busy ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Soo gal</Text>}
        </TouchableOpacity>
        <Text style={styles.footer}>Akoon ma lihid? <Link href="/signup" style={styles.link}>Is diiwaangeli</Link></Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, justifyContent: 'center', padding: 22 },
  container: { backgroundColor: theme.colors.white, borderRadius: 18, padding: 22, borderWidth: 1, borderColor: theme.colors.border },
  brand: { color: theme.colors.green, fontSize: 18, fontWeight: '900' },
  gold: { color: theme.colors.gold },
  title: { color: theme.colors.ink, fontSize: 25, fontWeight: '900', marginTop: 25 },
  subtitle: { color: theme.colors.muted, fontSize: 12, marginTop: 6, marginBottom: 20 },
  warning: { color: theme.colors.danger, fontSize: 11, lineHeight: 16, marginBottom: 12 },
  label: { color: theme.colors.ink, fontSize: 12, fontWeight: '800', marginTop: 12, marginBottom: 7 },
  input: { borderWidth: 1, borderColor: theme.colors.border, borderRadius: 10, padding: 13, color: theme.colors.ink, backgroundColor: '#fff' },
  button: { backgroundColor: theme.colors.green, padding: 14, borderRadius: 10, alignItems: 'center', marginTop: 22 },
  disabled: { opacity: 0.6 },
  buttonText: { color: '#fff', fontWeight: '800' },
  footer: { color: theme.colors.muted, textAlign: 'center', fontSize: 12, marginTop: 18 },
  link: { color: theme.colors.green, fontWeight: '800' },
});

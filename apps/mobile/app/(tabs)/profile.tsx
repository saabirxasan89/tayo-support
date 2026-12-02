import { router } from 'expo-router';
import { ActivityIndicator, Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { useAuth } from '@/providers/auth-provider';
import { theme } from '@/theme';

export default function ProfileScreen() {
  const { user, loading, signOut, configured } = useAuth();

  async function handleSignOut() {
    try {
      await signOut();
    } catch (error) {
      Alert.alert('Khalad', error instanceof Error ? error.message : 'Ka bixitaanku wuu fashilmay.');
    }
  }

  if (loading) {
    return <View style={styles.center}><ActivityIndicator color={theme.colors.green} /></View>;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.kicker}>AKOONKAAGA</Text>
      <Text style={styles.title}>Profile</Text>
      <View style={styles.card}>
        <View style={styles.avatar}><Text style={styles.avatarText}>{user?.email?.[0]?.toUpperCase() ?? 'T'}</Text></View>
        <Text style={styles.email}>{user?.email ?? 'Marti'}</Text>
        <Text style={styles.status}>{user ? 'Akoon ku xiran TAYO' : 'Weli ma aadan soo gelin'}</Text>
        {!configured && <Text style={styles.warning}>Supabase environment variables lama dejin.</Text>}
        {user ? (
          <TouchableOpacity style={styles.primaryButton} onPress={handleSignOut}>
            <Text style={styles.primaryText}>Ka bax</Text>
          </TouchableOpacity>
        ) : (
          <>
            <TouchableOpacity style={styles.primaryButton} onPress={() => router.push('/login')}>
              <Text style={styles.primaryText}>Soo gal</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.secondaryButton} onPress={() => router.push('/signup')}>
              <Text style={styles.secondaryText}>Sameyso akoon</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  kicker: { color: theme.colors.gold, fontSize: 10, fontWeight: '900', letterSpacing: 1.2 },
  title: { color: theme.colors.ink, fontSize: 27, fontWeight: '900', marginTop: 7 },
  card: { backgroundColor: theme.colors.white, borderWidth: 1, borderColor: theme.colors.border, borderRadius: 18, padding: 22, alignItems: 'center', marginTop: 22 },
  avatar: { width: 66, height: 66, borderRadius: 33, backgroundColor: theme.colors.greenSoft, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: theme.colors.green, fontSize: 25, fontWeight: '900' },
  email: { color: theme.colors.ink, fontSize: 15, fontWeight: '800', marginTop: 13 },
  status: { color: theme.colors.muted, fontSize: 12, marginTop: 5 },
  warning: { color: theme.colors.danger, fontSize: 11, marginTop: 12, textAlign: 'center' },
  primaryButton: { width: '100%', backgroundColor: theme.colors.green, borderRadius: 11, padding: 13, alignItems: 'center', marginTop: 20 },
  primaryText: { color: theme.colors.white, fontWeight: '800', fontSize: 13 },
  secondaryButton: { width: '100%', borderWidth: 1, borderColor: theme.colors.green, borderRadius: 11, padding: 13, alignItems: 'center', marginTop: 10 },
  secondaryText: { color: theme.colors.green, fontWeight: '800', fontSize: 13 },
});

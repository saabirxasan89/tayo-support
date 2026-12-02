import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { useAuth } from '@/providers/auth-provider';
import { theme } from '@/theme';

const highlights = [
  { icon: '💼', title: 'Shaqo raadis', subtitle: 'Raadi fursado shaqo' },
  { icon: '🏢', title: 'Ganacsiyo', subtitle: 'Soo hel ganacsiyo' },
  { icon: '🎓', title: 'Tababar', subtitle: 'Kobci xirfadahaaga' },
  { icon: '🎧', title: 'Taageero', subtitle: 'Hel caawimaad' },
];

export default function HomeScreen() {
  const { user } = useAuth();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.brand}>TAYO <Text style={styles.brandAccent}>SUPPORT</Text></Text>
          <Text style={styles.greeting}>Ku soo dhawoow TAYO</Text>
        </View>
        <TouchableOpacity style={styles.avatar} onPress={() => router.push('/profile')}>
          <Text style={styles.avatarText}>{user?.email?.[0]?.toUpperCase() ?? 'T'}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.hero}>
        <Text style={styles.eyebrow}>HAL MEEL • TOBAN ADEEG</Text>
        <Text style={styles.heroTitle}>Fursadahaaga oo dhan, hal meel.</Text>
        <Text style={styles.heroBody}>
          TAYO waxay isku xiraysaa shaqo-doonayaasha, ganacsiyada iyo adeeg-bixiyeyaasha.
        </Text>
        <TouchableOpacity style={styles.heroButton} onPress={() => router.push('/services')}>
          <Text style={styles.heroButtonText}>Sahmi adeegyada</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.sectionHeading}>
        <Text style={styles.sectionTitle}>Adeegyada muhiimka ah</Text>
        <TouchableOpacity onPress={() => router.push('/services')}>
          <Text style={styles.seeAll}>Dhammaan</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.grid}>
        {highlights.map((item) => (
          <TouchableOpacity key={item.title} style={styles.card} onPress={() => router.push('/services')}>
            <Text style={styles.cardIcon}>{item.icon}</Text>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.notice}>
        <Text style={styles.noticeTitle}>Ku bilow akoonkaaga</Text>
        <Text style={styles.noticeBody}>
          Soo gal si aad u maamusho codsiyadaada, shaqooyinka iyo adeegyada aad isticmaasho.
        </Text>
        {!user && (
          <TouchableOpacity style={styles.outlineButton} onPress={() => router.push('/login')}>
            <Text style={styles.outlineButtonText}>Soo gal / Is diiwaangeli</Text>
          </TouchableOpacity>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, paddingBottom: 36 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 22 },
  brand: { color: theme.colors.green, fontSize: 19, fontWeight: '900', letterSpacing: 0.4 },
  brandAccent: { color: theme.colors.gold },
  greeting: { color: theme.colors.muted, marginTop: 5, fontSize: 13 },
  avatar: { width: 42, height: 42, borderRadius: 21, backgroundColor: theme.colors.greenSoft, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: theme.colors.green, fontSize: 17, fontWeight: '800' },
  hero: { backgroundColor: theme.colors.green, borderRadius: 20, padding: 22, marginBottom: 26 },
  eyebrow: { color: '#D9C18D', fontSize: 10, fontWeight: '800', letterSpacing: 1.2 },
  heroTitle: { color: theme.colors.white, fontSize: 27, lineHeight: 33, fontWeight: '800', marginTop: 12 },
  heroBody: { color: '#E0EAE3', fontSize: 13, lineHeight: 20, marginTop: 10 },
  heroButton: { alignSelf: 'flex-start', backgroundColor: theme.colors.gold, borderRadius: 10, paddingHorizontal: 15, paddingVertical: 11, marginTop: 18 },
  heroButtonText: { color: theme.colors.green, fontWeight: '800', fontSize: 12 },
  sectionHeading: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 13 },
  sectionTitle: { color: theme.colors.ink, fontSize: 17, fontWeight: '800' },
  seeAll: { color: theme.colors.green, fontSize: 12, fontWeight: '700' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 11 },
  card: { width: '48%', flexGrow: 1, backgroundColor: theme.colors.white, borderColor: theme.colors.border, borderWidth: 1, borderRadius: 15, padding: 15 },
  cardIcon: { fontSize: 24, marginBottom: 10 },
  cardTitle: { color: theme.colors.ink, fontSize: 14, fontWeight: '800' },
  cardSubtitle: { color: theme.colors.muted, fontSize: 11, marginTop: 5 },
  notice: { backgroundColor: theme.colors.greenSoft, borderRadius: 15, padding: 17, marginTop: 22 },
  noticeTitle: { color: theme.colors.green, fontSize: 15, fontWeight: '800' },
  noticeBody: { color: theme.colors.muted, fontSize: 12, lineHeight: 18, marginTop: 6 },
  outlineButton: { borderWidth: 1, borderColor: theme.colors.green, borderRadius: 9, padding: 11, alignItems: 'center', marginTop: 13 },
  outlineButtonText: { color: theme.colors.green, fontWeight: '800', fontSize: 12 },
});

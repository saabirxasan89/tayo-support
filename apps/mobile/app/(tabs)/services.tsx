import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { theme } from '@/theme';

const services = [
  ['💼', 'Shaqo raadis', 'Raadi fursado shaqo oo la xaqiijiyey.'],
  ['👥', 'Shaqaale qorid', 'Ganacsiyadu ha helaan shaqaale ku habboon.'],
  ['🎧', 'Taageerada macaamiisha', 'Su’aalo, cabashooyin iyo caawimaad.'],
  ['🛍️', 'Suuqa adeegyada', 'Soo bandhig ama hel adeegyo.'],
  ['🎟️', 'Dhacdooyin', 'Soo hel munaasabadaha iyo diiwaangelinta.'],
  ['🎓', 'Tababar iyo koorsooyin', 'Baro xirfado cusub.'],
  ['🏢', 'Diiwaanka ganacsiyada', 'Raadi ganacsiyada iyo shirkadaha.'],
  ['📣', 'Xayeysiin', 'Suuqgee adeegga ama ganacsigaaga.'],
  ['📅', 'Ballamo', 'La ballanso adeeg-bixiyeyaasha.'],
  ['📊', 'Maamulka ganacsiga', 'Maamul hawlaha iyo ololayaasha.'],
];

export default function ServicesScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.kicker}>TAYO SUPPORT</Text>
      <Text style={styles.title}>Tobanka adeeg</Text>
      <Text style={styles.subtitle}>Hal platform oo isku xira dadka iyo ganacsiyada.</Text>
      {services.map(([icon, title, description]) => (
        <View key={title} style={styles.item}>
          <View style={styles.iconBox}><Text style={styles.icon}>{icon}</Text></View>
          <View style={styles.copy}>
            <Text style={styles.itemTitle}>{title}</Text>
            <Text style={styles.description}>{description}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, paddingBottom: 36 },
  kicker: { color: theme.colors.gold, fontSize: 10, fontWeight: '900', letterSpacing: 1.3 },
  title: { color: theme.colors.ink, fontSize: 27, fontWeight: '900', marginTop: 7 },
  subtitle: { color: theme.colors.muted, fontSize: 13, marginTop: 7, marginBottom: 20 },
  item: { flexDirection: 'row', alignItems: 'center', backgroundColor: theme.colors.white, borderWidth: 1, borderColor: theme.colors.border, borderRadius: 14, padding: 13, marginBottom: 10 },
  iconBox: { width: 43, height: 43, borderRadius: 12, backgroundColor: theme.colors.greenSoft, alignItems: 'center', justifyContent: 'center' },
  icon: { fontSize: 21 },
  copy: { flex: 1, marginLeft: 12 },
  itemTitle: { color: theme.colors.ink, fontWeight: '800', fontSize: 14 },
  description: { color: theme.colors.muted, fontSize: 11, marginTop: 4, lineHeight: 16 },
});

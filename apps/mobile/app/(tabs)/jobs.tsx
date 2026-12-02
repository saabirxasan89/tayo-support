import { StyleSheet, Text, View } from 'react-native';

import { theme } from '@/theme';

export default function JobsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.kicker}>FURSADA SHAQO</Text>
      <Text style={styles.title}>Shaqooyin</Text>
      <View style={styles.empty}>
        <Text style={styles.icon}>💼</Text>
        <Text style={styles.emptyTitle}>Shaqooyinka si toos ah ayaa halkan uga muuqan doona</Text>
        <Text style={styles.body}>
          Qaybtan waxay diyaar u tahay in lagu xiro job_posts-ka Supabase. Marka xigta waxaan ku dari doonaa raadinta, filters iyo codsiga shaqada.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  kicker: { color: theme.colors.gold, fontSize: 10, fontWeight: '900', letterSpacing: 1.2 },
  title: { color: theme.colors.ink, fontSize: 27, fontWeight: '900', marginTop: 7 },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 24 },
  icon: { fontSize: 38, marginBottom: 14 },
  emptyTitle: { color: theme.colors.ink, fontSize: 16, fontWeight: '800', textAlign: 'center' },
  body: { color: theme.colors.muted, fontSize: 12, lineHeight: 19, textAlign: 'center', marginTop: 9 },
});

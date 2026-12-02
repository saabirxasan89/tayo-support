import { useEffect, useState } from 'react';
import { router } from 'expo-router';
import { ActivityIndicator, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { supabase } from '@/lib/supabase';
import { theme } from '@/theme';

type EventItem = { id: string; title: string; description: string; venue: string | null; city: string; starts_at: string; ticket_price: number; currency: string };

export default function EventsScreen() {
  const [items, setItems] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    async function load() {
      if (!supabase) { setError('Supabase environment variables lama dejin.'); setLoading(false); return; }
      const { data, error: queryError } = await supabase.from('events')
        .select('id,title,description,venue,city,starts_at,ticket_price,currency')
        .eq('status', 'published').gte('starts_at', new Date().toISOString()).order('starts_at', { ascending: true });
      if (!active) return;
      if (queryError) setError(queryError.message);
      else setItems((data ?? []) as EventItem[]);
      setLoading(false);
    }
    void load();
    return () => { active = false; };
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>‹ Dib u noqo</Text></TouchableOpacity>
      <Text style={styles.kicker}>TAYO SUPPORT</Text>
      <Text style={styles.title}>Dhacdooyinka</Text>
      <Text style={styles.subtitle}>Munaasabadaha la daabacay ee soo socda.</Text>
      {loading && <ActivityIndicator color={theme.colors.green} style={styles.loader} />}
      {!!error && <Text style={styles.error}>{error}</Text>}
      {!loading && !error && items.length === 0 && <Text style={styles.empty}>Hadda ma jiraan dhacdooyin la daabacay oo soo socda.</Text>}
      {items.map((item) => (
        <View key={item.id} style={styles.card}>
          <Text style={styles.eventTitle}>{item.title}</Text>
          <Text style={styles.meta}>{item.city}{item.venue ? ' · ' + item.venue : ''}</Text>
          <Text style={styles.date}>{new Date(item.starts_at).toLocaleString()}</Text>
          <Text style={styles.description}>{item.description}</Text>
          <Text style={styles.price}>{Number(item.ticket_price) === 0 ? 'Bilaash' : Number(item.ticket_price).toFixed(2) + ' ' + item.currency}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, paddingBottom: 36 },
  back: { color: theme.colors.green, fontSize: 13, fontWeight: '800', marginBottom: 18 },
  kicker: { color: theme.colors.gold, fontSize: 10, fontWeight: '900', letterSpacing: 1.2 },
  title: { color: theme.colors.ink, fontSize: 27, fontWeight: '900', marginTop: 7 },
  subtitle: { color: theme.colors.muted, fontSize: 13, marginTop: 7, marginBottom: 20 },
  loader: { marginTop: 30 },
  error: { color: theme.colors.danger, fontSize: 12 },
  empty: { color: theme.colors.muted, fontSize: 13, lineHeight: 19, marginTop: 15 },
  card: { backgroundColor: theme.colors.white, borderWidth: 1, borderColor: theme.colors.border, borderRadius: 15, padding: 16, marginBottom: 12 },
  eventTitle: { color: theme.colors.ink, fontSize: 15, fontWeight: '800' },
  meta: { color: theme.colors.green, fontSize: 11, fontWeight: '700', marginTop: 6 },
  date: { color: theme.colors.muted, fontSize: 11, marginTop: 5 },
  description: { color: theme.colors.muted, fontSize: 12, lineHeight: 18, marginTop: 10 },
  price: { color: theme.colors.ink, fontSize: 12, fontWeight: '800', marginTop: 12 },
});

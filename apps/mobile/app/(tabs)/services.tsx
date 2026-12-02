import { useEffect, useState } from 'react';
import { router } from 'expo-router';
import { ActivityIndicator, Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { supabase } from '@/lib/supabase';
import { theme } from '@/theme';

type Service = { code: string; name: string; description: string; sort_order: number };
const icons: Record<string, string> = {
  job_seeking: '💼', recruitment: '👥', customer_support: '🎧',
  services_marketplace: '🛍️', events: '🎟️', courses: '🎓',
  business_directory: '🏢', advertising: '📣', appointments: '📅',
  business_management: '📊',
};

export default function ServicesScreen() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    async function load() {
      if (!supabase) {
        setError('Ku dar Supabase environment variables si adeegyada live-ka loo soo bandhigo.');
        setLoading(false);
        return;
      }
      const { data, error: queryError } = await supabase
        .from('service_catalog')
        .select('code,name,description,sort_order')
        .eq('is_enabled', true)
        .order('sort_order', { ascending: true });
      if (!active) return;
      if (queryError) setError(queryError.message);
      else setServices((data ?? []) as Service[]);
      setLoading(false);
    }
    void load();
    return () => { active = false; };
  }, []);

  function openService(code: string) {
    if (code === 'job_seeking' || code === 'recruitment') router.push('/jobs');
    else if (code === 'customer_support') router.push('/support');
    else if (code === 'events') router.push('/events');
    else if (code === 'courses') router.push('/courses');
    else Alert.alert('Adeegga TAYO', 'Qaybtan waxaa lagu xiri doonaa xogta live-ka marxaladda xigta.');
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.kicker}>TAYO SUPPORT</Text>
      <Text style={styles.title}>Tobanka adeeg</Text>
      <Text style={styles.subtitle}>Liiskan waxaa si toos ah looga soo akhriyaa Supabase.</Text>
      {loading && <ActivityIndicator color={theme.colors.green} style={styles.loader} />}
      {!!error && <Text style={styles.error}>{error}</Text>}
      {!loading && !error && services.length === 0 && <Text style={styles.empty}>Weli adeegyo la hawlgeliyey lama helin.</Text>}
      {services.map((service) => (
        <TouchableOpacity key={service.code} style={styles.item} onPress={() => openService(service.code)}>
          <View style={styles.iconBox}><Text style={styles.icon}>{icons[service.code] ?? '✨'}</Text></View>
          <View style={styles.copy}>
            <Text style={styles.itemTitle}>{service.name}</Text>
            <Text style={styles.description}>{service.description}</Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, paddingBottom: 36 },
  kicker: { color: theme.colors.gold, fontSize: 10, fontWeight: '900', letterSpacing: 1.3 },
  title: { color: theme.colors.ink, fontSize: 27, fontWeight: '900', marginTop: 7 },
  subtitle: { color: theme.colors.muted, fontSize: 13, marginTop: 7, marginBottom: 20 },
  loader: { marginTop: 35 },
  error: { color: theme.colors.danger, fontSize: 12, lineHeight: 18 },
  empty: { color: theme.colors.muted, fontSize: 13, marginTop: 20 },
  item: { flexDirection: 'row', alignItems: 'center', backgroundColor: theme.colors.white, borderWidth: 1, borderColor: theme.colors.border, borderRadius: 14, padding: 13, marginBottom: 10 },
  iconBox: { width: 43, height: 43, borderRadius: 12, backgroundColor: theme.colors.greenSoft, alignItems: 'center', justifyContent: 'center' },
  icon: { fontSize: 21 },
  copy: { flex: 1, marginLeft: 12 },
  itemTitle: { color: theme.colors.ink, fontWeight: '800', fontSize: 14 },
  description: { color: theme.colors.muted, fontSize: 11, marginTop: 4, lineHeight: 16 },
  arrow: { color: theme.colors.green, fontSize: 25, paddingLeft: 8 },
});

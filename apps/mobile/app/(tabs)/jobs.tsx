import { useCallback, useEffect, useState } from 'react';
import { router } from 'expo-router';
import { ActivityIndicator, Alert, RefreshControl, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { supabase } from '@/lib/supabase';
import { useAuth } from '@/providers/auth-provider';
import { theme } from '@/theme';

type Job = {
  id: string;
  title: string;
  description: string;
  location: string;
  employment_type: string;
  created_at: string;
};

const employmentLabels: Record<string, string> = {
  full_time: 'Full-time',
  part_time: 'Part-time',
  contract: 'Contract',
  internship: 'Internship',
  remote: 'Remote',
};

export default function JobsScreen() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  const loadJobs = useCallback(async () => {
    if (!supabase) {
      setError('Supabase lama habeyn. Ku dar mobile environment variables.');
      setLoading(false);
      setRefreshing(false);
      return;
    }
    const { data, error: queryError } = await supabase
      .from('job_posts')
      .select('id,title,description,location,employment_type,created_at')
      .eq('status', 'published')
      .order('created_at', { ascending: false });
    if (queryError) setError(queryError.message);
    else {
      setError('');
      setJobs((data ?? []) as Job[]);
    }
    setLoading(false);
    setRefreshing(false);
  }, []);

  useEffect(() => { void loadJobs(); }, [loadJobs]);

  async function apply(job: Job) {
    if (!user) {
      Alert.alert('Soo gal marka hore', 'Waxaad u baahan tahay akoon si aad shaqo u codsato.', [
        { text: 'Hadda ma aha', style: 'cancel' },
        { text: 'Soo gal', onPress: () => router.push('/login') },
      ]);
      return;
    }
    if (!supabase) return;
    const { error: insertError } = await supabase.from('job_applications').insert({
      job_id: job.id,
      applicant_id: user.id,
      cover_letter: '',
    });
    if (insertError) {
      Alert.alert('Codsiga ma gudbin', insertError.message);
      return;
    }
    Alert.alert('Waa la gudbiyey', 'Codsigaaga shaqada waa la diiwaangeliyey.');
  }

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); void loadJobs(); }} tintColor={theme.colors.green} />}
    >
      <Text style={styles.kicker}>FURSADAHA SHAQO</Text>
      <Text style={styles.title}>Shaqooyin</Text>
      <Text style={styles.subtitle}>Shaqooyinka la ansixiyey ee TAYO.</Text>
      {loading && <ActivityIndicator color={theme.colors.green} style={styles.loader} />}
      {!!error && <Text style={styles.error}>{error}</Text>}
      {!loading && !error && jobs.length === 0 && (
        <View style={styles.empty}>
          <Text style={styles.icon}>💼</Text>
          <Text style={styles.emptyTitle}>Hadda shaqooyin la daabacay ma jiraan</Text>
          <Text style={styles.body}>Marka shaqo-bixiyeyaashu daabacaan shaqooyin la ansixiyey, halkan ayay ka soo muuqan doonaan.</Text>
        </View>
      )}
      {jobs.map((job) => (
        <View key={job.id} style={styles.card}>
          <Text style={styles.jobTitle}>{job.title}</Text>
          <Text style={styles.meta}>{job.location} · {employmentLabels[job.employment_type] ?? job.employment_type}</Text>
          <Text style={styles.description} numberOfLines={4}>{job.description}</Text>
          <TouchableOpacity style={styles.button} onPress={() => void apply(job)}>
            <Text style={styles.buttonText}>Codso shaqadan</Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, paddingBottom: 36 },
  kicker: { color: theme.colors.gold, fontSize: 10, fontWeight: '900', letterSpacing: 1.2 },
  title: { color: theme.colors.ink, fontSize: 27, fontWeight: '900', marginTop: 7 },
  subtitle: { color: theme.colors.muted, fontSize: 13, marginTop: 7, marginBottom: 20 },
  loader: { marginTop: 35 },
  error: { color: theme.colors.danger, fontSize: 12, lineHeight: 18 },
  empty: { alignItems: 'center', paddingHorizontal: 22, paddingVertical: 60 },
  icon: { fontSize: 38, marginBottom: 14 },
  emptyTitle: { color: theme.colors.ink, fontSize: 16, fontWeight: '800', textAlign: 'center' },
  body: { color: theme.colors.muted, fontSize: 12, lineHeight: 19, textAlign: 'center', marginTop: 9 },
  card: { backgroundColor: theme.colors.white, borderColor: theme.colors.border, borderWidth: 1, borderRadius: 15, padding: 16, marginBottom: 12 },
  jobTitle: { color: theme.colors.ink, fontSize: 15, fontWeight: '800' },
  meta: { color: theme.colors.green, fontSize: 11, fontWeight: '700', marginTop: 6 },
  description: { color: theme.colors.muted, fontSize: 12, lineHeight: 18, marginTop: 10 },
  button: { backgroundColor: theme.colors.green, alignSelf: 'flex-start', borderRadius: 9, paddingHorizontal: 14, paddingVertical: 10, marginTop: 14 },
  buttonText: { color: theme.colors.white, fontSize: 12, fontWeight: '800' },
});

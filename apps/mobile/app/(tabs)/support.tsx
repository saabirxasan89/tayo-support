import { useCallback, useEffect, useState } from 'react';
import { router } from 'expo-router';
import { ActivityIndicator, Alert, RefreshControl, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

import { supabase } from '@/lib/supabase';
import { useAuth } from '@/providers/auth-provider';
import { theme } from '@/theme';

type Ticket = { id: string; subject: string; status: string; priority: string; created_at: string };
const statusLabels: Record<string, string> = {
  open: 'Furan', in_progress: 'Socda', waiting_customer: 'Jawaab sugaya',
  resolved: 'La xalliyey', closed: 'Xiran',
};

export default function SupportScreen() {
  const { user } = useAuth();
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  const loadTickets = useCallback(async () => {
    if (!supabase || !user) {
      setTickets([]);
      setLoading(false);
      setRefreshing(false);
      return;
    }
    const { data, error: queryError } = await supabase
      .from('support_tickets')
      .select('id,subject,status,priority,created_at')
      .eq('customer_id', user.id)
      .order('created_at', { ascending: false });
    if (queryError) setError(queryError.message);
    else {
      setError('');
      setTickets((data ?? []) as Ticket[]);
    }
    setLoading(false);
    setRefreshing(false);
  }, [user]);

  useEffect(() => { void loadTickets(); }, [loadTickets]);

  async function submitTicket() {
    if (!user) {
      router.push('/login');
      return;
    }
    if (!supabase) {
      Alert.alert('Backend lama diyaarin', 'Supabase environment variables lama dejin.');
      return;
    }
    if (!subject.trim() || !message.trim()) {
      Alert.alert('Xog maqan', 'Geli cinwaanka iyo faahfaahinta codsiga.');
      return;
    }
    setSaving(true);
    try {
      const { data: ticket, error: ticketError } = await supabase
        .from('support_tickets')
        .insert({ customer_id: user.id, subject: subject.trim(), channel: 'in_app', priority: 'normal' })
        .select('id')
        .single();
      if (ticketError) throw ticketError;

      const { error: messageError } = await supabase.from('ticket_messages').insert({
        ticket_id: ticket.id,
        sender_id: user.id,
        message: message.trim(),
      });
      if (messageError) {
        Alert.alert('Codsiga qayb ahaan waa la sameeyey', 'Ticket-ka waa la abuuray, laakiin fariinta koowaad ma kaydsamin. Fadlan isku day inaad mar kale dirto.');
        await loadTickets();
        return;
      }

      setSubject('');
      setMessage('');
      Alert.alert('Waa la gudbiyey', 'Codsigaaga taageerada waa la diiwaangeliyey.');
      await loadTickets();
    } catch (err) {
      Alert.alert('Khalad', err instanceof Error ? err.message : 'Codsiga lama gudbin.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); void loadTickets(); }} tintColor={theme.colors.green} />}
    >
      <Text style={styles.kicker}>CAAWIMAAD</Text>
      <Text style={styles.title}>Taageerada macaamiisha</Text>
      <Text style={styles.subtitle}>Su’aal ama cabasho u dir kooxda TAYO.</Text>
      {!user ? (
        <View style={styles.card}>
          <Text style={styles.body}>Soo gal akoonkaaga si aad u furato codsi taageero oo gaar kuu ah.</Text>
          <TouchableOpacity style={styles.button} onPress={() => router.push('/login')}>
            <Text style={styles.buttonText}>Soo gal</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <View style={styles.card}>
            <Text style={styles.formTitle}>Codsi cusub</Text>
            <Text style={styles.label}>Cinwaanka</Text>
            <TextInput style={styles.input} value={subject} onChangeText={setSubject} placeholder="Maxaa kaa caawin karnaa?" />
            <Text style={styles.label}>Faahfaahinta</Text>
            <TextInput style={[styles.input, styles.multiline]} value={message} onChangeText={setMessage} multiline textAlignVertical="top" placeholder="Sharax arrintaada..." />
            <TouchableOpacity style={[styles.button, saving && styles.disabled]} onPress={() => void submitTicket()} disabled={saving}>
              {saving ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Gudbi codsiga</Text>}
            </TouchableOpacity>
          </View>
          <Text style={styles.sectionTitle}>Codsiyadayda</Text>
          {loading && <ActivityIndicator color={theme.colors.green} style={styles.loader} />}
          {!!error && <Text style={styles.error}>{error}</Text>}
          {!loading && !error && tickets.length === 0 && <Text style={styles.body}>Weli codsi taageero ma aadan furin.</Text>}
          {tickets.map((ticket) => (
            <View key={ticket.id} style={styles.ticket}>
              <Text style={styles.ticketTitle}>{ticket.subject}</Text>
              <Text style={styles.meta}>{statusLabels[ticket.status] ?? ticket.status} · {ticket.priority}</Text>
            </View>
          ))}
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, paddingBottom: 36 },
  kicker: { color: theme.colors.gold, fontSize: 10, fontWeight: '900', letterSpacing: 1.2 },
  title: { color: theme.colors.ink, fontSize: 25, fontWeight: '900', marginTop: 7 },
  subtitle: { color: theme.colors.muted, fontSize: 13, marginTop: 7, marginBottom: 18 },
  card: { backgroundColor: theme.colors.white, borderColor: theme.colors.border, borderWidth: 1, borderRadius: 15, padding: 16, marginBottom: 20 },
  formTitle: { color: theme.colors.ink, fontSize: 15, fontWeight: '800' },
  label: { color: theme.colors.ink, fontSize: 12, fontWeight: '700', marginTop: 14, marginBottom: 6 },
  input: { borderWidth: 1, borderColor: theme.colors.border, borderRadius: 10, padding: 12, color: theme.colors.ink, fontSize: 13 },
  multiline: { minHeight: 105 },
  button: { backgroundColor: theme.colors.green, borderRadius: 10, padding: 13, alignItems: 'center', marginTop: 15 },
  disabled: { opacity: 0.6 },
  buttonText: { color: theme.colors.white, fontWeight: '800', fontSize: 12 },
  body: { color: theme.colors.muted, fontSize: 12, lineHeight: 18 },
  sectionTitle: { color: theme.colors.ink, fontSize: 16, fontWeight: '800', marginBottom: 10 },
  loader: { marginTop: 15 },
  error: { color: theme.colors.danger, fontSize: 12 },
  ticket: { backgroundColor: theme.colors.white, borderWidth: 1, borderColor: theme.colors.border, borderRadius: 12, padding: 14, marginBottom: 9 },
  ticketTitle: { color: theme.colors.ink, fontSize: 13, fontWeight: '800' },
  meta: { color: theme.colors.muted, fontSize: 11, marginTop: 5 },
});

import { Link, useLocalSearchParams } from 'expo-router';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useEvents } from '../../hooks/useEvents';
import { HolidayNote } from '../../components/HolidayNote';
import ChatPanel from '../../components/ChatPanel';

export default function EventDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data, isPending, isError, error, refetch } = useEvents();

  if (isPending) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" />
        <Text style={styles.info}>Loading events</Text>
      </View>
    );
  }

  if (isError) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Could not load events</Text>
        <Text style={styles.info}>{error.message}</Text>
        <Pressable style={styles.retryButton} onPress={() => refetch()}>
          <Text style={styles.retryText}>Try again</Text>
        </Pressable>
      </View>
    );
  }

  const event = data?.find((item) => item.id === Number(id));

  if (!event) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Event not found</Text>
        <Text style={styles.info}>No event with id {id}.</Text>
        <Link href="/events" style={styles.link}>
          Back to events
        </Link>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.title}>{event.title}</Text>
      <Text style={styles.info}>Date: {event.date}</Text>
      <HolidayNote date={event.date} />
      <Text style={styles.info}>Place: {event.place}</Text>
      <Text style={styles.info}>Available seats: {event.seats}</Text>

      <ChatPanel eventId={event.id} eventTitle={event.title} />

      <Link href="/events" style={styles.link}>
        Back to events
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  container: {
    padding: 24,
    gap: 12,
  },
  title: {
    color: '#252B38',
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  info: {
    color: '#444C5A',
    fontSize: 17,
    marginBottom: 12,
  },
  link: {
    color: '#2450D8',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 20,
  },
  retryButton: {
    backgroundColor: '#2450D8',
    minHeight: 44,
    paddingHorizontal: 24,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },
  retryText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});

import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import BigButton from '@/components/big-button';
import BookingCard from '@/components/booking-card';
import { colors, fontSize, spacing } from '@/constants/theme';
import { Booking } from '@/models/booking';
import { useBooking } from '@/state/booking-context';
import { askYesNo } from '@/utils/confirm-dialog';
import { minutesFromNow } from '@/utils/dates';

// "2026-12-25" + "19:00" → "2026-12-25 19:00", which sorts correctly as text.
function sortKey(b: Booking): string {
  return `${b.date} ${b.time}`;
}

export default function MyBookingsScreen() {
  const { bookings, loaded, cancelBooking } = useBooking();

  if (!loaded) {
    return <Text style={styles.message}>Loading…</Text>;
  }

  const isUpcoming = (b: Booking) => b.status !== 'cancelled' && minutesFromNow(b.date, b.time) > 0;
  const upcoming = bookings.filter(isUpcoming).sort((a, b) => sortKey(a).localeCompare(sortKey(b)));
  const past = bookings.filter((b) => !isUpcoming(b)).sort((a, b) => sortKey(b).localeCompare(sortKey(a)));

  if (bookings.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.message}>You have no bookings yet.</Text>
        <BigButton title="Book a table" onPress={() => router.push('/book')} />
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.heading}>Upcoming</Text>
      {upcoming.length === 0 && <Text style={styles.muted}>No upcoming bookings.</Text>}
      {upcoming.map((b) => (
        <BookingCard
          key={b.id}
          booking={b}
          onCancel={() => askYesNo('Cancel this booking?', 'Yes, cancel', 'Keep it', () => cancelBooking(b.id))}
        />
      ))}

      {past.length > 0 && <Text style={styles.heading}>Past and cancelled</Text>}
      {past.map((b) => (
        <BookingCard key={b.id} booking={b} faded />
      ))}

      <BigButton title="Book another table" variant="secondary" onPress={() => router.push('/book')} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: spacing.medium, paddingBottom: 40 },
  heading: {
    fontSize: fontSize.heading,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: spacing.small,
    marginBottom: spacing.small,
  },
  muted: { fontSize: fontSize.body, color: colors.muted, marginBottom: spacing.medium },
  empty: { flex: 1, justifyContent: 'center', padding: spacing.large },
  message: { fontSize: fontSize.body, color: colors.text, textAlign: 'center', padding: spacing.large },
});

import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import BigButton from '@/components/big-button';
import { colors, fontSize, spacing } from '@/constants/theme';
import { describeItems, kitchenStartTime, total } from '@/models/pre-order';
import { useBooking } from '@/state/booking-context';
import { dayLabel } from '@/utils/dates';
import { formatUzs } from '@/utils/format';

// Close this screen and open a tab.
function goTo(tab: '/' | '/bookings') {
  router.dismissAll();
  router.navigate(tab);
}

export default function ConfirmedScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { bookings } = useBooking();
  const booking = bookings.find((b) => b.id === id);

  if (!booking) {
    return <Text style={styles.text}>Booking not found.</Text>;
  }

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.circle}>
        <Text style={styles.check}>✓</Text>
      </View>
      <Text style={styles.title}>Your table is booked!</Text>
      <Text style={styles.label}>Confirmation number</Text>
      <Text style={styles.number}>{booking.confirmationNumber}</Text>

      <View style={styles.card}>
        <Text style={styles.text}>
          📅 {dayLabel(booking.date)} at {booking.time}
        </Text>
        <Text style={styles.text}>
          🍽 Table {booking.tableNumber} · {booking.guests} {booking.guests === 1 ? 'guest' : 'guests'}
        </Text>
        <Text style={styles.text}>👤 {booking.customer.name}</Text>
        {booking.preOrder ? (
          <>
            <Text style={styles.subtitle}>Your pre-order</Text>
            {describeItems(booking.preOrder).map((line) => (
              <Text key={line} style={styles.text}>
                {line}
              </Text>
            ))}
            <Text style={styles.total}>Total: {formatUzs(total(booking.preOrder))}</Text>
            <Text style={styles.muted}>
              The kitchen starts cooking at {kitchenStartTime(booking.preOrder, booking.time)}, so your food is ready
              when you arrive.
            </Text>
          </>
        ) : (
          <Text style={styles.muted}>No pre-order. You can order at the restaurant.</Text>
        )}
      </View>

      <BigButton title="My bookings" onPress={() => goTo('/bookings')} />
      <BigButton title="Home" variant="secondary" onPress={() => goTo('/')} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: spacing.large, alignItems: 'stretch' },
  circle: {
    alignSelf: 'center',
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.success,
    alignItems: 'center',
    justifyContent: 'center',
  },
  check: { fontSize: 56, color: '#FFFFFF', fontWeight: 'bold' },
  title: { fontSize: fontSize.title, fontWeight: 'bold', color: colors.text, textAlign: 'center', marginTop: 16 },
  label: { fontSize: fontSize.body, color: colors.muted, textAlign: 'center', marginTop: 16 },
  number: { fontSize: 40, fontWeight: 'bold', color: colors.primary, textAlign: 'center', letterSpacing: 2 },
  card: {
    backgroundColor: colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.medium,
    marginVertical: spacing.large,
  },
  subtitle: { fontSize: fontSize.heading, fontWeight: 'bold', color: colors.text, marginTop: 12, marginBottom: 4 },
  text: { fontSize: fontSize.body, color: colors.text, marginVertical: 3 },
  total: { fontSize: fontSize.heading, fontWeight: 'bold', color: colors.primary, marginTop: 8 },
  muted: { fontSize: fontSize.small, color: colors.muted, marginTop: 6 },
});

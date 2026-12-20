import { StyleSheet, Text, View } from 'react-native';

import BigButton from '@/components/big-button';
import { colors, fontSize } from '@/constants/theme';
import { Booking, BookingStatus } from '@/models/booking';
import { describeItems, total } from '@/models/pre-order';
import { dayLabel } from '@/utils/dates';
import { formatUzs } from '@/utils/format';

const STATUS_COLORS: Record<BookingStatus, string> = {
  requested: colors.accent,
  confirmed: colors.success,
  cancelled: colors.danger,
};

const STATUS_LABELS: Record<BookingStatus, string> = {
  requested: 'Requested',
  confirmed: 'Confirmed',
  cancelled: 'Cancelled',
};

type Props = {
  booking: Booking;
  onCancel?: () => void; // no cancel button if missing
  faded?: boolean; // past and cancelled bookings are shown greyer
};

export default function BookingCard({ booking, onCancel, faded = false }: Props) {
  return (
    <View style={[styles.card, faded && styles.faded]}>
      <View style={styles.top}>
        <Text style={styles.when}>
          {dayLabel(booking.date)} · {booking.time}
        </Text>
        <Text style={[styles.badge, { backgroundColor: STATUS_COLORS[booking.status] }]}>
          {STATUS_LABELS[booking.status]}
        </Text>
      </View>
      <Text style={styles.text}>
        {booking.confirmationNumber} · Table {booking.tableNumber} · {booking.guests}{' '}
        {booking.guests === 1 ? 'guest' : 'guests'}
      </Text>
      <Text style={styles.muted}>
        {booking.customer.name}, {booking.customer.phone}
      </Text>

      {booking.preOrder ? (
        <View style={styles.dishes}>
          {describeItems(booking.preOrder).map((line) => (
            <Text key={line} style={styles.text}>
              • {line}
            </Text>
          ))}
          <Text style={styles.total}>Pre-order: {formatUzs(total(booking.preOrder))}</Text>
        </View>
      ) : (
        <Text style={styles.muted}>No pre-order</Text>
      )}

      {onCancel && <BigButton title="Cancel booking" variant="secondary" onPress={onCancel} />}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    marginBottom: 12,
  },
  faded: { opacity: 0.6 },
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 },
  when: { fontSize: fontSize.heading, fontWeight: 'bold', color: colors.text, flexShrink: 1 },
  badge: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    overflow: 'hidden',
    marginLeft: 8,
  },
  text: { fontSize: fontSize.body, color: colors.text, marginVertical: 2 },
  muted: { fontSize: fontSize.small, color: colors.muted, marginVertical: 2 },
  dishes: { marginTop: 6 },
  total: { fontSize: fontSize.body, fontWeight: 'bold', color: colors.primary, marginTop: 4 },
});

import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { colors, fontSize, spacing } from '@/constants/theme';
import { findMenuItem } from '@/data/menu';
import { describeItems, kitchenStartTime } from '@/models/pre-order';
import { dishTotals, kitchenOrders } from '@/services/kitchen';
import { useBooking } from '@/state/booking-context';
import { dayLabel } from '@/utils/dates';

export default function KitchenScreen() {
  const { bookings } = useBooking();
  const orders = kitchenOrders(bookings);
  const totals = dishTotals(orders);

  if (orders.length === 0) {
    return <Text style={styles.empty}>No pre-orders yet.</Text>;
  }

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={[styles.card, styles.summary]}>
        <Text style={styles.heading}>Dishes to cook</Text>
        {Object.keys(totals).map((id) => (
          <Text key={id} style={styles.text}>
            {totals[id]} × {findMenuItem(id)?.name ?? id}
          </Text>
        ))}
      </View>

      {orders.map((b) =>
        b.preOrder ? (
          <View key={b.id} style={styles.card}>
            <Text style={styles.when}>
              {dayLabel(b.date)} · {b.time} · Table {b.tableNumber}
            </Text>
            <Text style={styles.start}>Start cooking at {kitchenStartTime(b.preOrder, b.time)}</Text>
            {describeItems(b.preOrder).map((line) => (
              <Text key={line} style={styles.dish}>
                {line}
              </Text>
            ))}
            <Text style={styles.muted}>
              {b.confirmationNumber} · {b.guests} guests · {b.customer.name}, {b.customer.phone}
            </Text>
          </View>
        ) : null,
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: spacing.medium, paddingBottom: 40 },
  empty: { fontSize: fontSize.body, color: colors.muted, textAlign: 'center', padding: spacing.large },
  card: {
    backgroundColor: colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    marginBottom: 12,
  },
  summary: { backgroundColor: '#FFF1D6', borderColor: colors.accent, borderWidth: 2 },
  heading: { fontSize: fontSize.heading, fontWeight: 'bold', color: colors.text, marginBottom: 6 },
  when: { fontSize: fontSize.body, fontWeight: 'bold', color: colors.text },
  start: { fontSize: 24, fontWeight: 'bold', color: colors.primary, marginVertical: 6 },
  dish: { fontSize: 20, color: colors.text, marginVertical: 2 },
  text: { fontSize: fontSize.body, color: colors.text, marginVertical: 2 },
  muted: { fontSize: fontSize.small, color: colors.muted, marginTop: 8 },
});

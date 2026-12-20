// Kitchen from docs/uml/sequence-diagram.png
import { Booking } from '@/models/booking';
import { kitchenStartTime } from '@/models/pre-order';
import { minutesFromNow } from '@/utils/dates';

// sendToKitchen(): in the first version there is no server, so we only mark
// the pre-order as sent. The Kitchen screen reads the saved bookings.
export function sendToKitchen(booking: Booking): Booking {
  if (!booking.preOrder) {
    return booking;
  }
  return { ...booking, preOrder: { ...booking.preOrder, sentToKitchen: true } };
}

// Bookings the kitchen must cook for: confirmed, with a pre-order that was
// sent, and not in the past. Sorted by the time cooking must start.
export function kitchenOrders(bookings: Booking[]): Booking[] {
  const orders = bookings.filter(
    (b) =>
      b.status === 'confirmed' &&
      b.preOrder !== null &&
      b.preOrder.sentToKitchen &&
      minutesFromNow(b.date, b.time) > 0,
  );
  const startKey = (b: Booking) => `${b.date} ${b.preOrder ? kitchenStartTime(b.preOrder, b.time) : b.time}`;
  return orders.sort((a, b) => startKey(a).localeCompare(startKey(b)));
}

// How many of each dish to cook for all these orders: { "tashkent-plov": 3 }
export function dishTotals(orders: Booking[]): Record<string, number> {
  const totals: Record<string, number> = {};
  for (const booking of orders) {
    for (const item of booking.preOrder?.items ?? []) {
      totals[item.menuItemId] = (totals[item.menuItemId] ?? 0) + item.quantity;
    }
  }
  return totals;
}

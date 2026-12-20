import { Booking } from '@/models/booking';
import { kitchenStartTime } from '@/models/pre-order';
import { minutesFromNow } from '@/utils/dates';

export function sendToKitchen(booking: Booking): Booking {
  if (!booking.preOrder) {
    return booking;
  }
  return { ...booking, preOrder: { ...booking.preOrder, sentToKitchen: true } };
}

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

export function dishTotals(orders: Booking[]): Record<string, number> {
  const totals: Record<string, number> = {};
  for (const booking of orders) {
    for (const item of booking.preOrder?.items ?? []) {
      totals[item.menuItemId] = (totals[item.menuItemId] ?? 0) + item.quantity;
    }
  }
  return totals;
}

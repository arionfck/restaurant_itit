// Kitchen from docs/uml/sequence-diagram.png
import { Booking } from '@/models/booking';

// sendToKitchen(): in the first version there is no server, so we only mark
// the pre-order as sent. The Kitchen screen reads the saved bookings.
export function sendToKitchen(booking: Booking): Booking {
  if (!booking.preOrder) {
    return booking;
  }
  return { ...booking, preOrder: { ...booking.preOrder, sentToKitchen: true } };
}

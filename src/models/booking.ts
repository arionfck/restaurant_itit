// Booking class from docs/uml/class-diagram.png
import { Customer } from './customer';
import { PreOrder } from './pre-order';

export type BookingStatus = 'requested' | 'confirmed' | 'cancelled';

// The part of a booking that says which table is taken and when.
// Bookings and the mock busy slots both have these fields.
export type Reservation = {
  tableNumber: number;
  date: string; // "YYYY-MM-DD"
  time: string; // "HH:MM"
  status: BookingStatus;
};

export type Booking = Reservation & {
  id: string;
  confirmationNumber: string; // e.g. "SRK-4821"
  customer: Customer;
  guests: number;
  preOrder: PreOrder | null; // a booking has at most one pre-order
  createdAt: string; // ISO date and time
};

// confirm(): the booking is now sure.
export function confirm(booking: Booking): Booking {
  return { ...booking, status: 'confirmed' };
}

// cancel(): the table becomes free again.
export function cancel(booking: Booking): Booking {
  return { ...booking, status: 'cancelled' };
}

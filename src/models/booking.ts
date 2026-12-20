import { Customer } from './customer';
import { PreOrder } from './pre-order';

export type BookingStatus = 'requested' | 'confirmed' | 'cancelled';

export type Reservation = {
  tableNumber: number;
  date: string;
  time: string;
  status: BookingStatus;
};

export type Booking = Reservation & {
  id: string;
  confirmationNumber: string;
  customer: Customer;
  guests: number;
  preOrder: PreOrder | null;
  createdAt: string;
};

export function confirm(booking: Booking): Booking {
  return { ...booking, status: 'confirmed' };
}

export function cancel(booking: Booking): Booking {
  return { ...booking, status: 'cancelled' };
}

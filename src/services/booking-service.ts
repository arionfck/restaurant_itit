// BookingService from docs/uml/sequence-diagram.png
import { busySlotsFor } from '@/data/busy-slots';
import { TABLES } from '@/data/tables';
import { Booking, confirm, Reservation } from '@/models/booking';
import { Customer } from '@/models/customer';
import { PreOrder } from '@/models/pre-order';
import { isFree, Table } from '@/models/table';
import { sendToKitchen } from '@/services/kitchen';
import { minutesFromNow, TIME_SLOTS, toMinutes } from '@/utils/dates';

// A guest cannot book a time that starts in less than 30 minutes.
export const MIN_MINUTES_BEFORE_BOOKING = 30;

// All reservations on this date: the guests' bookings and the mock busy slots.
function reservationsOn(date: string, bookings: Booking[]): Reservation[] {
  const fromApp = bookings.filter((b) => b.date === date);
  return [...fromApp, ...busySlotsFor(date)];
}

// Can this time still be booked? (not in the past, not too soon)
export function isTimeBookable(date: string, time: string): boolean {
  return minutesFromNow(date, time) >= MIN_MINUTES_BEFORE_BOOKING;
}

// findFreeTable(): the smallest free table with enough seats, or null.
export function findFreeTable(date: string, time: string, guests: number, bookings: Booking[]): Table | null {
  const reservations = reservationsOn(date, bookings);
  // TABLES is sorted from small to big, so the first free one is the smallest.
  for (const table of TABLES) {
    if (table.seats >= guests && isFree(table, date, time, reservations)) {
      return table;
    }
  }
  return null;
}

// suggestTimes(): up to 4 other times that day with a free table,
// the closest to the wanted time first.
export function suggestTimes(date: string, wantedTime: string, guests: number, bookings: Booking[]): string[] {
  const freeTimes = TIME_SLOTS.filter(
    (time) =>
      time !== wantedTime && isTimeBookable(date, time) && findFreeTable(date, time, guests, bookings) !== null,
  );
  const distance = (time: string) => Math.abs(toMinutes(time) - toMinutes(wantedTime));
  const closest = [...freeTimes].sort((a, b) => distance(a) - distance(b)).slice(0, 4);
  // Show them in time order.
  return closest.sort((a, b) => toMinutes(a) - toMinutes(b));
}

// "SRK-" and 4 random digits that no other booking uses yet.
export function newConfirmationNumber(bookings: Booking[]): string {
  while (true) {
    const digits = Math.floor(1000 + Math.random() * 9000);
    const number = `SRK-${digits}`;
    if (!bookings.some((b) => b.confirmationNumber === number)) {
      return number;
    }
  }
}

// createBooking(): step 5 of the sequence diagram.
// Creates the booking and its pre-order, confirms it and notifies the kitchen.
export function createBooking(
  customer: Customer,
  tableNumber: number,
  date: string,
  time: string,
  guests: number,
  preOrder: PreOrder | null,
  bookings: Booking[],
): Booking {
  const requested: Booking = {
    id: `${Date.now()}`,
    confirmationNumber: newConfirmationNumber(bookings),
    customer,
    tableNumber,
    date,
    time,
    guests,
    status: 'requested',
    preOrder,
    createdAt: new Date().toISOString(),
  };
  const confirmed = confirm(requested);
  return sendToKitchen(confirmed);
}

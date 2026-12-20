import { busySlotsFor } from '@/data/busy-slots';
import { TABLES } from '@/data/tables';
import { Booking, confirm, Reservation } from '@/models/booking';
import { Customer } from '@/models/customer';
import { PreOrder } from '@/models/pre-order';
import { isFree, Table } from '@/models/table';
import { sendToKitchen } from '@/services/kitchen';
import { minutesFromNow, TIME_SLOTS, toMinutes } from '@/utils/dates';

export const MIN_MINUTES_BEFORE_BOOKING = 30;

function reservationsOn(date: string, bookings: Booking[]): Reservation[] {
  const fromApp = bookings.filter((b) => b.date === date);
  return [...fromApp, ...busySlotsFor(date)];
}

export function isTimeBookable(date: string, time: string): boolean {
  return minutesFromNow(date, time) >= MIN_MINUTES_BEFORE_BOOKING;
}

export function findFreeTable(date: string, time: string, guests: number, bookings: Booking[]): Table | null {
  const reservations = reservationsOn(date, bookings);
  for (const table of TABLES) {
    if (table.seats >= guests && isFree(table, date, time, reservations)) {
      return table;
    }
  }
  return null;
}

export function suggestTimes(date: string, wantedTime: string, guests: number, bookings: Booking[]): string[] {
  const freeTimes = TIME_SLOTS.filter(
    (time) =>
      time !== wantedTime && isTimeBookable(date, time) && findFreeTable(date, time, guests, bookings) !== null,
  );
  const distance = (time: string) => Math.abs(toMinutes(time) - toMinutes(wantedTime));
  const closest = [...freeTimes].sort((a, b) => distance(a) - distance(b)).slice(0, 4);
  return closest.sort((a, b) => toMinutes(a) - toMinutes(b));
}

export function newConfirmationNumber(bookings: Booking[]): string {
  while (true) {
    const digits = Math.floor(1000 + Math.random() * 9000);
    const number = `SRK-${digits}`;
    if (!bookings.some((b) => b.confirmationNumber === number)) {
      return number;
    }
  }
}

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

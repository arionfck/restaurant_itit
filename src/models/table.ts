// Table class from docs/uml/class-diagram.png
import { toMinutes } from '@/utils/dates';
import { Reservation } from './booking';

export type Table = {
  number: number;
  seats: number;
};

// A booking keeps its table for 2 hours.
export const BOOKING_LENGTH_MINUTES = 120;

// isFree(): true if no other reservation of this table overlaps this time.
export function isFree(table: Table, date: string, time: string, reservations: Reservation[]): boolean {
  for (const r of reservations) {
    const sameTable = r.tableNumber === table.number;
    const sameDay = r.date === date;
    const active = r.status !== 'cancelled';
    const overlaps = Math.abs(toMinutes(r.time) - toMinutes(time)) < BOOKING_LENGTH_MINUTES;
    if (sameTable && sameDay && active && overlaps) {
      return false;
    }
  }
  return true;
}

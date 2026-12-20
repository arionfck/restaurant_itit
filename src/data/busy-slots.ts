import { Reservation } from '@/models/booking';
import { dayOfWeek } from '@/utils/dates';

const FRIDAY = 5;
const SATURDAY = 6;

export function busySlotsFor(date: string): Reservation[] {
  const day = dayOfWeek(date);
  let tables: number[] = [];
  if (day === FRIDAY) {
    tables = [5, 6, 7];
  } else if (day === SATURDAY) {
    tables = [5, 6, 7, 8, 9, 10, 11];
  }
  return tables.map((tableNumber) => ({ tableNumber, date, time: '19:00', status: 'confirmed' }));
}

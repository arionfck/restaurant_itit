import { Table } from '@/models/table';

// The tables of the restaurant, smallest first.
export const TABLES: Table[] = [
  { number: 1, seats: 2 },
  { number: 2, seats: 2 },
  { number: 3, seats: 2 },
  { number: 4, seats: 2 },
  { number: 5, seats: 4 },
  { number: 6, seats: 4 },
  { number: 7, seats: 4 },
  { number: 8, seats: 4 },
  { number: 9, seats: 6 },
  { number: 10, seats: 6 },
  { number: 11, seats: 8 },
];

// The largest group the app can book.
export const MAX_GUESTS = 8;

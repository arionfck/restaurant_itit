import { createContext, ReactNode, useContext, useState } from 'react';

import { Booking } from '@/models/booking';

// The booking the guest is making right now (not saved yet).
export type Draft = {
  date: string;
  time: string;
  guests: number;
  tableNumber: number;
};

type BookingState = {
  bookings: Booking[];
  draft: Draft | null;
  setDraft: (draft: Draft | null) => void;
};

const BookingContext = createContext<BookingState | null>(null);

// Wraps the whole app, so that every screen can read and change the bookings.
export function BookingProvider({ children }: { children: ReactNode }) {
  const [bookings] = useState<Booking[]>([]);
  const [draft, setDraft] = useState<Draft | null>(null);

  return <BookingContext.Provider value={{ bookings, draft, setDraft }}>{children}</BookingContext.Provider>;
}

export function useBooking(): BookingState {
  const state = useContext(BookingContext);
  if (!state) {
    throw new Error('useBooking() must be used inside <BookingProvider>');
  }
  return state;
}

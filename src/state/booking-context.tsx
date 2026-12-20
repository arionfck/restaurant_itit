import { createContext, ReactNode, useContext, useState } from 'react';

import { Booking } from '@/models/booking';

// The booking the guest is making right now (not saved yet).
export type Draft = {
  date: string;
  time: string;
  guests: number;
  tableNumber: number;
  quantities: Record<string, number>; // menu item id → how many
};

type BookingState = {
  bookings: Booking[];
  draft: Draft | null;
  setDraft: (draft: Draft | null) => void;
  setQuantity: (menuItemId: string, quantity: number) => void;
  addBooking: (booking: Booking) => void;
};

const BookingContext = createContext<BookingState | null>(null);

// Wraps the whole app, so that every screen can read and change the bookings.
export function BookingProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [draft, setDraft] = useState<Draft | null>(null);

  function setQuantity(menuItemId: string, quantity: number) {
    if (draft) {
      setDraft({ ...draft, quantities: { ...draft.quantities, [menuItemId]: quantity } });
    }
  }

  function addBooking(booking: Booking) {
    setBookings([...bookings, booking]);
  }

  return (
    <BookingContext.Provider value={{ bookings, draft, setDraft, setQuantity, addBooking }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking(): BookingState {
  const state = useContext(BookingContext);
  if (!state) {
    throw new Error('useBooking() must be used inside <BookingProvider>');
  }
  return state;
}

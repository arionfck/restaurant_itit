import { createContext, ReactNode, useContext, useEffect, useState } from 'react';

import { Booking, cancel } from '@/models/booking';
import { loadBookings, saveBookings } from './storage';

export type Draft = {
  date: string;
  time: string;
  guests: number;
  tableNumber: number;
  quantities: Record<string, number>;
};

type BookingState = {
  bookings: Booking[];
  loaded: boolean;
  draft: Draft | null;
  setDraft: (draft: Draft | null) => void;
  setQuantity: (menuItemId: string, quantity: number) => void;
  addBooking: (booking: Booking) => void;
  cancelBooking: (id: string) => void;
};

const BookingContext = createContext<BookingState | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [draft, setDraft] = useState<Draft | null>(null);

  useEffect(() => {
    loadBookings().then((saved) => {
      setBookings(saved);
      setLoaded(true);
    });
  }, []);

  function updateBookings(newList: Booking[]) {
    setBookings(newList);
    saveBookings(newList);
  }

  function setQuantity(menuItemId: string, quantity: number) {
    if (draft) {
      setDraft({ ...draft, quantities: { ...draft.quantities, [menuItemId]: quantity } });
    }
  }

  function addBooking(booking: Booking) {
    updateBookings([...bookings, booking]);
  }

  function cancelBooking(id: string) {
    updateBookings(bookings.map((b) => (b.id === id ? cancel(b) : b)));
  }

  return (
    <BookingContext.Provider
      value={{ bookings, loaded, draft, setDraft, setQuantity, addBooking, cancelBooking }}>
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

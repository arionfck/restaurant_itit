import { createContext, ReactNode, useContext, useEffect, useState } from 'react';

import { Booking, cancel } from '@/models/booking';
import { loadBookings, saveBookings } from './storage';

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
  loaded: boolean; // false while the saved bookings are being read
  draft: Draft | null;
  setDraft: (draft: Draft | null) => void;
  setQuantity: (menuItemId: string, quantity: number) => void;
  addBooking: (booking: Booking) => void;
  cancelBooking: (id: string) => void;
};

const BookingContext = createContext<BookingState | null>(null);

// Wraps the whole app, so that every screen can read and change the bookings.
export function BookingProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [draft, setDraft] = useState<Draft | null>(null);

  // Read the saved bookings once, when the app starts.
  useEffect(() => {
    loadBookings().then((saved) => {
      setBookings(saved);
      setLoaded(true);
    });
  }, []);

  // Change the list and save it on the phone.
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

import AsyncStorage from '@react-native-async-storage/async-storage';

import { Booking } from '@/models/booking';

const KEY = 'bookings';

// Reads the saved bookings from the phone. Returns [] if there are none.
export async function loadBookings(): Promise<Booking[]> {
  try {
    const json = await AsyncStorage.getItem(KEY);
    return json ? (JSON.parse(json) as Booking[]) : [];
  } catch {
    return [];
  }
}

// Saves all bookings on the phone.
export async function saveBookings(bookings: Booking[]): Promise<void> {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(bookings));
  } catch {
    // If saving fails, the bookings are still in memory until the app closes.
  }
}

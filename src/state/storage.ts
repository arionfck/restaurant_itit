import AsyncStorage from '@react-native-async-storage/async-storage';

import { Booking } from '@/models/booking';

const KEY = 'bookings';

export async function loadBookings(): Promise<Booking[]> {
  try {
    const json = await AsyncStorage.getItem(KEY);
    return json ? (JSON.parse(json) as Booking[]) : [];
  } catch {
    return [];
  }
}

export async function saveBookings(bookings: Booking[]): Promise<void> {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(bookings));
  } catch {
  }
}

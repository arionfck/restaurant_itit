// PreOrder and OrderItem classes from docs/uml/class-diagram.png
import { findMenuItem } from '@/data/menu';
import { fromMinutes, minutesFromNow, toMinutes } from '@/utils/dates';

export type OrderItem = {
  menuItemId: string;
  quantity: number;
};

export type PreOrder = {
  items: OrderItem[]; // one or more
  sentToKitchen: boolean;
};

// Malika needs every pre-order at least 2 hours before the booking.
export const PRE_ORDER_MIN_MINUTES = 120;

// subtotal(): price of one line, e.g. 2 × Achichuk = 36 000
export function subtotal(item: OrderItem): number {
  const menuItem = findMenuItem(item.menuItemId);
  return menuItem ? menuItem.priceUzs * item.quantity : 0;
}

// total(): price of the whole pre-order
export function total(preOrder: PreOrder): number {
  let sum = 0;
  for (const item of preOrder.items) {
    sum += subtotal(item);
  }
  return sum;
}

// kitchenStartTime(): when the kitchen must start, so that the slowest
// dish is ready when the guests arrive. "19:00" with plov (60 min) → "18:00"
export function kitchenStartTime(preOrder: PreOrder, bookingTime: string): string {
  let longest = 0;
  for (const item of preOrder.items) {
    const menuItem = findMenuItem(item.menuItemId);
    if (menuItem && menuItem.prepMinutes > longest) {
      longest = menuItem.prepMinutes;
    }
  }
  return fromMinutes(toMinutes(bookingTime) - longest);
}

// Is there still time for a pre-order before this booking?
export function canPreOrder(date: string, time: string): boolean {
  return minutesFromNow(date, time) >= PRE_ORDER_MIN_MINUTES;
}

// Quantities chosen on the screen ({ "lagman": 2 }) → a pre-order, or null if nothing is chosen.
export function makePreOrder(quantities: Record<string, number>): PreOrder | null {
  const items: OrderItem[] = [];
  for (const menuItemId of Object.keys(quantities)) {
    if (quantities[menuItemId] > 0) {
      items.push({ menuItemId, quantity: quantities[menuItemId] });
    }
  }
  return items.length > 0 ? { items, sentToKitchen: false } : null;
}

// "1 × Tashkent plov, 2 × Achichuk"
export function describeItems(preOrder: PreOrder): string[] {
  return preOrder.items.map((item) => `${item.quantity} × ${findMenuItem(item.menuItemId)?.name ?? '?'}`);
}

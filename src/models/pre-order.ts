import { findMenuItem } from '@/data/menu';
import { fromMinutes, minutesFromNow, toMinutes } from '@/utils/dates';

export type OrderItem = {
  menuItemId: string;
  quantity: number;
};

export type PreOrder = {
  items: OrderItem[];
  sentToKitchen: boolean;
};

export const PRE_ORDER_MIN_MINUTES = 120;

export function subtotal(item: OrderItem): number {
  const menuItem = findMenuItem(item.menuItemId);
  return menuItem ? menuItem.priceUzs * item.quantity : 0;
}

export function total(preOrder: PreOrder): number {
  let sum = 0;
  for (const item of preOrder.items) {
    sum += subtotal(item);
  }
  return sum;
}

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

export function canPreOrder(date: string, time: string): boolean {
  return minutesFromNow(date, time) >= PRE_ORDER_MIN_MINUTES;
}

export function makePreOrder(quantities: Record<string, number>): PreOrder | null {
  const items: OrderItem[] = [];
  for (const menuItemId of Object.keys(quantities)) {
    if (quantities[menuItemId] > 0) {
      items.push({ menuItemId, quantity: quantities[menuItemId] });
    }
  }
  return items.length > 0 ? { items, sentToKitchen: false } : null;
}

export function describeItems(preOrder: PreOrder): string[] {
  return preOrder.items.map((item) => `${item.quantity} × ${findMenuItem(item.menuItemId)?.name ?? '?'}`);
}

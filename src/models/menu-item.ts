export type Category = 'Main dishes' | 'Soups' | 'Salads' | 'Bread and drinks';

export const CATEGORIES: Category[] = ['Main dishes', 'Soups', 'Salads', 'Bread and drinks'];

export type MenuItem = {
  id: string;
  name: string;
  category: Category;
  priceUzs: number;
  prepMinutes: number;
  description: string;
  emoji: string;
  color: string;
};

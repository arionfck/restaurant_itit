// MenuItem class from docs/uml/class-diagram.png

export type Category = 'Main dishes' | 'Soups' | 'Salads' | 'Bread and drinks';

// The order in which categories are shown on the Menu screen.
export const CATEGORIES: Category[] = ['Main dishes', 'Soups', 'Salads', 'Bread and drinks'];

export type MenuItem = {
  id: string;
  name: string;
  category: Category;
  priceUzs: number; // price in Uzbek soum
  prepMinutes: number; // how long the kitchen needs to cook it
  description: string;
  emoji: string; // used as the photo until real photos arrive
  color: string; // background colour of the photo tile
};

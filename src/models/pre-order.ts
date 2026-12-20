// PreOrder and OrderItem classes from docs/uml/class-diagram.png
// (the methods are added in Phase 4)

export type OrderItem = {
  menuItemId: string;
  quantity: number;
};

export type PreOrder = {
  items: OrderItem[]; // one or more
  sentToKitchen: boolean;
};

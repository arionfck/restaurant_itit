# Plan — Phase 2: Menu

1. **Model and data**
   1. `src/models/menu-item.ts`: `Category`, `CATEGORIES`, `MenuItem`.
   2. `src/data/menu.ts`: the dishes, and `findMenuItem(id)`.
   3. `src/utils/format.ts`: `formatUzs()`.
2. **Components**
   1. `src/components/dish-photo.tsx`: coloured tile with an emoji, any size.
3. **Menu screen**
   1. `src/app/(tabs)/menu.tsx`: a `SectionList` with one section per category;
      each row shows the photo, name, price and "›"; tap opens the dish.
4. **Dish details**
   1. `src/app/dish/[id].tsx`: photo, name, price, "Ready in N minutes",
      description, button. Unknown id → "Dish not found".
5. **Check**: `npx tsc --noEmit`.

# Requirements — Phase 2: Menu

## Scope
- Mock data for the menu, following the `MenuItem` class of `docs/uml/class-diagram.png`.
- Menu screen grouped by category: photo tile, name, price in UZS (`docs/wireframes/02-menu.png`).
- Dish details screen: big photo tile, name, price, preparation time,
  description, and a "Book a table to pre-order" button (`docs/wireframes/03-dish-details.png`).

## Decisions
- `MenuItem` type in `src/models/menu-item.ts`: `id, name, category, priceUzs,
  prepMinutes, description, emoji, color`. Categories, in this order:
  Main dishes, Soups, Salads, Bread and drinks.
- 13 dishes in `src/data/menu.ts`, prices in whole UZS (no tiyin).
- `formatUzs(55000)` → `"55 000 UZS"` in `src/utils/format.ts`.
- The photo is a coloured tile with the dish's emoji (`DishPhoto` component).
- Dish details is a stack screen `src/app/dish/[id].tsx` with a "‹ Menu" back
  button in the header. The tab bar is hidden there (the back button returns).
- "Book a table to pre-order" shows "Coming soon" until Phase 3.

## Context
- Guests: "I want to see the menu with photos and prices".
- Malika: plov takes about an hour; the preparation time is shown so guests
  understand why pre-ordering helps.

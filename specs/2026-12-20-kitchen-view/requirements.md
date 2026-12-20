# Requirements — Phase 6: Kitchen view

## Scope
- A screen for kitchen staff (`docs/wireframes/08-kitchen.png`): every confirmed
  booking with a pre-order that is not past, sorted by the time cooking must start.
- Opened from a small "Staff: kitchen orders" link at the bottom of Home
  (guests do not need it, so it is not a tab).

## Decisions
- Each card: date, booking time and table; **"Start cooking at HH:MM"** in large
  red text; every dish with its quantity (Malika wants dishes, not only a total);
  confirmation number, guest name and phone; guests count.
- Only bookings with status `confirmed`, `preOrder.sentToKitchen === true`
  and a booking time that has not passed.
- At the top: "Dishes to cook" — the total quantity of each dish across all
  these orders (e.g. "3 × Tashkent plov"), so the chef can plan the kazan.
- Empty state: "No pre-orders yet."
- Without a server this shows only bookings made on this phone (see
  `specs/mission.md`, "Not in the first version").

## Context
- Malika: pre-orders at least 2 hours before, each dish and its quantity.

# Validation — Phase 6: Kitchen view

- [x] `npx tsc --noEmit` passes.
- [x] Home → "Staff: kitchen orders" opens "Kitchen orders"; with no pre-orders it says "No pre-orders yet."
- [x] After a booking next Friday 19:00 with 1 plov and 2 achichuk, the kitchen shows
      "Start cooking at 18:00", "1 × Tashkent plov", "2 × Achichuk", the number and the guest's name and phone.
- [x] A booking without a pre-order and a cancelled booking do not appear.
- [x] Two orders are sorted by cooking start time, and "Dishes to cook" adds up their dishes.

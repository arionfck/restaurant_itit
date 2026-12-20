# Plan — Phase 4: Pre-order and confirm

1. **Model**
   1. `subtotal()`, `total()`, `kitchenStartTime()`, `canPreOrder()` in `src/models/pre-order.ts`.
2. **State**
   1. Draft gets `quantities: Record<menuItemId, number>`; `setQuantity()`, `addBooking()`.
3. **Services**
   1. `src/services/kitchen.ts`: `sendToKitchen()`.
   2. `createBooking()` and `newConfirmationNumber()` in `booking-service.ts`.
4. **Screens**
   1. `src/app/pre-order.tsx`: summary line, dishes by category with − / +,
      name and phone, "Confirm booking", total bar.
   2. `src/app/confirmed.tsx`: ✓, number, date/time/table/guests, dishes, start time, buttons.
5. **Check**: `npx tsc --noEmit`.

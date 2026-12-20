# Requirements — Phase 4: Pre-order and confirm

## Scope
Steps 4–5 of `docs/uml/sequence-diagram.png` and `docs/wireframes/05-pre-order.png`,
`06-booking-confirmed.png`:
- The guest adds dishes one by one with − / + and sees the total in UZS.
- The guest enters name and phone and taps "Confirm booking".
- The service creates the booking and the pre-order, confirms the booking,
  sends the pre-order to the kitchen and returns a confirmation number.
- The "Booking confirmed" screen shows the number and the summary.

## Decisions
- `src/models/pre-order.ts`: `subtotal(item)`, `total(preOrder)`,
  `kitchenStartTime(preOrder, time)` = booking time − the longest `prepMinutes`
  of the chosen dishes.
- Pre-order is allowed only when the booking starts **at least 120 minutes from
  now** (Malika). Otherwise the screen says so and the guest books without a
  pre-order (the dish list is hidden).
- A pre-order is optional: with 0 dishes the booking has `preOrder: null`.
- Quantity per dish: 0–20. The draft keeps the quantities while the guest goes
  back to the Book screen and returns.
- Name: not empty. Phone: at least 9 digits (field starts with `+998 `).
  Errors are shown in red under the field, the button stays enabled.
- `createBooking()` in `booking-service.ts`: status `requested` → `confirm()` →
  `sendToKitchen()` (`src/services/kitchen.ts`, sets `sentToKitchen: true`).
  Confirmation number `SRK-` + 4 random digits, not used by another booking.
- The total sits in a bar at the bottom of the screen that is always visible.
- After confirming, the draft is cleared, and "Back" cannot return to the
  pre-order (the confirmed screen replaces the flow). Buttons there:
  "My bookings" and "Home".
- The booking is kept in memory in this phase (saved on the phone in Phase 5).

## Context
- Malika: each dish and its quantity, 2 hours ahead.
- Dilshod: guests order main dishes in advance so the kitchen starts on time.

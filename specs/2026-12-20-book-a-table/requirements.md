# Requirements — Phase 3: Book a table

## Scope
Steps 1–3 of `docs/uml/sequence-diagram.png` and the decision "Is a table free?"
of `docs/wireframes/user-flow.png`:
- The guest chooses a date, a time and the number of guests.
- The app asks the booking service for a free table; the service asks each table `isFree()`.
- If a table is free, the app says so and shows "Continue"; otherwise it shows
  other free times that day.

## Decisions
- **Tables** (`src/data/tables.ts`): 11 tables — 1–4 with 2 seats, 5–8 with 4 seats,
  9–10 with 6 seats, 11 with 8 seats.
- **Busy evenings** (`src/data/busy-slots.ts`): mock bookings by phone that are
  already in the restaurant's book — every Friday tables 5, 6, 7 at 19:00, every
  Saturday tables 5–11 at 19:00. So on Saturday at 19:00 a group of 4 gets
  "No free table" (to test the decision).
- **Types** (`src/models/`): `Customer`, `Booking`, `BookingStatus` with `confirm()` and
  `cancel()`; `Table` with `isFree(table, date, time, reservations)`.
  A table is taken if a reservation (not cancelled) on the same date starts less than
  120 minutes before or after the time.
- **Service** (`src/services/booking-service.ts`): `findFreeTable(date, time, guests,
  bookings)` returns the smallest free table with enough seats, or `null`;
  `suggestTimes(date, guests, bookings)` returns up to 4 free times closest to
  the chosen one.
- **Dates**: next 7 days, labels "Today", "Tomorrow", then e.g. "Fri 25 Dec".
  **Times**: 11:00–21:00 every 30 minutes; times already past today (or less than
  30 minutes from now) are greyed out. **Guests**: 1–8 with − and + buttons (56 × 56 px).
- **State**: `BookingProvider` (`src/state/booking-context.tsx`) keeps the draft
  booking (date, time, guests, table number) and the list of bookings (in memory
  in this phase; saved in Phase 5).
- Home "Book a table" and Dish details "Book a table to pre-order" open `/book`.
- "Continue" goes to Pre-order, which is added in Phase 4 ("Coming soon" until then).

## Context
- Guests: "pick a time, and know for sure that my table is booked".
- Aziza: few steps — date, time and guests are on **one** screen.

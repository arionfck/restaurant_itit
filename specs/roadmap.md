# Roadmap

Phases are small: each one is a slice of the app that can be built, checked
and merged on its own.

## Phase 1 — Home screen
- [x] Remove the example code of the Expo template (`npm run reset-project`)
- [x] Tab bar with Home, Menu and My Bookings
- [x] Home screen as in `docs/wireframes/`: restaurant name, photo, opening
      hours, "Book a table" and "View menu" buttons

## Phase 2 — Menu
- [x] Mock data for menu items, following the `MenuItem` class
- [x] Menu screen grouped by category, with photo, name and price in UZS
- [x] Dish details screen

## Phase 3 — Book a table
- [x] Mock data for tables and busy evening slots, following the `Table` class
- [x] Types for `Customer`, `Booking`, `BookingStatus`; `isFree()` for tables
- [x] Booking service: `findFreeTable()` and `suggestTimes()` (sequence
      diagram, steps 1–3)
- [x] "Book a table" screen: date (next 7 days), time (11:00–21:00), guests
      (1–8), "Check availability" button
- [x] Result: "Table available" with a "Continue" button, or "No free table"
      with other free times that day (the decision in the user flow)

## Phase 4 — Pre-order and confirm
- [x] Types for `PreOrder` and `OrderItem`: `subtotal()`, `total()`,
      `kitchenStartTime()`
- [x] Pre-order screen: dishes with − / + buttons, quantities, total in UZS
      (sequence diagram, step 4); "No pre-order" when the booking is less
      than 2 hours away
- [x] Name and phone fields, "Confirm booking" button
- [x] `createBooking()`, `confirm()`, `sendToKitchen()` (step 5)
- [x] "Booking confirmed" screen with the confirmation number

## Phase 5 — My Bookings
- [x] Save bookings on the phone with AsyncStorage
- [x] My Bookings screen: upcoming and past bookings, with table, guests,
      status and the pre-ordered dishes
- [x] Cancel a booking (status `cancelled`, the table becomes free again)

## Phase 6 — Kitchen view
- [ ] Kitchen screen for staff (link at the bottom of Home): every
      confirmed pre-order, sorted by cooking start time, with dishes and
      quantities

Later (not planned yet): a server so that bookings reach the restaurant,
online payment, SMS confirmation, reviews, loyalty points.

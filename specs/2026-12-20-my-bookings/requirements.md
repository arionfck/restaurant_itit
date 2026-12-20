# Requirements — Phase 5: My Bookings

## Scope
- Save bookings on the phone, so they are still there after the app is closed.
- My Bookings tab as in `docs/wireframes/07-my-bookings.png`: upcoming and past bookings.
- Cancel a booking; its table becomes free again.

## Decisions
- `@react-native-async-storage/async-storage` (listed in `specs/tech-stack.md`),
  key `bookings`, value: JSON list of `Booking`. Code in `src/state/storage.ts`.
- `BookingProvider` loads the list once when the app starts (`loaded` flag) and
  saves it after every change. If loading fails, the app starts with an empty list.
- **Upcoming** = not cancelled and the booking time has not passed yet, soonest first.
  **Past and cancelled** = everything else, newest first, shown greyer.
- Each card: date and time, status badge (Confirmed — green, Cancelled — red,
  Requested — saffron), confirmation number, table, guests, name, and the
  pre-ordered dishes with the total.
- "Cancel booking" (outlined button, only for upcoming) asks "Cancel this
  booking?" with "Keep it" / "Yes, cancel". The alert uses `Alert.alert` on
  phones and `window.confirm` on the web (Alert has no buttons on the web).
- Empty state: "You have no bookings yet." and a "Book a table" button.

## Context
- Guests: "know for sure that my table is booked" — they can always see the number.
- Dilshod: a guest who cannot come can cancel, so the table is free for others.

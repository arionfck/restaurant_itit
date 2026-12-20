# Plan — Phase 5: My Bookings

1. **Storage**
   1. `src/state/storage.ts`: `loadBookings()`, `saveBookings()`.
   2. `BookingProvider`: load on start, save on change, `cancelBooking(id)`.
2. **Components**
   1. `src/components/booking-card.tsx`: one booking with status badge, details,
      dishes and an optional cancel button.
   2. `src/utils/confirm-dialog.ts`: `askYesNo()` for phone and web.
3. **Screen**
   1. `src/app/(tabs)/bookings.tsx`: sections Upcoming and Past and cancelled, empty state.
4. **Check**: `npx tsc --noEmit`.

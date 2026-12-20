# Plan — Phase 3: Book a table

1. **Models**
   1. `src/models/customer.ts`, `src/models/booking.ts` (`Booking`, `BookingStatus`,
      `Reservation`, `confirm()`, `cancel()`), `src/models/table.ts` (`Table`, `isFree()`).
2. **Data**
   1. `src/data/tables.ts`, `src/data/busy-slots.ts` (`busySlotsFor(date)`).
   2. `src/utils/dates.ts`: `nextSevenDays()`, `dayLabel()`, `TIME_SLOTS`,
      `toMinutes()`, `minutesFromNow()`.
3. **Service**
   1. `src/services/booking-service.ts`: `findFreeTable()`, `suggestTimes()`.
4. **State**
   1. `src/state/booking-context.tsx`: `BookingProvider`, `useBooking()`;
      wrap the root layout with it.
5. **Screen**
   1. `src/app/book.tsx`: date chips, time grid, guests stepper,
      "Check availability", result card (available → Continue; not → other times).
   2. Link Home and Dish details buttons to `/book`.
6. **Check**: `npx tsc --noEmit`.

# Validation — Phase 4: Pre-order and confirm

- [x] `npx tsc --noEmit` passes.
- [x] Book next Friday 19:00 for 4 → Continue → Pre-order shows "Fri … · 19:00 · 4 guests · Table 8".
- [x] + on Tashkent plov once and on Achichuk twice → total bar shows `91 000 UZS`,
      and "Kitchen starts cooking at 18:00".
- [x] − never goes below 0.
- [x] "Confirm booking" with an empty name or a short phone shows red messages and does not book.
- [x] With a name and `+998 90 123 45 67` → "Booking confirmed" with a number like `SRK-1234`,
      the date, time, table, guests and "1 × Tashkent plov, 2 × Achichuk".
- [x] A booking today less than 2 hours away shows "too late for a pre-order" and no dish list,
      and can still be confirmed.
- [x] On the confirmed screen there is no way back to the pre-order; "Home" returns to Home.

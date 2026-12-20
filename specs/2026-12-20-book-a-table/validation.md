# Validation — Phase 3: Book a table

- [x] `npx tsc --noEmit` passes.
- [x] Home → "Book a table" opens the Book a table screen; so does Dish details → "Book a table to pre-order".
- [x] Date, time and guests are on one screen; the chosen chip is red with white text.
- [x] Guests cannot go below 1 or above 8.
- [x] Times that are past today are grey and cannot be tapped.
- [x] The next Friday, 19:00, 4 guests → "Table 8 is free" (tables 5–7 are taken) and a "Continue" button.
- [x] The next Saturday, 19:00, 4 guests → "No free table at 19:00" and other times
      (e.g. 17:00, 21:00); tapping one of them shows "Table … is free".
- [x] Changing the date, time or guests hides the old result.

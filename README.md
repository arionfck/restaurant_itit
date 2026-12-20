# Silk Road Kitchen — mobile app

Silk Road Kitchen is a busy family restaurant in Tashkent. On Friday and Saturday
evenings every table is taken, and guests wait 40 minutes for plov that takes an
hour to cook. The restaurant wants a mobile app.

## Input from stakeholders

- **Dilshod (owner)** wants fewer empty tables from people who book and never come,
  and wants guests to order their main dishes in advance so the kitchen can start on time.
- **Malika (head chef)** needs pre-orders at least 2 hours before the booking, and
  wants to see each dish and its quantity, not just a total price.
- **Aziza (manager)** wants a simple app that her parents could use: big buttons,
  few steps, clear prices in UZS. It must work on both Android and iPhone.
- **Guests** told us: "I want to see the menu with photos and prices, pick a time,
  and know for sure that my table is booked."

## Run the app

```bash
npm install
npx expo start      # scan the QR code with Expo Go, or press w for the browser
npx tsc --noEmit    # type check
```

Try the main flow: **Home → Book a table → Fri, 19:00, 4 guests → Check availability →
Continue → + plov, + + achichuk → name and phone → Confirm booking**.
Saturday 19:00 for 4 guests shows the "no free table" case.
Staff view: **Home → "Staff: kitchen orders"**.

Specs are in `specs/` (constitution + one folder per roadmap phase), the design in `docs/`.
Screenshots: `docs/screenshots/app-screens.png`.

# Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript | Types catch mistakes early, and the agent writes better code with them |
| Framework | React Native with **Expo** | One codebase for Android and iPhone (Aziza's requirement) |
| Navigation | Expo Router (file-based): tabs from `expo-router/js-tabs` for Home, Menu and My Bookings, and a stack for the booking flow | Comes with the default Expo template |
| Data | Mock data in TypeScript files in `src/data/`: `menu.ts` (menu items), `tables.ts` (restaurant tables), `busy-slots.ts` (tables already taken on busy evenings) | No server in the first version; the files can later be replaced by a server API |
| Saving bookings | `@react-native-async-storage/async-storage` on the phone, key `bookings` (a JSON list of bookings) | Bookings survive closing the app; the simplest storage that works on Android, iPhone and web |
| App state | One React context, `BookingProvider` in `src/state/booking-context.tsx`: the saved bookings and the booking being made (draft) | Screens of the booking flow share the draft without passing many route params |
| Styling | React Native `StyleSheet`, colours and sizes in `src/constants/theme.ts` | No extra library to learn |

## Brand and readability (Aziza's parents)
- Colours: pomegranate red `#B4432B` (buttons, prices), saffron `#E3A52B`
  (highlights), cream background `#FFF8EE`, dark brown text `#2B1D14`,
  green `#2E7D32` for "available/confirmed", grey `#8A7B70` for secondary text.
- Text: body at least 18 pt, titles 26–30 pt.
- Buttons: at least 56 px high, text 20 pt, full width where possible.
- Prices: always in UZS with a space between thousands: `55 000 UZS`.
- Photos: until the restaurant sends real photos, each dish shows a coloured
  tile with a large food emoji (no image files needed).

## Data model
The data model follows the class diagram in `docs/uml/class-diagram.png`.
Types are in `src/models/`. Because bookings are saved as JSON, the classes are
written as TypeScript **types** (data) plus plain **functions** (the methods of
the diagram) — a JSON object cannot keep methods.

| Class (diagram) | Type and fields (code) | Methods → functions |
|---|---|---|
| Customer | `Customer { name: string; phone: string }` | — |
| Booking | `Booking { id: string; confirmationNumber: string; customer: Customer; tableNumber: number; date: string /* YYYY-MM-DD */; time: string /* HH:MM */; guests: number; status: BookingStatus; preOrder: PreOrder \| null; createdAt: string }` | `confirm(booking)`, `cancel(booking)` |
| BookingStatus | `'requested' \| 'confirmed' \| 'cancelled'` | — |
| Table | `Table { number: number; seats: number }` | `isFree(table, date, time, bookings): boolean` |
| PreOrder | `PreOrder { items: OrderItem[]; sentToKitchen: boolean }` (lives inside its Booking: composition) | `total(preOrder): number`, `kitchenStartTime(preOrder, date, time): string` |
| OrderItem | `OrderItem { menuItemId: string; quantity: number }` | `subtotal(item): number` |
| MenuItem | `MenuItem { id: string; name: string; category: Category; priceUzs: number; prepMinutes: number; description: string; emoji: string; color: string }` | — |
| BookingService | functions in `src/services/booking-service.ts` | `findFreeTable(date, time, guests, bookings)`, `suggestTimes(...)`, `createBooking(...)` |
| Kitchen | functions in `src/services/kitchen.ts` | `sendToKitchen(booking)` (in the MVP it only marks the pre-order as sent; the kitchen view reads the saved bookings) |

## Business rules
- The restaurant is open 11:00–23:00. Booking times: 11:00 to 21:00, every
  30 minutes. A booking holds its table for **2 hours**.
- A table is free at a time if it has no booking (not cancelled) on the same
  date that starts less than 2 hours before or after that time.
- The service gives the **smallest free table** with enough seats.
- A pre-order is possible only if the booking starts **at least 2 hours from
  now** (Malika). Otherwise the guest can still book, without a pre-order.
- Kitchen start time = booking time − the longest preparation time among the
  pre-ordered dishes, so all dishes are ready when the guests arrive.
- Confirmation number: `SRK-` and 4 digits, e.g. `SRK-4821`.

## Running the app
- `npm install`, then `npx expo start`, then scan the QR code with the
  Expo Go app, or press `w` to open the app in a web browser.
- Check types: `npx tsc --noEmit`.

## What we are not using
- No backend server or database in the first version
- No UI component library, no state library (Redux etc.), no date library
  (dates are simple `YYYY-MM-DD` strings)
- No icon font: tab icons are emoji

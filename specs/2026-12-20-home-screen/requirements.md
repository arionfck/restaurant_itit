# Requirements — Phase 1: Home screen

## Scope
- Remove the example code of the Expo template.
- A tab bar with three tabs: **Home**, **Menu**, **My Bookings**.
- The Home screen as in `docs/wireframes/01-home.png`.
- Menu and My Bookings are empty placeholder screens in this phase.

## Decisions
- Tabs come from `expo-router/js-tabs` (part of Expo Router, no new library).
  Tab icons are emoji: 🏠 Home, 📖 Menu, 📅 My Bookings.
- Brand colours and sizes live in `src/constants/theme.ts` (see
  `specs/tech-stack.md`): cream background, pomegranate-red buttons.
- The restaurant "photo" is a saffron tile with a large 🍚 emoji until real
  photos arrive.
- One reusable `BigButton` component (`src/components/big-button.tsx`):
  at least 56 px high, 20 pt text, full width, `primary` (filled red) or
  `secondary` (outlined) style.
- "View menu" opens the Menu tab. The Book screen is added in Phase 3; until
  then "Book a table" shows a short "Coming soon" message.

## Context
- Aziza: big buttons, few steps, works on Android and iPhone.
- Opening hours: daily 11:00–23:00.

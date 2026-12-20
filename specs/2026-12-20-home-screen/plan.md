# Plan — Phase 1: Home screen

1. **Clean the template**
   1. Run `npm run reset-project` and delete the example code.
2. **Theme**
   1. Create `src/constants/theme.ts` with colours, font sizes and spacing.
   2. Create `src/components/big-button.tsx`.
3. **Tabs**
   1. `src/app/_layout.tsx`: a Stack that contains the `(tabs)` group.
   2. `src/app/(tabs)/_layout.tsx`: Tabs Home, Menu, My Bookings with emoji icons
      and labels at least 14 pt.
   3. Placeholder screens `menu.tsx` and `bookings.tsx`.
4. **Home screen**
   1. `src/app/(tabs)/index.tsx`: photo tile, name, short description,
      opening hours, "Book a table" and "View menu" buttons.
5. **Check**
   1. `npx tsc --noEmit` passes.

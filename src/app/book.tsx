import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import BigButton from '@/components/big-button';
import Chip from '@/components/chip';
import { colors, fontSize, spacing } from '@/constants/theme';
import { MAX_GUESTS } from '@/data/tables';
import { findFreeTable, isTimeBookable, suggestTimes } from '@/services/booking-service';
import { useBooking } from '@/state/booking-context';
import { dayLabel, nextSevenDays, TIME_SLOTS } from '@/utils/dates';

// The answer of the booking service after "Check availability".
type Result = { kind: 'free'; tableNumber: number; seats: number } | { kind: 'full'; otherTimes: string[] };

export default function BookScreen() {
  const { bookings, draft, setDraft } = useBooking();
  const days = nextSevenDays();

  const [date, setDate] = useState(days[0]);
  const [time, setTime] = useState<string | null>(null);
  const [guests, setGuests] = useState(2);
  const [result, setResult] = useState<Result | null>(null);

  // Steps 2–3 of the sequence diagram: ask the service for a free table.
  function check(chosenTime: string) {
    const table = findFreeTable(date, chosenTime, guests, bookings);
    if (table) {
      setResult({ kind: 'free', tableNumber: table.number, seats: table.seats });
    } else {
      setResult({ kind: 'full', otherTimes: suggestTimes(date, chosenTime, guests, bookings) });
    }
  }

  function chooseDate(newDate: string) {
    setDate(newDate);
    setTime(null);
    setResult(null);
  }

  function chooseTime(newTime: string) {
    setTime(newTime);
    setResult(null);
  }

  function changeGuests(change: number) {
    setGuests(Math.min(MAX_GUESTS, Math.max(1, guests + change)));
    setResult(null);
  }

  // Tapping a suggested time chooses it and checks it at once.
  function chooseOtherTime(otherTime: string) {
    setTime(otherTime);
    check(otherTime);
  }

  function goOn() {
    if (time && result?.kind === 'free') {
      // Keep the dishes the guest already chose, if they came back to change the time.
      const quantities = draft ? draft.quantities : {};
      setDraft({ date, time, guests, tableNumber: result.tableNumber, quantities });
      router.push('/pre-order');
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.step}>1. Date</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {days.map((d) => (
          <Chip key={d} label={dayLabel(d)} selected={d === date} onPress={() => chooseDate(d)} />
        ))}
      </ScrollView>

      <Text style={styles.step}>2. Time</Text>
      <View style={styles.grid}>
        {TIME_SLOTS.map((t) => (
          <Chip
            key={t}
            label={t}
            selected={t === time}
            disabled={!isTimeBookable(date, t)}
            onPress={() => chooseTime(t)}
          />
        ))}
      </View>

      <Text style={styles.step}>3. Guests</Text>
      <View style={styles.stepper}>
        <Pressable
          accessibilityLabel="Fewer guests"
          style={[styles.stepButton, guests <= 1 && styles.stepDisabled]}
          disabled={guests <= 1}
          onPress={() => changeGuests(-1)}>
          <Text style={styles.stepSign}>−</Text>
        </Pressable>
        <Text style={styles.guests}>
          {guests} {guests === 1 ? 'guest' : 'guests'}
        </Text>
        <Pressable
          accessibilityLabel="More guests"
          style={[styles.stepButton, guests >= MAX_GUESTS && styles.stepDisabled]}
          disabled={guests >= MAX_GUESTS}
          onPress={() => changeGuests(1)}>
          <Text style={styles.stepSign}>+</Text>
        </Pressable>
      </View>

      <BigButton
        title={time ? 'Check availability' : 'Choose a time first'}
        disabled={!time}
        onPress={() => time && check(time)}
      />

      {result?.kind === 'free' && (
        <View style={[styles.result, styles.free]}>
          <Text style={styles.resultTitle}>✓ Table {result.tableNumber} is free</Text>
          <Text style={styles.resultText}>
            {dayLabel(date)} at {time}, table for {result.seats}, {guests} {guests === 1 ? 'guest' : 'guests'}
          </Text>
          <BigButton title="Continue" onPress={goOn} />
        </View>
      )}

      {result?.kind === 'full' && (
        <View style={[styles.result, styles.full]}>
          <Text style={styles.resultTitle}>✗ No free table at {time}</Text>
          {result.otherTimes.length > 0 ? (
            <>
              <Text style={styles.resultText}>These times are free on {dayLabel(date)}:</Text>
              <View style={styles.grid}>
                {result.otherTimes.map((t) => (
                  <Chip key={t} label={t} selected={false} onPress={() => chooseOtherTime(t)} />
                ))}
              </View>
            </>
          ) : (
            <Text style={styles.resultText}>This day is fully booked. Please choose another day.</Text>
          )}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: spacing.medium, paddingBottom: 48 },
  step: {
    fontSize: fontSize.heading,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: spacing.medium,
    marginBottom: spacing.small,
  },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  stepper: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.medium },
  stepButton: {
    width: 64,
    height: 64,
    borderRadius: 14,
    backgroundColor: colors.card,
    borderWidth: 2,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepDisabled: { opacity: 0.3 },
  stepSign: { fontSize: 32, fontWeight: 'bold', color: colors.primary },
  guests: { flex: 1, textAlign: 'center', fontSize: 24, fontWeight: 'bold', color: colors.text },
  result: { marginTop: spacing.medium, padding: spacing.medium, borderRadius: 14, borderWidth: 2 },
  free: { borderColor: colors.success, backgroundColor: '#EEF7EE' },
  full: { borderColor: colors.danger, backgroundColor: '#FDEEEE' },
  resultTitle: { fontSize: fontSize.heading, fontWeight: 'bold', color: colors.text },
  resultText: { fontSize: fontSize.body, color: colors.text, marginVertical: spacing.small },
});

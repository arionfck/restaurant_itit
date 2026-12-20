import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BigButton from '@/components/big-button';
import DishPhoto from '@/components/dish-photo';
import QuantityStepper from '@/components/quantity-stepper';
import { colors, fontSize, spacing } from '@/constants/theme';
import { MENU } from '@/data/menu';
import { CATEGORIES } from '@/models/menu-item';
import { canPreOrder, kitchenStartTime, makePreOrder, total } from '@/models/pre-order';
import { createBooking } from '@/services/booking-service';
import { useBooking } from '@/state/booking-context';
import { dayLabel } from '@/utils/dates';
import { formatUzs } from '@/utils/format';

const MAX_QUANTITY = 20;

export default function PreOrderScreen() {
  const { draft, bookings, setQuantity, addBooking, setDraft } = useBooking();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+998 ');
  const [showErrors, setShowErrors] = useState(false);

  if (!draft) {
    return <Text style={styles.message}>Please choose a date and time first.</Text>;
  }

  const preOrderAllowed = canPreOrder(draft.date, draft.time);
  const preOrder = preOrderAllowed ? makePreOrder(draft.quantities) : null;
  const sum = preOrder ? total(preOrder) : 0;

  const nameError = name.trim().length === 0 ? 'Please enter your name' : null;
  const digits = phone.replace(/\D/g, '');
  const phoneError = digits.length < 9 ? 'Please enter your phone number' : null;

  // Step 5 of the sequence diagram.
  function confirmBooking() {
    if (!draft) return;
    if (nameError || phoneError) {
      setShowErrors(true);
      return;
    }
    const booking = createBooking(
      { name: name.trim(), phone: phone.trim() },
      draft.tableNumber,
      draft.date,
      draft.time,
      draft.guests,
      preOrder,
      bookings,
    );
    addBooking(booking);
    setDraft(null);
    // Close the booking flow, so "Back" cannot return to it.
    router.dismissAll();
    router.push({ pathname: '/confirmed', params: { id: booking.id } });
  }

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.summary}>
          {dayLabel(draft.date)} · {draft.time} · {draft.guests} {draft.guests === 1 ? 'guest' : 'guests'} · Table{' '}
          {draft.tableNumber}
        </Text>

        {preOrderAllowed ? (
          <>
            <Text style={styles.hint}>
              Order your dishes now and they will be ready when you arrive. You can also skip this.
            </Text>
            {CATEGORIES.map((category) => (
              <View key={category}>
                <Text style={styles.category}>{category}</Text>
                {MENU.filter((item) => item.category === category).map((item) => (
                  <View key={item.id} style={styles.row}>
                    <DishPhoto item={item} size={56} />
                    <View style={styles.info}>
                      <Text style={styles.name}>{item.name}</Text>
                      <Text style={styles.price}>{formatUzs(item.priceUzs)}</Text>
                    </View>
                    <QuantityStepper
                      name={item.name}
                      value={draft.quantities[item.id] ?? 0}
                      max={MAX_QUANTITY}
                      onChange={(q) => setQuantity(item.id, q)}
                    />
                  </View>
                ))}
              </View>
            ))}
          </>
        ) : (
          <View style={styles.notice}>
            <Text style={styles.noticeText}>
              Your table is in less than 2 hours, so it is too late for a pre-order. You can order at the
              restaurant.
            </Text>
          </View>
        )}

        <Text style={styles.category}>Your details</Text>
        <Text style={styles.label}>Name</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="Your name"
          autoComplete="name"
        />
        {showErrors && nameError && <Text style={styles.error}>{nameError}</Text>}
        <Text style={styles.label}>Phone</Text>
        <TextInput
          style={styles.input}
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
          autoComplete="tel"
        />
        {showErrors && phoneError && <Text style={styles.error}>{phoneError}</Text>}

        <BigButton title="Confirm booking" onPress={confirmBooking} />
      </ScrollView>

      {/* Always visible: the total of the pre-order */}
      <View style={styles.totalBar}>
        <Text style={styles.totalText}>Total: {formatUzs(sum)}</Text>
        {preOrder && (
          <Text style={styles.startText}>Kitchen starts cooking at {kitchenStartTime(preOrder, draft.time)}</Text>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.medium, paddingBottom: 40 },
  message: { fontSize: fontSize.body, padding: spacing.large },
  summary: { fontSize: fontSize.heading, fontWeight: 'bold', color: colors.text },
  hint: { fontSize: fontSize.body, color: colors.muted, marginTop: spacing.small },
  category: {
    fontSize: fontSize.heading,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: spacing.large,
    marginBottom: spacing.small,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 8,
    marginBottom: 8,
  },
  info: { flex: 1, marginHorizontal: 10 },
  name: { fontSize: fontSize.body, fontWeight: 'bold', color: colors.text },
  price: { fontSize: fontSize.small, color: colors.primary, marginTop: 2 },
  notice: {
    marginTop: spacing.medium,
    padding: spacing.medium,
    borderRadius: 14,
    backgroundColor: '#FFF1D6',
    borderWidth: 2,
    borderColor: colors.accent,
  },
  noticeText: { fontSize: fontSize.body, color: colors.text },
  label: { fontSize: fontSize.body, color: colors.text, marginTop: spacing.small, marginBottom: 4 },
  input: {
    minHeight: 56,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.border,
    backgroundColor: colors.card,
    paddingHorizontal: 14,
    fontSize: 20,
    color: colors.text,
  },
  error: { color: colors.danger, fontSize: fontSize.small, marginTop: 4 },
  totalBar: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.card,
    paddingHorizontal: spacing.medium,
    paddingVertical: 12,
  },
  totalText: { fontSize: 24, fontWeight: 'bold', color: colors.primary },
  startText: { fontSize: fontSize.small, color: colors.muted, marginTop: 2 },
});

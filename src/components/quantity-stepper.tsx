import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/theme';

type Props = {
  value: number;
  max: number;
  onChange: (value: number) => void;
  name: string; // for screen readers: "More Lagman"
};

// − 2 + : big buttons to change a quantity.
export default function QuantityStepper({ value, max, onChange, name }: Props) {
  return (
    <View style={styles.row}>
      <Pressable
        accessibilityLabel={`Less ${name}`}
        disabled={value <= 0}
        onPress={() => onChange(value - 1)}
        style={[styles.button, value <= 0 && styles.disabled]}>
        <Text style={styles.sign}>−</Text>
      </Pressable>
      <Text style={styles.value}>{value}</Text>
      <Pressable
        accessibilityLabel={`More ${name}`}
        disabled={value >= max}
        onPress={() => onChange(value + 1)}
        style={[styles.button, styles.plus, value >= max && styles.disabled]}>
        <Text style={[styles.sign, styles.plusSign]}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  button: {
    width: 48,
    height: 56,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.primary,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  plus: { backgroundColor: colors.primary },
  disabled: { opacity: 0.3 },
  sign: { fontSize: 26, fontWeight: 'bold', color: colors.primary },
  plusSign: { color: '#FFFFFF' },
  value: { width: 36, textAlign: 'center', fontSize: 22, fontWeight: 'bold', color: colors.text },
});

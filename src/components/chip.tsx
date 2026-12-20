import { Pressable, StyleSheet, Text } from 'react-native';

import { colors, fontSize } from '@/constants/theme';

type Props = {
  label: string;
  selected: boolean;
  disabled?: boolean;
  onPress: () => void;
};

// A big choice button, used for dates and times.
export default function Chip({ label, selected, disabled = false, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected, disabled }}
      disabled={disabled}
      onPress={onPress}
      style={[styles.chip, selected && styles.selected, disabled && styles.disabled]}>
      <Text style={[styles.text, selected && styles.selectedText, disabled && styles.disabledText]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    minHeight: 56,
    minWidth: 76,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.border,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 4,
  },
  selected: { backgroundColor: colors.primary, borderColor: colors.primary },
  disabled: { backgroundColor: '#EFEAE4', borderColor: '#EFEAE4' },
  text: { fontSize: fontSize.body, color: colors.text, fontWeight: '600' },
  selectedText: { color: '#FFFFFF' },
  disabledText: { color: '#B8ADA4', textDecorationLine: 'line-through' },
});

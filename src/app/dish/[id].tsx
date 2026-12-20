import { Stack, useLocalSearchParams } from 'expo-router';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';

import BigButton from '@/components/big-button';
import DishPhoto from '@/components/dish-photo';
import { colors, fontSize, spacing } from '@/constants/theme';
import { findMenuItem } from '@/data/menu';
import { formatUzs } from '@/utils/format';

export default function DishDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const item = findMenuItem(id);

  if (!item) {
    return <Text style={styles.notFound}>Dish not found</Text>;
  }

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: item.name, headerBackTitle: 'Menu' }} />
      <View style={styles.photo}>
        <DishPhoto item={item} size={240} />
      </View>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.price}>{formatUzs(item.priceUzs)}</Text>
      <Text style={styles.time}>Ready in {item.prepMinutes} minutes</Text>
      <Text style={styles.description}>{item.description}</Text>
      <BigButton title="Book a table to pre-order" onPress={() => Alert.alert('Coming soon')} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: spacing.large, alignItems: 'stretch' },
  photo: { alignItems: 'center' },
  notFound: { fontSize: fontSize.body, padding: spacing.large },
  name: { fontSize: fontSize.title, fontWeight: 'bold', color: colors.text, marginTop: spacing.large },
  price: { fontSize: 24, fontWeight: 'bold', color: colors.primary, marginTop: 6 },
  time: { fontSize: fontSize.body, color: colors.muted, marginTop: 6 },
  description: {
    fontSize: fontSize.body,
    color: colors.text,
    lineHeight: 26,
    marginTop: spacing.medium,
    marginBottom: spacing.large,
  },
});

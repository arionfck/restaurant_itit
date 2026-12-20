import { router } from 'expo-router';
import { Pressable, SectionList, StyleSheet, Text, View } from 'react-native';

import DishPhoto from '@/components/dish-photo';
import { colors, fontSize, spacing } from '@/constants/theme';
import { MENU } from '@/data/menu';
import { CATEGORIES } from '@/models/menu-item';
import { formatUzs } from '@/utils/format';

// One section per category, in the order of CATEGORIES.
const sections = CATEGORIES.map((category) => ({
  title: category,
  data: MENU.filter((item) => item.category === category),
}));

export default function MenuScreen() {
  return (
    <SectionList
      sections={sections}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      stickySectionHeadersEnabled={false}
      renderSectionHeader={({ section }) => <Text style={styles.category}>{section.title}</Text>}
      renderItem={({ item }) => (
        <Pressable
          style={({ pressed }) => [styles.row, pressed && styles.pressed]}
          onPress={() => router.push({ pathname: '/dish/[id]', params: { id: item.id } })}>
          <DishPhoto item={item} size={72} />
          <View style={styles.info}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.price}>{formatUzs(item.priceUzs)}</Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: spacing.medium, paddingBottom: spacing.large },
  category: {
    fontSize: fontSize.heading,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: spacing.medium,
    marginBottom: spacing.small,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 10,
    marginBottom: 10,
  },
  pressed: { opacity: 0.7 },
  info: { flex: 1, marginLeft: 14 },
  name: { fontSize: fontSize.body, fontWeight: 'bold', color: colors.text },
  price: { fontSize: fontSize.body, color: colors.primary, marginTop: 4 },
  arrow: { fontSize: 32, color: colors.muted, paddingHorizontal: 8 },
});

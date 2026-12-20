import { StyleSheet, Text, View } from 'react-native';

import { MenuItem } from '@/models/menu-item';

type Props = {
  item: MenuItem;
  size: number;
};

export default function DishPhoto({ item, size }: Props) {
  return (
    <View style={[styles.tile, { width: size, height: size, backgroundColor: item.color }]}>
      <Text style={{ fontSize: size * 0.55 }}>{item.emoji}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tile: { borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
});

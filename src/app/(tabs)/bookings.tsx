import { StyleSheet, Text, View } from 'react-native';

import { colors, fontSize } from '@/constants/theme';

export default function Placeholder() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Your bookings will appear here.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  text: { fontSize: fontSize.body, color: colors.muted },
});

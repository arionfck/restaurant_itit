import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BigButton from '@/components/big-button';
import { colors, fontSize, spacing } from '@/constants/theme';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Restaurant photo: a placeholder tile until real photos arrive */}
        <View style={styles.photo}>
          <Text style={styles.photoEmoji}>🍚</Text>
        </View>

        <Text style={styles.name}>Silk Road Kitchen</Text>
        <Text style={styles.description}>Uzbek family restaurant in Tashkent</Text>
        <Text style={styles.hours}>Open daily 11:00–23:00</Text>

        <BigButton title="Book a table" onPress={() => router.push('/book')} />
        <BigButton title="View menu" variant="secondary" onPress={() => router.navigate('/menu')} />

        <Pressable style={styles.staffLink} onPress={() => router.push('/kitchen')}>
          <Text style={styles.staffText}>Staff: kitchen orders</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.large },
  photo: {
    height: 200,
    borderRadius: 20,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.large,
  },
  photoEmoji: { fontSize: 96 },
  name: { fontSize: 30, fontWeight: 'bold', color: colors.text },
  description: { fontSize: fontSize.body, color: colors.muted, marginTop: 4 },
  hours: {
    fontSize: fontSize.heading,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: spacing.medium,
    marginBottom: spacing.large,
  },
  staffLink: { alignSelf: 'center', padding: spacing.medium, marginTop: spacing.small },
  staffText: { fontSize: fontSize.small, color: colors.muted, textDecorationLine: 'underline' },
});

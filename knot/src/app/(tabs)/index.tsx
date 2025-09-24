import { Link } from 'expo-router';
import { View, Text, Pressable } from 'react-native';
import { colors, spacing, typeScale } from '../../theme/tokens';

export default function HomeScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg, padding: spacing * 2, gap: spacing * 2 }}>
      <Text style={{ fontSize: typeScale.h2, fontWeight: '700', color: colors.text }}>My Events</Text>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing * 2 }}>
        <Text style={{ color: colors.mutedText }}>No plans yet. Tap + to start one.</Text>
      </View>
      <Link href="/(tabs)/create" asChild>
        <Pressable style={{ backgroundColor: colors.accent, borderRadius: 16, padding: spacing * 2, alignItems: 'center' }}>
          <Text style={{ color: 'white', fontWeight: '600' }}>+ Create Event</Text>
        </Pressable>
      </Link>
    </View>
  );
}

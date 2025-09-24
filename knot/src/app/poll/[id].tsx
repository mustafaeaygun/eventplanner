import { useLocalSearchParams } from 'expo-router';
import { View, Text } from 'react-native';

export default function Poll() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 18, fontWeight: '600' }}>Polls for {id}</Text>
    </View>
  );
}

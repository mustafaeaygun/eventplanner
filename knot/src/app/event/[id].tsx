import { useLocalSearchParams, Link } from 'expo-router';
import { View, Text } from 'react-native';

export default function EventDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: '700' }}>Event {id}</Text>
      <Link href={`/chat/${id}`}>Go to Chat</Link>
      <Link href={`/poll/${id}`}>Go to Polls</Link>
    </View>
  );
}

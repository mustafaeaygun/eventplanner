import { ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { colors } from '../theme/tokens';

const navTheme = {
  dark: false,
  colors: {
    primary: colors.accent,
    background: colors.bg,
    card: colors.surface,
    text: colors.text,
    border: colors.border,
    notification: colors.accent,
  },
};

export default function RootLayout() {
  return (
    <ThemeProvider value={navTheme as any}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="event/[id]" options={{ title: 'Event' }} />
        <Stack.Screen name="chat/[id]" options={{ title: 'Chat' }} />
        <Stack.Screen name="poll/[id]" options={{ title: 'Poll' }} />
      </Stack>
    </ThemeProvider>
  );
}

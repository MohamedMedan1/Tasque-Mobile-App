import { Stack } from "expo-router";
import ThemeColorProvider, { useThemeColor } from "../hooks/useThemeColor";

export default function RootLayout() {
  return (
    <ThemeColorProvider>
      <RootLayoutContent />
    </ThemeColorProvider>
  );
}
function RootLayoutContent() {
  const { curColors: colors } = useThemeColor();

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: {
          backgroundColor: colors.mainBg,
        },
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="(tabs)" />
    </Stack>
  );
}

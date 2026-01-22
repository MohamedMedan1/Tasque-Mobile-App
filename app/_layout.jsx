import AsyncStorage from "@react-native-async-storage/async-storage";
import { QueryClient, QueryClientProvider, useQueryClient } from "@tanstack/react-query";
import { Stack } from "expo-router";
import { useEffect, useState } from "react";
import ThemeColorProvider, { useThemeColor } from "../hooks/useThemeColor";

export default function RootLayout() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 1000 * 5 * 60,
      },
    },
  });

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeColorProvider>
        <RootLayoutContent />
      </ThemeColorProvider>
    </QueryClientProvider>
  );
}
function RootLayoutContent() {
  const { curColors: colors } = useThemeColor();
  const queryClient = useQueryClient();
  const [user, setUser] = useState(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  useEffect(() => {
    async function checkAuth() {
      try {
        const value = await AsyncStorage.getItem("auth");
        if (value) {
          const parsedData = JSON.parse(value);
          setUser(parsedData);
          queryClient.setQueryData(["user"], parsedData.user);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setIsCheckingAuth(false);
      }
    }
    checkAuth();
  }, [queryClient]);

  if (isCheckingAuth) return null;

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: {
          backgroundColor: colors.mainBg,
        },
      }}
    >
      {user ? <Stack.Screen name="(tabs)" /> : <Stack.Screen name="index" />}
    </Stack>
  );
}

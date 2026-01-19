import { Tabs } from "expo-router";
import { useThemeColor } from "../../hooks/useThemeColor";

export default function TapLayout() {
  const { curColors: colors } = useThemeColor();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.mainBg, 
          borderTopColor: colors.grayText, 
        },
        tabBarActiveTintColor: colors.mainPurple, 
        tabBarInactiveTintColor: colors.grayText, 
      }}
    >
      <Tabs.Screen name="home" />
      <Tabs.Screen name="tasks" />
      <Tabs.Screen name="profile" />
      <Tabs.Screen name="settings" />
    </Tabs>
  );
}
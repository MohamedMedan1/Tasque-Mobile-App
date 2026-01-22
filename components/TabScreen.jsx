import { View } from "react-native";
import ScreenWrapper from "./ScreenWrapper";
import { useThemeColor } from "../hooks/useThemeColor";
import { useMemo } from "react";
import { getStyles } from "../styles/TabScreen.style";

const TabScreen = ({ children }) => {
  const { curColors: colors } = useThemeColor();
  const tabScreenStyles = useMemo(() => getStyles(colors), [colors]);

  return (
    <View style={tabScreenStyles.screen}>
      <ScreenWrapper topGap={'40'} withCircle = {false}>{children}</ScreenWrapper>
    </View>
  );
};

export default TabScreen;

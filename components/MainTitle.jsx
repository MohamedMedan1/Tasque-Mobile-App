import { Text } from "react-native";
import { useThemeColor } from "../hooks/useThemeColor";
import { useMemo } from "react";
import { getStyles } from "../styles/MainTitle.style";

const MainTitle = ({content}) => {
  const { curColors: colors } = useThemeColor();
  const mainTitleStyles = useMemo(() => getStyles(colors), [colors]);

  return (
    <Text style={mainTitleStyles.text}>{content}</Text>
  );
}

export default MainTitle;
import { useMemo } from "react";
import { View,Text } from "react-native";
import { useThemeColor } from "../hooks/useThemeColor";
import { getStyles } from "../styles/GlassCard.style";

const GlassCard = ({ children,content,paddingY}) => {
  const { curColors: colors } = useThemeColor();
  const glassCardStyles = useMemo(() => getStyles(colors,paddingY), [colors,paddingY]);

  return (
    <View style={glassCardStyles.card}>
      <Text style={glassCardStyles.title}>{content}</Text>
      {children}
    </View>
  );
};

export default GlassCard;

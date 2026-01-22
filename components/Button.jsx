import { useMemo } from "react";
import { Text, TouchableOpacity } from "react-native";
import { useThemeColor } from "../hooks/useThemeColor";
import { getStyles } from "../styles/Button.style";

const Button = ({ content,customWidth, customBg,customStyle,onPress }) => {
  const { curColors: colors } = useThemeColor();
  const btnStyles = useMemo(() => getStyles(colors, customWidth, customBg), [colors,customWidth, customBg]);

  return (
    <TouchableOpacity activeOpacity={0.7} style={[btnStyles.box,customStyle]} onPress={onPress}>
      <Text style={btnStyles.text}>{content}</Text>
    </TouchableOpacity>
  );
};

export default Button;

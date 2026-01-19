import { Text,View } from "react-native";
import { useThemeColor } from "../hooks/useThemeColor";
import { useMemo } from "react";
import { getStyles } from "../styles/ErrorMsg.style";
import { Ionicons } from "@expo/vector-icons";

const ErrorMsg = ({msg}) => {
  const { curColors: colors } = useThemeColor();
  const errorStyles = useMemo(() => getStyles(colors), [colors]);
  
  return (
    <View style={errorStyles.errorBox}>
      <Ionicons name="warning" style={errorStyles.errorIcon} />
      <Text style={errorStyles.errorText}>{msg}</Text>
    </View>
  );
}

export default ErrorMsg;
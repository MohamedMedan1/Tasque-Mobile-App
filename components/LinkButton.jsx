import { useNavigation } from "expo-router";
import {Text, TouchableOpacity } from "react-native";
import { useThemeColor } from "../hooks/useThemeColor";
import { getStyles } from "../styles/LinkButton.style";
import { useMemo } from "react";

const LinkButton = ({ title, dir,customStyle }) => {
  const { curColors: colors } = useThemeColor();
  const navigation = useNavigation();
  const btnStyles = useMemo(()=>getStyles(colors, customStyle),[colors,customStyle]);

  return (
    <TouchableOpacity style={btnStyles.btnBox} onPress={() => navigation.navigate(dir)}>
      <Text style={btnStyles.btnContent}>{title}</Text>
    </TouchableOpacity>
  );
};
export default LinkButton;

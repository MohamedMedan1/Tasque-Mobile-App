import { useThemeColor } from "@/hooks/useThemeColor";
import { useNavigation } from "expo-router";
import { useMemo } from "react";
import {Text } from "react-native";
import {getStyles } from "../styles/Link.style";

const Link = ({linkType}) => {
  const navigation = useNavigation();
  const { curColors: colors } = useThemeColor();
  const linkStyles = useMemo(() => getStyles(colors),[colors])

  return (
    <Text style={linkStyles.linkBox}>
      {linkType === "signUp"?`Don't have an account?`:"Already have an account?"}
      <Text
        style={linkStyles.link}
        onPress={() => navigation.navigate(linkType === "signUp"?"signup":"login")}
      >
        {" "}
        {linkType === "signUp" ?"Sign Up":"Login"}
      </Text>
    </Text>
  );
};

export default Link;

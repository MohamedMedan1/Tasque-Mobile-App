import { StyleSheet } from "react-native";

const getStyles = (colors) => {
  const linkStyles = StyleSheet.create({
    linkBox: {
      textAlign: "center",
      fontSize: 12,
      color: colors.mainText,
    },
    link: {
      fontSize: 12,
      fontWeight: "700",
      color: colors.mainPurple,
      textDecorationLine: "underline",
    },
  });
  return linkStyles;
};

export { getStyles };

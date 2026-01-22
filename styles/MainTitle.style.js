import { StyleSheet } from "react-native";

const getStyles = (colors) => {
  const mainTitleStyles = StyleSheet.create({
    text: {
      textAlign:"center",
      color: colors.mainText || "#eee",
      fontSize: 28,
      fontWeight: "700",
      letterSpacing: 1,
      marginBottom:20
    },
  });

  return mainTitleStyles;
};

export { getStyles };


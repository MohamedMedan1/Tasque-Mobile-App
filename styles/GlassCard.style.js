import { StyleSheet } from "react-native";

const getStyles = (colors,paddingY) => {
  const glassCardStyles = StyleSheet.create({
    card: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      borderRadius: 6,
      backgroundColor: colors.glassBg,
      borderWidth: 0.5,
      borderColor: colors.glassBorder ,
      paddingVertical: paddingY || 7,
      paddingHorizontal: 15,
    },
    title: {
      color: colors.mainText,
      fontSize: 14,
      letterSpacing:0.5,
      fontWeight: "700",
    },
  });

  return glassCardStyles;
};

export { getStyles };

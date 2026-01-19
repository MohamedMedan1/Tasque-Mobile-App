import { StyleSheet } from "react-native";

const getStyles = (colors) => {
  const errorMsgStyles = StyleSheet.create({
    errorBox: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      paddingVertical: 8,
      paddingHorizontal: 12,
      borderRadius: 6,
      backgroundColor: colors.lightRed || "red",
      borderWidth: 1,
      borderColor: colors.mainRed || "red",
    },
    errorIcon: {
      color: colors.mainRed || "red",
      fontSize:20
    },
    errorText: {
      color: colors.mainRed || "red",
      fontSize: 12,
      fontWeight: "700",
    },
  });

  return errorMsgStyles;
};

export { getStyles };

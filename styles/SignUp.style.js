import { StyleSheet } from "react-native";

const getStyles = (colors) => {
  const signUpStyles = StyleSheet.create({
    header: {
      gap: 15,
    },
    logoBox: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 15,
    },
    title: {
      textAlign: "center",
      fontSize: 24,
      fontWeight: "900",
      color: colors.mainPurple,
    },
    iconLogo: {
      backgroundColor: colors.mainPurple,
      padding: 12,
      borderRadius: 6,
      color: colors.majorText,
      width: 60,
      fontSize: 32,
      textAlign: "center",
    },
  });
  return signUpStyles;
};

export { getStyles };

import { StyleSheet } from "react-native";

const getStyles = (colors) => {
  const loginStyles = StyleSheet.create({
    welcomeMsg: {
      fontSize: 36,
      fontWeight: "900",
      color: colors.mainPurple,
      textAlign: "center",
      letterSpacing: 0.5,
    },
    title: {
      textAlign: "center",
      fontSize: 16,
      fontWeight: "900",
      color: colors.mainYellow,
    },
    iconLogo: {
      backgroundColor: colors.mainPurple,
      padding: 12,
      borderRadius: 6,
      color: colors.majorText,
      width: 60,
      fontSize: 32,
      textAlign: "center",
      marginLeft: "auto",
      marginRight: "auto",
      marginBottom: 5,
    },
  });
  return loginStyles;
};

export { getStyles };


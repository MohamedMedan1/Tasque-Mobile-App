import { StyleSheet } from "react-native";

const getStyles = (colors) => {
  const landingStyles = StyleSheet.create({
    logoBox: {
      flexDirection: "row",
      gap: 10,
      justifyContent: "center",
      marginBottom: 30,
    },
    welcomeMsg: {
      fontSize: 24,
      fontWeight: "800",
      color: colors.mainYellow,
      letterSpacing: 0.5,
    },
    title: {
      fontSize: 42,
      fontWeight: "900",
      color: colors.mainPurple,
      letterSpacing: 0.5,
    },
    iconBox: {
      width: 70,
      height: 70,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: colors.mainPurple,
      borderRadius: 50,
    },
    iconLogo: {
      color: colors.majorText,
      fontSize: 32,
    },
    descriptionText: {
      width: "80%",
      margin: "auto",
      textAlign: "center",
      lineHeight: 20,
      fontWeight: "500",
      fontSize: 13,
      color: colors.grayText,
    },
    buttonsBox: {
      gap: 20,
    },
  });

  return landingStyles;
};

export {getStyles}

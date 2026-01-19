import { StyleSheet } from "react-native";

const getStyles = (colors) => {
const formRowStyles = StyleSheet.create({
    input: {
      borderWidth: 1.5,
      borderColor: colors.mainPurple,
      borderRadius: 6,
      paddingTop: 10,
      paddingBottom: 10,
      fontWeight: "600",
      color: colors.mainText,
    },
    label: {
      fontWeight: "700",
      color: colors.mainPurple,
    },
    rowBox: {
      gap: 10,
    },
    inputBox: {
      position: "relative",
    },
    icon: {
      position: "absolute",
      left: 15,
      top: "50%",
      transform: [{ translateY: "-50%" }],
      color: colors.mainPurple,
      fontSize: 18,
    },
  });
  return formRowStyles;
};

export { getStyles };

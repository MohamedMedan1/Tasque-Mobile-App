import { StyleSheet } from "react-native";

const getStyles = (colors, customWidth, customBg) => {
  const buttonStyles = StyleSheet.create({
    box: {
      backgroundColor: customBg || colors.mainPurple,
      width: customWidth || "100%",
      padding: 10,
      borderRadius: 6,
    },
    text: {
      textAlign: "center",
      fontWeight:"600",
      color: "#eee",
    },
  });

  return buttonStyles;
};

export { getStyles };

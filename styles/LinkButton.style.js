import { StyleSheet } from "react-native";

const getStyles = (colors,customStyle) => {
    const btnStyles = StyleSheet.create({
    btnBox: {
      borderRadius: customStyle.borderRadius || 6,
      padding: 12,
      backgroundColor: customStyle.bgColor || colors.mainPurple,
    },
    btnContent: {
      textAlign: "center",
      color: customStyle.textColor || colors.majorText,
      fontWeight: "700",
      fontSize: 14,      
    }
  });

  return btnStyles;
};

export {getStyles}

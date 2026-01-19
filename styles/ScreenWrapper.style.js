import { StyleSheet } from "react-native";

const getStyles = (topGap) => {
  const screenWrapperStyles = StyleSheet.create({
    container: {
      paddingLeft: 40,
      paddingRight: 40,
      marginTop: topGap || "50%",
      gap: 30,
    },
  });

  return screenWrapperStyles;
};

export { getStyles };


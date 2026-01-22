import { StyleSheet } from "react-native";

const getStyles = (colors) => {
  const tabScreenStyles = StyleSheet.create({
    screen: {
      backgroundColor: colors.mainBg || "#eee",
      height: "100%",
    }
  });
  return tabScreenStyles;
};

export { getStyles };

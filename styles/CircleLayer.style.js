import { StyleSheet } from "react-native";

const getStyles = (colors) => {
  const CircleLayerStyles = StyleSheet.create({
    circle: {
      position: "absolute",
      width: 200,
      height: 200,
      borderRadius: 100,
      backgroundColor: colors.mainPurple,
      zIndex: -1,
    },
    secondaryCircle: {
      backgroundColor: colors.mainYellow,
      opacity: 0.7,
      zIndex: -2,
    },
    topLeftCircle: {
      top: -30,
      left: -50,
    },
    topCircle: {
      top: -30,
    },
    bottomRightCircle: {
      bottom: -30,
      right: -50,
    },
    bottomCircle: {
      bottom: -30,
      right: 0,
    },
  });

  return CircleLayerStyles;
};

export { getStyles };

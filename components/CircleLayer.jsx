import { useThemeColor } from "@/hooks/useThemeColor";
import { useMemo } from "react";
import { View } from "react-native";
import { getStyles } from "../styles/CircleLayer.style";

const CircleLayer = () => {
  const { curColors: colors } = useThemeColor();
  const circleStyles = useMemo(() => getStyles(colors),[colors]);
  return (
    <>
      <View style={[circleStyles.circle, circleStyles.topLeftCircle]} />
      <View style={[circleStyles.circle, circleStyles.topCircle, circleStyles.secondaryCircle]} />
      <View style={[circleStyles.circle, circleStyles.bottomRightCircle]} />
      <View
        style={[circleStyles.circle, circleStyles.bottomCircle, circleStyles.secondaryCircle]}
      />
    </>
  );
};

export default CircleLayer;

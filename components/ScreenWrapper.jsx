import { useMemo } from "react";
import { KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { getStyles } from "../styles/ScreenWrapper.style";
import CircleLayer from "./CircleLayer";

const ScreenWrapper = ({ topGap, children,withCircle }) => {
  const wrapperStyles = useMemo(() => getStyles(topGap), [topGap]);
  return (
    <>
      {withCircle && <CircleLayer />}
      <SafeAreaView>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={{ flex: 1 }}
        ></KeyboardAvoidingView>
        <ScrollView contentContainerStyle={wrapperStyles.container}>
          {children}
        </ScrollView>
      </SafeAreaView>
    </>
  );
};

export default ScreenWrapper;

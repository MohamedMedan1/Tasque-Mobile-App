import { FontAwesome } from "@expo/vector-icons";
import { useMemo } from "react";
import { Text, View } from "react-native";
import ScreenWrapper from "../components/ScreenWrapper";
import SignUpForm from "../components/SignUpForm";
import { useThemeColor } from "../hooks/useThemeColor";
import { getStyles } from "../styles/SignUp.style";

const SignUp = () => {
  const { curColors: colors } = useThemeColor();
  const registerStyles = useMemo(() => getStyles(colors), [colors]);

  return (
    <ScreenWrapper topGap={"36%"}>
      <View style={registerStyles.header}>
        <View style={registerStyles.logoBox}>
          <FontAwesome name="book" style={registerStyles.iconLogo} />
          <Text style={registerStyles.title}>Create account</Text>
        </View>
      </View>
      <SignUpForm />
    </ScreenWrapper>
  );
};

export default SignUp;

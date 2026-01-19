import { FontAwesome } from "@expo/vector-icons";
import { Text, View } from "react-native";
import LoginForm from "../components/LoginForm";
import ScreenWrapper from "../components/ScreenWrapper";
import { useThemeColor } from "../hooks/useThemeColor";
import { getStyles } from "../styles/Login.style";
import { useMemo } from "react";

const Login = () => {
  const { curColors: colors } = useThemeColor();
  const loginStyles = useMemo(() => getStyles(colors),[colors]);

  return (
    <ScreenWrapper>
      <View>
        <FontAwesome name="book" style={loginStyles.iconLogo} />
        <View>
          <Text style={loginStyles.welcomeMsg}>Welcome, back!</Text>
          <Text style={loginStyles.title}>Login to continue</Text>
        </View>
      </View>
      <LoginForm />
    </ScreenWrapper>
  );
};

export default Login;

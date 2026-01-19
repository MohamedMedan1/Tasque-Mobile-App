import { FontAwesome } from "@expo/vector-icons";
import { useMemo } from "react";
import { Text, View } from "react-native";
import LinkButton from "../components/LinkButton";
import ScreenWrapper from "../components/ScreenWrapper";
import { useThemeColor } from "../hooks/useThemeColor";
import { getStyles } from "../styles/landing.style";

const Landing = () => {
  const { curColors: colors } = useThemeColor();
  const landingStyles = useMemo(() => getStyles(colors), [colors]);

  return (
    <ScreenWrapper topGap={"60%"}>
      <Text style={landingStyles.welcomeMsg}>Welcome</Text>
      <View style={landingStyles.logoBox}>
        <View style={landingStyles.iconBox}>
          <FontAwesome name="book" style={landingStyles.iconLogo} />
        </View>
        <Text style={landingStyles.title}>Tasque</Text>
      </View>

      <View style={landingStyles.buttonsBox}>
        <LinkButton
          title={"Get started"}
          dir={"signup"}
          customStyle={{ bgColor: colors.mainPurple, borderRadius: 8 }}
        />
        <LinkButton
          title={"Login"}
          dir={"login"}
          customStyle={{
            bgColor: colors.mainYellow,
            textColor: colors.mainPurple,
            borderRadius: 30,
          }}
        />
      </View>
      <Text style={landingStyles.descriptionText}>
        Organize your day. Stay focused. Get things done.
      </Text>
    </ScreenWrapper>
  );
};

export default Landing;

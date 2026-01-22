import { Switch } from "react-native";
import { useThemeColor } from "../hooks/useThemeColor";

const DarkModeToggler = () => {
  const { curColors: colors,toggleDarkMode,isDarkMode } = useThemeColor();
  return (
    <Switch
      trackColor={{ false: colors.grayBg, true: colors.grayBg }} 
      thumbColor={isDarkMode ? colors.mainGreen : colors.mainRed} 
      onValueChange={toggleDarkMode}
      value={isDarkMode}
    />
  );
};

export default DarkModeToggler;

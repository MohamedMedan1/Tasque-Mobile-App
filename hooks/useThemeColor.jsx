import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const colors = {
  light: {
    mainBg: "#eee",
    mainText: "#090808",
    majorText: "#e3e3e3",
    grayText: "#7e7e7e",
    mainPurple: "#4027bd",
    mainYellow: "#edc02c",
    mainRed: "#ec1111",
    lightRed: "#f5cccc",
  },
  dark: {
    mainBg: "#090f30",
    mainText: "#eee",
    majorText: "#eaeaea",
    grayText: "#adadad",
    mainPurple: "#8d79f1",
    mainYellow: "#ffd650",
    mainRed: "#ffb4b4",
    lightRed: "#d30909",
  },
};

const ThemeContext = createContext();

function ThemeColorProvider({ children }) {
  const [isDarkMode, settIsDarkMode] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem("darkMode").then((value) => {
      if (value) settIsDarkMode(JSON.parse(value));
    });
  }, []);

  const toggleDarkMode = useCallback(async () => {
    const newMode = !isDarkMode;
    settIsDarkMode(newMode);
    await AsyncStorage.setItem("darkMode", JSON.stringify(newMode));
  }, [isDarkMode]);

  const curColors = isDarkMode ? colors["dark"] : colors["light"];

  const themeContextValue = useMemo(() => {
    return { isDarkMode, toggleDarkMode, curColors };
  }, [isDarkMode, toggleDarkMode, curColors]);

  return (
    <ThemeContext.Provider value={themeContextValue}>
      {children}
    </ThemeContext.Provider>
  );
}

function useThemeColor() {
  const { isDarkMode, curColors, toggleDarkMode } = useContext(ThemeContext);

  return { isDarkMode, curColors, toggleDarkMode };
}

export default ThemeColorProvider;
export { useThemeColor };


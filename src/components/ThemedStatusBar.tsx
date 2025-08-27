import { useTheme } from "@hooks/useTheme";
import { StatusBar } from "expo-status-bar";

const ThemedStatusBar = () => {
  const { theme } = useTheme();
  return <StatusBar style={theme.isDark ? "dark" : "light"} />;
};

export default ThemedStatusBar;

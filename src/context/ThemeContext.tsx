import React, { createContext, useContext, useState, useEffect } from "react";
import { Appearance, ColorSchemeName } from "react-native";
import { lightTheme, darkTheme } from "@constants/Theme";

type Theme = typeof lightTheme;

type ThemeContextType = {
  theme: Theme;
  mode: "light" | "dark";
  toggleTheme: () => void;
};

export const ThemeContext = createContext<ThemeContextType>({
  theme: lightTheme,
  mode: "light",
  toggleTheme: () => {},
});

type Props = {
  children: React.ReactNode;
};

/**
 * ThemeProvider integrates with Tailwind dark mode
 * and provides breakpoints, colors, and mode toggling.
 */
export function ThemeProvider({ children }: Props) {
  const systemColorScheme: ColorSchemeName = Appearance.getColorScheme();
  const [mode, setMode] = useState<"light" | "dark">(
    systemColorScheme === "dark" ? "dark" : "light"
  );

  useEffect(() => {
    // Listen to system theme changes
    const listener = Appearance.addChangeListener((preferences) => {
      setMode(preferences.colorScheme === "dark" ? "dark" : "light");
    });

    return () => listener.remove();
  }, []);

  const toggleTheme = () => {
    setMode((prev) => (prev === "light" ? "dark" : "light"));
  };

  const theme: Theme = mode === "light" ? lightTheme : darkTheme;

  return (
    <ThemeContext.Provider value={{ theme, mode, toggleTheme }}>
      {/* Tailwind NativeWind uses the `className` dark variant automatically */}
      {children}
    </ThemeContext.Provider>
  );
}

import { ThemeContext } from "@context/ThemeContext";
import { useContext } from "react";

export function useTheme() {
    const context = useContext(ThemeContext);
    if (!context) {
      throw new Error("useTheme must be used within a ThemeProvider");
    }
  
    const { theme, mode, toggleTheme } = context;
  
    // Example of including breakpoints for responsive Tailwind usage
    const breakpoints = {
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
    };
  
    return {
      theme,
      mode,
      toggleTheme,
      breakpoints,
      isDark: mode === "dark",
    };
  }
  
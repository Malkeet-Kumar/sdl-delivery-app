import type {
  Theme,
  ThemeAnimation,
  ThemeBorderRadius,
  ThemeLayout,
  ThemeSpacing,
  ThemeTypography,
} from "@types";
import { Dimensions } from "react-native";
// Constants
const SCREEN_WIDTH = Dimensions.get("window").width;
const BASE_SPACING = 8;

// Helper functions
const createElevation = (elevation: number) => ({
  shadowColor: "#000",
  shadowOffset: {
    width: 0,
    height: elevation,
  },
  shadowOpacity: 0.1 + elevation * 0.03,
  shadowRadius: 1 + elevation * 0.5,
  elevation: elevation,
});

// Common typography settings
const commonTypography: ThemeTypography = {
  fontFamily: {
    regular: "Roboto", // You can replace with your custom font
    medium: "Roboto", // Just remember to load these fonts in your app
    semiBold: "Roboto",
    bold: "Roboto",
  },
  fontSize: {
    xs: 12, // caption
    sm: 14, // body
    md: 16, // button/subheading
    lg: 18, // subtitle
    xl: 24, // title
    xxl: 32, // heading
    display: 40, // large banner text
  },
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.8,
  },
  fontWeight: {
    regular: "400",
    medium: "500",
    semiBold: "600",
    bold: "700",
  },
};

// Common animation settings
const commonAnimation: ThemeAnimation = {
  duration: {
    instant: 150,
    fast: 250,
    normal: 350,
    slow: 500,
  },
  easing: {
    easeIn: "cubic-bezier(0.4, 0, 1, 1)",
    easeOut: "cubic-bezier(0, 0, 0.2, 1)",
    easeInOut: "cubic-bezier(0.4, 0, 0.2, 1)",
    bounce: "cubic-bezier(0.175, 0.885, 0.32, 1.275)",
  },
};

// Common spacing settings
const commonSpacing: ThemeSpacing = {
  xs: BASE_SPACING / 2, // 4
  sm: BASE_SPACING, // 8
  md: BASE_SPACING * 2, // 16
  lg: BASE_SPACING * 3, // 24
  xl: BASE_SPACING * 4, // 32
  xxl: BASE_SPACING * 6, // 48
  custom: (factor: number) => factor * BASE_SPACING,
};

// Common layout settings
const commonLayout: ThemeLayout = {
  screenPadding: BASE_SPACING * 2,
  maxWidth: SCREEN_WIDTH - BASE_SPACING * 4,
};

// Common border radius settings
const commonBorderRadius: ThemeBorderRadius = {
  none: 0,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 999,
};

export const lightTheme: Theme = {
  id: "light",
  name: "Light",
  colors: {
    primary: "#EF9B1B", // orange-ish main
    primaryLight: "#FFB74D", // lighter shade of primary
    primaryDark: "#D68200", // darker shade of primary
    secondary: "#122540", // deep navy
    secondaryLight: "#2A4365", // lighter shade of secondary
    secondaryDark: "#0A1827", // darker shade of secondary
    accent: "#FFBD59", // lighter accent from primary
    background: "#F9F9F9", // slightly off-white
    surface: "#FFFFFF", // pure white
    surfaceVariant: "#F0F0F0", // slightly darker surface for cards
    textPrimary: "#122540", // navy for contrast
    textSecondary: "#6E7582", // medium grey
    textDisabled: "#A0A0A0", // light grey
    border: "#E0E0E0", // light border
    divider: "#EEEEEE", // very light divider
    success: "#4CAF50", // green
    successLight: "#E8F5E9", // light green background
    error: "#F44336", // red
    errorLight: "#FFEBEE", // light red background
    warning: "#FFC107", // amber
    warningLight: "#FFF8E1", // light amber background
    info: "#2196F3", // blue
    infoLight: "#E3F2FD", // light blue background
    overlay: "rgba(0, 0, 0, 0.5)", // for modals and overlays
    shadow: "rgba(0, 0, 0, 0.1)", // for shadows
  },
  spacing: commonSpacing,
  borderRadius: commonBorderRadius,
  typography: commonTypography,
  elevation: {
    none: createElevation(0),
    xs: createElevation(1),
    sm: createElevation(2),
    md: createElevation(4),
    lg: createElevation(8),
    xl: createElevation(16),
  },
  animation: commonAnimation,
  layout: commonLayout,
  isDark: false,
};

export const darkTheme: Theme = {
  id: "dark",
  name: "Dark",
  colors: {
    primary: "#EF9B1B", // orange-ish main (kept same for brand recognition)
    primaryLight: "#FFB74D", // lighter shade of primary
    primaryDark: "#D68200", // darker shade of primary
    secondary: "#F5F5F5", // lighter for contrast in dark mode
    secondaryLight: "#FFFFFF", // lighter shade of secondary
    secondaryDark: "#CCCCCC", // darker shade of secondary
    accent: "#FFBD59", // lighter accent (kept same)
    background: "#121212", // material dark background
    surface: "#1E1E1E", // slightly lighter than background
    surfaceVariant: "#2C2C2C", // slightly lighter surface for cards
    textPrimary: "#FFFFFF", // white for contrast
    textSecondary: "#CCCCCC", // light grey
    textDisabled: "#777777", // medium grey
    border: "#333333", // dark border
    divider: "#2A2A2A", // slightly lighter than background
    success: "#4CAF50", // green (kept same)
    successLight: "#0E3D11", // dark green background
    error: "#F44336", // red (kept same)
    errorLight: "#431618", // dark red background
    warning: "#FFC107", // amber (kept same)
    warningLight: "#433601", // dark amber background
    info: "#2196F3", // blue (kept same)
    infoLight: "#0A3250", // dark blue background
    overlay: "rgba(0, 0, 0, 0.7)", // darker for modals and overlays
    shadow: "rgba(0, 0, 0, 0.3)", // darker for shadows
  },
  spacing: commonSpacing,
  borderRadius: commonBorderRadius,
  typography: commonTypography,
  elevation: {
    none: createElevation(0),
    xs: createElevation(2), // Slightly increased for visibility in dark mode
    sm: createElevation(3),
    md: createElevation(6),
    lg: createElevation(10),
    xl: createElevation(20),
  },
  animation: commonAnimation,
  layout: commonLayout,
  isDark: true,
};

// A helper to get the current theme based on system preference
export const getThemeByColorScheme = (colorScheme: "light" | "dark"): Theme => {
  return colorScheme === "dark" ? darkTheme : lightTheme;
};

// Theme palette showcase object (useful for your theme documentation or settings)
export const themePalette = {
  light: [
    { name: "Primary", value: lightTheme.colors.primary },
    { name: "Primary Light", value: lightTheme.colors.primaryLight },
    { name: "Primary Dark", value: lightTheme.colors.primaryDark },
    { name: "Secondary", value: lightTheme.colors.secondary },
    { name: "Accent", value: lightTheme.colors.accent },
    { name: "Background", value: lightTheme.colors.background },
    { name: "Surface", value: lightTheme.colors.surface },
    { name: "Text Primary", value: lightTheme.colors.textPrimary },
    { name: "Text Secondary", value: lightTheme.colors.textSecondary },
  ],
  dark: [
    { name: "Primary", value: darkTheme.colors.primary },
    { name: "Primary Light", value: darkTheme.colors.primaryLight },
    { name: "Primary Dark", value: darkTheme.colors.primaryDark },
    { name: "Secondary", value: darkTheme.colors.secondary },
    { name: "Accent", value: darkTheme.colors.accent },
    { name: "Background", value: darkTheme.colors.background },
    { name: "Surface", value: darkTheme.colors.surface },
    { name: "Text Primary", value: darkTheme.colors.textPrimary },
    { name: "Text Secondary", value: darkTheme.colors.textSecondary },
  ],
};

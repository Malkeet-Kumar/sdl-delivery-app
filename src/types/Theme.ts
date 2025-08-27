export type ThemeColors = {
    primary: string;
    primaryLight: string;
    primaryDark: string;
    secondary: string;
    secondaryLight: string;
    secondaryDark: string;
    accent: string;
    background: string;
    surface: string;
    surfaceVariant: string;
    textPrimary: string;
    textSecondary: string;
    textDisabled: string;
    border: string;
    divider: string;
    success: string;
    successLight: string;
    error: string;
    errorLight: string;
    warning: string;
    warningLight: string;
    info: string;
    infoLight: string;
    overlay: string;
    shadow: string;
  };
  
  export type ThemeSpacing = {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
    xxl: number;
    custom: (factor: number) => number;
  };
  
  export type ThemeBorderRadius = {
    medium: string | AnimatableNumericValue | undefined;
    none: number;
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
    full: number;
  };
  
  export type ThemeTypography = {
    title: number | undefined;
    body: number | undefined;
    subtitle: number | undefined;
    fontFamily: {
      regular: string;
      medium: string;
      semiBold: string;
      bold: string;
    };
    fontSize: {
      xs: number;
      sm: number;
      md: number;
      lg: number;
      xl: number;
      xxl: number;
      display: number;
    };
    lineHeight: {
      tight: number;
      normal: number;
      relaxed: number;
    };
    fontWeight: {
      regular: string;
      medium: string;
      semiBold: string;
      bold: string;
    };
  };
  
  export type ThemeElevation = {
    none: object;
    xs: object;
    sm: object;
    md: object;
    lg: object;
    xl: object;
  };
  
  export type ThemeAnimation = {
    duration: {
      instant: number;
      fast: number;
      normal: number;
      slow: number;
    };
    easing: {
      easeIn: string;
      easeOut: string;
      easeInOut: string;
      bounce: string;
    };
  };
  
  export type ThemeLayout = {
    screenPadding: number;
    maxWidth: number;
  };
  
  export type Theme = {
    id: string;
    name: string;
    colors: ThemeColors;
    spacing: ThemeSpacing;
    borderRadius: ThemeBorderRadius;
    typography: ThemeTypography;
    elevation: ThemeElevation;
    animation: ThemeAnimation;
    layout: ThemeLayout;
    isDark: boolean;
  };
  
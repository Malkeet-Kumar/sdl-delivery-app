import React from "react";
import { Text, TextProps, StyleSheet } from "react-native";
import { useTheme } from "@hooks/useTheme";

type TypographyProps = TextProps & {
  variant?: "title" | "subtitle" | "body" | "caption" | "display" | "button";
  color?: string;
  align?: "auto" | "left" | "right" | "center" | "justify";
};

export const Typography = ({
  variant = "body",
  style,
  color,
  align = "auto",
  children,
  ...props
}: TypographyProps) => {
  const { theme } = useTheme();

  const getTextStyle = () => {
    switch (variant) {
      case "display":
        return {
          fontSize: theme.typography.fontSize.display,
          fontFamily: theme.typography.fontFamily.bold,
          fontWeight: theme.typography.fontWeight.bold,
          lineHeight:
            theme.typography.fontSize.display *
            theme.typography.lineHeight.tight,
        };
      case "title":
        return {
          fontSize: theme.typography.fontSize.xl,
          fontFamily: theme.typography.fontFamily.bold,
          fontWeight: theme.typography.fontWeight.bold,
          lineHeight:
            theme.typography.fontSize.xl * theme.typography.lineHeight.normal,
        };
      case "subtitle":
        return {
          fontSize: theme.typography.fontSize.lg,
          fontFamily: theme.typography.fontFamily.semiBold,
          fontWeight: theme.typography.fontWeight.semiBold,
          lineHeight:
            theme.typography.fontSize.lg * theme.typography.lineHeight.normal,
        };
      case "button":
        return {
          fontSize: theme.typography.fontSize.md,
          fontFamily: theme.typography.fontFamily.medium,
          fontWeight: theme.typography.fontWeight.medium,
          lineHeight:
            theme.typography.fontSize.md * theme.typography.lineHeight.tight,
          textTransform: "uppercase",
        };
      case "caption":
        return {
          fontSize: theme.typography.fontSize.xs,
          fontFamily: theme.typography.fontFamily.regular,
          fontWeight: theme.typography.fontWeight.regular,
          lineHeight:
            theme.typography.fontSize.xs * theme.typography.lineHeight.normal,
        };
      case "body":
      default:
        return {
          fontSize: theme.typography.fontSize.sm,
          fontFamily: theme.typography.fontFamily.regular,
          fontWeight: theme.typography.fontWeight.regular,
          lineHeight:
            theme.typography.fontSize.sm * theme.typography.lineHeight.relaxed,
        };
    }
  };

  return (
    <Text
      style={[
        getTextStyle(),
        {
          color: color || theme.colors.textPrimary,
          textAlign: align,
        },
        style,
      ]}
      {...props}
    >
      {children}
    </Text>
  );
};

export const Title = (props: TypographyProps) => (
  <Typography variant="title" {...props} />
);

export const Subtitle = (props: TypographyProps) => (
  <Typography variant="subtitle" {...props} />
);

export const Body = (props: TypographyProps) => (
  <Typography variant="body" {...props} />
);

export const Caption = (props: TypographyProps) => (
  <Typography variant="caption" {...props} />
);

export const Display = (props: TypographyProps) => (
  <Typography variant="display" {...props} />
);

export const ButtonText = (props: TypographyProps) => (
  <Typography variant="button" {...props} />
);

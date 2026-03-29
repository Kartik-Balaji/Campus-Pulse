import { colors } from "./colors";

export const typography = {
  display: {
    fontSize: 36,
    fontWeight: "700",
    lineHeight: 44,
    color: colors.onBackground,
  },
  headline: {
    fontSize: 24,
    fontWeight: "700",
    lineHeight: 32,
    color: colors.onBackground,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    lineHeight: 26,
    color: colors.onBackground,
  },
  body: {
    fontSize: 16,
    fontWeight: "400",
    lineHeight: 24,
    color: colors.onBackground,
  },
  label: {
    fontSize: 14,
    fontWeight: "500",
    lineHeight: 20,
    color: colors.onSurfaceVariant,
  },
  small: {
    fontSize: 12,
    fontWeight: "500",
    lineHeight: 16,
    color: colors.onSurfaceVariant,
  },
};

export const theme = {
  colors,
  typography,
};
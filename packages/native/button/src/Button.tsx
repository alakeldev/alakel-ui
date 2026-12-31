import type { ComponentProps, ReactNode } from "react";
import {
  ActivityIndicator,
  Pressable,
  Text,
  useColorScheme,
} from "react-native";
import { colors, labelSizes, styles } from "./styles/Button.styles.js";

export type ButtonVariant = "solid" | "outline" | "soft" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";
export type ButtonTheme = "system" | "light" | "dark";

export interface ButtonProps
  extends Omit<ComponentProps<typeof Pressable>, "children"> {
  children: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  theme?: ButtonTheme;
  loading?: boolean;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
}

export function Button({
  children,
  variant = "solid",
  size = "md",
  theme = "system",
  disabled = false,
  loading = false,
  startIcon,
  endIcon,
  style,
  accessibilityRole = "button",
  accessibilityLabel,
  accessibilityState,
  ...props
}: ButtonProps) {
  const systemTheme = useColorScheme();
  const palette = colors[theme === "system" ? (systemTheme ?? "light") : theme];
  const inactive = disabled || loading;
  const foreground = disabled
    ? palette.onDisabled
    : variant === "solid"
      ? palette.onAccent
      : palette.accent;
  const backgroundColor = disabled
    ? palette.disabled
    : variant === "solid"
      ? palette.accent
      : variant === "soft"
        ? palette.soft
        : "transparent";
  const borderColor =
    variant === "outline" && !disabled ? palette.accent : "transparent";

  return (
    <Pressable
      {...props}
      aria-busy={loading || accessibilityState?.busy === true}
      accessibilityRole={accessibilityRole}
      accessibilityLabel={accessibilityLabel ?? children}
      accessibilityState={{
        ...accessibilityState,
        disabled: inactive,
        busy: loading || accessibilityState?.busy === true,
      }}
      disabled={inactive}
      style={(state) => [
        styles.button,
        styles[size],
        { backgroundColor, borderColor },
        state.pressed && !inactive && styles.pressed,
        typeof style === "function" ? style(state) : style,
      ]}
    >
      {loading ? (
        <ActivityIndicator size="small" color={foreground} />
      ) : (
        startIcon
      )}
      <Text style={[styles.label, labelSizes[size], { color: foreground }]}>
        {children}
      </Text>
      {!loading && endIcon}
    </Pressable>
  );
}

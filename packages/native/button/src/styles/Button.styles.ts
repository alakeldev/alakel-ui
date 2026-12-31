import { StyleSheet } from "react-native";

export const colors = {
  light: {
    accent: "#2e5088",
    onAccent: "#ffffff",
    soft: "#dde8fa",
    disabled: "#dce1e9",
    onDisabled: "#677385",
  },
  dark: {
    accent: "#9ab9ef",
    onAccent: "#101b30",
    soft: "#273a58",
    disabled: "#343d4c",
    onDisabled: "#a3aab8",
  },
};

export const styles = StyleSheet.create({
  button: {
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
    minWidth: 44,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "transparent",
  },
  sm: { minHeight: 44, paddingHorizontal: 14, paddingVertical: 8 },
  md: { minHeight: 48, paddingHorizontal: 18, paddingVertical: 10 },
  lg: { minHeight: 56, paddingHorizontal: 22, paddingVertical: 12 },
  label: { fontWeight: "600", flexShrink: 1, textAlign: "center" },
  labelSm: { fontSize: 14 },
  labelMd: { fontSize: 16 },
  labelLg: { fontSize: 18 },
  pressed: { opacity: 0.8, transform: [{ scale: 0.98 }] },
});

export const labelSizes = {
  sm: styles.labelSm,
  md: styles.labelMd,
  lg: styles.labelLg,
};

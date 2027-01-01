import { StyleSheet } from "react-native";

export const colors = {
  light: {
    default: {
      solid: "#34537f",
      onSolid: "#ffffff",
      soft: "#e4ebf5",
      onSoft: "#263f69",
      outline: "#34537f",
    },
    info: {
      solid: "#285e9f",
      onSolid: "#ffffff",
      soft: "#e1ebf8",
      onSoft: "#16458b",
      outline: "#285e9f",
    },
    success: {
      solid: "#276c4b",
      onSolid: "#ffffff",
      soft: "#e4f1e9",
      onSoft: "#155e38",
      outline: "#276c4b",
    },
    warning: {
      solid: "#e6be76",
      onSolid: "#3d2600",
      soft: "#faf0dc",
      onSoft: "#824700",
      outline: "#9b5800",
    },
    error: {
      solid: "#a13950",
      onSolid: "#ffffff",
      soft: "#f8e7eb",
      onSoft: "#98203b",
      outline: "#a13950",
    },
  },
  dark: {
    default: {
      solid: "#9ab9ef",
      onSolid: "#101b30",
      soft: "#273a58",
      onSoft: "#b9d1ff",
      outline: "#9ab9ef",
    },
    info: {
      solid: "#81b8fb",
      onSolid: "#102747",
      soft: "#1d3858",
      onSoft: "#b4d7ff",
      outline: "#81b8fb",
    },
    success: {
      solid: "#7ed2a4",
      onSolid: "#103c29",
      soft: "#204632",
      onSoft: "#b6ebcc",
      outline: "#7ed2a4",
    },
    warning: {
      solid: "#f5c46e",
      onSolid: "#3d2600",
      soft: "#4b391d",
      onSoft: "#ffe0a2",
      outline: "#f5c46e",
    },
    error: {
      solid: "#ff9bb5",
      onSolid: "#4c1122",
      soft: "#502d3b",
      onSoft: "#ffbdcf",
      outline: "#ff9bb5",
    },
  },
};

export const sizes = {
  sm: {
    minimumSize: 22,
    fontSize: 11,
    dotSize: 6,
    cornerSize: 5,
    horizontalPadding: 8,
    verticalPadding: 2,
  },
  md: {
    minimumSize: 28,
    fontSize: 13,
    dotSize: 8,
    cornerSize: 6,
    horizontalPadding: 11,
    verticalPadding: 4,
  },
};

export const styles = StyleSheet.create({
  badge: {
    alignSelf: "flex-start",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 4,
    flexShrink: 1,
    position: "relative",
  },
  classic: { borderRadius: 999, borderWidth: 1 },
  shape: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0 },
  label: {
    fontWeight: "600",
    textAlign: "center",
    flexShrink: 1,
    includeFontPadding: false,
  },
  accent: { width: 3, height: 9, borderRadius: 2 },
  dot: { borderRadius: 999 },
});

export type AlakelUITheme = "light" | "dark";

export function readTheme(): AlakelUITheme {
  try {
    const saved = localStorage.getItem("alakel-ui-theme");
    if (saved === "light" || saved === "dark") return saved;
  } catch {}

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

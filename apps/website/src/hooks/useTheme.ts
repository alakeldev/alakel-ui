import { useLayoutEffect, useState } from "react";
import { type AlakelUITheme, readTheme } from "../utils/readTheme";

export function useTheme() {
  const [theme, setTheme] = useState<AlakelUITheme>(readTheme);

  useLayoutEffect(() => {
    document.documentElement.dataset.alakelTheme = theme;
  }, [theme]);

  function changeTheme() {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    try {
      localStorage.setItem("alakel-ui-theme", nextTheme);
    } catch {}
  }

  return { theme, changeTheme };
}

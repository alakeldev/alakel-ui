import { Button } from "@alakel/button";
import { Moon, Sun } from "lucide-react";
import type { AlakelUITheme } from "../utils/readTheme";

interface ThemeToggleProps {
  theme: AlakelUITheme;
  onChange: () => void;
}

export function ThemeToggle({ theme, onChange }: ThemeToggleProps) {
  const nextTheme = theme === "light" ? "dark" : "light";

  return (
    <Button
      variant="groove"
      palette="ice"
      size="sm"
      className="theme-toggle"
      aria-label={`Switch to ${nextTheme} mode`}
      onClick={onChange}
    >
      {theme === "light" ? (
        <Moon aria-hidden="true" />
      ) : (
        <Sun aria-hidden="true" />
      )}
    </Button>
  );
}

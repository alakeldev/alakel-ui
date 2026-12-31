import type { AlakelUITheme } from "../utils/readTheme";
import { ThemeToggle } from "./ThemeToggle";

interface HeaderProps {
  theme: AlakelUITheme;
  onThemeChange: () => void;
}

export function Header({ theme, onThemeChange }: HeaderProps) {
  return (
    <header className="header">
      <div className="container header-content">
        <a className="wordmark" href="/" aria-label="Alakel UI home">
          Alakel<span> UI</span>
        </a>
        <ThemeToggle theme={theme} onChange={onThemeChange} />
      </div>
    </header>
  );
}

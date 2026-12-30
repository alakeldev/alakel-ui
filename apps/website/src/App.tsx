import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Platforms } from "./components/Platforms";
import { useTheme } from "./hooks/useTheme";

export function App() {
  const { theme, changeTheme } = useTheme();

  return (
    <div className="site">
      <Header theme={theme} onThemeChange={changeTheme} />
      <main className="container main-content">
        <section className="introduction" aria-labelledby="page-title">
          <span className="eyebrow">Open source UI library</span>
          <h1 id="page-title">Build distinctive interfaces.</h1>
          <p className="lead">
            Original, reusable UI components for React and React Native.
          </p>
          <p className="about">
            Alakel UI is built with TypeScript and designed for thoughtful,
            adaptable interfaces. Explore independently published packages for
            the web, with support for mobile in development.
          </p>
          <p className="credit">
            Created by <a href="https://alakel.dev/">Abdullah Alakel</a>
          </p>
        </section>
        <Platforms />
      </main>
      <Footer />
    </div>
  );
}

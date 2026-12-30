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
            Alakel UI is an open-source library built with TypeScript. Its
            approach centers on independent packages, giving you the freedom to
            choose what fits your next web or mobile application.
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

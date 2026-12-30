const githubUrl = "https://github.com/alakeldev/alakel-ui";
const npmUrl = "https://www.npmjs.com/org/alakel";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <span>
          Open source ·{" "}
          <a
            className="license-link"
            href={`${githubUrl}/blob/main/packages/web/button/LICENSE`}
            target="_blank"
            rel="noopener noreferrer"
          >
            MIT License
          </a>
        </span>
        <nav className="footer-nav" aria-label="Project resources">
          <a href={githubUrl}>GitHub</a>
          <a href={npmUrl}>npm</a>
        </nav>
      </div>
    </footer>
  );
}

import { Icon3D } from "@alakel/icons";
import type { ReactNode } from "react";

interface PlatformCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  href: string;
  linkLabel: string;
}

export function PlatformCard({
  title,
  description,
  icon,
  href,
  linkLabel,
}: PlatformCardProps) {
  return (
    <article className="platform-card">
      <div className="platform-card-top">
        <span className="platform-icon" aria-hidden="true">
          {icon}
        </span>
      </div>
      <h2>{title}</h2>
      <p>{description}</p>
      <a
        className="alakel-button explore-link"
        data-variant="crystal"
        data-dimension="3d"
        data-palette="ice"
        data-size="md"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${linkLabel} (opens in a new tab)`}
      >
        <span className="alakel-button-label">
          <span className="alakel-button-text">{linkLabel}</span>
        </span>
        <span
          className="alakel-button-icon alakel-button-end-icon"
          aria-hidden="true"
        >
          <Icon3D name="chevronRight" size={20} aria-hidden="true" />
        </span>
      </a>
    </article>
  );
}

import type { ComponentPropsWithoutRef, ReactNode } from "react";
import "./styles/index.css";

export type ButtonVariant =
  "slate" | "rail" | "ticket" | "facet" | "orbit" | "beacon" | "bracket";

export type ButtonPalette =
  "ink" | "garden" | "alloy" | "sky" | "oat" | "mint" | "plum";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ComponentPropsWithoutRef<"button"> {
  variant?: ButtonVariant;
  palette?: ButtonPalette;
  size?: ButtonSize;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  iconMotion?: boolean;
}

export function Button({
  type = "button",
  variant = "slate",
  palette = "ink",
  size = "md",
  className,
  startIcon,
  endIcon,
  iconMotion = true,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={className ? `alakel-button ${className}` : "alakel-button"}
      data-variant={variant}
      data-palette={palette}
      data-size={size}
      data-icon-motion={iconMotion}
    >
      {startIcon && (
        <span
          aria-hidden="true"
          className="alakel-button-icon alakel-button-start-icon"
        >
          {startIcon}
        </span>
      )}
      <span className="alakel-button-label">
        <span className="alakel-button-text">{children}</span>
      </span>
      {endIcon && (
        <span
          aria-hidden="true"
          className="alakel-button-icon alakel-button-end-icon"
        >
          {endIcon}
        </span>
      )}
    </button>
  );
}

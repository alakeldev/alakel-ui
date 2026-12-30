"use client";

import type { ComponentPropsWithoutRef, ReactNode } from "react";
import "./styles/index.css";

export const button2DVariants = [
  "slate",
  "rail",
  "ticket",
  "facet",
  "orbit",
  "beacon",
  "bracket",
] as const;
export const button3DVariants = [
  "inset",
  "chamfer",
  "latch",
  "fold",
  "lumen",
  "tide",
  "pebble",
  "halo",
  "opal",
  "groove",
  "molten",
  "bloom",
  "aurora",
  "onyx",
  "cushion",
  "chrome",
  "crystal",
] as const;
export type Button2DVariant = (typeof button2DVariants)[number];
export type Button3DVariant = (typeof button3DVariants)[number];
export type ButtonVariant = Button2DVariant | Button3DVariant;
const flatVariants = new Set<ButtonVariant>(button2DVariants);

export const buttonPalettes = [
  "ink",
  "garden",
  "alloy",
  "sky",
  "oat",
  "mint",
  "plum",
  "ice",
] as const;
export const buttonSizes = ["sm", "md", "lg"] as const;
export type ButtonPalette = (typeof buttonPalettes)[number];
export type ButtonSize = (typeof buttonSizes)[number];

function ButtonIcon({
  position,
  children,
}: {
  position: "start" | "end";
  children?: ReactNode;
}) {
  if (children == null || children === false) return null;
  return (
    <span
      aria-hidden="true"
      className={`alakel-button-icon alakel-button-${position}-icon`}
    >
      {children}
    </span>
  );
}

export interface ButtonProps extends ComponentPropsWithoutRef<"button"> {
  variant?: ButtonVariant;
  palette?: ButtonPalette;
  size?: ButtonSize;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
}

export function Button({
  type = "button",
  variant = "slate",
  palette = "ink",
  size = "md",
  className,
  startIcon,
  endIcon,
  children,
  ...props
}: ButtonProps) {
  const is3D = !flatVariants.has(variant);

  return (
    <button
      {...props}
      type={type}
      className={className ? `alakel-button ${className}` : "alakel-button"}
      data-variant={variant}
      data-dimension={is3D ? "3d" : "2d"}
      data-palette={palette}
      data-size={size}
    >
      <ButtonIcon position="start">{startIcon}</ButtonIcon>
      <span className="alakel-button-label">
        <span className="alakel-button-text">{children}</span>
      </span>
      <ButtonIcon position="end">{endIcon}</ButtonIcon>
    </button>
  );
}

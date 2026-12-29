"use client";

import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { getIconMotionProfile, pointerMotionHandlers } from "./pointerMotion";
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
  onPointerEnter,
  onPointerMove,
  onPointerLeave,
  onPointerCancel,
  ...props
}: ButtonProps) {
  const is3D = !flatVariants.has(variant);
  const motionProfile = is3D ? getIconMotionProfile(variant) : undefined;
  const handlers = pointerMotionHandlers(
    motionProfile,
    iconMotion && Boolean(startIcon || endIcon),
    {
      onPointerEnter,
      onPointerMove,
      onPointerLeave,
      onPointerCancel,
    },
  );

  return (
    <button
      {...props}
      type={type}
      className={className ? `alakel-button ${className}` : "alakel-button"}
      data-variant={variant}
      data-dimension={is3D ? "3d" : "2d"}
      data-palette={palette}
      data-size={size}
      data-icon-motion={iconMotion}
      data-icon-motion-profile={motionProfile}
      {...handlers}
    >
      <ButtonIcon position="start">{startIcon}</ButtonIcon>
      <span className="alakel-button-label">
        <span className="alakel-button-text">{children}</span>
      </span>
      <ButtonIcon position="end">{endIcon}</ButtonIcon>
    </button>
  );
}

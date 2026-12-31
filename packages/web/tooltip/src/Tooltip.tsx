"use client";

import { cloneElement, type ReactElement, type ReactNode, useId } from "react";
import { createPortal } from "react-dom";
import { TooltipCorner } from "./components/TooltipCorner.js";
import { useTooltip } from "./hooks/useTooltip.js";

export const tooltipVariants = ["slate", "facet", "ticket", "orbit"] as const;
export const tooltipDimensions = ["2d", "3d"] as const;
export const tooltipPalettes = [
  "ink",
  "garden",
  "alloy",
  "sky",
  "oat",
  "mint",
  "plum",
  "ice",
] as const;
export const tooltipPlacements = ["top", "bottom", "left", "right"] as const;

export const tooltipCornerPlacements = [
  "top-left",
  "top-right",
  "bottom-left",
  "bottom-right",
] as const;

export type TooltipVariant = (typeof tooltipVariants)[number];
export type TooltipDimension = (typeof tooltipDimensions)[number];
export type TooltipPalette = (typeof tooltipPalettes)[number];
export type TooltipSide = (typeof tooltipPlacements)[number];
export type TooltipCornerPlacement = (typeof tooltipCornerPlacements)[number];
export type TooltipPlacement = TooltipSide | TooltipCornerPlacement;

export interface TooltipProps {
  children: ReactElement<{ "aria-describedby"?: string }>;
  content: ReactNode;
  variant?: TooltipVariant;
  dimension?: TooltipDimension;
  palette?: TooltipPalette;
  placement?: TooltipPlacement;
  delay?: number;
}

export function Tooltip({
  children,
  content,
  variant = "slate",
  dimension = "2d",
  palette = "ink",
  placement = "top",
  delay = 300,
}: TooltipProps) {
  const id = useId();
  const tooltip = useTooltip(placement, delay);
  const describedBy = [children.props["aria-describedby"], id]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <span
        {...tooltip.interactions.getReferenceProps()}
        className="alakel-tooltip-trigger"
        ref={tooltip.refs.setReference}
      >
        {cloneElement(children, { "aria-describedby": describedBy })}
      </span>
      {tooltip.isOpen ? (
        createPortal(
          <span
            {...tooltip.interactions.getFloatingProps()}
            ref={tooltip.refs.setFloating}
            id={id}
            role="tooltip"
            className="alakel-tooltip"
            data-variant={variant}
            data-dimension={dimension}
            data-palette={palette}
            data-placement={tooltip.placement}
            data-positioned={tooltip.isPositioned ? "" : undefined}
            style={tooltip.floatingStyles}
          >
            <span className="alakel-tooltip-content">{content}</span>
            <span
              ref={tooltip.arrowRef}
              className="alakel-tooltip-arrow"
              aria-hidden="true"
            />
            {tooltip.geometry?.cornerPlacement && (
              <TooltipCorner
                id={id}
                dimension={dimension}
                placement={tooltip.geometry.cornerPlacement}
                variant={variant}
                width={tooltip.geometry.width}
                height={tooltip.geometry.height}
              />
            )}
          </span>,
          document.body,
        )
      ) : (
        <span id={id} role="tooltip" hidden>
          {content}
        </span>
      )}
    </>
  );
}

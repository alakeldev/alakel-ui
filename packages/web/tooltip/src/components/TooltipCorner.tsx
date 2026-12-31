import type {
  TooltipCornerPlacement,
  TooltipDimension,
  TooltipVariant,
} from "../Tooltip.js";
import { getCornerPath } from "../utils/getCornerPath.js";

interface TooltipCornerProps {
  id: string;
  dimension: TooltipDimension;
  placement: TooltipCornerPlacement;
  variant: TooltipVariant;
  width: number;
  height: number;
}

export function TooltipCorner({
  id,
  dimension,
  placement,
  variant,
  width,
  height,
}: TooltipCornerProps) {
  const is3D = dimension === "3d";
  const mirrorHorizontally = placement.endsWith("right");
  const mirrorVertically = placement.startsWith("bottom");
  const transform = `translate(${mirrorHorizontally ? width : 0} ${mirrorVertically ? height : 0}) scale(${mirrorHorizontally ? -1 : 1} ${mirrorVertically ? -1 : 1})`;
  const gradientStartY = mirrorVertically ? "100%" : "0%";
  const gradientEndY = mirrorVertically ? "0%" : "100%";
  return (
    <svg className="alakel-tooltip-corner" aria-hidden="true" focusable="false">
      {is3D && (
        <defs>
          <linearGradient
            id={`${id}-corner-fill`}
            x1={mirrorHorizontally ? "100%" : "0%"}
            y1={gradientStartY}
            x2={mirrorHorizontally ? "15%" : "85%"}
            y2={gradientEndY}
          >
            <stop offset="0%" stopColor="var(--alakel-tooltip-top)" />
            <stop offset="55%" stopColor="var(--alakel-tooltip-fill)" />
            <stop offset="100%" stopColor="var(--alakel-tooltip-bottom)" />
          </linearGradient>
          <linearGradient
            id={`${id}-corner-rim`}
            x1="0%"
            y1={gradientStartY}
            x2="0%"
            y2={gradientEndY}
          >
            <stop offset="0%" stopColor="var(--alakel-tooltip-rim-top)" />
            <stop offset="100%" stopColor="var(--alakel-tooltip-rim-bottom)" />
          </linearGradient>
        </defs>
      )}
      <path
        className="alakel-tooltip-corner-path"
        d={getCornerPath(width, height, variant)}
        transform={transform}
        fill={is3D ? `url(#${id}-corner-fill)` : "var(--alakel-tooltip-fill)"}
        stroke={is3D ? `url(#${id}-corner-rim)` : "var(--alakel-tooltip-edge)"}
        strokeWidth={is3D ? 1.7 : 1}
        strokeLinejoin="round"
      />
    </svg>
  );
}

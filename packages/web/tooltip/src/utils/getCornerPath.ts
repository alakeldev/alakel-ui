import type { TooltipVariant } from "../Tooltip.js";

export function getCornerPath(
  bodyWidth: number,
  bodyHeight: number,
  variant: TooltipVariant,
) {
  const cornerRadius =
    variant === "orbit" ? Math.min(bodyWidth, bodyHeight) / 2 : 6;
  const hasChamferedCorners = variant === "facet";
  const hasSideNotches = variant === "ticket";
  const verticalCenter = bodyHeight / 2;
  const notchRadius = 4;
  const notchDepth = 9;
  const tailLength = 12;
  const tailStartY = Math.max(cornerRadius, bodyHeight - tailLength);
  const tailEndX = bodyWidth - Math.max(cornerRadius, tailLength);
  const tailTipX = bodyWidth + 11;
  const tailTipY = bodyHeight + 11;

  const lineTo = (x: number, y: number) => `L ${x} ${y}`;
  const curveTo = (controlX: number, controlY: number, x: number, y: number) =>
    `Q ${controlX} ${controlY} ${x} ${y}`;
  const cornerTo = (
    controlX: number,
    controlY: number,
    x: number,
    y: number,
  ) => (hasChamferedCorners ? lineTo(x, y) : curveTo(controlX, controlY, x, y));

  return [
    `M ${cornerRadius} 0`,
    lineTo(bodyWidth - cornerRadius, 0),
    cornerTo(bodyWidth, 0, bodyWidth, cornerRadius),
    ...(hasSideNotches
      ? [
          lineTo(bodyWidth, verticalCenter - notchRadius),
          curveTo(
            bodyWidth - notchDepth,
            verticalCenter,
            bodyWidth,
            verticalCenter + notchRadius,
          ),
        ]
      : []),
    lineTo(bodyWidth, tailStartY),
    ...(hasChamferedCorners
      ? [lineTo(tailTipX, tailTipY), lineTo(tailEndX, bodyHeight)]
      : [
          curveTo(bodyWidth, bodyHeight - 4, tailTipX, tailTipY - 1),
          curveTo(tailTipX + 2, tailTipY + 2, tailTipX - 2, tailTipY),
          curveTo(bodyWidth - 4, bodyHeight + 8, tailEndX, bodyHeight),
        ]),
    lineTo(cornerRadius, bodyHeight),
    cornerTo(0, bodyHeight, 0, bodyHeight - cornerRadius),
    ...(hasSideNotches
      ? [
          lineTo(0, verticalCenter + notchRadius),
          curveTo(notchDepth, verticalCenter, 0, verticalCenter - notchRadius),
        ]
      : []),
    lineTo(0, cornerRadius),
    cornerTo(0, 0, cornerRadius, 0),
    "Z",
  ].join(" ");
}

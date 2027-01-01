export type GeometricBadgeShape = "facet" | "crystal";

export function getShapePath(
  shape: GeometricBadgeShape,
  width: number,
  height: number,
  cornerSize: number,
) {
  const strokeInset = 0.5;
  const rightEdge = width - strokeInset;
  const bottomEdge = height - strokeInset;
  const cornerInset = Math.min(
    cornerSize,
    (rightEdge - strokeInset) / 4,
    (bottomEdge - strokeInset) / 2,
  );
  const leftCorner = strokeInset + cornerInset;
  const rightCorner = rightEdge - cornerInset;
  const verticalCenter = height / 2;

  if (shape === "facet") {
    return `M ${leftCorner} ${strokeInset} H ${rightCorner} L ${rightEdge} ${verticalCenter} L ${rightCorner} ${bottomEdge} H ${leftCorner} L ${strokeInset} ${verticalCenter} Z`;
  }

  const topCorner = strokeInset + cornerInset;
  const bottomCorner = bottomEdge - cornerInset;

  return `M ${leftCorner} ${strokeInset} H ${rightCorner} L ${rightEdge} ${topCorner} V ${bottomCorner} L ${rightCorner} ${bottomEdge} H ${leftCorner} L ${strokeInset} ${bottomCorner} V ${topCorner} Z`;
}

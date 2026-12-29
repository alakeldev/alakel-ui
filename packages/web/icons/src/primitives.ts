type Point = readonly [number, number];
const n = (value: number) => Number(value.toFixed(3));
const pair = ([x, y]: Point) => `${n(x)} ${n(y)}`;
export function circle(x: number, y: number, r: number) {
  return `M${n(x - r)} ${n(y)}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0Z`;
}
export function rect(x: number, y: number, w: number, h: number, r = 0) {
  const radius = Math.min(r, w / 2, h / 2);
  return `M${n(x + radius)} ${y}H${n(x + w - radius)}Q${n(x + w)} ${y} ${n(x + w)} ${n(y + radius)}V${n(y + h - radius)}Q${n(x + w)} ${n(y + h)} ${n(x + w - radius)} ${n(y + h)}H${n(x + radius)}Q${x} ${n(y + h)} ${x} ${n(y + h - radius)}V${n(y + radius)}Q${x} ${y} ${n(x + radius)} ${y}Z`;
}
export function polygon(points: readonly Point[]) {
  return `M${points.map(pair).join("L")}Z`;
}

export function roundedPolygon(points: readonly Point[], radius: number) {
  const toward = (a: Point, b: Point): Point => {
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const t = Math.min(radius, d * 0.45) / (d || 1);
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  };
  const bends = points.map((p, i) => {
    const prev = points[(i + points.length - 1) % points.length] ?? p;
    const next = points[(i + 1) % points.length] ?? p;
    return { p, entry: toward(p, prev), exit: toward(p, next) };
  });
  const first = bends[0];
  if (!first) return "";
  return `M${pair(first.entry)}${bends.map(({ p, entry, exit }, i) => `${i ? `L${pair(entry)}` : ""}Q${pair(p)} ${pair(exit)}`).join("")}Z`;
}
export function capsule(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  r: number,
) {
  const length = Math.hypot(x2 - x1, y2 - y1) || 1;
  const dx = (-(y2 - y1) / length) * r;
  const dy = ((x2 - x1) / length) * r;
  return `M${pair([x1 + dx, y1 + dy])}L${pair([x2 + dx, y2 + dy])}A${r} ${r} 0 0 1 ${pair([x2 - dx, y2 - dy])}L${pair([x1 - dx, y1 - dy])}A${r} ${r} 0 0 1 ${pair([x1 + dx, y1 + dy])}Z`;
}
export function arcBand(
  x: number,
  y: number,
  r: number,
  width: number,
  start: number,
  end: number,
) {
  const polar = (radius: number, angle: number): Point => [
    x + radius * Math.cos(angle),
    y + radius * Math.sin(angle),
  ];
  const outer = r;
  const inner = r - width;
  return `M${pair(polar(outer, start))}A${outer} ${outer} 0 0 1 ${pair(polar(outer, end))}L${pair(polar(inner, end))}A${inner} ${inner} 0 0 0 ${pair(polar(inner, start))}Z`;
}

import { memo } from "react";
import { type Material, type ObjectModel, objectModels } from "./models.js";
import type { Icon3DName } from "./shapes.js";

type GradientMaterial = Exclude<Material, "mark" | "light" | "dark">;
type Stop = readonly [offset: number, color: string];
type Gradient = { stops: readonly Stop[] } & (
  | {
      kind: "radial";
      cx: string;
      cy: string;
      r: string;
      fx: string;
      fy: string;
    }
  | { kind: "linear"; x1: string; y1: string; x2: string; y2: string }
);
const markColor = "var(--alakel-icon-mark, var(--alakel-button-fill, #dceffc))";
const mix = (base: string, color: string, percent: number) =>
  `color-mix(in oklab, ${base}, ${color} ${percent}%)`;
const tint = (color: string, percent: number) =>
  mix("currentColor", color, percent);
const light = (percent: number) => tint("white", percent);
const dark = (percent: number) => tint("black", percent);
const linear = (x1: string, x2: string, stops: readonly Stop[]): Gradient => ({
  kind: "linear",
  x1,
  y1: "0%",
  x2,
  y2: "100%",
  stops,
});
const radial = (
  cx: string,
  cy: string,
  r: string,
  fx: string,
  fy: string,
  stops: readonly Stop[],
): Gradient => ({ kind: "radial", cx, cy, r, fx, fy, stops });

export const materialColor = (material: Material, accent: string) => {
  if (material === "mark" || material === "display") return markColor;
  if (material === "glass") return dark(44);
  if (material === "light") return light(65);
  if (material === "dark") return dark(27);
  if (material === "accent" || material === "enamel") return tint(accent, 62);
  return "currentColor";
};
export const wallShade = (value: number, base: string) =>
  mix(base, "black", 38 - value * 4);
export const bevelShade = (value: number, base: string) =>
  value < 3
    ? mix(base, "black", 17 - value * 5)
    : mix(base, "white", (value - 2) * 8);
export function frontFill(material: Material, id: string) {
  if (material === "mark") return markColor;
  if (material === "light") return light(62);
  if (material === "dark") return dark(27);
  return `url(#${id}-${material})`;
}
function gradients(accent: string): Record<GradientMaterial, Gradient> {
  return {
    satin: radial("26%", "16%", "100%", "16%", "6%", [
      [0, light(28)],
      [30, tint(accent, 20)],
      [74, "currentColor"],
      [100, dark(17)],
    ]),
    soft: radial("32%", "24%", "78%", "22%", "13%", [
      [0, light(43)],
      [28, tint(accent, 28)],
      [68, "currentColor"],
      [100, dark(27)],
    ]),
    enamel: linear("10%", "85%", [
      [0, mix(accent, "white", 28)],
      [31, tint(accent, 65)],
      [64, tint(accent, 24)],
      [100, dark(28)],
    ]),
    metal: linear("0%", "90%", [
      [0, light(36)],
      [33, tint(accent, 28)],
      [56, dark(6)],
      [73, light(9)],
      [100, dark(30)],
    ]),
    accent: linear("0%", "100%", [
      [0, tint(accent, 78)],
      [100, tint(accent, 48)],
    ]),
    display: linear("0%", "85%", [
      [0, mix(markColor, accent, 23)],
      [55, markColor],
      [100, mix(markColor, "currentColor", 24)],
    ]),
    glass: linear("0%", "90%", [
      [0, mix(accent, "currentColor", 45)],
      [50, dark(44)],
      [100, dark(72)],
    ]),
  };
}
export const IconMaterials = memo(function IconMaterials({
  id,
  accent,
  name,
}: {
  id: string;
  accent: string;
  name: Icon3DName;
}) {
  const model: ObjectModel = objectModels[name];
  const used = new Set<Material>([
    model.material,
    ...(model.layers ?? []).map((layer) => layer.material),
  ]);
  const definitions = gradients(accent);
  return (
    <defs>
      {(Object.keys(definitions) as GradientMaterial[])
        .filter((material) => used.has(material))
        .map((material) => {
          const { kind, stops, ...coordinates } = definitions[material];
          const GradientTag =
            kind === "radial" ? "radialGradient" : "linearGradient";
          return (
            <GradientTag
              key={material}
              id={`${id}-${material}`}
              {...coordinates}
            >
              {stops.map(([offset, color]) => (
                <stop key={offset} offset={`${offset}%`} stopColor={color} />
              ))}
            </GradientTag>
          );
        })}
    </defs>
  );
});

import { extrude, faceTransform, iconCamera, type Mesh } from "./geometry";
import { type Material, type ObjectModel, objectModels } from "./models";
import { type Icon3DName, iconShapes } from "./shapes";
import type { View } from "./usePerspective";

type Surface = {
  path: string;
  material: Material;
  mesh: Mesh | null;
  transform: string;
};

const cache = new Map<Icon3DName, Map<string, Surface[]>>();

export function surfacesFor(name: Icon3DName, view: View): Surface[] {
  const key = `${view.x}/${view.y}`;
  const frames = cache.get(name) ?? new Map<string, Surface[]>();
  const cached = frames.get(key);
  if (cached) return cached;
  const camera = iconCamera(view.x, view.y);
  const shape = iconShapes[name];
  const model: ObjectModel = objectModels[name];
  const path = shape.path;
  const body = extrude(path, model.depth, model.bevel, 0, camera);
  const surfaces: Surface[] = [
    {
      path,
      material: model.material,
      mesh: body,
      transform: body.frontTransform,
    },
  ];
  for (const layer of model.layers ?? []) {
    const raise = layer.raise ?? 0;
    const depth = layer.depth ?? raise;
    const mesh =
      depth > 0.15
        ? extrude(layer.path, depth, layer.bevel ?? 0.15, -raise, camera)
        : null;
    surfaces.push({
      path: layer.path,
      material: layer.material,
      mesh,
      transform: mesh?.frontTransform ?? faceTransform(-raise, camera),
    });
  }
  if (frames.size >= 16) {
    const oldest = frames.keys().next().value;
    if (oldest !== undefined) frames.delete(oldest);
  }
  frames.set(key, surfaces);
  cache.set(name, frames);
  return surfaces;
}

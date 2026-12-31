import { extrude, faceTransform, type Mesh } from "./geometry.js";
import { type Material, type ObjectModel, objectModels } from "./models.js";
import { type Icon3DName, iconShapes } from "./shapes.js";

type Surface = {
  path: string;
  material: Material;
  mesh: Mesh | null;
  transform: string;
};

const cache = new Map<Icon3DName, readonly Surface[]>();

export function surfacesFor(name: Icon3DName): readonly Surface[] {
  const cached = cache.get(name);
  if (cached) return cached;
  const shape = iconShapes[name];
  const model: ObjectModel = objectModels[name];
  const path = shape.path;
  const body = extrude(path, model.depth, model.bevel);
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
        ? extrude(layer.path, depth, layer.bevel ?? 0.15, -raise)
        : null;
    surfaces.push({
      path: layer.path,
      material: layer.material,
      mesh,
      transform: mesh?.frontTransform ?? faceTransform(-raise),
    });
  }
  cache.set(name, surfaces);
  return surfaces;
}

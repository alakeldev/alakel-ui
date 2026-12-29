# Alakel Icons 3D

An original set of 77 dimensional React SVG icons. It uses no third-party icon assets, drawing libraries or WebGL context. The 24 × 24 design grid stays upright at rest; beveled and side surfaces are reprojected as the pointer moves. Colors inherit the surrounding button palette, and keyboard, touch and reduced-motion preferences are respected.

```tsx
import { Button } from "@alakel/button";
import { Icon3D } from "@alakel/icons";

<Button variant="inset" palette="sky" startIcon={<Icon3D name="mail" />}>
  Send mail
</Button>
```

`Icon3D` also works independently with `name`, `size`, `color`, and `accent`. The button's optional `iconMotion` controls motion; the button does not depend on the icon package.

## Source guide

- `shapes.ts` — original 24-unit silhouettes and icon groups.
- `primitives.ts` — rounded polygons, circles, capsules and arcs used to draw them.
- `models.ts` — each icon's depth, bevel, material and semantic details.
- `geometry.ts` — the projected three-dimensional geometry and face lighting.
- `projection.ts` — surfaces and a bounded per-icon view cache.
- `materials.tsx` — palette-aware face, rim, glass and display colors.
- `usePerspective.ts` — optional pointer-driven camera motion, with reduced-motion and disabled guards.
- `Icon3D.tsx` — React SVG renderer and public component props.

In Storybook, use **Web / Button / 3D / Icon Collection** to try all icons with a selected variant, palette and size, or **Web / Icons / 3D / Collection** to inspect the icon set directly.

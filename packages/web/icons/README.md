# Alakel Icons 3D

An original set of 77 dimensional React SVG icons. It uses no third-party icon assets, drawing libraries or WebGL context. The 24 × 24 design grid uses static beveled and side surfaces with consistent lighting. Colors inherit the surrounding button palette.

## Installation

```bash
npm install @alakel/icons
```

## Usage

Icons render as SVG and require no stylesheet.

```tsx
import { Icon3D } from "@alakel/icons";

<Icon3D name="mail" size={24} />
```

For use with `@alakel/button` (installed separately), import the button stylesheet once in your application entry point (or Next.js root layout):

```tsx
import "@alakel/button/styles.css";
import { Button } from "@alakel/button";
import { Icon3D } from "@alakel/icons";

<Button variant="inset" palette="sky" startIcon={<Icon3D name="mail" />}>
  Send mail
</Button>
```

`Icon3D` also works independently with `name`, `size`, `color`, and `accent`. Icons are decorative by default; give meaningful standalone icons an accessible name with `aria-label` or `aria-labelledby`. The button does not depend on the icon package.

## Source guide

- `shapes.ts` — original 24-unit silhouettes and icon groups.
- `primitives.ts` — rounded polygons, circles, capsules and arcs used to draw them.
- `models.ts` — each icon's depth, bevel, material and semantic details.
- `geometry.ts` — the projected three-dimensional geometry and face lighting.
- `projection.ts` — static projected surfaces cached per icon.
- `materials.tsx` — palette-aware face, rim, glass and display colors.
- `Icon3D.tsx` — React SVG renderer and public component props.

In Storybook, use **Web / Button / 3D / Icon Collection** to try all icons with a selected variant, palette and size, or **Web / Icons / 3D / Collection** to inspect the icon set directly.

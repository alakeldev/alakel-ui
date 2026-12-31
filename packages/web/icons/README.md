# Alakel Icons 3D

An original set of 77 dimensional React SVG icons. It uses no third-party icon assets, drawing libraries or WebGL context. The 24 × 24 design grid uses static beveled and side surfaces with consistent lighting. Colors inherit the surrounding button palette.

[Browse the icon collection](https://web.ui.alakel.dev/?path=/story/web-icons-3d--collection) · [Try the playground](https://web.ui.alakel.dev/?path=/story/web-icons-3d--playground)

## Installation

```bash
npm install @alakel/icons
```

Requires React 19.3.1 or later within React 19.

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

## Props

| Prop | Description | Default |
| --- | --- | --- |
| `name` | An icon name from the collection | Required |
| `size` | SVG width and height (number or CSS length) | `1em` |
| `color` | Base icon color | Inherited |
| `accent` | Accent color | Button palette or current color |

Native SVG props and React 19 `ref` are supported. Icons are decorative by default; give meaningful standalone icons an accessible name with `aria-label` or `aria-labelledby`. The package exports `Icon3D`, `Icon3DProps`, `Icon3DName`, `icon3DNames`, and `icon3DGroups`. The button does not depend on this package.

## Source guide

- `shapes.ts` — original 24-unit silhouettes and icon groups.
- `primitives.ts` — rounded polygons, circles, capsules and arcs used to draw them.
- `models.ts` — each icon's depth, bevel, material and semantic details.
- `geometry.ts` — the projected three-dimensional geometry and face lighting.
- `projection.ts` — static projected surfaces cached per icon.
- `materials.tsx` — palette-aware face, rim, glass and display colors.
- `Icon3D.tsx` — React SVG renderer and public component props.

Explore the [Button and Icons collection](https://web.ui.alakel.dev/?path=/story/web-button-3d--icon-collection) to see icons with different button variants, palettes and sizes.

## License

[MIT](https://github.com/alakeldev/alakel-ui/blob/main/packages/web/icons/LICENSE)

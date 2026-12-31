# Alakel Tooltip

An accessible React 19 tooltip for web applications with four visual shapes, flat and dimensional styling, eight palettes, four standard placements, and four additional curved corner placements.

[Explore 2D variants](https://web.ui.alakel.dev/?path=/story/web-tooltip-2d--variant-collection) · [Explore 3D variants](https://web.ui.alakel.dev/?path=/story/web-tooltip-3d--variant-collection)

## Installation

```bash
npm install @alakel/tooltip
```

Requires React and React DOM 19.3.1 or later within React 19. The package uses React DOM portals to keep the floating content outside parent overflow containers and [Floating UI for React](https://floating-ui.com/docs/react) (`@floating-ui/react`) for positioning and interaction. Floating UI is installed automatically as a runtime dependency. All 2D and 3D designs and styles are implemented by Alakel UI.

## Usage

Import the stylesheet once in your application entry point (or Next.js root layout). The tooltip uses a single focusable React element as its trigger; the element must forward `aria-describedby` to the underlying DOM element.

```tsx
import "@alakel/tooltip/styles.css";
import { Tooltip } from "@alakel/tooltip";

export function Example() {
  return (
    <Tooltip content="Open settings" variant="facet" dimension="3d" palette="sky">
      <button type="button">Settings</button>
    </Tooltip>
  );
}
```

Use `data-alakel-theme="light"`, `"dark"`, or `"system"` on a theme container to override the default system color scheme.

## Props

| Prop | Description | Default |
| --- | --- | --- |
| `children` | One focusable trigger; existing accessible descriptions are preserved | Required |
| `content` | Brief, non-interactive text or React node | Required |
| `variant` | `slate`, `facet`, `ticket`, `orbit` | `slate` |
| `dimension` | `2d` or `3d` | `2d` |
| `palette` | `ink`, `garden`, `alloy`, `sky`, `oat`, `mint`, `plum`, `ice` | `ink` |
| `placement` | `top`, `bottom`, `left`, `right`; also supports `top-left`, `top-right`, `bottom-left`, `bottom-right`; falls back to a side when the corner lacks space | `top` |
| `delay` | Pointer hover delay in milliseconds; keyboard focus opens immediately | `300` |

The tooltip is positioned relative to its trigger, shifts away from viewport edges, and follows scroll and resize. Pointer hover and keyboard focus reveal it; the tooltip remains open while the pointer moves onto it, and Escape dismisses it. Keep tooltip content non-interactive and provide an accessible name on icon-only triggers. Do not rely on a tooltip for information that touch users need to complete an action. For confirmation after copying, update `content` after the clipboard operation succeeds and announce the result with a separate live status region.

The package exports `Tooltip`, `TooltipProps`, its variant, dimension, palette and placement types, and the `tooltipVariants`, `tooltipDimensions`, `tooltipPalettes`, `tooltipPlacements`, and `tooltipCornerPlacements` lists. It is an ESM package with TypeScript declarations and React/React DOM peer dependencies.

## License

[MIT](https://github.com/alakeldev/alakel-ui/blob/main/packages/web/tooltip/LICENSE)

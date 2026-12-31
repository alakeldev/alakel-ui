# Alakel Button

A React 19 button component for web applications, with 7 flat and 17 dimensional variants, 8 palettes, and 3 sizes.

[Explore 2D variants](https://web.ui.alakel.dev/?path=/story/web-button-2d--variant-collection) · [Explore 3D variants](https://web.ui.alakel.dev/?path=/story/web-button-3d--variant-collection)

## Installation

```bash
npm install @alakel/button
```

Requires React 19.3.1 or later within React 19.

## Usage

Import the stylesheet once in your application entry point (or Next.js root layout) to apply the built-in button styles. Importing the component alone renders an unstyled button.

```tsx
import "@alakel/button/styles.css";
import { Button } from "@alakel/button";

export function Example() {
  return <Button variant="inset" palette="sky">Continue</Button>;
}
```

## Props

| Prop | Description | Default |
| --- | --- | --- |
| `variant` | One of the 24 visual variants | `slate` |
| `palette` | `ink`, `garden`, `alloy`, `sky`, `oat`, `mint`, `plum`, `ice` | `ink` |
| `size` | `sm`, `md`, `lg` | `md` |
| `startIcon`, `endIcon` | Optional React nodes, including icons from `@alakel/icons` | — |
| `type` | Native button type | `button` |

Native button props, including `disabled`, `onClick`, and React 19 `ref`, are supported. For icon-only buttons, provide an accessible name with `aria-label`.

The package exports `Button`, `ButtonProps`, its variant, palette and size types, and the `button2DVariants`, `button3DVariants`, `buttonPalettes`, and `buttonSizes` lists. It is an ESM package with TypeScript declarations and React as a peer dependency.

## License

[MIT](https://github.com/alakeldev/alakel-ui/blob/main/packages/web/button/LICENSE)

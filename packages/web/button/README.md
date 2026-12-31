# Alakel Button

A React 19 button component for web applications, with 7 flat and 17 dimensional variants, 8 palettes, and 3 sizes.

## Installation

```bash
npm install @alakel/button
```

Import the stylesheet once in your application entry point (or Next.js root layout) to apply the built-in button styles. Importing the component alone renders an unstyled button.

```tsx
import "@alakel/button/styles.css";
import { Button } from "@alakel/button";

export function Example() {
  return <Button variant="inset" palette="sky">Continue</Button>;
}
```

Use any React node as `startIcon` or `endIcon`, including the separately installed `@alakel/icons` package. For icon-only buttons, provide an accessible name with `aria-label`. Native button props, including React 19 `ref`, are supported.

The package exports `Button`, its prop and variant types, and the supported variant, palette, and size lists. It is an ESM package with TypeScript declarations and React as a peer dependency.

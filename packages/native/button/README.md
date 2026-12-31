# @alakel/native-button

An accessible, mobile-first Button for React Native, built on Pressable.

## Installation

```sh
npm install @alakel/native-button
```

## Usage

```tsx
import { Button } from "@alakel/native-button";

<Button variant="soft" onPress={() => console.log("Pressed")}>
  Continue
</Button>;
```

## Options

| Prop | Values | Default |
| --- | --- | --- |
| `variant` | `solid`, `outline`, `soft`, `ghost` | `solid` |
| `size` | `sm`, `md`, `lg` | `md` |
| `theme` | `system`, `light`, `dark` | `system` |
| `loading` | boolean | `false` |
| `disabled` | boolean | `false` |

The button accepts native Pressable props, a text label, and optional `startIcon` and `endIcon` nodes. Loading displays a native animated indicator and prevents additional presses.

[Alakel UI](https://ui.alakel.dev/) · MIT

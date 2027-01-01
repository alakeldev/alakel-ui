# @alakel/native-badge

A compact, non-interactive status badge for React Native. Classic, Facet and Crystal shapes provide the Alakel UI signature without looking or behaving like buttons.

## Installation

```sh
npm install @alakel/native-badge react-native-svg
```

For Expo, use `npx expo install react-native-svg` if it is not installed yet.

## Usage

```tsx
import { Badge } from "@alakel/native-badge";

<Badge shape="facet" color="success">Paid</Badge>
<Badge shape="crystal" variant="outline" color="info">Beta</Badge>
<Badge kind="count" count={123} accessibilityLabel="123 unread messages" />
<Badge kind="dot" color="success" accessibilityLabel="Online" />
```

## Options

| Prop | Values | Default |
| --- | --- | --- |
| `kind` | `label`, `count`, `dot` | `label` |
| `variant` | `solid`, `soft`, `outline` | `soft` |
| `shape` | `classic`, `facet`, `crystal` (labels only) | `classic` |
| `color` | `default`, `info`, `success`, `warning`, `error` | `default` |
| `size` | `sm`, `md` | `md` |
| `theme` | `system`, `light`, `dark` | `system` |
| `showAccent` | boolean (labels only) | `false` |
| `max` | Positive count limit | `99` |
| `showZero` | boolean (counts only) | `false` |

Provide a descriptive accessibility label for dots and counts where their meaning is not already clear. Badges have no press behavior. Label text respects system font scaling.

[Alakel UI](https://ui.alakel.dev/) · MIT

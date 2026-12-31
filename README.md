# Alakel UI

An open-source UI component library for React and React Native, built with TypeScript. Alakel UI brings together reusable, accessible components and distinctive 2D and 3D designs, with an emphasis on simplicity and flexibility.

[Website](https://ui.alakel.dev/) · [Web Storybook](https://web.ui.alakel.dev/) · [npm packages](https://www.npmjs.com/org/alakel)

## Packages

Each package is independently installable, so you can choose only the components your application needs.

| Package | Description | Documentation |
| --- | --- | --- |
| [`@alakel/button`](https://www.npmjs.com/package/@alakel/button) | Customizable buttons with flat and dimensional variants. | [README](packages/web/button/README.md) |
| [`@alakel/icons`](https://www.npmjs.com/package/@alakel/icons) | Original 3D SVG icons designed to work independently or alongside other components. | [README](packages/web/icons/README.md) |
| [`@alakel/tooltip`](https://www.npmjs.com/package/@alakel/tooltip) | Accessible 2D and 3D tooltips with flexible positioning. | [README](packages/web/tooltip/README.md) |

## Getting started

Install the components you need in your React application. For example:

```bash
npm install @alakel/button
```

```tsx
import "@alakel/button/styles.css";
import { Button } from "@alakel/button";

<Button variant="inset" palette="sky">Continue</Button>
```

Web packages support React 19 and include TypeScript declarations. See each package's README for its requirements, styling, API and usage examples.

## Development

This repository is organized as a pnpm monorepo, with separate workspaces for web and native packages. Storybook is used to develop and document components in isolation, and Changesets manages package versions and releases.

```bash
pnpm install --frozen-lockfile
pnpm --filter @alakel/storybook storybook
pnpm --filter @alakel/website dev
```

## License

Alakel UI packages are released under the MIT license. See each package for its license and documentation.

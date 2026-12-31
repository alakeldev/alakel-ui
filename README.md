<p align="center">
  <img src="apps/home-page/public/favicon.svg" alt="Alakel UI logo" width="72" height="72" />
</p>

<h1 align="center">Alakel UI</h1>

<p align="center">
  Original, reusable UI components for React and React Native.
</p>

<p align="center">
  <a href="https://ui.alakel.dev/">Website</a> ·
  <a href="https://web.ui.alakel.dev/">Web Storybook</a> ·
  <a href="https://native.ui.alakel.dev/">Native Storybook</a> ·
  <a href="https://www.npmjs.com/org/alakel">npm</a>
</p>

## About

Alakel UI is a growing open-source component library built with TypeScript. It combines distinctive 2D and 3D design with accessible, customizable components and an independent package architecture.

Each package is designed to work on its own, giving developers the freedom to choose what fits their next web or mobile application. Explore the published packages on [npm](https://www.npmjs.com/org/alakel) and their individual documentation for installation, usage and API details.

## Project structure

```text
apps/             Website and Storybook documentation
packages/
  web/            React web components
  native/         React Native components
```

The repository uses pnpm workspaces, Storybook for component development and documentation, and Changesets for independent package releases.

## Development

```bash
pnpm install --frozen-lockfile
pnpm --filter @alakel/home-page dev
pnpm --filter @alakel/web-storybook storybook
pnpm --filter @alakel/native-button build
pnpm --filter @alakel/native-storybook storybook
```

For on-device Native Storybook, use one of the following commands:

```bash
pnpm --filter @alakel/native-storybook storybook:android
pnpm --filter @alakel/native-storybook storybook:ios
```

Run the Native Storybook browser tests after installing Chromium with `pnpm --filter @alakel/native-storybook exec playwright install chromium`:

```bash
pnpm --filter @alakel/native-storybook tsc:check
pnpm --filter @alakel/native-storybook test:storybook
```

## Contributing

Feedback, bug reports and contributions are welcome. Open an [issue](https://github.com/alakeldev/alakel-ui/issues) to start a discussion, or star the repository if you find it useful.

## License

Alakel UI packages are released under the MIT license. See each package for its license and documentation.

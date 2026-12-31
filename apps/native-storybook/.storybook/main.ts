import { defineMain } from "@storybook/react-native-web-vite/node";

export default defineMain({
  stories: [
    "../stories/**/*.mdx",
    "../stories/**/*.stories.@(js|jsx|mjs|ts|tsx)",
  ],
  addons: [
    "@storybook/addon-vitest",
    "@storybook/addon-a11y",
    "@storybook/addon-docs",
  ],
  storySorts: [
    { order: ["Introduction", "Native Packages", "Getting Started"] },
  ],
  framework: "@storybook/react-native-web-vite",
  viteFinal(config) {
    return {
      ...config,
      build: { ...config.build, cssMinify: false },
      optimizeDeps: {
        ...config.optimizeDeps,
        include: [
          ...(config.optimizeDeps?.include ?? []),
          "storybook/internal/core-events",
          "storybook/theming",
        ],
      },
      resolve: {
        ...config.resolve,
        dedupe: [
          ...(config.resolve?.dedupe ?? []),
          "react",
          "react-dom",
          "react-native-web",
        ],
      },
    };
  },
});

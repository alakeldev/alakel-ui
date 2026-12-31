import { defineMain } from "@storybook/react-vite/node";
import { mergeConfig } from "vite";

export default defineMain({
  stories: ["../stories/**/*.mdx", "../stories/**/*.stories.tsx"],
  addons: ["@storybook/addon-docs"],
  storySorts: [{ order: ["Introduction", "Web Packages"] }],
  framework: "@storybook/react-vite",
  async viteFinal(config) {
    return mergeConfig(config, {
      build: { cssMinify: false },
      resolve: {
        dedupe: ["react", "react-dom"],
      },
    });
  },
});

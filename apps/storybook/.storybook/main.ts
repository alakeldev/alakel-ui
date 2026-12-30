import { defineMain } from "@storybook/react-vite/node";
import { mergeConfig } from "vite";

export default defineMain({
  stories: ["../stories/**/*.stories.tsx"],
  addons: [],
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

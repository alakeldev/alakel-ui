import { fileURLToPath } from "node:url";
import { defineMain } from "@storybook/react-vite/node";
import { mergeConfig } from "vite";

export default defineMain({
  stories: ["../stories/**/*.stories.tsx"],
  addons: [],
  framework: "@storybook/react-vite",
  async viteFinal(config) {
    return mergeConfig(config, {
      resolve: {
        alias: {
          "@alakel/icons": fileURLToPath(
            new URL(
              "../../../packages/web/icons/src/index.ts",
              import.meta.url,
            ),
          ),
          "@alakel/button": fileURLToPath(
            new URL(
              "../../../packages/web/button/src/index.ts",
              import.meta.url,
            ),
          ),
        },
        dedupe: ["react", "react-dom"],
      },
    });
  },
});

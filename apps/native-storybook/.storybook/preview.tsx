import addonA11y from "@storybook/addon-a11y";
import addonDocs from "@storybook/addon-docs";
import { definePreview } from "@storybook/react-native-web-vite";
import { ThemedDocsContainer } from "./ThemedDocsContainer";

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  globalTypes: {
    theme: {
      description: "Color scheme for the component preview",
      toolbar: {
        title: "Theme",
        icon: "circlehollow",
        items: [
          { value: "system", title: "System" },
          { value: "light", title: "Light" },
          { value: "dark", title: "Dark" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: "system" },
  decorators: [
    (Story, { args, globals }) => (
      <div
        data-alakel-theme={globals.theme}
        style={{
          boxSizing: "border-box",
          display: "grid",
          placeItems: "center",
          minBlockSize: "100vh",
          padding: "1rem",
          colorScheme:
            globals.theme === "system" ? "light dark" : globals.theme,
          color: "light-dark(#171717, #f5f5f5)",
          background: "light-dark(#fff, #0d1117)",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <Story
          args={
            args.theme === "system" ? { ...args, theme: globals.theme } : args
          }
        />
      </div>
    ),
  ],
  parameters: {
    layout: "fullscreen",
    docs: { container: ThemedDocsContainer },
    backgrounds: { disable: true },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
});

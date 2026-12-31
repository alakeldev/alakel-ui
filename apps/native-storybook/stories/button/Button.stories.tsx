import {
  Button,
  type ButtonTheme,
  type ButtonVariant,
} from "@alakel/native-button";
import type { Meta, StoryObj } from "@storybook/react-native";
import { StyleSheet, Text, View } from "react-native";
import { expect, fn } from "storybook/test";

const variants = ["solid", "outline", "soft", "ghost"] as const;

const meta = {
  title: "Native Packages/Button",
  component: Button,
  tags: ["autodocs"],
  args: {
    children: "Continue",
    theme: "system",
    onPress: fn(),
  },
  argTypes: {
    variant: { control: "select", options: variants },
    size: { control: "select", options: ["sm", "md", "lg"] },
    theme: { control: "select", options: ["system", "light", "dark"] },
    loading: { control: "boolean" },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Solid: Story = {
  args: { variant: "solid" },
  play: async ({ canvas, args, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));
    await expect(args.onPress).toHaveBeenCalled();
  },
};
export const Outline: Story = { args: { variant: "outline" } };
export const Soft: Story = { args: { variant: "soft" } };
export const Ghost: Story = { args: { variant: "ghost" } };
export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("button", { name: "Continue" }),
    ).toHaveAttribute("aria-disabled", "true");
  },
};
export const Loading: Story = {
  args: { loading: true, children: "Loading" },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("button", { name: "Loading" }),
    ).toHaveAttribute("aria-busy", "true");
    await expect(
      canvas.getByRole("button", { name: "Loading" }),
    ).toHaveAttribute("aria-disabled", "true");
  },
};

const styles = StyleSheet.create({
  gallery: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
    padding: 16,
    width: "100%",
    maxWidth: 1100,
  },
  panel: {
    flexGrow: 1,
    flexBasis: 280,
    padding: 24,
    gap: 12,
    borderRadius: 16,
  },
  heading: { fontSize: 18, fontWeight: "600" },
});

function Panel({ theme }: { theme: Exclude<ButtonTheme, "system"> }) {
  const dark = theme === "dark";
  return (
    <View
      style={[styles.panel, { backgroundColor: dark ? "#11161e" : "#f5f7fb" }]}
    >
      <Text style={[styles.heading, { color: dark ? "#f1f4f9" : "#17243a" }]}>
        {dark ? "Dark" : "Light"}
      </Text>
      {variants.map((variant: ButtonVariant) => (
        <Button key={variant} variant={variant} theme={theme}>
          {variant[0].toUpperCase() + variant.slice(1)}
        </Button>
      ))}
      {["Disabled", "Loading"].map((label) => (
        <Button
          key={label}
          theme={theme}
          disabled={label === "Disabled"}
          loading={label === "Loading"}
        >
          {label}
        </Button>
      ))}
    </View>
  );
}

export const Variants: Story = {
  render: () => (
    <View style={styles.gallery}>
      <Panel theme="light" />
      <Panel theme="dark" />
    </View>
  ),
};

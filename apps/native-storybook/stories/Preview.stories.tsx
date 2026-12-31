import type { Meta, StoryObj } from "@storybook/react-native";
import { Text, useColorScheme, View } from "react-native";

function Preview({
  theme = "system",
}: {
  theme?: "system" | "light" | "dark";
}) {
  const scheme = useColorScheme();
  const dark = (theme === "system" ? scheme : theme) === "dark";
  return (
    <View style={{ padding: 24 }}>
      <Text style={{ color: dark ? "#f5f5f5" : "#171717" }}>
        Alakel UI — Native Storybook
      </Text>
    </View>
  );
}

const meta = {
  title: "Getting Started/Preview",
  component: Preview,
  args: { theme: "system" },
  argTypes: { theme: { control: false } },
} satisfies Meta<typeof Preview>;

export default meta;

export const Default: StoryObj<typeof meta> = {};

import type { Meta, StoryObj } from "@storybook/react-native";
import { Text, View } from "react-native";

function Preview() {
  return (
    <View style={{ padding: 24 }}>
      <Text>Alakel UI — Native Storybook</Text>
    </View>
  );
}

const meta = {
  title: "Getting Started/Preview",
  component: Preview,
} satisfies Meta<typeof Preview>;

export default meta;

export const Default: StoryObj<typeof meta> = {};

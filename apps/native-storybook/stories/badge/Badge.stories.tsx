import { Badge, type BadgeProps, type BadgeTheme } from "@alakel/native-badge";
import type { Meta, StoryObj } from "@storybook/react-native-web-vite";
import type { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";
import { expect } from "storybook/test";

const colors = ["default", "info", "success", "warning", "error"] as const;
const shapes = ["classic", "facet", "crystal"] as const;
const variants = ["solid", "soft", "outline"] as const;

const meta = {
  title: "Native Packages/Badge",
  component: Badge,
  args: {
    kind: "label",
    children: "New",
    shape: "classic",
    variant: "soft",
    color: "default",
    size: "md",
    theme: "system",
    showAccent: false,
  },
  argTypes: {
    kind: { control: false },
    count: { control: false },
    max: { control: false },
    showZero: { control: false },
    shape: { control: "select", options: shapes },
    variant: { control: "select", options: variants },
    color: { control: "select", options: colors },
    size: { control: "select", options: ["sm", "md"] },
    theme: { control: "select", options: ["system", "light", "dark"] },
    showAccent: { control: "boolean" },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

const styles = StyleSheet.create({
  preview: { flexDirection: "row", justifyContent: "center" },
  gallery: {
    width: "100%",
    maxWidth: 1120,
    padding: 8,
    gap: 16,
    flexDirection: "row",
    flexWrap: "wrap",
  },
  panel: {
    flexGrow: 1,
    flexBasis: 320,
    flexShrink: 1,
    minWidth: 0,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: "center",
    gap: 12,
  },
  heading: { fontWeight: "600", fontSize: 18, textAlign: "center" },
  section: { fontWeight: "600", fontSize: 13, textAlign: "center" },
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  group: { width: "100%", alignItems: "center", gap: 6 },
  example: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 4,
  },
});

function renderBadge(args: BadgeProps) {
  return (
    <View style={styles.preview}>
      <Badge {...args} />
    </View>
  );
}

const verifyLabel: NonNullable<Story["play"]> = async ({ canvas, args }) => {
  if (args.kind !== "count" && args.kind !== "dot") {
    await expect(canvas.getByText(args.children)).toBeVisible();
  }
  await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
};

export const Classic: Story = {
  render: renderBadge,
  args: { children: "New", shape: "classic" },
  play: verifyLabel,
};
export const Facet: Story = {
  render: renderBadge,
  args: { children: "Paid", shape: "facet", color: "success" },
  play: verifyLabel,
};
export const Crystal: Story = {
  render: renderBadge,
  args: {
    children: "Beta",
    shape: "crystal",
    color: "info",
    variant: "outline",
  },
  play: verifyLabel,
};

function title(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function Section({
  title,
  textColor,
  children,
}: {
  title: string;
  textColor: string;
  children: ReactNode;
}) {
  return (
    <View style={styles.group}>
      <Text style={[styles.section, { color: textColor }]}>{title}</Text>
      {children}
    </View>
  );
}

function IndicatorExamples({
  theme = "system",
  includeZero = false,
}: {
  theme?: BadgeTheme;
  includeZero?: boolean;
}) {
  return (
    <>
      <Badge
        kind="dot"
        color="success"
        theme={theme}
        accessibilityLabel="Online"
      />
      <Badge
        kind="count"
        count={3}
        theme={theme}
        accessibilityLabel="3 unread messages"
      />
      <Badge
        kind="count"
        count={120}
        theme={theme}
        accessibilityLabel="120 unread messages"
      />
      {includeZero && (
        <>
          <Badge
            kind="count"
            count={0}
            theme={theme}
            accessibilityLabel="No unread messages"
          />
          <Badge
            kind="count"
            count={0}
            theme={theme}
            showZero
            accessibilityLabel="Zero items"
          />
        </>
      )}
    </>
  );
}

function Panel({ theme }: { theme: Exclude<BadgeTheme, "system"> }) {
  const dark = theme === "dark";
  const foreground = dark ? "#f1f4f9" : "#17243a";
  return (
    <View
      style={[
        styles.panel,
        {
          backgroundColor: dark ? "#11161e" : "#ffffff",
          borderColor: dark ? "#303946" : "#e4e7ec",
        },
      ]}
    >
      <Text style={[styles.heading, { color: foreground }]}>
        {title(theme)}
      </Text>
      {shapes.map((shape) => (
        <Section key={shape} title={title(shape)} textColor={foreground}>
          <View style={styles.row}>
            {colors.map((color) => (
              <Badge key={color} theme={theme} shape={shape} color={color}>
                {title(color)}
              </Badge>
            ))}
          </View>
        </Section>
      ))}
      <Section title="Appearances" textColor={foreground}>
        <View style={styles.row}>
          {variants.map((variant) => (
            <Badge
              key={variant}
              theme={theme}
              shape="facet"
              color="info"
              variant={variant}
              showAccent={variant === "solid"}
            >
              {title(variant)}
            </Badge>
          ))}
        </View>
      </Section>
      <Section title="Sizes and indicators" textColor={foreground}>
        <View style={styles.row}>
          {(
            [
              { size: "sm", label: "Small" },
              { size: "md", label: "Medium" },
            ] as const
          ).map(({ size, label }) => (
            <Badge key={size} theme={theme} size={size}>
              {label}
            </Badge>
          ))}
          <IndicatorExamples theme={theme} />
        </View>
      </Section>
      <Section title="Usage" textColor={foreground}>
        {(
          [
            {
              title: "New release",
              label: "Beta",
              shape: "crystal",
              color: "info",
              variant: "outline",
            },
            {
              title: "Payment",
              label: "Paid",
              shape: "facet",
              color: "success",
              variant: "soft",
            },
          ] as const
        ).map((example) => (
          <View key={example.title} style={styles.example}>
            <Text style={{ color: foreground }}>{example.title}</Text>
            <Badge
              theme={theme}
              shape={example.shape}
              color={example.color}
              variant={example.variant}
              size="sm"
            >
              {example.label}
            </Badge>
          </View>
        ))}
      </Section>
    </View>
  );
}

export const Collection: Story = {
  args: { children: "New" },
  parameters: { controls: { disable: true } },
  render: () => (
    <View style={styles.gallery}>
      <Panel theme="light" />
      <Panel theme="dark" />
    </View>
  ),
};

export const Indicators: Story = {
  args: { children: "New" },
  parameters: { controls: { disable: true } },
  render: ({ theme = "system" }) => (
    <View style={styles.row}>
      <IndicatorExamples theme={theme} includeZero />
    </View>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText("Online")).toBeVisible();
    await expect(canvas.getByText("3")).toBeVisible();
    await expect(canvas.getByText("99+")).toBeVisible();
    await expect(
      canvas.queryByLabelText("No unread messages"),
    ).not.toBeInTheDocument();
    await expect(canvas.getByText("0")).toBeVisible();
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
  },
};

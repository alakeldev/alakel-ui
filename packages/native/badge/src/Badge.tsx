import { useState } from "react";
import type { LayoutChangeEvent, StyleProp, ViewStyle } from "react-native";
import { Text, useColorScheme, View } from "react-native";
import { Path, Svg } from "react-native-svg";
import { colors, sizes, styles } from "./styles/Badge.styles.js";
import { getCountLabel } from "./utils/getCountLabel.js";
import {
  type GeometricBadgeShape,
  getShapePath,
} from "./utils/getShapePath.js";

export type BadgeVariant = "solid" | "soft" | "outline";
export type BadgeColor = "default" | "info" | "success" | "warning" | "error";
export type BadgeShape = "classic" | GeometricBadgeShape;
export type BadgeSize = "sm" | "md";
export type BadgeTheme = "system" | "light" | "dark";

interface BaseBadgeProps {
  color?: BadgeColor;
  size?: BadgeSize;
  theme?: BadgeTheme;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  accessibilityLabel?: string;
}

interface LabelBadgeProps extends BaseBadgeProps {
  kind?: "label";
  children: string;
  variant?: BadgeVariant;
  shape?: BadgeShape;
  showAccent?: boolean;
}

interface CountBadgeProps extends BaseBadgeProps {
  kind: "count";
  count: number;
  max?: number;
  showZero?: boolean;
  variant?: BadgeVariant;
}

interface DotBadgeProps extends BaseBadgeProps {
  kind: "dot";
  accessibilityLabel: string;
}

export type BadgeProps = LabelBadgeProps | CountBadgeProps | DotBadgeProps;

export function Badge(props: BadgeProps) {
  const {
    color = "default",
    size = "md",
    theme = "system",
    style,
    testID,
    accessibilityLabel,
  } = props;
  const systemTheme = useColorScheme();
  const palette =
    colors[theme === "system" ? (systemTheme ?? "light") : theme][color];
  const sizeMetrics = sizes[size];
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const isDot = props.kind === "dot";
  const isCount = props.kind === "count";

  if (isDot) {
    return (
      <View
        accessible
        accessibilityRole="text"
        accessibilityLabel={accessibilityLabel}
        testID={testID}
        style={[
          styles.dot,
          {
            width: sizeMetrics.dotSize,
            height: sizeMetrics.dotSize,
            backgroundColor: palette.outline,
          },
          style,
        ]}
      />
    );
  }

  const content = isCount
    ? getCountLabel(props.count, props.max, props.showZero)
    : { label: props.children, accessibilityLabel: props.children };

  if (!content) return null;

  const variant = props.variant ?? "soft";
  const shape = isCount ? "classic" : (props.shape ?? "classic");
  const isGeometricShape = shape !== "classic";
  const hasAccent = !isCount && props.showAccent === true;
  const textColor =
    variant === "solid"
      ? palette.onSolid
      : variant === "soft"
        ? palette.onSoft
        : palette.outline;
  const backgroundColor =
    variant === "solid"
      ? palette.solid
      : variant === "soft"
        ? palette.soft
        : "transparent";
  const borderColor =
    variant === "outline"
      ? palette.outline
      : variant === "soft" && shape === "crystal"
        ? `${palette.outline}4D`
        : "transparent";

  function handleLayout(event: LayoutChangeEvent) {
    const { width, height } = event.nativeEvent.layout;
    setDimensions((previous) =>
      previous.width === width && previous.height === height
        ? previous
        : { width, height },
    );
  }

  return (
    <View
      accessible
      accessibilityRole="text"
      accessibilityLabel={accessibilityLabel ?? content.accessibilityLabel}
      testID={testID}
      onLayout={isGeometricShape ? handleLayout : undefined}
      style={[
        styles.badge,
        {
          minHeight: sizeMetrics.minimumSize,
          minWidth: sizeMetrics.minimumSize,
          paddingHorizontal:
            sizeMetrics.horizontalPadding +
            (isGeometricShape ? sizeMetrics.cornerSize : 0),
          paddingVertical: sizeMetrics.verticalPadding,
        },
        !isGeometricShape && [styles.classic, { backgroundColor, borderColor }],
        style,
      ]}
    >
      {isGeometricShape && dimensions.width > 1 && dimensions.height > 1 && (
        <Svg
          accessible={false}
          pointerEvents="none"
          style={styles.shape}
          width="100%"
          height="100%"
          viewBox={`0 0 ${dimensions.width} ${dimensions.height}`}
        >
          <Path
            d={getShapePath(
              shape,
              dimensions.width,
              dimensions.height,
              sizeMetrics.cornerSize,
            )}
            fill={backgroundColor}
            stroke={borderColor}
            strokeWidth={1}
          />
        </Svg>
      )}
      {hasAccent && (
        <View style={[styles.accent, { backgroundColor: textColor }]} />
      )}
      <Text
        style={[
          styles.label,
          { fontSize: sizeMetrics.fontSize, color: textColor },
        ]}
      >
        {content.label}
      </Text>
    </View>
  );
}

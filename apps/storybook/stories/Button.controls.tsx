import {
  Button,
  type ButtonProps,
  type ButtonVariant,
  buttonPalettes,
  buttonSizes,
} from "@alakel/button";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CircleDot,
  Download,
  Plug,
  Plus,
  Radio,
  Rocket,
  Save,
  Send,
  X,
} from "lucide-react";
import type { ReactNode } from "react";

export const flatIcons = {
  None: null,
  Save: <Save />,
  Send: <Send />,
  Rocket: <Rocket />,
  Download: <Download />,
  CircleDot: <CircleDot />,
  Radio: <Radio />,
  Plug: <Plug />,
  ArrowLeft: <ArrowLeft data-alakel-direction="left" />,
  ArrowRight: <ArrowRight data-alakel-direction="right" />,
  Check: <Check />,
  Plus: <Plus />,
  X: <X />,
};

export function createIconControl(icons: Record<string, ReactNode>) {
  return {
    control: "select" as const,
    options: Object.keys(icons),
    mapping: icons,
  };
}

export const buttonArgs = {
  children: "Button",
  size: "md",
  disabled: false,
  startIcon: "None",
  endIcon: "None",
  iconMotion: true,
} satisfies ButtonProps;

export const buttonArgTypes = {
  palette: {
    control: "select" as const,
    options: [...buttonPalettes],
  },
  size: { control: "select" as const, options: [...buttonSizes] },
  children: { control: "text" as const },
  disabled: { control: "boolean" as const },
  iconMotion: { control: "boolean" as const },
};

export function ButtonVariantGallery<T extends ButtonVariant>({
  variants,
  examples,
  args,
  icons,
}: {
  variants: readonly T[];
  examples: Record<T, ButtonProps>;
  args: ButtonProps;
  icons: Record<string, ReactNode>;
}) {
  const resolveIcon = (icon: ReactNode) =>
    typeof icon === "string" && Object.hasOwn(icons, icon) ? icons[icon] : icon;
  return (
    <div
      style={{
        width: "100%",
        maxWidth: 1050,
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))",
        gap: "1rem",
        padding: "1rem",
      }}
    >
      {variants.map((variant) => {
        const example = examples[variant];
        return (
          <div
            key={variant}
            style={{
              display: "grid",
              placeItems: "center",
              gap: ".65rem",
              padding: ".75rem",
            }}
          >
            <span style={{ fontSize: ".85rem", textTransform: "capitalize" }}>
              {variant}
            </span>
            <Button
              {...args}
              {...example}
              palette={args.palette ?? example.palette ?? "ink"}
              size={args.size ?? "md"}
              iconMotion={args.iconMotion ?? true}
              disabled={args.disabled ?? false}
              startIcon={resolveIcon(example.startIcon)}
              endIcon={resolveIcon(example.endIcon)}
            />
          </div>
        );
      })}
    </div>
  );
}

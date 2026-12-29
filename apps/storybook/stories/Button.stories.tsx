import { Button } from "@alakel/button";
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
  X,
} from "lucide-react";
import { fn } from "storybook/test";
import preview from "../.storybook/preview";

const icons = {
  None: null,
  Save: <Save />,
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

const iconControl = {
  control: "select" as const,
  options: Object.keys(icons),
  mapping: icons,
};

const meta = preview.meta({
  title: "Web/Button",
  component: Button,
  args: {
    children: "Button",
    size: "md",
    disabled: false,
    startIcon: "None",
    endIcon: "None",
    iconMotion: true,
    onClick: fn(),
  },
  argTypes: {
    variant: {
      control: "select",
      options: [
        "slate",
        "rail",
        "ticket",
        "facet",
        "orbit",
        "beacon",
        "bracket",
      ],
    },
    palette: {
      control: "select",
      options: ["ink", "garden", "alloy", "sky", "oat", "mint", "plum"],
    },
    size: { control: "select", options: ["sm", "md", "lg"] },
    children: { control: "text" },
    disabled: { control: "boolean" },
    iconMotion: { control: "boolean" },
    startIcon: iconControl,
    endIcon: iconControl,
  },
});

export const Slate = meta.story({
  args: {
    variant: "slate",
    palette: "ink",
    children: "Save changes",
    iconMotion: false,
    startIcon: "Save",
    endIcon: "X",
  },
});
export const Rail = meta.story({
  args: {
    variant: "rail",
    palette: "garden",
    children: "Release",
    startIcon: "Rocket",
  },
});
export const Ticket = meta.story({
  args: {
    variant: "ticket",
    palette: "alloy",
    children: "Download",
    startIcon: "Download",
  },
});
export const Facet = meta.story({
  args: {
    variant: "facet",
    palette: "garden",
    children: "Continue",
    disabled: false,
  },
});
export const Orbit = meta.story({
  args: {
    variant: "orbit",
    palette: "oat",
    children: "Open",
    startIcon: "CircleDot",
  },
});
export const Beacon = meta.story({
  args: {
    variant: "beacon",
    palette: "mint",
    children: "Broadcast",
    startIcon: "Radio",
  },
});
export const Bracket = meta.story({
  args: {
    variant: "bracket",
    palette: "plum",
    children: "Connect",
    startIcon: "Plug",
  },
});

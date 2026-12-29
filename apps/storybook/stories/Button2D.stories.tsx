import {
  Button,
  type Button2DVariant,
  type ButtonProps,
  button2DVariants,
} from "@alakel/button";
import { fn } from "storybook/test";
import preview from "../.storybook/preview";
import {
  ButtonVariantGallery,
  buttonArgs,
  buttonArgTypes,
  createIconControl,
  flatIcons,
} from "./Button.controls";

const iconControl = createIconControl(flatIcons);

const meta = preview.meta({
  title: "Web/Button/2D",
  component: Button,
  args: { ...buttonArgs, onClick: fn() },
  argTypes: {
    ...buttonArgTypes,
    variant: {
      control: "select",
      options: [...button2DVariants],
    },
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

const examples = {
  slate: Slate.input.args,
  rail: Rail.input.args,
  ticket: Ticket.input.args,
  facet: Facet.input.args,
  orbit: Orbit.input.args,
  beacon: Beacon.input.args,
  bracket: Bracket.input.args,
} satisfies Record<Button2DVariant, ButtonProps>;

export const VariantCollection = meta.story({
  parameters: {
    controls: { exclude: ["variant", "children", "startIcon", "endIcon"] },
  },
  args: { palette: "sky", size: "md" },
  render: (args) => (
    <ButtonVariantGallery
      variants={button2DVariants}
      examples={examples}
      args={args}
      icons={iconControl.mapping}
    />
  ),
});

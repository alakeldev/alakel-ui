import {
  Button,
  type Button3DVariant,
  type ButtonProps,
  button3DVariants,
} from "@alakel/button";
import { Icon3D, icon3DGroups, icon3DNames } from "@alakel/icons";
import { fn } from "storybook/test";
import preview from "../.storybook/preview";
import {
  ButtonVariantGallery,
  buttonArgs,
  buttonArgTypes,
  createIconControl,
} from "./Button.controls";

const iconControl = createIconControl({
  None: null,
  ...Object.fromEntries(
    icon3DNames.map((name) => [
      `${name.charAt(0).toUpperCase()}${name.slice(1)}3D`,
      <Icon3D key={name} name={name} />,
    ]),
  ),
});

const meta = preview.meta({
  title: "Web/Button/3D",
  component: Button,
  args: { ...buttonArgs, onClick: fn() },
  argTypes: {
    ...buttonArgTypes,
    variant: {
      control: "select",
      options: [...button3DVariants],
    },
    startIcon: iconControl,
    endIcon: iconControl,
  },
});

export const Inset = meta.story({
  args: {
    variant: "inset",
    palette: "sky",
    children: "Send message",
    startIcon: "Mail3D",
    iconMotion: true,
  },
});

export const Chamfer = meta.story({
  args: {
    variant: "chamfer",
    palette: "ink",
    children: "Send message",
    startIcon: "Send3D",
    iconMotion: true,
  },
});

export const Latch = meta.story({
  args: {
    variant: "latch",
    palette: "oat",
    children: "Save",
    startIcon: "Save3D",
    iconMotion: true,
  },
});

export const Fold = meta.story({
  args: {
    variant: "fold",
    palette: "plum",
    children: "Submit",
    endIcon: "ArrowRight3D",
    iconMotion: true,
  },
});

export const Lumen = meta.story({
  args: {
    variant: "lumen",
    palette: "alloy",
    children: "Send",
    startIcon: "Mail3D",
    iconMotion: true,
  },
});

export const Tide = meta.story({
  args: {
    variant: "tide",
    palette: "mint",
    children: "Explore",
    startIcon: "Zoom3D",
    iconMotion: true,
  },
});

export const Pebble = meta.story({
  args: {
    variant: "pebble",
    palette: "plum",
    children: "Save",
    startIcon: "Bookmark3D",
    iconMotion: true,
  },
});

export const Halo = meta.story({
  args: {
    variant: "halo",
    palette: "garden",
    children: "Launch",
    startIcon: "Rocket3D",
    iconMotion: true,
  },
});

export const Opal = meta.story({
  args: {
    variant: "opal",
    palette: "alloy",
    children: "Send",
    startIcon: "Mail3D",
    iconMotion: true,
  },
});

export const Groove = meta.story({
  args: {
    variant: "groove",
    palette: "ink",
    children: "Sync",
    startIcon: "Refresh3D",
    iconMotion: true,
  },
});

export const Molten = meta.story({
  args: {
    variant: "molten",
    palette: "oat",
    children: "Play",
    startIcon: "Play3D",
    iconMotion: true,
  },
});

export const Bloom = meta.story({
  args: {
    variant: "bloom",
    palette: "garden",
    children: "Add",
    startIcon: "Plus3D",
    iconMotion: true,
  },
});

export const Aurora = meta.story({
  args: {
    variant: "aurora",
    palette: "plum",
    children: "Launch",
    startIcon: "Rocket3D",
    iconMotion: true,
  },
});

export const Onyx = meta.story({
  args: {
    variant: "onyx",
    palette: "sky",
    children: "Confirm",
    startIcon: "Check3D",
    iconMotion: true,
  },
});

export const Cushion = meta.story({
  args: {
    variant: "cushion",
    palette: "sky",
    children: "Upload",
    startIcon: "Upload3D",
    iconMotion: true,
  },
});

export const Chrome = meta.story({
  args: {
    variant: "chrome",
    palette: "sky",
    children: "Open",
    startIcon: "ArrowRight3D",
    iconMotion: true,
  },
});

export const Crystal = meta.story({
  args: {
    variant: "crystal",
    palette: "ice",
    children: "Explore",
    startIcon: "Gem3D",
    iconMotion: true,
  },
});

const examples = {
  inset: Inset.input.args,
  chamfer: Chamfer.input.args,
  latch: Latch.input.args,
  fold: Fold.input.args,
  lumen: Lumen.input.args,
  tide: Tide.input.args,
  pebble: Pebble.input.args,
  halo: Halo.input.args,
  opal: Opal.input.args,
  groove: Groove.input.args,
  molten: Molten.input.args,
  bloom: Bloom.input.args,
  aurora: Aurora.input.args,
  onyx: Onyx.input.args,
  cushion: Cushion.input.args,
  chrome: Chrome.input.args,
  crystal: Crystal.input.args,
} satisfies Record<Button3DVariant, ButtonProps>;

export const VariantCollection = meta.story({
  parameters: {
    controls: { exclude: ["variant", "children", "startIcon", "endIcon"] },
  },
  args: { palette: "sky", size: "md" },
  render: (args) => (
    <ButtonVariantGallery
      variants={button3DVariants}
      examples={examples}
      args={args}
      icons={iconControl.mapping}
    />
  ),
});

export const IconCollection = meta.story({
  parameters: { controls: { exclude: ["children", "startIcon", "endIcon"] } },
  args: { variant: "inset", palette: "sky", iconMotion: true },
  render: ({
    children: _children,
    startIcon: _startIcon,
    endIcon: _endIcon,
    ...args
  }) => (
    <div style={{ width: "100%", maxWidth: 1050, padding: "1rem" }}>
      {Object.entries(icon3DGroups).map(([group, names]) => (
        <section key={group} style={{ marginBottom: "1.5rem" }}>
          <h2 style={{ fontSize: "1rem" }}>{group}</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.8rem" }}>
            {names.map((name) => (
              <Button key={name} {...args} startIcon={<Icon3D name={name} />}>
                {name.charAt(0).toUpperCase() +
                  name.slice(1).replace(/([a-z])([A-Z])/g, "$1 $2")}
              </Button>
            ))}
          </div>
        </section>
      ))}
    </div>
  ),
});

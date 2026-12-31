import { Button } from "@alakel/button";
import { Tooltip } from "@alakel/tooltip";
import preview from "../../.storybook/preview";
import {
  TooltipExample,
  TooltipPlacementGallery,
  TooltipVariantGallery,
  tooltipArgs,
  tooltipArgTypes,
} from "./Tooltip.controls";

const meta = preview.meta({
  title: "Web Packages/Tooltip/3D",
  id: "web-tooltip-3d",
  component: Tooltip,
  args: {
    ...tooltipArgs,
    dimension: "3d",
    children: <Button>Copy link</Button>,
  },
  argTypes: tooltipArgTypes,
  render: ({ children: _children, ...args }) => <TooltipExample {...args} />,
});

export const Slate = meta.story({
  args: { variant: "slate", content: "Copy link" },
});
export const Facet = meta.story({
  args: { variant: "facet", palette: "sky", content: "Settings" },
});
export const Ticket = meta.story({
  args: { variant: "ticket", palette: "plum", content: "Share" },
});
export const Orbit = meta.story({
  args: { variant: "orbit", palette: "mint", content: "Edit" },
});

export const VariantCollection = meta.story({
  parameters: {
    controls: { exclude: ["variant", "content", "children", "dimension"] },
  },
  render: ({ children: _children, ...args }) => (
    <TooltipVariantGallery {...args} />
  ),
});

export const Placements = meta.story({
  parameters: {
    controls: { exclude: ["placement", "content", "children", "dimension"] },
  },
  render: ({ children: _children, ...args }) => (
    <TooltipPlacementGallery {...args} />
  ),
});

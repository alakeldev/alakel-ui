import { Button, type ButtonVariant } from "@alakel/button";
import { Icon3D, type Icon3DName } from "@alakel/icons";
import {
  Tooltip,
  type TooltipProps,
  type TooltipVariant,
  tooltipCornerPlacements,
  tooltipPalettes,
  tooltipPlacements,
  tooltipVariants,
} from "@alakel/tooltip";
import { Check, Link, Pencil, Settings, Share2 } from "lucide-react";
import { useEffect, useState } from "react";

const examples = {
  slate: {
    label: "Copy link",
    icon: "link",
    FlatIcon: Link,
    button3D: "inset",
  },
  facet: {
    label: "Settings",
    icon: "settings",
    FlatIcon: Settings,
    button3D: "chamfer",
  },
  ticket: {
    label: "Share",
    icon: "share",
    FlatIcon: Share2,
    button3D: "latch",
  },
  orbit: { label: "Edit", icon: "edit", FlatIcon: Pencil, button3D: "halo" },
} satisfies Record<
  TooltipVariant,
  {
    label: string;
    icon: Icon3DName;
    FlatIcon: typeof Link;
    button3D: ButtonVariant;
  }
>;

export const tooltipArgs = {
  content: "Copy link",
  variant: "slate",
  palette: "ink",
  placement: "top",
  delay: 300,
} satisfies Omit<TooltipProps, "children">;

export const tooltipArgTypes = {
  variant: { control: "select" as const, options: [...tooltipVariants] },
  palette: { control: "select" as const, options: [...tooltipPalettes] },
  placement: {
    control: "select" as const,
    options: [...tooltipPlacements, ...tooltipCornerPlacements],
  },
  delay: { control: { type: "number" as const, min: 0, max: 2000, step: 100 } },
  content: { control: "text" as const },
  dimension: { control: false as const },
  children: { control: false as const },
};

type DemoProps = Omit<TooltipProps, "children">;

export function TooltipExample({
  variant = "slate",
  dimension = "2d",
  content,
  palette = "ink",
  ...args
}: DemoProps) {
  const { label, icon, FlatIcon, button3D } = examples[variant];
  const buttonVariant = dimension === "3d" ? button3D : variant;
  const triggerIcon =
    dimension === "3d" ? (
      <Icon3D name={icon} size={20} />
    ) : (
      <FlatIcon size={20} aria-hidden="true" />
    );
  const isFlatOrbit = variant === "orbit" && dimension === "2d";
  const [feedback, setFeedback] = useState("");
  useEffect(() => {
    if (!feedback) return;
    const timeout = setTimeout(() => setFeedback(""), 1800);
    return () => clearTimeout(timeout);
  }, [feedback]);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setFeedback("Link copied");
    } catch {
      setFeedback("Copy failed");
    }
  }

  return (
    <>
      <Tooltip
        {...args}
        variant={variant}
        dimension={dimension}
        palette={feedback === "Link copied" ? "mint" : palette}
        content={
          feedback === "Link copied" ? (
            <>
              {dimension === "3d" ? (
                <Icon3D name="check" size={14} aria-hidden="true" />
              ) : (
                <Check size={14} aria-hidden="true" />
              )}
              {feedback}
            </>
          ) : (
            feedback || content || label
          )
        }
      >
        <Button
          aria-label={label}
          variant={buttonVariant}
          palette={palette}
          size="md"
          style={{ inlineSize: "3.5rem", paddingInline: ".5rem", gap: 0 }}
          onClick={variant === "slate" ? copyLink : undefined}
          startIcon={isFlatOrbit ? undefined : triggerIcon}
        >
          {isFlatOrbit ? triggerIcon : null}
        </Button>
      </Tooltip>
      <span
        role="status"
        style={{
          position: "absolute",
          width: 1,
          height: 1,
          overflow: "hidden",
          clipPath: "inset(50%)",
        }}
      >
        {feedback}
      </span>
    </>
  );
}

export function TooltipVariantGallery(args: DemoProps) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
        gap: "3.5rem 2rem",
        padding: "2.5rem",
        boxSizing: "border-box",
        maxWidth: "100%",
      }}
    >
      {tooltipVariants.map((variant) => (
        <div
          key={variant}
          style={{ display: "grid", justifyItems: "center", gap: ".65rem" }}
        >
          <TooltipExample
            {...args}
            variant={variant}
            content={examples[variant].label}
          />
          <span style={{ fontSize: ".85rem", textTransform: "capitalize" }}>
            {variant}
          </span>
        </div>
      ))}
    </div>
  );
}

export function TooltipPlacementGallery(args: DemoProps) {
  const groups = [
    { label: "Sides", placements: tooltipPlacements },
    { label: "Corners", placements: tooltipCornerPlacements },
  ];
  return (
    <div
      style={{
        display: "grid",
        gap: "2.5rem",
        width: "min(100%, 44rem)",
        padding: "clamp(1rem, 5vw, 3rem)",
        boxSizing: "border-box",
      }}
    >
      {groups.map(({ label, placements }) => (
        <section
          key={label}
          aria-label={label}
          style={{ display: "grid", gap: "1.5rem" }}
        >
          <h3
            style={{
              margin: 0,
              textAlign: "center",
              fontSize: "0.95rem",
              fontWeight: 600,
            }}
          >
            {label}
          </h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(100px, 1fr))",
              gap: "3.5rem 1.25rem",
            }}
          >
            {placements.map((placement) => (
              <div
                key={placement}
                style={{
                  display: "grid",
                  justifyItems: "center",
                  gap: ".65rem",
                }}
              >
                <TooltipExample
                  {...args}
                  content={examples[args.variant ?? "slate"].label}
                  placement={placement}
                />
                <span
                  style={{ fontSize: ".85rem", textTransform: "capitalize" }}
                >
                  {placement}
                </span>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

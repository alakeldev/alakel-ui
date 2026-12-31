import {
  arrow,
  autoUpdate,
  flip,
  hide,
  offset,
  safePolygon,
  shift,
  useDismiss,
  useFloating,
  useFocus,
  useHover,
  useInteractions,
} from "@floating-ui/react";
import {
  type CSSProperties,
  type RefObject,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import type {
  TooltipCornerPlacement,
  TooltipPlacement,
  TooltipSide,
} from "../Tooltip.js";

const sideGap = 9;
const cornerGap = 16;
const viewportPadding = 8;

interface TooltipGeometry {
  cornerPlacement: TooltipCornerPlacement | null;
  isRtl: boolean;
  width: number;
  height: number;
  colorScheme: string;
}

interface TooltipHookResult {
  isOpen: boolean;
  refs: ReturnType<typeof useFloating>["refs"];
  arrowRef: RefObject<HTMLSpanElement | null>;
  interactions: ReturnType<typeof useInteractions>;
  placement: TooltipPlacement;
  geometry: TooltipGeometry | undefined;
  floatingStyles: CSSProperties;
  isPositioned: boolean;
}

export function useTooltip(
  requestedPlacement: TooltipPlacement,
  delay: number,
): TooltipHookResult {
  const [isOpen, setIsOpen] = useState(false);
  const arrowRef = useRef<HTMLSpanElement>(null);
  const requestedCorner = requestedPlacement.includes("-")
    ? (requestedPlacement as TooltipCornerPlacement)
    : undefined;
  const preferredSide = requestedPlacement.split("-")[0] as TooltipSide;

  const floating = useFloating({
    open: isOpen,
    onOpenChange: setIsOpen,
    placement: preferredSide,
    strategy: "fixed",
    transform: false,
    whileElementsMounted: autoUpdate,
    middleware: [
      {
        name: "tooltipGeometry",
        options: requestedPlacement,
        fn({ rects, placement, elements }) {
          const { reference: referenceRect, floating: tooltipRect } = rects;
          const horizontalSpace = requestedPlacement.endsWith("left")
            ? referenceRect.x
            : document.documentElement.clientWidth -
              referenceRect.x -
              referenceRect.width;
          const verticalSpace =
            preferredSide === "top"
              ? referenceRect.y
              : document.documentElement.clientHeight -
                referenceRect.y -
                referenceRect.height;
          const requiredGap = cornerGap + viewportPadding;
          const cornerFits =
            requestedCorner &&
            placement === preferredSide &&
            horizontalSpace >= tooltipRect.width + requiredGap &&
            verticalSpace >= tooltipRect.height + requiredGap;
          const referenceStyle = getComputedStyle(
            elements.reference as HTMLElement,
          );
          const data: TooltipGeometry = {
            cornerPlacement: cornerFits ? requestedCorner : null,
            width: tooltipRect.width,
            height: tooltipRect.height,
            colorScheme: referenceStyle.colorScheme,
            isRtl: getComputedStyle(elements.floating).direction === "rtl",
          };
          return { data };
        },
      },
      offset(
        ({ rects, middlewareData }) => {
          const geometry = middlewareData.tooltipGeometry as TooltipGeometry;
          if (!geometry.cornerPlacement) return sideGap;
          const horizontalDirection = geometry.cornerPlacement.endsWith("left")
            ? -1
            : 1;
          const writingDirection = geometry.isRtl ? -1 : 1;
          return {
            mainAxis: cornerGap,
            crossAxis:
              horizontalDirection *
              writingDirection *
              ((rects.reference.width + rects.floating.width) / 2 + cornerGap),
          };
        },
        [requestedPlacement],
      ),
      flip({ padding: viewportPadding, fallbackAxisSideDirection: "start" }),
      shift({ padding: viewportPadding }),
      arrow({ element: arrowRef, padding: 9 }),
      hide({ strategy: "referenceHidden" }),
    ],
  });
  const hover = useHover(floating.context, {
    delay: { open: delay, close: 180 },
    move: false,
    mouseOnly: true,
    handleClose: safePolygon({ blockPointerEvents: false }),
  });
  const focus = useFocus(floating.context);
  const dismiss = useDismiss(floating.context, { outsidePress: false });
  const interactions = useInteractions([hover, focus, dismiss]);
  const geometry = floating.middlewareData.tooltipGeometry as
    | TooltipGeometry
    | undefined;
  useLayoutEffect(() => {
    const reference = floating.elements.reference;
    if (
      isOpen &&
      geometry &&
      reference instanceof HTMLElement &&
      getComputedStyle(reference).colorScheme !== geometry.colorScheme
    ) {
      floating.update();
    }
  });

  const isPositioned =
    floating.isPositioned && !floating.middlewareData.hide?.referenceHidden;
  const arrowOffset =
    floating.middlewareData.arrow?.x ?? floating.middlewareData.arrow?.y;

  const floatingStyles = {
    ...floating.floatingStyles,
    colorScheme: geometry?.colorScheme ?? "light dark",
    visibility: isPositioned ? "visible" : "hidden",
    "--alakel-tooltip-corner-gap": `${cornerGap}px`,
    ...(arrowOffset !== undefined
      ? {
          "--alakel-tooltip-arrow-offset": `calc(${arrowOffset}px + .32rem + 1px)`,
        }
      : {}),
  } satisfies CSSProperties & Record<`--${string}`, string>;

  return {
    isOpen,
    refs: floating.refs,
    arrowRef,
    interactions,
    placement:
      geometry?.cornerPlacement ??
      (floating.placement.split("-")[0] as TooltipSide),
    geometry,
    floatingStyles,
    isPositioned,
  };
}

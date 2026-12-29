import type {
  ComponentPropsWithoutRef,
  PointerEvent,
  PointerEventHandler,
} from "react";
import type { ButtonVariant } from "./Button";

type MotionProfile = "mechanical" | "soft" | "standard";
type PointerHandlers = Pick<
  ComponentPropsWithoutRef<"button">,
  "onPointerEnter" | "onPointerMove" | "onPointerLeave" | "onPointerCancel"
>;
const mechanical = new Set<ButtonVariant>([
  "latch",
  "chrome",
  "inset",
  "groove",
]);
const soft = new Set<ButtonVariant>(["bloom", "halo", "tide", "cushion"]);
const strength: Record<MotionProfile, number> = {
  mechanical: 0.72,
  soft: 1,
  standard: 0.9,
};
const motionEvent = "alakel-icon-perspective";
const clamp = (value: number) => Math.min(1, Math.max(-1, value));

export function getIconMotionProfile(variant: ButtonVariant): MotionProfile {
  if (mechanical.has(variant)) return "mechanical";
  if (soft.has(variant)) return "soft";
  return "standard";
}

function reset(button: HTMLButtonElement) {
  button.style.removeProperty("--alakel-button-pointer-x");
  button.style.removeProperty("--alakel-button-pointer-y");
  button.dispatchEvent(
    new CustomEvent(motionEvent, { detail: { x: 0, y: 0 } }),
  );
}

function move(event: PointerEvent<HTMLButtonElement>, profile: MotionProfile) {
  const button = event.currentTarget;
  if (
    event.defaultPrevented ||
    event.pointerType === "touch" ||
    button.disabled
  )
    return;
  const { left, top, width, height } = button.getBoundingClientRect();
  if (!width || !height) return;
  const x = clamp((((event.clientX - left) / width) * 2 - 1) * 1.5);
  const y = clamp(((event.clientY - top) / height) * 2 - 1);
  button.style.setProperty("--alakel-button-pointer-x", x.toFixed(3));
  button.style.setProperty("--alakel-button-pointer-y", y.toFixed(3));
  const factor = strength[profile];
  button.dispatchEvent(
    new CustomEvent(motionEvent, { detail: { x: x * factor, y: y * factor } }),
  );
}

export function pointerMotionHandlers(
  profile: MotionProfile | undefined,
  enabled: boolean,
  handlers: PointerHandlers,
): PointerHandlers {
  if (!profile) return handlers;
  const withMove = (
    handler?: PointerEventHandler<HTMLButtonElement>,
  ): PointerEventHandler<HTMLButtonElement> | undefined =>
    enabled
      ? (event) => {
          handler?.(event);
          move(event, profile);
        }
      : handler;
  const withReset =
    (
      handler?: PointerEventHandler<HTMLButtonElement>,
    ): PointerEventHandler<HTMLButtonElement> =>
    (event) => {
      reset(event.currentTarget);
      handler?.(event);
    };
  return {
    onPointerEnter: withMove(handlers.onPointerEnter),
    onPointerMove: withMove(handlers.onPointerMove),
    onPointerLeave: withReset(handlers.onPointerLeave),
    onPointerCancel: withReset(handlers.onPointerCancel),
  };
}

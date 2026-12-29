import { useEffect, useRef, useState } from "react";

export type View = { x: number; y: number };
const restView: View = { x: 0, y: 0 };

const clamp = (n: number) => Math.max(-1, Math.min(1, n));
const rounded = (n: number) => Math.round(clamp(n) * 48) / 48;

export function usePerspective() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [view, setView] = useState<View>(restView);
  useEffect(() => {
    const button = svgRef.current?.closest<HTMLButtonElement>(
      "button[data-dimension]",
    );
    if (!button) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let target: View = restView;
    let current: View = restView;
    let frame = 0;
    let lastTime = 0;
    const permitted = () =>
      button.dataset.dimension === "3d" &&
      button.dataset.iconMotion !== "false" &&
      !button.disabled &&
      !media.matches;
    function publish(next: View) {
      const x = rounded(next.x);
      const y = rounded(next.y);
      setView((previous) =>
        previous.x === x && previous.y === y ? previous : { x, y },
      );
    }
    function resetNow() {
      cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
      current = target = restView;
      publish(restView);
    }
    function animate(time: number) {
      frame = 0;
      if (!permitted()) {
        resetNow();
        return;
      }
      const dt = lastTime ? Math.min(time - lastTime, 50) : 16;
      lastTime = time;
      const blend = 1 - Math.exp(-dt / 62);
      current = {
        x: current.x + (target.x - current.x) * blend,
        y: current.y + (target.y - current.y) * blend,
      };
      if (
        Math.abs(current.x - target.x) + Math.abs(current.y - target.y) <
        0.015
      )
        current = target;
      publish(current);
      if (current !== target) frame = requestAnimationFrame(animate);
      else lastTime = 0;
    }
    function onPerspective(event: Event) {
      if (!permitted()) {
        resetNow();
        return;
      }
      if (
        !(event instanceof CustomEvent) ||
        !Number.isFinite(event.detail?.x) ||
        !Number.isFinite(event.detail?.y)
      )
        return;
      target = { x: clamp(event.detail.x), y: clamp(event.detail.y) };
      if (!frame) frame = requestAnimationFrame(animate);
    }
    const check = () => {
      if (!permitted()) resetNow();
    };
    const observer = new MutationObserver(check);
    observer.observe(button, {
      attributes: true,
      attributeFilter: ["data-icon-motion", "data-dimension", "disabled"],
    });
    button.addEventListener("alakel-icon-perspective", onPerspective);
    media.addEventListener("change", check);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      button.removeEventListener("alakel-icon-perspective", onPerspective);
      media.removeEventListener("change", check);
    };
  }, []);
  return { svgRef, view };
}

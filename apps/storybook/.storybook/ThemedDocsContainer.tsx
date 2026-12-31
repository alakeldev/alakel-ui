import {
  DocsContainer,
  type DocsContainerProps,
} from "@storybook/addon-docs/blocks";
import { type PropsWithChildren, useEffect, useState } from "react";
import { GLOBALS_UPDATED } from "storybook/internal/core-events";
import { themes } from "storybook/theming";

type ThemeMode = "system" | "light" | "dark";
type GlobalsUpdate = { globals: { theme?: ThemeMode } };

export function ThemedDocsContainer(
  props: PropsWithChildren<DocsContainerProps>,
) {
  const { channel } = props.context;
  const [mode, setMode] = useState<ThemeMode>(() => {
    const [update] = (channel.last(GLOBALS_UPDATED) ?? []) as GlobalsUpdate[];
    return update?.globals.theme ?? "system";
  });
  const [systemDark, setSystemDark] = useState(
    () => window.matchMedia("(prefers-color-scheme: dark)").matches,
  );

  useEffect(() => {
    const update = ({ globals }: GlobalsUpdate) =>
      setMode(globals.theme ?? "system");
    channel.on(GLOBALS_UPDATED, update);
    return () => channel.off(GLOBALS_UPDATED, update);
  }, [channel]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const update = (event: MediaQueryListEvent) => setSystemDark(event.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const resolved = mode === "system" ? (systemDark ? "dark" : "light") : mode;

  return (
    <div style={{ colorScheme: resolved }}>
      <DocsContainer {...props} theme={themes[resolved]} />
    </div>
  );
}

import { Monitor, Smartphone } from "lucide-react";
import { PlatformCard } from "./PlatformCard";

const webStorybookUrl = "https://web.ui.alakel.dev";
const nativeStorybookUrl = "https://native.ui.alakel.dev";

export function Platforms() {
  return (
    <section className="platforms" aria-label="Explore components by platform">
      <PlatformCard
        title="React Web Components"
        description="Explore original Button and 3D Icons packages for React, with interactive documentation."
        icon={<Monitor size={30} />}
        href={webStorybookUrl}
        linkLabel="Explore Web Storybook"
      />
      <PlatformCard
        title="React Native Components"
        description="Discover platform-specific components designed for React Native mobile applications."
        icon={<Smartphone size={30} />}
        href={nativeStorybookUrl}
        linkLabel="Explore Native Storybook"
      />
    </section>
  );
}

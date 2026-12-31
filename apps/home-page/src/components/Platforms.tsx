import { Monitor, Smartphone } from "lucide-react";
import { PlatformCard } from "./PlatformCard";

const webStorybookUrl = "https://web.ui.alakel.dev";
const nativeStorybookUrl = "https://native.ui.alakel.dev";

export function Platforms() {
  return (
    <section className="platforms" aria-label="Explore components by platform">
      <PlatformCard
        title="React Web Components"
        description="Explore Alakel UI packages for the web and discover what you can build with React through interactive documentation."
        icon={<Monitor size={30} />}
        href={webStorybookUrl}
        linkLabel="Explore Web Storybook"
      />
      <PlatformCard
        title="React Native Components"
        description="Discover Alakel UI packages for React Native and explore possibilities for mobile applications through interactive documentation."
        icon={<Smartphone size={30} />}
        href={nativeStorybookUrl}
        linkLabel="Explore Native Storybook"
      />
    </section>
  );
}

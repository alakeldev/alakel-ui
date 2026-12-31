import { Icon3D, icon3DGroups, icon3DNames } from "@alakel/icons";
import preview from "../../.storybook/preview";

const meta = preview.meta({
  title: "Web Packages/Icons/3D",
  id: "web-icons-3d",
  component: Icon3D,
  args: { name: "home", size: 52, color: "#3669a8", accent: "#b1e6e9" },
  argTypes: {
    name: { control: "select", options: icon3DNames },
    size: { control: { type: "range", min: 16, max: 72, step: 4 } },
    color: { control: "color" },
    accent: { control: "color" },
  },
});

export const Playground = meta.story({ args: { size: 72 } });

export const Collection = meta.story({
  render: ({ size, color, accent }) => (
    <div style={{ width: "100%", maxWidth: 1050, padding: "1.5rem" }}>
      {Object.entries(icon3DGroups).map(([group, names]) => (
        <section key={group} style={{ marginBottom: "1.75rem" }}>
          <h2 style={{ fontSize: "1.1rem", margin: "0 0 .75rem" }}>{group}</h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(92px, 1fr))",
              gap: ".65rem",
            }}
          >
            {names.map((name) => (
              <div
                key={name}
                style={{
                  display: "grid",
                  placeItems: "center",
                  gap: ".5rem",
                  minHeight: 102,
                  padding: ".65rem",
                  border: "1px solid light-dark(#dce0e5, #343a44)",
                  borderRadius: ".75rem",
                }}
              >
                <Icon3D
                  name={name}
                  size={size}
                  {...(color ? { color } : {})}
                  {...(accent ? { accent } : {})}
                />
                <span style={{ fontSize: ".75rem", overflowWrap: "anywhere" }}>
                  {name}
                </span>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  ),
});

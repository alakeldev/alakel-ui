"use client";

import { type SVGProps, useId } from "react";
import {
  bevelShade,
  frontFill,
  IconMaterials,
  materialColor,
  wallShade,
} from "./materials.js";
import { surfacesFor } from "./projection.js";
import type { Icon3DName } from "./shapes.js";

export interface Icon3DProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
  name: Icon3DName;
  size?: number | string;
  accent?: string;
}

export function Icon3D({
  name,
  size = "1em",
  accent = "var(--alakel-button-accent, currentColor)",
  ref,
  ...props
}: Icon3DProps) {
  const id = useId();
  const labeled = Boolean(props["aria-label"] || props["aria-labelledby"]);
  const surfaces = surfacesFor(name);

  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden={labeled ? undefined : true}
      role="img"
      aria-label={props["aria-label"] ?? name}
      {...props}
      ref={ref}
      data-alakel-icon3d=""
    >
      <IconMaterials id={id} accent={accent} name={name} />
      <g fillRule="evenodd" strokeLinejoin="round">
        {surfaces.map((surface) => {
          const material = surface.material;
          const base = materialColor(material, accent);
          const fill = frontFill(material, id);
          return (
            <g
              key={`${surface.path}-${surface.material}`}
              data-alakel-surface={material}
            >
              {surface.mesh?.wall.map(({ path, tone }) =>
                path ? (
                  <path
                    key={`wall-${tone}`}
                    data-alakel-face="wall"
                    d={path}
                    fill={wallShade(tone, base)}
                    fillRule="nonzero"
                  />
                ) : null,
              )}
              {surface.mesh?.bevel.map(({ path, tone }) =>
                path ? (
                  <path
                    key={`bevel-${tone}`}
                    data-alakel-face="bevel"
                    d={path}
                    fill={bevelShade(tone, base)}
                    fillRule="nonzero"
                  />
                ) : null,
              )}
              <path
                d={surface.path}
                transform={surface.transform}
                fill={fill}
                data-alakel-face="front"
              />
            </g>
          );
        })}
      </g>
    </svg>
  );
}

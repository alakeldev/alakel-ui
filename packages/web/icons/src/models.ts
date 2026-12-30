import {
  capsule,
  circle,
  polygon,
  rect,
  roundedPolygon,
} from "./primitives.js";
import type { Icon3DName } from "./shapes.js";

export type Material =
  | "metal"
  | "glass"
  | "display"
  | "accent"
  | "light"
  | "dark"
  | "satin"
  | "soft"
  | "enamel"
  | "mark";
export type Layer = {
  path: string;
  material: Material;
  raise?: number;
  depth?: number;
  bevel?: number;
};
export type ObjectModel = {
  depth: number;
  material: Material;
  bevel: number;
  layers?: Layer[];
};
const plate = (depth = 2.3, bevel = 0.48): ObjectModel => ({
  depth,
  bevel,
  material: "satin",
});
const soft = (depth = 2.8, bevel = 0.64): ObjectModel => ({
  depth,
  bevel,
  material: "soft",
});
const metal = (depth = 2.5, bevel = 0.45): ObjectModel => ({
  depth,
  bevel,
  material: "metal",
});
const enamel = (depth = 2.5, bevel = 0.5): ObjectModel => ({
  depth,
  bevel,
  material: "enamel",
});
const layer = (
  path: string,
  material: Material,
  raise = 0,
  depth = raise,
  bevel = 0.15,
): Layer => ({ path, material, raise, depth, bevel });
const mark = (path: string) => layer(path, "mark");
const glass = (path: string, raise = 0) =>
  layer(path, "glass", raise, raise, 0.12);
const glint = (path: string) => layer(path, "light");
const display = (path: string) => layer(path, "display");
const accent = (path: string, raise = 0.2) =>
  layer(path, "accent", raise, raise, 0.2);
const keyhole =
  "M12 12.5a1.65 1.65 0 0 1 .85 3.05v2.55a.85.85 0 0 1-1.7 0v-2.55A1.65 1.65 0 0 1 12 12.5Z";
const iris = [
  mark(circle(12, 12, 4.7)),
  layer(circle(12, 12, 2.7), "satin", 0.4, 0.65, 0.25),
  glint(circle(11, 10.8, 0.85)),
];
const lens = [
  layer(circle(12, 12.7, 5.25), "mark", 0.65, 1.1, 0.35),
  glass(circle(12, 12.7, 3.55), 0.8),
  glint(circle(10.8, 11.6, 0.9)),
];

export const objectModels = {
  home: {
    ...plate(3, 0.58),
    layers: [
      accent(
        roundedPolygon(
          [
            [2.8, 10.4],
            [12, 2.7],
            [21.2, 10.4],
            [18.9, 11.1],
            [12, 5.5],
            [5.1, 11.1],
          ],
          0.3,
        ),
        0.4,
      ),
      mark(rect(10.1, 14, 3.8, 6.6, 0.55)),
      mark(rect(6.7, 11.2, 2.6, 2.5, 0.4)),
      mark(rect(14.7, 11.2, 2.6, 2.5, 0.4)),
    ],
  },
  mobile: {
    ...metal(2.4, 0.58),
    layers: [
      display(rect(7.5, 4.2, 9, 13.7, 1.15)),
      glint(rect(8.2, 4.8, 5.5, 0.7, 0.35)),
      mark(rect(10.3, 19.1, 3.4, 0.95, 0.45)),
    ],
  },
  desktop: {
    ...metal(2.7, 0.55),
    layers: [
      display(rect(3.9, 5.4, 16.2, 9.3, 0.9)),
      glint(rect(4.5, 6, 9, 0.65, 0.2)),
      mark(circle(12, 17.1, 0.75)),
    ],
  },
  tablet: {
    ...metal(2.2, 0.56),
    layers: [
      display(rect(5.5, 4.1, 13, 14.2, 1.1)),
      glint(rect(6.2, 4.7, 9, 0.65, 0.2)),
      mark(rect(10.4, 19.5, 3.2, 0.8, 0.4)),
    ],
  },
  menu: plate(2.1, 0.47),
  more: {
    ...soft(2, 0.55),
    layers: [
      layer(circle(5, 12, 2.45), "soft", 0.2, 0.5, 0.32),
      layer(circle(12, 12, 2.45), "soft", 0.2, 0.5, 0.32),
      layer(circle(19, 12, 2.45), "soft", 0.2, 0.5, 0.32),
    ],
  },
  search: metal(2.5, 0.52),
  arrowLeft: plate(2.2, 0.52),
  arrowRight: plate(2.2, 0.52),
  arrowUp: plate(2.2, 0.52),
  arrowDown: plate(2.2, 0.52),
  chevronLeft: plate(2.05, 0.46),
  chevronRight: plate(2.05, 0.46),
  location: {
    ...soft(2.7, 0.62),
    layers: [
      mark(circle(12, 10.2, 3.7)),
      layer(circle(12, 10.2, 2.35), "satin", 0.25, 0.5, 0.23),
    ],
  },
  globe: {
    ...soft(2.8, 0.62),
    layers: [
      mark(
        "M12 3.4C8.3 5.3 6.7 8.3 6.7 12s1.6 6.7 5.3 8.6C9.7 17.8 9 15.2 9 12s.7-5.8 3-8.6Zm0 0c3.7 1.9 5.3 4.9 5.3 8.6s-1.6 6.7-5.3 8.6c2.3-2.8 3-5.4 3-8.6s-.7-5.8-3-8.6Z",
      ),
      mark(rect(3.3, 11.15, 17.4, 1.7, 0.5)),
    ],
  },
  expand: plate(1.9, 0.38),
  collapse: plate(1.9, 0.38),
  user: {
    ...soft(2.55, 0.65),
    layers: [layer(circle(12, 7, 4.6), "soft", 0.4, 1, 0.45)],
  },
  users: {
    ...soft(2.4, 0.54),
    layers: [
      layer(circle(8.2, 7.2, 3.8), "soft", 0.28, 0.6, 0.35),
      layer(circle(17.2, 7.8, 3), "accent", 0.25, 0.6, 0.3),
    ],
  },
  login: plate(2.2, 0.4),
  logout: plate(2.2, 0.4),
  lock: {
    ...metal(2.7, 0.55),
    layers: [accent(rect(4.3, 11.1, 15.4, 9.1, 1.45), 0.28), mark(keyhole)],
  },
  unlock: {
    ...metal(2.7, 0.55),
    layers: [accent(rect(4.3, 11.1, 15.4, 9.1, 1.45), 0.28), mark(keyhole)],
  },
  shield: {
    ...enamel(2.8, 0.6),
    layers: [
      mark(
        roundedPolygon(
          [
            [6.7, 11.9],
            [8.6, 10],
            [11.3, 12.7],
            [15.9, 8.1],
            [17.7, 9.9],
            [11.3, 16.3],
          ],
          0.3,
        ),
      ),
    ],
  },
  key: metal(2.1, 0.41),
  settings: metal(2.65, 0.42),
  filter: plate(2.25, 0.52),
  check: enamel(2.1, 0.48),
  close: plate(2.1, 0.46),
  plus: plate(2.05, 0.44),
  minus: plate(2, 0.45),
  edit: {
    ...plate(2.4, 0.52),
    layers: [
      accent(
        roundedPolygon(
          [
            [15.7, 3.5],
            [18.6, 3.5],
            [20.6, 5.5],
            [20.6, 8.2],
            [17.1, 11.7],
            [12.6, 7.2],
          ],
          0.2,
        ),
        0.2,
      ),
      mark(
        roundedPolygon(
          [
            [3.5, 16],
            [8, 20.5],
            [3.5, 20.5],
          ],
          0.15,
        ),
      ),
    ],
  },
  trash: {
    ...metal(2.5, 0.5),
    layers: [
      mark(rect(8.4, 10.5, 1.7, 8.3, 0.65)),
      mark(rect(13.9, 10.5, 1.7, 8.3, 0.65)),
    ],
  },
  refresh: plate(2.15, 0.42),
  eye: { ...soft(2.7, 0.55), layers: iris },
  eyeOff: {
    ...soft(2.5, 0.5),
    layers: [
      ...iris,
      mark(capsule(4.2, 4.1, 19.8, 19.9, 1.85)),
      layer(capsule(4.2, 4.1, 19.8, 19.9, 1.12), "satin", 0.6, 0.75, 0.22),
    ],
  },
  info: {
    ...enamel(2.6, 0.65),
    layers: [
      mark(circle(12, 7.8, 1.35)),
      mark(rect(10.75, 10.35, 2.5, 6.75, 0.65)),
    ],
  },
  help: {
    ...enamel(2.6, 0.65),
    layers: [
      mark(
        "M8 8.8a4.1 4.1 0 0 1 8.2.1c0 2.5-2.9 3.2-2.9 5.1v.5h-2.5v-.7c0-2.8 2.9-3.5 2.9-4.9a1.6 1.6 0 0 0-3.2-.1Z",
      ),
      mark(circle(12, 17.1, 1.3)),
    ],
  },
  warning: {
    ...enamel(2.5, 0.55),
    layers: [
      mark(rect(10.85, 8.6, 2.3, 6.3, 0.7)),
      mark(circle(12, 17.2, 1.15)),
    ],
  },
  send: {
    ...plate(1.9, 0.3),
    layers: [
      accent(
        polygon([
          [2.6, 9.2],
          [21, 3.3],
          [10.5, 13.5],
        ]),
        0.18,
      ),
      layer(
        polygon([
          [21, 3.3],
          [16.4, 20.7],
          [11.5, 14.1],
        ]),
        "satin",
        0.22,
        0.3,
        0.1,
      ),
    ],
  },
  mail: {
    ...plate(2.4, 0.55),
    layers: [
      mark(
        polygon([
          [3.3, 6.1],
          [12, 12.9],
          [20.7, 6.1],
          [20.7, 8.2],
          [12, 15],
          [3.3, 8.2],
        ]),
      ),
      accent(
        polygon([
          [3.5, 5.6],
          [20.5, 5.6],
          [12, 12.5],
        ]),
        0.26,
      ),
    ],
  },
  message: {
    ...plate(2.6, 0.58),
    layers: [
      mark(rect(6.2, 7.4, 11.6, 1.7, 0.6)),
      mark(rect(6.2, 11.3, 10, 1.7, 0.6)),
      mark(rect(6.2, 15.1, 6.4, 1.6, 0.6)),
    ],
  },
  chat: {
    ...soft(2.7, 0.65),
    layers: [
      mark(circle(7.8, 11.5, 1.45)),
      mark(circle(12, 11.5, 1.45)),
      mark(circle(16.2, 11.5, 1.45)),
    ],
  },
  share: {
    ...soft(2.25, 0.48),
    layers: [
      layer(circle(18, 6.4, 3.35), "soft", 0.27, 0.55, 0.3),
      layer(circle(5.7, 12, 3.65), "soft", 0.27, 0.6, 0.3),
      layer(circle(18, 18.7, 3.0), "soft", 0.22, 0.5, 0.28),
    ],
  },
  social: {
    ...soft(2.15, 0.42),
    layers: [
      layer(circle(12, 6.3, 3.4), "soft", 0.3, 0.55, 0.3),
      layer(circle(4.5, 9, 2.6), "accent", 0.2, 0.45, 0.2),
      layer(circle(19.5, 9, 2.6), "accent", 0.2, 0.45, 0.2),
    ],
  },
  link: metal(2.15, 0.4),
  phone: soft(2.8, 0.64),
  heart: soft(3, 0.8),
  star: enamel(2.8, 0.56),
  bookmark: plate(2.1, 0.45),
  bell: {
    ...soft(2.95, 0.65),
    layers: [
      accent(
        roundedPolygon(
          [
            [4.3, 15.8],
            [19.7, 15.8],
            [20.5, 18.3],
            [3.5, 18.3],
          ],
          0.3,
        ),
        0.23,
      ),
    ],
  },
  calendar: {
    ...plate(2.6, 0.6),
    layers: [
      accent(rect(3.2, 4.6, 17.6, 5, 1), 0.3),
      layer(rect(7.2, 2.6, 2.1, 4.3, 1), "metal", 0.7, 1, 0.2),
      layer(rect(14.7, 2.6, 2.1, 4.3, 1), "metal", 0.7, 1, 0.2),
      mark(rect(6.5, 12, 2.9, 2.6, 0.45)),
      mark(rect(14.6, 12, 2.9, 2.6, 0.45)),
      mark(rect(6.5, 16.6, 2.9, 2.6, 0.45)),
      mark(rect(14.6, 16.6, 2.9, 2.6, 0.45)),
    ],
  },
  clock: {
    ...metal(2.8, 0.6),
    layers: [
      glass(circle(12, 12, 6.9), 0.25),
      glint(
        roundedPolygon(
          [
            [11.1, 7.3],
            [12.9, 7.3],
            [12.9, 11.45],
            [16.1, 13.8],
            [15, 15.2],
            [11.1, 12.5],
          ],
          0.45,
        ),
      ),
    ],
  },
  folder: {
    ...plate(2.8, 0.6),
    layers: [
      accent(
        roundedPolygon(
          [
            [3.4, 10.7],
            [21, 10.7],
            [19.9, 20],
            [4.3, 20],
          ],
          1,
        ),
        0.45,
      ),
    ],
  },
  file: {
    ...plate(2.2, 0.42),
    layers: [
      accent(
        polygon([
          [14.5, 3.1],
          [14.5, 8],
          [19.3, 8],
        ]),
        0.35,
      ),
      mark(rect(7.7, 11.5, 9.3, 1.5, 0.5)),
      mark(rect(7.7, 15.4, 7, 1.5, 0.5)),
    ],
  },
  copy: {
    ...plate(2.5, 0.52),
    layers: [
      mark(rect(4.4, 4.1, 10.5, 12.8, 0.8)),
      layer(rect(8.3, 7, 12, 13.8, 1.25), "satin", 0.75, 1.2, 0.35),
      mark(rect(10.7, 10.5, 7.1, 1.5, 0.5)),
      mark(rect(10.7, 14.2, 5.8, 1.5, 0.5)),
    ],
  },
  save: {
    ...plate(2.6, 0.55),
    layers: [
      glass(rect(6.2, 4.3, 10.9, 5.2, 0.5)),
      mark(rect(6.8, 13.1, 10.4, 5.7, 0.65)),
      accent(rect(8.3, 14.15, 7.4, 1.2, 0.4), 0.15),
    ],
  },
  download: plate(2.15, 0.45),
  upload: plate(2.15, 0.45),
  camera: {
    ...metal(2.8, 0.65),
    layers: [...lens, accent(rect(18, 7.6, 2.05, 1.7, 0.6), 0.2)],
  },
  image: {
    ...plate(2.45, 0.58),
    layers: [
      display(rect(4.3, 5.6, 15.4, 12.8, 0.8)),
      layer(circle(8.1, 9.2, 1.8), "satin"),
      layer(
        roundedPolygon(
          [
            [5.2, 17.4],
            [10, 12.2],
            [12.8, 15],
            [15.5, 11.8],
            [19, 17.4],
          ],
          0.35,
        ),
        "satin",
        0.18,
      ),
    ],
  },
  video: {
    ...plate(2.65, 0.55),
    layers: [
      accent(
        roundedPolygon(
          [
            [16.3, 9.8],
            [21, 7],
            [21, 17],
            [16.3, 14.2],
          ],
          0.3,
        ),
        0.26,
      ),
      glint(rect(4.2, 6.9, 8.8, 0.8, 0.35)),
    ],
  },
  microphone: {
    ...metal(2.4, 0.51),
    layers: [
      mark(rect(10, 6.4, 4, 1, 0.45)),
      mark(rect(10, 9, 4, 1, 0.45)),
      mark(rect(10, 11.6, 4, 1, 0.45)),
    ],
  },
  play: enamel(2.5, 0.63),
  pause: enamel(2.2, 0.5),
  stop: enamel(2.4, 0.65),
  volume: plate(2.2, 0.45),
  wifi: plate(2.15, 0.4),
  rocket: {
    ...soft(2.9, 0.65),
    layers: [
      accent(
        roundedPolygon(
          [
            [12, 2.9],
            [15.9, 7],
            [8.1, 7],
          ],
          0.38,
        ),
        0.25,
      ),
      layer(circle(12, 10.5, 2.4), "display", 0.33, 0.42, 0.2),
      accent(
        roundedPolygon(
          [
            [6.8, 14.3],
            [9.1, 16.7],
            [5.1, 17.9],
          ],
          0.3,
        ),
        0.2,
      ),
      accent(
        roundedPolygon(
          [
            [17.2, 14.3],
            [14.9, 16.7],
            [18.9, 17.9],
          ],
          0.3,
        ),
        0.2,
      ),
    ],
  },
  gift: {
    ...plate(2.7, 0.54),
    layers: [
      accent(rect(3, 9, 18, 3.1, 0.6), 0.34),
      mark(rect(10.6, 9.1, 2.8, 11.6, 0.2)),
    ],
  },
  target: {
    ...enamel(2.65, 0.6),
    layers: [
      mark(circle(12, 12, 6.55)),
      layer(circle(12, 12, 4.55), "enamel", 0.32, 0.42, 0.25),
      mark(circle(12, 12, 2.15)),
    ],
  },
  bulb: {
    ...soft(2.9, 0.72),
    layers: [
      glint(circle(9.9, 7.7, 1.7)),
      accent(rect(8.7, 16.7, 6.6, 1.5, 0.5), 0.24),
    ],
  },
  flag: {
    ...plate(2.25, 0.48),
    layers: [
      accent("M7.5 4.5c4.6-2.6 9.2 2.7 13 0v9.9c-3.8 2.7-8.4-2.6-13 0Z", 0.2),
    ],
  },
  gem: {
    ...enamel(2.6, 0.22),
    layers: [
      layer(
        polygon([
          [7, 3.6],
          [17, 3.6],
          [12, 9.4],
        ]),
        "light",
      ),
      accent(
        polygon([
          [2.5, 9.4],
          [7, 3.6],
          [12, 9.4],
        ]),
        0.1,
      ),
      glass(
        polygon([
          [12, 9.4],
          [17, 3.6],
          [21.5, 9.4],
        ]),
      ),
      layer(
        polygon([
          [2.5, 9.4],
          [12, 9.4],
          [12, 20.5],
        ]),
        "satin",
      ),
      layer(
        polygon([
          [12, 9.4],
          [21.5, 9.4],
          [12, 20.5],
        ]),
        "dark",
      ),
    ],
  },
  zoom: {
    ...metal(2.35, 0.46),
    layers: [
      layer(
        roundedPolygon(
          [
            [8.8, 6.8],
            [10.6, 6.8],
            [10.6, 8.9],
            [12.7, 8.9],
            [12.7, 10.7],
            [10.6, 10.7],
            [10.6, 12.8],
            [8.8, 12.8],
            [8.8, 10.7],
            [6.7, 10.7],
            [6.7, 8.9],
            [8.8, 8.9],
          ],
          0.22,
        ),
        "satin",
        0.2,
        0.5,
        0.13,
      ),
    ],
  },
  cart: {
    ...metal(2.4, 0.46),
    layers: [
      mark(
        roundedPolygon(
          [
            [8.5, 8.3],
            [18.7, 8.3],
            [17.5, 12.9],
            [10.2, 12.9],
          ],
          0.35,
        ),
      ),
    ],
  },
  bag: {
    ...soft(2.6, 0.58),
    layers: [
      accent(rect(5.2, 9.3, 13.6, 2, 0.75), 0.18),
      mark(circle(9.1, 11.4, 0.85)),
      mark(circle(14.9, 11.4, 0.85)),
    ],
  },
} satisfies Record<Icon3DName, ObjectModel>;

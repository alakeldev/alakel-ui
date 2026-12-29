import { arcBand, capsule, circle, rect, roundedPolygon } from "./primitives";

type IconShape = {
  path: string;
  direction?: "left" | "right";
};
const join = (...paths: string[]) => paths.join(" ");
const arrow = (direction: "left" | "right" | "up" | "down") => {
  const points = [
    [3, 10],
    [14.5, 10],
    [10, 5.5],
    [12.7, 2.8],
    [22, 12],
    [12.7, 21.2],
    [10, 18.5],
    [14.5, 14],
    [3, 14],
  ] as const;
  return roundedPolygon(
    points.map(([x, y]) =>
      direction === "left"
        ? [24 - x, y]
        : direction === "up"
          ? [y, 24 - x]
          : direction === "down"
            ? [24 - y, x]
            : [x, y],
    ),
    0.65,
  );
};
const chevron = (left: boolean) =>
  roundedPolygon(
    [
      [8, 3.8],
      [17, 12],
      [8, 20.2],
      [5.3, 17.4],
      [11.3, 12],
      [5.3, 6.6],
    ].map(([x, y]) => [left ? 24 - (x ?? 0) : (x ?? 0), y ?? 0]),
    0.65,
  );
const searchBody =
  "M9.7 2.5a7.3 7.3 0 0 1 6.1 11.3l5.8 5.7a1.8 1.8 0 0 1-2.6 2.5l-5.8-5.7a7.3 7.3 0 1 1-3.5-13.8Z";
const cross = (x = 12, y = 12) =>
  roundedPolygon(
    [
      [x - 1.7, y - 9],
      [x + 1.7, y - 9],
      [x + 1.7, y - 1.7],
      [x + 9, y - 1.7],
      [x + 9, y + 1.7],
      [x + 1.7, y + 1.7],
      [x + 1.7, y + 9],
      [x - 1.7, y + 9],
      [x - 1.7, y + 1.7],
      [x - 9, y + 1.7],
      [x - 9, y - 1.7],
      [x - 1.7, y - 1.7],
    ],
    0.55,
  );
const badge = circle(12, 12, 9.1);
const refreshTop =
  "M3.3 10.1a9 9 0 0 1 15.1-5.9l1.8-1.8v7.4h-7.4l2.4-2.4a5.6 5.6 0 0 0-8.5 2.7Z";
const refreshBottom =
  "M20.7 13.9a9 9 0 0 1-15.1 5.9l-1.8 1.8v-7.4h7.4l-2.4 2.4a5.6 5.6 0 0 0 8.5-2.7Z";
const star = roundedPolygon(
  Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const r = i % 2 ? 4.5 : 10;
    return [12 + r * Math.cos(a), 12 + r * Math.sin(a)] as [number, number];
  }),
  0.55,
);
const gear = roundedPolygon(
  Array.from({ length: 32 }, (_, i) => {
    const a = (i * Math.PI) / 16 - Math.PI / 2;
    const r = i % 4 === 0 || i % 4 === 3 ? 9.7 : 7.6;
    return [12 + r * Math.cos(a), 12 + r * Math.sin(a)] as [number, number];
  }),
  0.5,
);

export const iconShapes = {
  home: {
    path: roundedPolygon(
      [
        [2.2, 10.4],
        [12, 2.2],
        [21.8, 10.4],
        [19, 10.4],
        [19, 20.7],
        [5, 20.7],
        [5, 10.4],
      ],
      0.65,
    ),
  },
  mobile: { path: rect(6, 2, 12, 20, 2.6) },
  desktop: {
    path: roundedPolygon(
      [
        [2, 3.5],
        [22, 3.5],
        [22, 16.9],
        [14, 16.9],
        [14, 19],
        [18.2, 19],
        [18.2, 21],
        [5.8, 21],
        [5.8, 19],
        [10, 19],
        [10, 16.9],
        [2, 16.9],
      ],
      1.05,
    ),
  },
  tablet: { path: rect(3.9, 2, 16.2, 20, 2.1) },
  menu: {
    path: join(
      rect(3.1, 4.2, 17.8, 3.5, 1.75),
      rect(3.1, 10.2, 17.8, 3.5, 1.75),
      rect(3.1, 16.2, 17.8, 3.5, 1.75),
    ),
  },
  more: {
    path: join(circle(5, 12, 2.45), circle(12, 12, 2.45), circle(19, 12, 2.45)),
  },
  search: { path: join(searchBody, circle(9.7, 9.8, 4.5)) },
  arrowLeft: { path: arrow("left"), direction: "left" },
  arrowRight: { path: arrow("right"), direction: "right" },
  arrowUp: { path: arrow("up") },
  arrowDown: { path: arrow("down") },
  chevronLeft: { path: chevron(true), direction: "left" },
  chevronRight: { path: chevron(false), direction: "right" },
  location: {
    path: "M12 2.4a7.9 7.9 0 0 1 7.9 7.9c0 3.9-3.7 7.6-7.2 11.1a1 1 0 0 1-1.4 0C7.8 17.9 4.1 14.2 4.1 10.3A7.9 7.9 0 0 1 12 2.4Z",
  },
  globe: { path: badge },
  user: {
    path: join(
      circle(12, 7, 4.6),
      "M3.5 20.7v-2.2c0-3.2 3.2-5.6 8.5-5.6s8.5 2.4 8.5 5.6v2.2Z",
    ),
  },
  users: {
    path: join(
      circle(8.2, 7.2, 3.8),
      circle(17.2, 7.8, 3),
      "M1.9 20.7v-2.2c0-3.2 2.8-5.5 6.3-5.5s6.3 2.3 6.3 5.5v2.2Z",
      "M16.4 20.7v-2.8c0-1.8-.5-3.3-1.6-4.5 4.7-.5 7.1 1.8 7.1 5v2.3Z",
    ),
  },
  lock: {
    path: "M7 10V7a5 5 0 0 1 10 0v3h1.7a2.1 2.1 0 0 1 2.1 2.1v7.1a2.1 2.1 0 0 1-2.1 2.1H5.3a2.1 2.1 0 0 1-2.1-2.1v-7.1A2.1 2.1 0 0 1 5.3 10Zm2.8 0h4.4V7a2.2 2.2 0 0 0-4.4 0Z",
  },
  unlock: {
    path: "M7 10V7a5 5 0 0 1 9.9-1H14a2.2 2.2 0 0 0-4.2 1v3h8.9a2.1 2.1 0 0 1 2.1 2.1v7.1a2.1 2.1 0 0 1-2.1 2.1H5.3a2.1 2.1 0 0 1-2.1-2.1v-7.1A2.1 2.1 0 0 1 5.3 10Z",
  },
  shield: {
    path: "M12 2.2 21.3 5.7v6c0 4.4-3.7 7.7-9.3 10.1-5.6-2.4-9.3-5.7-9.3-10.1v-6Z",
  },
  key: {
    path: join(
      "M8.2 2.7a5.7 5.7 0 0 1 5.4 7.6l8.4 8.4-2.5 2.5-2.1-2.1-1.9 1.9-2-2 1.9-1.9-4.1-4.1A5.7 5.7 0 1 1 8.2 2.7Z",
      circle(8.2, 8.4, 2.75),
    ),
  },
  settings: { path: join(gear, circle(12, 12, 3.75)) },
  filter: {
    path: roundedPolygon(
      [
        [3, 3.3],
        [21, 3.3],
        [21, 6.7],
        [14, 14],
        [14, 19.5],
        [10, 21],
        [10, 14],
        [3, 6.7],
      ],
      0.65,
    ),
  },
  check: {
    path: roundedPolygon(
      [
        [2.9, 12],
        [5.8, 9.1],
        [9.6, 13],
        [18.3, 4.3],
        [21.2, 7.2],
        [9.6, 18.8],
      ],
      0.6,
    ),
  },
  close: {
    path: roundedPolygon(
      [
        [5, 2.9],
        [12, 9.9],
        [19, 2.9],
        [21.1, 5],
        [14.1, 12],
        [21.1, 19],
        [19, 21.1],
        [12, 14.1],
        [5, 21.1],
        [2.9, 19],
        [9.9, 12],
        [2.9, 5],
      ],
      0.58,
    ),
  },
  plus: { path: cross() },
  minus: { path: rect(3, 10, 18, 4, 1.6) },
  edit: {
    path: roundedPolygon(
      [
        [3, 15.4],
        [15.4, 3],
        [18.6, 3],
        [21, 5.4],
        [21, 8.6],
        [8.6, 21],
        [3, 21],
      ],
      0.65,
    ),
  },
  trash: {
    path: join(
      rect(8.2, 2, 7.6, 2.4, 1),
      rect(2.8, 5.2, 18.4, 2.6, 1.1),
      roundedPolygon(
        [
          [5, 9.1],
          [19, 9.1],
          [17.8, 21],
          [6.2, 21],
        ],
        1,
      ),
    ),
  },
  refresh: { path: join(refreshTop, refreshBottom) },
  eye: {
    path: "M1.9 12C5.4 6.2 8.7 4.7 12 4.7s6.6 1.5 10.1 7.3c-3.5 5.8-6.8 7.3-10.1 7.3S5.4 17.8 1.9 12Z",
  },
  eyeOff: {
    path: "M1.9 12C5.4 6.2 8.7 4.7 12 4.7s6.6 1.5 10.1 7.3c-3.5 5.8-6.8 7.3-10.1 7.3S5.4 17.8 1.9 12Z",
  },
  info: { path: badge },
  help: { path: badge },
  warning: {
    path: roundedPolygon(
      [
        [12, 2.5],
        [22, 20.8],
        [2, 20.8],
      ],
      1.65,
    ),
  },
  send: {
    path: roundedPolygon(
      [
        [2, 9.1],
        [21.7, 2.7],
        [16.4, 21.4],
        [10.5, 14],
        [17.4, 7],
        [8.5, 12.4],
      ],
      0.5,
    ),
  },
  mail: { path: rect(2.2, 4.9, 19.6, 14.3, 2) },
  message: {
    path: roundedPolygon(
      [
        [2.8, 3.8],
        [21.2, 3.8],
        [21.2, 18.3],
        [12.7, 18.3],
        [7, 21.4],
        [7, 18.3],
        [2.8, 18.3],
      ],
      1.5,
    ),
  },
  chat: {
    path: "M12 3.1c5.8 0 9.8 3.5 9.8 8.7s-4 8.7-9.8 8.7H9.4l-5.3 1.6 1.4-4.4a8.6 8.6 0 0 1-3.3-5.9C2.2 6.6 6.2 3.1 12 3.1Z",
  },
  share: {
    path: "M18 2.8a3.6 3.6 0 1 1-3.5 4.3l-6.1 3.6a3.9 3.9 0 0 1 0 2.6l6.1 3.6a3.6 3.6 0 1 1-1.3 2.3l-6.2-3.6a4.2 4.2 0 1 1 0-7.2l6.2-3.6A3.6 3.6 0 0 1 18 2.8Z",
  },
  social: {
    path: join(
      circle(12, 6.3, 3.4),
      circle(4.5, 9, 2.6),
      circle(19.5, 9, 2.6),
      "M7 20.7v-5c0-2.6 2-4.4 5-4.4s5 1.8 5 4.4v5ZM2 19.5v-3.2c0-1.9 1.3-3.3 3.7-3.3-1 1.1-1.1 2.4-1.1 3.5v3ZM19.4 19.5v-3c0-1.1-.2-2.4-1.1-3.5 2.4 0 3.7 1.4 3.7 3.3v3.2Z",
    ),
  },
  link: {
    path: join(
      "M10.2 5.5 13 2.7a5.6 5.6 0 0 1 7.9 7.9l-3.8 3.8-2.2-2.2 3.8-3.8a2.5 2.5 0 0 0-3.6-3.6l-2.8 2.8Z",
      "M13.8 18.5 11 21.3a5.6 5.6 0 0 1-7.9-7.9l3.8-3.8 2.2 2.2-3.8 3.8a2.5 2.5 0 0 0 3.6 3.6l2.8-2.8Z",
      capsule(8.7, 15.3, 15.3, 8.7, 1.55),
    ),
  },
  phone: {
    path: "M5 2.8c.8-.3 1.4 0 2 .7l3.1 4.2a1.4 1.4 0 0 1-.2 1.8l-1.8 1.8a13.3 13.3 0 0 0 4.5 4.5l1.8-1.8a1.4 1.4 0 0 1 1.8-.2l4.2 3.1c.7.5 1 1.2.7 2-1 2.7-4.1 3.3-6.8 2C7.2 17.8 3 12.6 2.5 8.3 2.2 5.7 3.2 3.5 5 2.8Z",
  },
  heart: {
    path: "M12 21C9.8 19 2.5 13.4 2.5 8.7c0-3.6 2.6-5.7 5.7-5.7 1.7 0 3 1 3.8 2.3C12.8 4 14.1 3 15.8 3c3.1 0 5.7 2.1 5.7 5.7C21.5 13.4 14.2 19 12 21Z",
  },
  star: { path: star },
  bookmark: {
    path: roundedPolygon(
      [
        [5.4, 2.9],
        [18.6, 2.9],
        [18.6, 21],
        [12, 16.8],
        [5.4, 21],
      ],
      0.8,
    ),
  },
  bell: {
    path: "M12 2.7a6.7 6.7 0 0 1 6.7 6.7v4.3l2.1 3.5v1.5H3.2v-1.5l2.1-3.5V9.4A6.7 6.7 0 0 1 12 2.7ZM9.1 20h5.8a3.1 3.1 0 0 1-5.8 0Z",
  },
  calendar: { path: rect(2.7, 4.2, 18.6, 17, 2) },
  clock: { path: badge },
  folder: {
    path: roundedPolygon(
      [
        [2.2, 4.3],
        [9.9, 4.3],
        [12.2, 7],
        [21.8, 7],
        [21.8, 20.8],
        [2.2, 20.8],
      ],
      1.4,
    ),
  },
  file: {
    path: roundedPolygon(
      [
        [5, 2.3],
        [14.5, 2.3],
        [20, 7.8],
        [20, 21.4],
        [5, 21.4],
      ],
      1.2,
    ),
  },
  copy: {
    path: roundedPolygon(
      [
        [3, 2.7],
        [16.6, 2.7],
        [16.6, 6.2],
        [20.7, 6.2],
        [20.7, 21.3],
        [8, 21.3],
        [8, 18.4],
        [3, 18.4],
      ],
      1.6,
    ),
  },
  save: {
    path: roundedPolygon(
      [
        [3, 3],
        [17.2, 3],
        [21, 6.8],
        [21, 21],
        [3, 21],
      ],
      1.2,
    ),
  },
  download: {
    path: join(
      roundedPolygon(
        [
          [10, 2.4],
          [14, 2.4],
          [14, 10.5],
          [17.7, 6.9],
          [20.3, 9.5],
          [12, 17.1],
          [3.7, 9.5],
          [6.3, 6.9],
          [10, 10.5],
        ],
        0.5,
      ),
      roundedPolygon(
        [
          [3.3, 16.1],
          [6.6, 16.1],
          [6.6, 18.5],
          [17.4, 18.5],
          [17.4, 16.1],
          [20.7, 16.1],
          [20.7, 21.6],
          [3.3, 21.6],
        ],
        0.6,
      ),
    ),
  },
  upload: {
    path: join(
      roundedPolygon(
        [
          [12, 2.3],
          [20.3, 10],
          [17.7, 12.6],
          [14, 9],
          [14, 16.2],
          [10, 16.2],
          [10, 9],
          [6.3, 12.6],
          [3.7, 10],
        ],
        0.5,
      ),
      roundedPolygon(
        [
          [3.3, 16.1],
          [6.6, 16.1],
          [6.6, 18.5],
          [17.4, 18.5],
          [17.4, 16.1],
          [20.7, 16.1],
          [20.7, 21.6],
          [3.3, 21.6],
        ],
        0.6,
      ),
    ),
  },
  camera: {
    path: roundedPolygon(
      [
        [2.3, 6.2],
        [7.2, 6.2],
        [8.9, 3.5],
        [15.1, 3.5],
        [16.8, 6.2],
        [21.7, 6.2],
        [21.7, 20.2],
        [2.3, 20.2],
      ],
      1.65,
    ),
  },
  image: { path: rect(2.4, 3.8, 19.2, 16.4, 2) },
  video: {
    path: roundedPolygon(
      [
        [2.4, 5],
        [15.8, 5],
        [15.8, 9.1],
        [21.6, 5.8],
        [21.6, 18.2],
        [15.8, 14.9],
        [15.8, 19],
        [2.4, 19],
      ],
      1.05,
    ),
  },
  microphone: {
    path: join(
      rect(8.1, 2.4, 7.8, 13.8, 3.9),
      "M3.8 10.4h2.7v1.9a5.5 5.5 0 0 0 11 0v-1.9h2.7v1.9a8.2 8.2 0 0 1-6.7 8v1.2h-3v-1.2a8.2 8.2 0 0 1-6.7-8Z",
    ),
  },
  play: {
    path: roundedPolygon(
      [
        [5, 3],
        [21, 12],
        [5, 21],
      ],
      1.4,
    ),
  },
  pause: {
    path: join(rect(5, 3.4, 5.1, 17.2, 1.4), rect(13.9, 3.4, 5.1, 17.2, 1.4)),
  },
  stop: { path: rect(4.2, 4.2, 15.6, 15.6, 2.1) },
  volume: {
    path: join(
      roundedPolygon(
        [
          [2.4, 9],
          [6.2, 9],
          [12.2, 4.1],
          [12.2, 19.9],
          [6.2, 15],
          [2.4, 15],
        ],
        0.6,
      ),
      arcBand(11.9, 12, 5.7, 2.4, -0.79, 0.79),
      arcBand(11.9, 12, 10.1, 2.4, -0.79, 0.79),
    ),
  },
  rocket: {
    path: "M12 2.2c4.3 3.4 6.2 7.7 5.4 12.2l2.8 4.3-5.4-1.2-2.8 3.5-2.8-3.5-5.4 1.2 2.8-4.3C5.8 9.9 7.7 5.6 12 2.2Z",
  },
  wifi: {
    path: join(
      arcBand(12, 18.5, 14.9, 2.7, -2.36, -0.78),
      arcBand(12, 18.5, 11.3, 2.7, -2.36, -0.78),
      arcBand(12, 18.5, 6.1, 2.7, -2.36, -0.78),
      circle(12, 18.6, 1.65),
    ),
  },
  gift: {
    path: join(
      rect(3.3, 9, 17.4, 12.3, 1),
      "M12 7.9C8 8 4.5 7.4 4.5 4.8 4.5 1.8 8.5 1.8 12 5.7 15.5 1.8 19.5 1.8 19.5 4.8 19.5 7.4 16 8 12 7.9ZM7 4.8c0 .8 1.4 1.3 3.1 1.3C8.7 4.5 7 3.9 7 4.8Zm10 0c0-.9-1.7-.3-3.1 1.3C15.6 6.1 17 5.6 17 4.8Z",
    ),
  },
  target: { path: badge },
  bulb: {
    path: "M12 2.5a7.1 7.1 0 0 1 4.9 12.3c-.9.9-1.3 2.1-1.4 3.3h-7c-.1-1.2-.5-2.4-1.4-3.3A7.1 7.1 0 0 1 12 2.5ZM8.6 19.4h6.8v2h-6.8Z",
  },
  flag: {
    path: join(
      rect(3.5, 2.8, 2.7, 18.7, 1.2),
      "M7.4 4.2c4.8-3.1 9.5 3.1 13.4 0v10.8c-3.9 3.1-8.6-3.1-13.4 0Z",
    ),
  },
  gem: {
    path: roundedPolygon(
      [
        [7, 3.2],
        [17, 3.2],
        [22, 9.4],
        [12, 21],
        [2, 9.4],
      ],
      0.25,
    ),
  },
  zoom: { path: join(searchBody, circle(9.7, 9.8, 4.5)) },
  cart: {
    path: join(
      roundedPolygon(
        [
          [2.5, 3],
          [5.7, 3],
          [7.1, 6.2],
          [21.5, 6.2],
          [19.1, 15.3],
          [8.1, 15.3],
          [4, 5.6],
          [2.5, 5.6],
        ],
        0.65,
      ),
      circle(9, 19.5, 2),
      circle(18, 19.5, 2),
    ),
  },
  bag: {
    path: join(
      roundedPolygon(
        [
          [4, 8.5],
          [20, 8.5],
          [21, 21.3],
          [3, 21.3],
        ],
        1.1,
      ),
      "M7.8 7.2V6a4.2 4.2 0 0 1 8.4 0v1.2h-2.5V6a1.7 1.7 0 0 0-3.4 0v1.2Z",
    ),
  },
  login: {
    path: join(
      roundedPolygon(
        [
          [14, 3],
          [21.5, 3],
          [21.5, 21],
          [14, 21],
          [14, 18.2],
          [18.5, 18.2],
          [18.5, 5.8],
          [14, 5.8],
        ],
        0.5,
      ),
      roundedPolygon(
        [
          [2.3, 10.2],
          [9, 10.2],
          [6.2, 7.4],
          [8.6, 5],
          [15.3, 12],
          [8.6, 19],
          [6.2, 16.6],
          [9, 13.8],
          [2.3, 13.8],
        ],
        0.5,
      ),
    ),
  },
  logout: {
    path: join(
      roundedPolygon(
        [
          [10, 3],
          [2.5, 3],
          [2.5, 21],
          [10, 21],
          [10, 18.2],
          [5.5, 18.2],
          [5.5, 5.8],
          [10, 5.8],
        ],
        0.5,
      ),
      roundedPolygon(
        [
          [9, 10.2],
          [15.7, 10.2],
          [12.9, 7.4],
          [15.3, 5],
          [22, 12],
          [15.3, 19],
          [12.9, 16.6],
          [15.7, 13.8],
          [9, 13.8],
        ],
        0.5,
      ),
    ),
    direction: "right",
  },
  expand: {
    path: join(
      roundedPolygon(
        [
          [3, 3],
          [10, 3],
          [10, 5.8],
          [5.8, 5.8],
          [5.8, 10],
          [3, 10],
        ],
        0.5,
      ),
      roundedPolygon(
        [
          [14, 3],
          [21, 3],
          [21, 10],
          [18.2, 10],
          [18.2, 5.8],
          [14, 5.8],
        ],
        0.5,
      ),
      roundedPolygon(
        [
          [3, 14],
          [5.8, 14],
          [5.8, 18.2],
          [10, 18.2],
          [10, 21],
          [3, 21],
        ],
        0.5,
      ),
      roundedPolygon(
        [
          [18.2, 14],
          [21, 14],
          [21, 21],
          [14, 21],
          [14, 18.2],
          [18.2, 18.2],
        ],
        0.5,
      ),
    ),
  },
  collapse: {
    path: join(
      roundedPolygon(
        [
          [7.2, 3],
          [10, 3],
          [10, 10],
          [3, 10],
          [3, 7.2],
          [7.2, 7.2],
        ],
        0.5,
      ),
      roundedPolygon(
        [
          [14, 3],
          [16.8, 3],
          [16.8, 7.2],
          [21, 7.2],
          [21, 10],
          [14, 10],
        ],
        0.5,
      ),
      roundedPolygon(
        [
          [3, 14],
          [10, 14],
          [10, 21],
          [7.2, 21],
          [7.2, 16.8],
          [3, 16.8],
        ],
        0.5,
      ),
      roundedPolygon(
        [
          [14, 14],
          [21, 14],
          [21, 16.8],
          [16.8, 16.8],
          [16.8, 21],
          [14, 21],
        ],
        0.5,
      ),
    ),
  },
} satisfies Record<string, IconShape>;

export type Icon3DName = keyof typeof iconShapes;
export const icon3DNames = Object.keys(iconShapes) as Icon3DName[];

export const icon3DGroups = {
  Navigation: [
    "home",
    "mobile",
    "desktop",
    "tablet",
    "menu",
    "more",
    "search",
    "arrowLeft",
    "arrowRight",
    "arrowUp",
    "arrowDown",
    "chevronLeft",
    "chevronRight",
    "location",
    "globe",
    "expand",
    "collapse",
  ],
  Account: [
    "user",
    "users",
    "login",
    "logout",
    "lock",
    "unlock",
    "shield",
    "key",
    "settings",
    "filter",
  ],
  Actions: [
    "check",
    "close",
    "plus",
    "minus",
    "edit",
    "trash",
    "refresh",
    "eye",
    "eyeOff",
    "info",
    "help",
    "warning",
  ],
  Communication: [
    "send",
    "mail",
    "message",
    "chat",
    "share",
    "social",
    "link",
    "phone",
    "heart",
    "star",
    "bookmark",
    "bell",
  ],
  Files: [
    "calendar",
    "clock",
    "folder",
    "file",
    "copy",
    "save",
    "download",
    "upload",
  ],
  Media: [
    "camera",
    "image",
    "video",
    "microphone",
    "play",
    "pause",
    "stop",
    "volume",
    "wifi",
  ],
  Essentials: [
    "rocket",
    "gift",
    "target",
    "bulb",
    "flag",
    "gem",
    "zoom",
    "cart",
    "bag",
  ],
} satisfies Record<string, Icon3DName[]>;

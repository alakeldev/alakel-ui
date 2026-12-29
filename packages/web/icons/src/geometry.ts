type Point = [number, number];
type Point3 = [number, number, number];
type Contour = Point[];

const equal = (a: Point, b: Point) =>
  Math.abs(a[0] - b[0]) < 0.0001 && Math.abs(a[1] - b[1]) < 0.0001;
const clamp = (n: number, min: number, max: number) =>
  Math.min(max, Math.max(min, n));

function arc(
  start: Point,
  end: Point,
  rx: number,
  ry: number,
  degrees: number,
  large: number,
  sweep: number,
): Point[] {
  rx = Math.abs(rx);
  ry = Math.abs(ry);
  if (!rx || !ry || equal(start, end)) return [end];
  const angle = (degrees * Math.PI) / 180;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const dx = (start[0] - end[0]) / 2;
  const dy = (start[1] - end[1]) / 2;
  const xp = cos * dx + sin * dy;
  const yp = -sin * dx + cos * dy;
  const scale = Math.sqrt((xp / rx) ** 2 + (yp / ry) ** 2);
  if (scale > 1) {
    rx *= scale;
    ry *= scale;
  }
  const denominator = rx ** 2 * yp ** 2 + ry ** 2 * xp ** 2;
  const coefficient =
    (large === sweep ? -1 : 1) *
    Math.sqrt(Math.max(0, (rx ** 2 * ry ** 2 - denominator) / denominator));
  const cxp = (coefficient * rx * yp) / ry;
  const cyp = (-coefficient * ry * xp) / rx;
  const cx = cos * cxp - sin * cyp + (start[0] + end[0]) / 2;
  const cy = sin * cxp + cos * cyp + (start[1] + end[1]) / 2;
  const startAngle = Math.atan2((yp - cyp) / ry, (xp - cxp) / rx);
  const endAngle = Math.atan2((-yp - cyp) / ry, (-xp - cxp) / rx);
  let delta = endAngle - startAngle;
  if (!sweep && delta > 0) delta -= 2 * Math.PI;
  if (sweep && delta < 0) delta += 2 * Math.PI;
  const steps = Math.max(3, Math.ceil(Math.abs(delta) / 0.23));
  return Array.from({ length: steps }, (_, index) => {
    if (index === steps - 1) return end;
    const t = startAngle + (delta * (index + 1)) / steps;
    return [
      cx + rx * cos * Math.cos(t) - ry * sin * Math.sin(t),
      cy + rx * sin * Math.cos(t) + ry * cos * Math.sin(t),
    ];
  });
}

export function sampleContours(path: string): Contour[] {
  const tokens =
    path.match(/[a-zA-Z]|[-+]?(?:\d*\.\d+|\d+\.?\d*)(?:[eE][-+]?\d+)?/g) ?? [];
  const contours: Contour[] = [];
  let contour: Contour = [];
  let point: Point = [0, 0];
  let origin: Point = [0, 0];
  let cursor = 0;
  let command = "";
  let lastCubic: Point | undefined;
  const number = () => {
    const value = Number(tokens[cursor++]);
    if (!Number.isFinite(value)) throw new Error("Invalid icon geometry");
    return value;
  };
  const emit = (p: Point) => {
    const previous = contour.at(-1);
    if (!previous || !equal(previous, p)) contour.push(p);
    point = p;
  };
  const finish = () => {
    if (contour.length > 2) {
      const first = contour[0];
      const last = contour.at(-1);
      if (first && last && equal(first, last)) contour.pop();
      if (contour.length > 2) contours.push(contour);
    }
    contour = [];
  };

  while (cursor < tokens.length) {
    const token = tokens[cursor] ?? "";
    if (/^[A-Za-z]$/.test(token)) {
      command = token;
      cursor++;
    }
    const relative = command === command.toLowerCase();
    const start = point;
    const position = (): Point => {
      const x = number();
      const y = number();
      return relative ? [start[0] + x, start[1] + y] : [x, y];
    };
    if (!["C", "S"].includes(command.toUpperCase())) lastCubic = undefined;
    switch (command.toUpperCase()) {
      case "M": {
        finish();
        origin = position();
        emit(origin);
        command = relative ? "l" : "L";
        break;
      }
      case "L":
        emit(position());
        break;
      case "H": {
        const x = number();
        emit([relative ? point[0] + x : x, point[1]]);
        break;
      }
      case "V": {
        const y = number();
        emit([point[0], relative ? point[1] + y : y]);
        break;
      }
      case "C":
      case "S": {
        const smooth = command.toUpperCase() === "S";
        const a: Point = smooth
          ? lastCubic
            ? [2 * start[0] - lastCubic[0], 2 * start[1] - lastCubic[1]]
            : start
          : position();
        const b = position();
        const end = position();
        lastCubic = b;
        for (let i = 1; i <= 8; i++) {
          const t = i / 8;
          const q = 1 - t;
          emit([
            q ** 3 * start[0] +
              3 * q ** 2 * t * a[0] +
              3 * q * t ** 2 * b[0] +
              t ** 3 * end[0],
            q ** 3 * start[1] +
              3 * q ** 2 * t * a[1] +
              3 * q * t ** 2 * b[1] +
              t ** 3 * end[1],
          ]);
        }
        break;
      }
      case "Q": {
        const a = position();
        const end = position();
        for (let i = 1; i <= 8; i++) {
          const t = i / 8;
          const q = 1 - t;
          emit([
            q ** 2 * start[0] + 2 * q * t * a[0] + t ** 2 * end[0],
            q ** 2 * start[1] + 2 * q * t * a[1] + t ** 2 * end[1],
          ]);
        }
        break;
      }
      case "A": {
        const rx = number();
        const ry = number();
        const angle = number();
        const large = number();
        const sweep = number();
        const end = position();
        for (const p of arc(start, end, rx, ry, angle, large, sweep)) emit(p);
        break;
      }
      case "Z":
        finish();
        point = origin;
        command = "";
        break;
      default:
        throw new Error(`Unsupported icon path command: ${command}`);
    }
  }
  finish();
  return contours;
}

const area = (points: Contour) =>
  points.reduce((sum, p, i) => {
    const q = points[(i + 1) % points.length] ?? p;
    return sum + p[0] * q[1] - q[0] * p[1];
  }, 0) / 2;

function inside(point: Point, contour: Contour): boolean {
  let result = false;
  let previous = contour.at(-1);
  if (!previous) return false;
  for (const current of contour) {
    const [x, y] = current;
    const [px, py] = previous;
    if (
      y > point[1] !== py > point[1] &&
      point[0] < ((px - x) * (point[1] - y)) / (py - y) + x
    )
      result = !result;
    previous = current;
  }
  return result;
}

export function iconCamera(x = 0, y = 0) {
  const yaw = (x * 20 * Math.PI) / 180;
  const pitch = ((22 - y * 8) * Math.PI) / 180;
  const horizontalX = 0.88 * Math.cos(yaw);
  const horizontalY = 0.94 * Math.sin(pitch) * Math.sin(yaw);
  const verticalY = 0.94 * Math.cos(pitch);
  const depthX = -0.88 * Math.sin(yaw);
  const depthY = 0.94 * Math.sin(pitch) * Math.cos(yaw);
  const horizon = Math.atan2(horizontalY, horizontalX);
  const cos = Math.cos(horizon);
  const sin = Math.sin(horizon);
  const a = Math.hypot(horizontalX, horizontalY);
  const b = 0;
  const c = verticalY * sin;
  const d = verticalY * cos;
  const zx = depthX * cos + depthY * sin;
  const zy = -depthX * sin + depthY * cos;
  return {
    a,
    b,
    c,
    d,
    e: 12 - (a + c) * 12 - zx * 1.25,
    f: 12 - d * 12 - zy * 1.25,
    zx,
    zy,
  };
}

type Camera = ReturnType<typeof iconCamera>;
const studioCamera = iconCamera();
const project = ([x, y, z]: Point3, camera: Camera): Point => [
  camera.a * x + camera.c * y + camera.e + camera.zx * z,
  camera.b * x + camera.d * y + camera.f + camera.zy * z,
];

export function faceTransform(z = 0, camera = studioCamera) {
  return `matrix(${camera.a} ${camera.b} ${camera.c} ${camera.d} ${camera.e + camera.zx * z} ${camera.f + camera.zy * z})`;
}

const p3 = (p: Point, z: number): Point3 => [p[0], p[1], z];
const polygon = (vertices: Point3[], camera: Camera) =>
  `M${vertices
    .map((p) =>
      project(p, camera)
        .map((n) => n.toFixed(2))
        .join(" "),
    )
    .join("L")}Z`;

function normal(a: Point, b: Point, sign: number): Point {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const length = Math.hypot(dx, dy) || 1;
  return [(dy / length) * sign, (-dx / length) * sign];
}

function outwardOffset(
  p: Point,
  previous: Point,
  next: Point,
  sign: number,
  width: number,
): Point {
  const n1 = normal(previous, p, sign);
  const n2 = normal(p, next, sign);
  const x = n1[0] + n2[0];
  const y = n1[1] + n2[1];
  const length = Math.hypot(x, y);
  if (length < 0.01) return p;
  const unit: Point = [x / length, y / length];
  const miter = width / Math.max(0.55, n1[0] * unit[0] + n1[1] * unit[1]);
  return [p[0] + unit[0] * miter, p[1] + unit[1] * miter];
}

function shade(n: Point) {
  return Math.round(clamp(3 - 3 * (0.65 * n[0] + 0.76 * n[1]), 0, 6));
}

export interface Mesh {
  wall: { path: string; tone: number }[];
  bevel: { path: string; tone: number }[];
  frontTransform: string;
}

type Face = { tone: number; vertices: Point3[] };
type Solid = { walls: (Face & { normal: Point })[]; bevels: Face[] };
const solids = new Map<string, Solid>();

function prepareSolid(
  path: string,
  depth: number,
  bevelWidth: number,
  zOffset: number,
): Solid {
  const key = `${depth}/${bevelWidth}/${zOffset}/${path}`;
  const cached = solids.get(key);
  if (cached) return cached;
  const contours = sampleContours(path);
  const walls: Solid["walls"] = [];
  const bevels: Solid["bevels"] = [];
  for (const contour of contours) {
    const first = contour[0];
    if (!first) continue;
    const nested = contours.filter(
      (other) => other !== contour && inside(first, other),
    ).length;
    const sign = (area(contour) >= 0 ? 1 : -1) * (nested % 2 ? -1 : 1);
    const hole = nested % 2 !== 0;
    const wallDepth = hole ? Math.min(depth, 1.15) : depth;
    const rimZ = Math.min(1.0, wallDepth * 0.42);
    const contourBevel = hole ? Math.min(bevelWidth, 0.15) : bevelWidth;
    const outer = contour.map((p, index) =>
      outwardOffset(
        p,
        contour[(index + contour.length - 1) % contour.length] ?? p,
        contour[(index + 1) % contour.length] ?? p,
        sign,
        contourBevel,
      ),
    );
    for (let i = 0; i < contour.length; i++) {
      const a = contour[i];
      const b = contour[(i + 1) % contour.length];
      const ra = outer[i];
      const rb = outer[(i + 1) % contour.length];
      if (!a || !b || !ra || !rb || equal(a, b)) continue;
      const n = normal(a, b, sign);
      const light = shade(n);
      walls.push({
        tone: light,
        normal: n,
        vertices: [
          p3(ra, rimZ + zOffset),
          p3(rb, rimZ + zOffset),
          p3(rb, wallDepth + zOffset),
          p3(ra, wallDepth + zOffset),
        ],
      });
      const bands = [0, Math.PI / 6, Math.PI / 3, Math.PI / 2];
      const shoulder = (p: Point, r: Point, angle: number): Point3 => [
        p[0] + (r[0] - p[0]) * Math.sin(angle),
        p[1] + (r[1] - p[1]) * Math.sin(angle),
        zOffset + rimZ * (1 - Math.cos(angle)),
      ];
      for (let band = 0; band < bands.length - 1; band++) {
        const start = bands[band] ?? 0;
        const end = bands[band + 1] ?? Math.PI / 2;
        const turn = Math.sin((start + end) / 2);
        const tone = Math.round(clamp(5 + (light - 5) * turn, 0, 6));
        bevels.push({
          tone,
          vertices: [
            shoulder(a, ra, start),
            shoulder(b, rb, start),
            shoulder(b, rb, end),
            shoulder(a, ra, end),
          ],
        });
      }
    }
  }

  const solid = { walls, bevels };
  solids.set(key, solid);
  return solid;
}

export function extrude(
  path: string,
  depth: number,
  bevelWidth = 0.52,
  zOffset = 0,
  camera = studioCamera,
): Mesh {
  const solid = prepareSolid(path, depth, bevelWidth, zOffset);
  const determinant = camera.a * camera.d - camera.b * camera.c;
  const backX = (camera.d * camera.zx - camera.c * camera.zy) / determinant;
  const backY = (camera.a * camera.zy - camera.b * camera.zx) / determinant;
  const wall = Array.from({ length: 7 }, () => "");
  const bevel = Array.from({ length: 7 }, () => "");
  for (const { tone, normal, vertices } of solid.walls) {
    if (normal[0] * backX + normal[1] * backY > 0)
      wall[tone] = (wall[tone] ?? "") + polygon(vertices, camera);
  }
  for (const { tone, vertices } of solid.bevels)
    bevel[tone] = (bevel[tone] ?? "") + polygon(vertices, camera);
  return {
    wall: wall.map((path, tone) => ({ path, tone })),
    bevel: bevel.map((path, tone) => ({ path, tone })),
    frontTransform: faceTransform(zOffset, camera),
  };
}

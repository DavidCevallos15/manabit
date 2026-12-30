/**
 * Plano de ciudad inventado, dibujado en oblicua: manzanas con el chaflán del logo que crecen
 * hacia los bordes y dejan una plaza vacía para el texto. Es determinista: se calcula al compilar.
 */
type Pt = readonly [x: number, y: number];
type Ellipse = { x: number; y: number; rx: number; ry: number };

export type CitySpec = {
  width: number;
  height: number;
  /** Zonas sin edificios, en coordenadas del dibujo. */
  plazas: readonly Ellipse[];
  /** Dónde queda «tu negocio», aproximado. */
  target?: Pt;
  seed: number;
  /** Multiplica la altura de los edificios. */
  lift?: number;
};

export type Building = { top: string; light: string; dark: string; windows: string; tone: 0 | 1 | 2; mine: boolean };
/** Un vehículo recorre en línea recta un tramo de calle visible. */
export type Car = { sprite: string; from: Pt; to: Pt; seconds: number; delay: number };
/** Cada capa es una fila de manzanas y, encima, los carros de la calle que la separa de la siguiente. */
export type Layer = { buildings: Building[]; cars: Car[] };
export type City = { width: number; height: number; parks: string; lanes: string; layers: Layer[]; avenue: Car[]; /** Puerta y punto más alto de «tu negocio». */ door?: Pt; pin?: Pt };

const ANGLE = (31 * Math.PI) / 180;
const SQUASH = 0.64;
const COS = Math.cos(ANGLE);
const SIN = Math.sin(ANGLE);
const STREET = 30;
const CUT = 12;

function random(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const poly = (points: readonly Pt[]) => `M${points.map(([x, y]) => `${Math.round(x)} ${Math.round(y)}`).join("L")}Z`;

export function buildCity({ width, height, plazas, target, seed, lift = 1 }: CitySpec): City {
  const rnd = random(seed);
  const cx = width / 2;
  const cy = height / 2;
  const project = (u: number, v: number, z = 0): Pt => [cx + u * COS - v * SIN, cy + (u * SIN + v * COS) * SQUASH - z];
  const unproject = ([x, y]: Pt): Pt => {
    const a = x - cx;
    const b = (y - cy) / SQUASH;
    return [a * COS + b * SIN, b * COS - a * SIN];
  };
  /** 0 dentro de la plaza, 1 lejos de ella. */
  const openness = ([x, y]: Pt) =>
    Math.min(1, ...plazas.map((p) => Math.max(0, Math.hypot((x - p.x) / p.rx, (y - p.y) / p.ry) - 1) / 0.55));

  const reach = Math.hypot(width, height / SQUASH) / 2 + 160;
  const cuts = (min: number, max: number) => {
    const out: [number, number][] = [];
    for (let a = -reach; a < reach; ) {
      const size = min + rnd() * (max - min);
      out.push([a, a + size]);
      a += size + STREET;
    }
    return out;
  };
  const cols = cuts(104, 176);
  const rows = cuts(92, 150);

  const mine = target ? unproject(target) : undefined;
  const at = (list: [number, number][], value: number) => list.reduce((best, r, i) => (Math.abs((r[0] + r[1]) / 2 - value) < Math.abs((list[best]![0] + list[best]![1]) / 2 - value) ? i : best), 0);
  const mc = mine ? at(cols, mine[0]) : -1;
  const mr = mine ? at(rows, mine[1]) : -1;

  const parks: string[] = [];
  const lanes: string[] = [];
  const found: (Building & { depth: number; row: number; col: number })[] = [];
  let row = 0;
  let col = 0;

  const chamfer = (u0: number, v0: number, u1: number, v1: number): Pt[] => {
    const c = Math.min(CUT, (u1 - u0) / 3, (v1 - v0) / 3);
    return [[u0 + c, v0], [u1, v0], [u1, v1 - c], [u1 - c, v1], [u0, v1], [u0, v0 + c]];
  };

  const raise = (u0: number, v0: number, u1: number, v1: number, z: number, own: boolean, lit: number) => {
    const base = chamfer(u0, v0, u1, v1);
    const sides: Record<"light" | "dark", string> = { light: "", dark: "" };
    const windows: string[] = [];
    base.forEach((a, i) => {
      const b = base[(i + 1) % base.length]!;
      const [ax, ay] = project(a[0], a[1]);
      const [bx, by] = project(b[0], b[1]);
      if (ax <= bx) return; // cara de atrás
      const side = by > ay ? "light" : "dark";
      sides[side] += poly([[ax, ay], [bx, by], [bx, by - z], [ax, ay - z]]);
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (z < 20 || len < 30) return;
      const n = Math.floor(len / 15);
      for (let f = 0; f < Math.floor((z - 6) / 13); f++) {
        for (let k = 0; k < n; k++) {
          if (rnd() > lit) continue;
          const t0 = (k + 0.32) / n;
          const t1 = (k + 0.74) / n;
          const zz = 6 + f * 13;
          const p = (t: number, h: number): Pt => [ax + (bx - ax) * t, ay + (by - ay) * t - h];
          windows.push(poly([p(t0, zz), p(t1, zz), p(t1, zz + 7), p(t0, zz + 7)]));
        }
      }
    });
    const roll = rnd();
    found.push({
      top: poly(base.map(([u, v]) => project(u, v, z))),
      ...sides,
      windows: windows.join(""),
      tone: roll > 0.82 ? 2 : roll > 0.5 ? 1 : 0,
      mine: own,
      row,
      col,
      depth: project((u0 + u1) / 2, (v0 + v1) / 2)[1],
    });
  };

  /** Avenidas: calles que cruzan de arriba abajo. A su derecha todo es bajo para no tapar los carros. */
  const isAvenue = (i: number) => i % 4 === 1;
  cols.forEach(([u0, u1], i) => {
    rows.forEach(([v0, v1], j) => {
      row = j;
      col = i;
      const mid = project((u0 + u1) / 2, (v0 + v1) / 2);
      if (mid[0] < -130 || mid[0] > width + 130 || mid[1] < -90 || mid[1] > height + 150) return;
      const own = i === mc && j === mr;
      if (own) return raise(u0, v0, u1, v1, 58 * lift, true, 0.55);
      const free = openness(mid);
      if (free < 0.06) return;
      if (free > 0.4 && rnd() < 0.09) {
        parks.push(poly(chamfer(u0, v0, u1, v1).map(([u, v]) => project(u, v))));
        for (let k = 0; k < 7; k++) {
          const u = u0 + 18 + rnd() * (u1 - u0 - 44);
          const v = v0 + 18 + rnd() * (v1 - v0 - 44);
          raise(u, v, u + 11, v + 11, 9, false, 0);
        }
        return;
      }
      // Cerca de «tu negocio» todo es bajo, para que se vea la calle por la que llegan.
      const near = i >= mc - 4 && i <= mc + 4 && j >= mr - 2 && j <= mr + 3 && mc >= 0;
      const cap = isAvenue(i - 1) ? 8 : isAvenue(i - 2) ? 44 : 99;
      const tall = Math.min(cap, (near ? 14 : 26 + rnd() * 62) * free * lift);
      const lit = 0.1 + rnd() * 0.16;
      if (free < 0.35) return raise(u0, v0, u1, v1, 3, false, 0);
      const split = rnd();
      const step = () => Math.max(4, tall * (0.55 + rnd() * 0.75));
      if (split < 0.34) {
        const m = u0 + (u1 - u0) * (0.36 + rnd() * 0.28);
        raise(u0, v0, m - 2, v1, step(), false, lit);
        raise(m + 2, v0, u1, v1, step(), false, lit);
      } else if (split < 0.68) {
        const m = v0 + (v1 - v0) * (0.36 + rnd() * 0.28);
        raise(u0, v0, u1, m - 2, step(), false, lit);
        raise(u0, m + 2, u1, v1, step(), false, lit);
      } else raise(u0, v0, u1, v1, step(), false, lit);
    });
  });

  // Línea central de una calle de cada tres, cortada donde está la plaza.
  const lane = (from: (t: number) => Pt) => {
    for (let t = -reach; t < reach; t += 34) {
      const a = from(t);
      const b = from(t + 15);
      if (a[0] < -20 || a[0] > width + 20 || a[1] < -20 || a[1] > height + 20 || openness(a) < 0.3) continue;
      lanes.push(`M${Math.round(a[0])} ${Math.round(a[1])}L${Math.round(b[0])} ${Math.round(b[1])}`);
    }
  };
  cols.forEach(([, u1], i) => { if (isAvenue(i)) lane((t) => project(u1 + STREET / 2, t)); });
  rows.forEach(([, v1], j) => { if (j % 3 === 1) lane((t) => project(t, v1 + STREET / 2)); });

  // Puerta de «tu negocio», sobre la calle de abajo.
  let door: Pt | undefined;
  let pin: Pt | undefined;
  let goal = 0;
  if (mine) {
    const [u0, u1] = cols[mc]!;
    goal = (u0 + u1) / 2;
    door = project(goal, rows[mr]![1] + STREET / 2);
    pin = project(goal, (rows[mr]![0] + rows[mr]![1]) / 2, 58 * lift);
  }

  // Tráfico: en cada calle, solo por los tramos que se ven fuera de la plaza.
  const COLORS = 5;
  const traffic = (at: (t: number, side: number) => Pt, axis: "u" | "v", stop?: number): Car[] => {
    const cars: Car[] = [];
    const spans: [number, number][] = [];
    let start: number | undefined;
    for (let t = -reach; t <= reach; t += 16) {
      const p = at(t, 0);
      const seen = p[0] > -60 && p[0] < width + 60 && p[1] > -50 && p[1] < height + 50 && openness(p) > 0.3;
      if (seen && start === undefined) start = t;
      if ((!seen || t + 16 > reach) && start !== undefined) { spans.push([start, t]); start = undefined; }
    }
    const cut = stop === undefined ? spans : spans.flatMap(([a, b]): [number, number][] => (a < stop && b > stop ? [[a, stop], [stop, b]] : [[a, b]]));
    for (const [a, b] of cut) {
      const size = b - a;
      if (size < 150) continue;
      for (const way of [1, -1] as const) {
        // Hacia «tu negocio» solo se llega; en las demás calles se va en los dos sentidos.
        if (stop !== undefined && ((way === 1 && b !== stop) || (way === -1 && a !== stop))) continue;
        const seconds = Math.round(size / (34 + rnd() * 20));
        const count = Math.max(1, Math.round(size / (stop === undefined ? 330 : 190)));
        const phase = rnd();
        for (let k = 0; k < count; k++) {
          if (stop === undefined && rnd() < 0.18) continue;
          const kind = rnd() > 0.86 ? "bus" : `car${Math.floor(rnd() * COLORS)}`;
          const [from, to] = way === 1 ? [a, b] : [b, a];
          cars.push({ sprite: `${kind}-${way === 1 ? "" : "-"}${axis}`, from: at(from, 7 * way), to: at(to, 7 * way), seconds, delay: -Math.round(((k + phase) / count) * seconds * 10) / 10 });
        }
      }
    }
    return cars;
  };

  found.sort((a, b) => a.row - b.row || a.col - b.col || a.depth - b.depth);
  const layers = rows.map(([, v1], j): Layer => ({
    buildings: found.filter((b) => b.row === j).map(({ depth: _d, row: _r, col: _c, ...b }) => b),
    cars: traffic((t, side) => project(t, v1 + STREET / 2 + side), "u", j === mr ? goal : undefined),
  })).filter((l) => l.buildings.length || l.cars.length);
  const avenue = cols.flatMap(([, u1], i) => (isAvenue(i) ? traffic((t, side) => project(u1 + STREET / 2 - side, t), "v") : []));
  return { width, height, parks: parks.join(""), lanes: lanes.join(""), layers, avenue, door, pin };
}

/** Vehículos en la misma proyección, centrados en (0, 0). La luz de adelante o de atrás depende del sentido. */
export function carSprites(): { id: string; faces: { cls: string; d: string }[] }[] {
  const p = (u: number, v: number, z: number): Pt => [u * COS - v * SIN, (u * SIN + v * COS) * SQUASH - z];
  const f = (pts: readonly Pt[]) => `M${pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}Z`;
  const box = (u0: number, u1: number, v0: number, v1: number, z0: number, z1: number, c: string) => [
    { cls: `${c}d`, d: f([p(u1, v1, z0), p(u0, v1, z0), p(u0, v1, z1), p(u1, v1, z1)]) },
    { cls: `${c}l`, d: f([p(u1, v0, z0), p(u1, v1, z0), p(u1, v1, z1), p(u1, v0, z1)]) },
    { cls: `${c}t`, d: f([p(u0, v0, z1), p(u1, v0, z1), p(u1, v1, z1), p(u0, v1, z1)]) },
  ];
  const out: { id: string; faces: { cls: string; d: string }[] }[] = [];
  const kinds = [...Array.from({ length: 5 }, (_, i) => [`car${i}`, 13, 6, `a${i}`] as const), ["bus", 23, 7, "a5"] as const];
  for (const [name, half, wide, c] of kinds) {
    for (const axis of ["u", "v"] as const) {
      for (const way of ["", "-"] as const) {
        const b = (l0: number, l1: number, w: number, z0: number, z1: number, cls: string) =>
          axis === "u" ? box(l0, l1, -w, w, z0, z1, cls) : box(-w, w, l0, l1, z0, z1, cls);
        const s = way === "" ? 1 : -1;
        const bus = name === "bus";
        const cab: [number, number] = bus ? [-half, half] : s === 1 ? [-half + 2, half - 9] : [-half + 9, half - 2];
        const faces = [
          ...b(-half, half, wide, 1.5, bus ? 9 : 7.5, c),
          ...b(cab[0], cab[1], wide - (bus ? 0 : 1), bus ? 9 : 7.5, bus ? 14 : 12.5, "g"),
          ...b(cab[0], cab[1], wide - (bus ? 0 : 1), bus ? 14 : 12.5, bus ? 16.5 : 13.5, c),
        ];
        // En la cara que mira a quien ve: faros si viene, luces rojas si se va.
        const lamp = (w0: number, w1: number) => (axis === "u" ? f([p(half, w0, 3), p(half, w1, 3), p(half, w1, 5.5), p(half, w0, 5.5)]) : f([p(w0, half, 3), p(w1, half, 3), p(w1, half, 5.5), p(w0, half, 5.5)]));
        faces.push({ cls: s === 1 ? "hl" : "tl", d: lamp(-wide, -wide + 3) + lamp(wide - 3, wide) });
        if (s === 1) faces.unshift({ cls: "beam", d: axis === "u" ? f([p(half, -4, 0), p(half + 30, -9, 0), p(half + 30, 9, 0), p(half, 4, 0)]) : f([p(-4, half, 0), p(-9, half + 30, 0), p(9, half + 30, 0), p(4, half, 0)]) });
        out.push({ id: `${name}-${way}${axis}`, faces });
      }
    }
  }
  return out;
}

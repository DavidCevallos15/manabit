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
export type City = { width: number; height: number; parks: string; lanes: string; buildings: Building[]; routes: { d: string; length: number }[]; /** Puerta y punto más alto de «tu negocio». */ door?: Pt; pin?: Pt };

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
  const found: (Building & { depth: number })[] = [];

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
      depth: project((u0 + u1) / 2, (v0 + v1) / 2)[1],
    });
  };

  cols.forEach(([u0, u1], i) => {
    rows.forEach(([v0, v1], j) => {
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
      const tall = (near ? 14 : 26 + rnd() * 62) * free * lift;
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
  cols.forEach(([, u1], i) => { if (i % 3 === 1) lane((t) => project(u1 + STREET / 2, t)); });
  rows.forEach(([, v1], j) => { if (j % 3 === 1) lane((t) => project(t, v1 + STREET / 2)); });

  // Caminos por las calles hasta la puerta de «tu negocio».
  const routes: City["routes"] = [];
  let door: Pt | undefined;
  let pin: Pt | undefined;
  if (mine) {
    const [u0, u1] = cols[mc]!;
    const south = rows[mr]![1] + STREET / 2;
    const east = u1 + STREET / 2;
    const end = u0 + (u1 - u0) * 0.5;
    door = project(end, south);
    pin = project(end, (rows[mr]![0] + rows[mr]![1]) / 2, 58 * lift);
    const add = (plan: Pt[]) => {
      const p = plan.map(([u, v]) => project(u, v));
      const length = p.slice(1).reduce((sum, q, i) => sum + Math.hypot(q[0] - p[i]![0], q[1] - p[i]![1]), 0);
      routes.push({ d: `M${p.map(([x, y]) => `${Math.round(x)} ${Math.round(y)}`).join("L")}`, length: Math.round(length) });
    };
    const far = (list: [number, number][], from: number, by: number) => list[Math.min(list.length - 1, Math.max(0, from + by))]![1] + STREET / 2;
    add([[end - 900, south], [end, south]]);
    add([[east, south + 900], [east, south], [end, south]]);
    add([[far(cols, mc, 3), far(rows, mr, 4)], [far(cols, mc, 3), south], [end, south]]);
    add([[east, far(rows, mr, -4)], [east, south], [end, south]]);
    add([[end + 1000, south], [end, south]]);
  }

  found.sort((a, b) => a.depth - b.depth);
  return { width, height, parks: parks.join(""), lanes: lanes.join(""), buildings: found.map(({ depth: _d, ...b }) => b), routes, door, pin };
}

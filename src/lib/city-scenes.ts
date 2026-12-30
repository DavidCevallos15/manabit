import { buildCity, carSprites, type Car, type City, type CitySpec } from "./city";

/** Cada encuadre tiene versión apaisada y vertical. */
const SPECS = {
  hero: { width: 1600, height: 1000, plazas: [{ x: 800, y: 420, rx: 500, ry: 330 }], target: [1392, 640], seed: 11 },
  "hero-tall": { width: 800, height: 1500, plazas: [{ x: 400, y: 600, rx: 400, ry: 520 }], target: [470, 1330], seed: 5 },
  close: { width: 1600, height: 900, plazas: [{ x: 800, y: 380, rx: 520, ry: 250 }], target: [236, 640], seed: 29 },
  "close-tall": { width: 800, height: 1100, plazas: [{ x: 400, y: 420, rx: 420, ry: 380 }], target: [420, 930], seed: 8 },
  /** Llega hasta los bordes y deja libre el centro: detrás de placas grandes. */
  edge: { width: 1600, height: 1200, plazas: [{ x: 800, y: 560, rx: 640, ry: 560 }], seed: 41, lift: 0.8 },
  "edge-tall": { width: 800, height: 1700, plazas: [{ x: 400, y: 760, rx: 470, ry: 860 }], seed: 43, lift: 0.8 },
  /** Escena de los mensajes: el texto va a la izquierda. */
  order: { width: 1600, height: 1000, plazas: [{ x: 330, y: 500, rx: 420, ry: 250 }], seed: 23, lift: 0.7 },
  "order-tall": { width: 800, height: 1500, plazas: [{ x: 400, y: 260, rx: 460, ry: 260 }], seed: 37, lift: 0.7 },
  band: { width: 1600, height: 700, plazas: [{ x: 800, y: 320, rx: 590, ry: 240 }], seed: 17 },
  "band-tall": { width: 800, height: 900, plazas: [{ x: 400, y: 410, rx: 420, ry: 270 }], seed: 3 },
} as const satisfies Record<string, CitySpec>;

const TONES = {
  night: { top: "#282b4a", top1: "#2d3053", top2: "#33375f", light: "#222540", dark: "#151729", park: "#20233e", lane: "#34385c", win: "#c9c5b2" },
  paper: { top: "#f5f3e6", top1: "#f1eedf", top2: "#faf8ee", light: "#dfdbc6", dark: "#d1ccb4", park: "#e6e2cf", lane: "#d9d5bf", win: "#b9b49c" },
} as const;

export type CityName = keyof typeof SPECS;
export type CityTone = keyof typeof TONES;

const cache = new Map<CityName, City>();
export function cityPlan(name: CityName): City {
  let city = cache.get(name);
  if (!city) cache.set(name, (city = buildCity(SPECS[name])));
  return city;
}

const NAMES = Object.keys(SPECS) as CityName[];
const TONE_NAMES = Object.keys(TONES) as CityTone[];
export const cityFile = (name: CityName, tone: CityTone) => `${name}-${tone}.svg`;
export const CITY_FILES = NAMES.flatMap((n) => TONE_NAMES.map((t) => cityFile(n, t)));

export function citySvg(file: string): string {
  const name = NAMES.find((n) => TONE_NAMES.some((t) => cityFile(n, t) === file));
  const tone = TONE_NAMES.find((t) => file.endsWith(`-${t}.svg`));
  if (!name || !tone) throw new Error(`Fondo desconocido: ${file}`);
  const c = cityPlan(name);
  const k = TONES[tone];
  const path = (d: string, cls: string) => (d ? `<path class="${cls}" d="${d}"/>` : "");
  const n = (v: number) => Math.round(v * 10) / 10;
  // Sin animación (imagen fija) cada carro queda estacionado en su tramo; .city-live lo pone en marcha.
  const car = (r: Car) => {
    const f = (-r.delay % r.seconds) / r.seconds;
    const at = [r.from[0] + (r.to[0] - r.from[0]) * f, r.from[1] + (r.to[1] - r.from[1]) * f] as const;
    return `<use class="car" href="#${r.sprite}" transform="translate(${n(at[0])} ${n(at[1])})" style="--ax:${n(r.from[0])}px;--ay:${n(r.from[1])}px;--bx:${n(r.to[0])}px;--by:${n(r.to[1])}px;--d:${r.seconds}s;--w:${r.delay}s"/>`;
  };
  const layers = c.layers
    .map((l) => l.buildings.map((b) => `<g class="cb${b.mine ? " me" : ""}">${path(b.dark, "d")}${path(b.light, "l")}${path(b.top, `t t${b.tone}`)}${path(b.windows, "w")}</g>`).join("") + l.cars.map(car).join(""))
    .join("");
  const used = new Set([...c.layers.flatMap((l) => l.cars), ...c.avenue].map((r) => r.sprite));
  const defs = carSprites().filter((s) => used.has(s.id)).map((s) => `<g id="${s.id}">${s.faces.map((x) => path(x.d, x.cls)).join("")}</g>`).join("");
  const fill = (cls: string, name: string, color: string) => `.${cls}{fill:var(--c-${name},${color})}`;
  const paint = CARS.map(([t, l, d], i) => `.a${i}t{fill:${t}}.a${i}l{fill:${l}}.a${i}d{fill:${d}}`).join("");
  const style = [
    fill("t0", "t0", k.top), fill("t1", "t1", k.top1), fill("t2", "t2", k.top2), fill("l", "l", k.light), fill("d", "d", k.dark), fill("w", "w", k.win), fill("k", "k", k.park),
    `.n{stroke:var(--c-n,${k.lane});stroke-width:2.5;fill:none}.me .t{fill:#f08a74}.me .l{fill:#d4573f}.me .d{fill:#a63d2a}.me .w{fill:#eeebda}`,
    `${paint}.gt,.gl{fill:#3a3e66}.gd{fill:#282b4a}.hl{fill:#fff3c9}.tl{fill:#d4573f}.beam{fill:#fff3c9;opacity:var(--c-beam,${tone === "night" ? 0.2 : 0})}`,
  ].join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${c.width} ${c.height}" preserveAspectRatio="xMidYMid slice"><style>${style}</style><defs>${defs}</defs>${path(c.parks, "k")}${path(c.lanes, "n")}${layers}${c.avenue.map(car).join("")}</svg>`;
}

/** Colores de los vehículos: techo, lado claro y lado oscuro. El 2 es el taxi amarillo y el 5 el bus. */
const CARS = [
  ["#eeebda", "#c9c5b2", "#a19d8b"],
  ["#a9abcb", "#7d80ab", "#555883"],
  ["#f2c05a", "#cf9b3a", "#9d7327"],
  ["#dfe3ee", "#b4b9cf", "#8388a6"],
  ["#7fa8b8", "#5a8394", "#3e6070"],
  ["#8f93c4", "#6a6ea6", "#eeebda"],
] as const;

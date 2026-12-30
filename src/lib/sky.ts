/** Cielo y fiestas de la portada. `boot` corre en el <head>, antes de pintar: no puede usar nada de afuera. */
export const SECTORS = [
  { id: "portoviejo", name: "Portoviejo", lat: -1.0546, lon: -80.4545 },
  { id: "manta", name: "Manta", lat: -0.9677, lon: -80.7089 },
  { id: "montecristi", name: "Montecristi", lat: -1.0458, lon: -80.6589 },
  { id: "crucita", name: "Crucita", lat: -0.871, lon: -80.537 },
  { id: "rocafuerte", name: "Rocafuerte", lat: -0.9233, lon: -80.4494 },
  { id: "jipijapa", name: "Jipijapa", lat: -1.3486, lon: -80.5787 },
  { id: "chone", name: "Chone", lat: -0.6983, lon: -80.0935 },
  { id: "bahia", name: "Bahía de Caráquez", lat: -0.5995, lon: -80.4238 },
] as const;
export type SectorId = (typeof SECTORS)[number]["id"];

export type SkyState = { sector: SectorId; night: boolean; rain: boolean; temp: number | null; season: string; greeting: string };
export type SkyApi = {
  state: SkyState;
  /** true si el estado se fuerza por la dirección (?cielo=lluvia&fiesta=navidad), para grabar o revisar. */
  forced: boolean;
  setSector: (id: SectorId) => void;
  setWeather: (rain: boolean, temp: number | null) => void;
};
declare global { interface Window { __cielo?: SkyApi } }
export const SKY_EVENT = "manabit:cielo";

export function boot(eventName: string) {
  const root = document.documentElement;
  const q = new URLSearchParams(location.search);
  const read = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
  const write = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* sin almacenamiento */ } };
  // Ecuador continental: UTC-5 todo el año.
  const now = new Date(Date.now() - 5 * 36e5);
  const y = now.getUTCFullYear(), m = now.getUTCMonth() + 1, d = now.getUTCDate(), min = now.getUTCHours() * 60 + now.getUTCMinutes();
  const day = (yy: number, mm: number, dd: number) => Math.round(Date.UTC(yy, mm - 1, dd) / 864e5);
  const today = day(y, m, d);
  const easter = (() => {
    const a = y % 19, b = Math.floor(y / 100), c = y % 100, e = Math.floor((b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 19 * a + 15) % 30);
    const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - e - (c % 4)) % 7, n = Math.floor((a + 11 * e + 22 * l) / 451), k = e + l - 7 * n + 114;
    return day(y, Math.floor(k / 31), (k % 31) + 1);
  })();
  const mother = (() => { const first = new Date(Date.UTC(y, 4, 1)).getUTCDay(); return day(y, 5, 1 + ((7 - first) % 7) + 7); })();
  const near = (mm: number, dd: number, before = 2) => today >= day(y, mm, dd) - before && today <= day(y, mm, dd);
  const pick = (): [string, string] => {
    if ((m === 12 && d === 31) || (m === 1 && d === 1)) return ["finde", `¡Feliz ${m === 12 ? y + 1 : y}!`];
    if (m === 12) return ["navidad", d <= 25 ? "¡Feliz Navidad!" : "¡Felices fiestas!"];
    if (m === 1 && d <= 6) return ["navidad", "¡Feliz año nuevo!"];
    if (today >= easter - 50 && today <= easter - 47) return ["carnaval", "¡Feliz carnaval!"];
    if (near(2, 14)) return ["amor", "¡Feliz día del amor!"];
    if (near(3, 12)) return ["fiesta", "¡Que viva Portoviejo!"];
    if (today >= mother - 2 && today <= mother) return ["amor", "¡Feliz día, mamá!"];
    if (near(6, 25)) return ["fiesta", "¡Que viva Manabí!"];
    if (near(10, 18)) return ["fiesta", "¡Que viva Portoviejo!"];
    if (near(11, 4)) return ["fiesta", "¡Que viva Manta!"];
    if (near(5, 24, 1) || near(8, 10, 1) || near(10, 9, 1)) return ["patria", "¡Que viva Ecuador!"];
    return ["", ""];
  };
  const HELLO: Record<string, string> = { navidad: "¡Feliz Navidad!", finde: `¡Feliz ${y + 1}!`, carnaval: "¡Feliz carnaval!", amor: "¡Feliz día del amor!", fiesta: "¡Que viva Manabí!", patria: "¡Que viva Ecuador!" };
  let [season, greeting] = pick();
  const party = q.get("fiesta");
  if (party !== null) { season = party in HELLO ? party : ""; greeting = HELLO[season] ?? ""; }

  const sky = q.get("cielo");
  const forced = sky !== null;
  let saved: { s?: string; t?: number; r?: boolean; c?: number | null } = {};
  try { saved = JSON.parse(read("manabit-clima") ?? "{}"); } catch { /* copia dañada */ }
  const sector = (read("manabit-sector") ?? "portoviejo") as SectorId;
  const fresh = saved.s === sector && Date.now() - (saved.t ?? 0) < 36e5;
  const state: SkyState = {
    sector,
    night: forced ? sky.startsWith("noche") : min < 370 || min > 1100,
    rain: forced ? sky.includes("lluvia") : fresh && saved.r === true,
    temp: !forced && fresh ? saved.c ?? null : null,
    season,
    greeting,
  };
  const paint = () => {
    root.dataset.sky = state.night ? "night" : state.rain ? "rain" : "day";
    root.toggleAttribute("data-rain", state.rain);
    if (season) root.dataset.season = season; else delete root.dataset.season;
    window.dispatchEvent(new Event(eventName));
  };
  window.__cielo = {
    state,
    forced,
    setSector: (id) => { state.sector = id; state.temp = null; if (!forced) state.rain = false; write("manabit-sector", id); paint(); },
    setWeather: (rain, temp) => { state.rain = rain; state.temp = temp; write("manabit-clima", JSON.stringify({ s: state.sector, t: Date.now(), r: rain, c: temp })); paint(); },
  };
  paint();

  // Pantalla de carga: una vez por visita, mientras llegan la letra y la ciudad.
  let seen = false;
  try { seen = sessionStorage.getItem("manabit-carga") === "1"; sessionStorage.setItem("manabit-carga", "1"); } catch { /* sin almacenamiento */ }
  if ((!seen || q.has("carga")) && location.pathname === "/") {
    root.dataset.carga = "on";
    const start = Date.now();
    const end = () => setTimeout(() => { root.dataset.carga = "off"; setTimeout(() => delete root.dataset.carga, 700); }, Math.max(0, 1500 - (Date.now() - start)));
    if (document.readyState === "complete") end();
    else { window.addEventListener("load", end, { once: true }); setTimeout(end, 3500); }
  }
}

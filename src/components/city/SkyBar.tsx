"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { SECTORS, SKY_EVENT, type SectorId, type SkyState } from "@/lib/sky";
import { waLink } from "@/lib/site";

const API = "https://api.met.no/weatherapi/locationforecast/2.0/compact";
type Forecast = { properties?: { timeseries?: { data?: { instant?: { details?: { air_temperature?: number } }; next_1_hours?: { summary?: { symbol_code?: string } } } }[] } };

/** Clima del sector elegido. Se guarda una hora: la página nunca pregunta por la ubicación de la persona. */
async function loadWeather(id: SectorId, signal: AbortSignal) {
  const place = SECTORS.find((s) => s.id === id) ?? SECTORS[0];
  const res = await fetch(`${API}?lat=${place.lat}&lon=${place.lon}`, { signal });
  if (!res.ok) throw new Error(String(res.status));
  const now = ((await res.json()) as Forecast).properties?.timeseries?.[0]?.data;
  const symbol = now?.next_1_hours?.summary?.symbol_code;
  if (!symbol) throw new Error("sin datos");
  const temp = now?.instant?.details?.air_temperature;
  return { rain: /rain|sleet|thunder/.test(symbol), temp: typeof temp === "number" ? Math.round(temp) : null };
}

const KINDS = ["Taller de aluminio y vidrio", "Consultorio o estética", "Restaurante o cafetería", "Otro negocio"] as const;
const MAPS = ["Sí, sale bien", "Sale, pero con datos viejos", "No sale o no sé"] as const;

function Option({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return <button type="button" onClick={onClick} className="cut-sm min-h-12 cursor-pointer bg-card-chip px-4 py-3 text-left font-bold leading-tight text-card-fg hover:bg-card-fg hover:text-card">{children}</button>;
}

/** Cielo del sector y conversación corta: dónde queda el local, qué es y si ya sale en Google. */
export function SkyBar() {
  const [sky, setSky] = useState<SkyState | null>(null);
  const [step, setStep] = useState(0);
  const [kind, setKind] = useState<string>("");
  const [maps, setMaps] = useState<string>("");
  const dialog = useRef<HTMLDialogElement>(null);
  const sector = sky?.sector ?? "portoviejo";

  useEffect(() => {
    const sync = () => setSky(window.__cielo ? { ...window.__cielo.state } : null);
    sync();
    window.addEventListener(SKY_EVENT, sync);
    return () => window.removeEventListener(SKY_EVENT, sync);
  }, []);

  const ready = sky !== null;
  useEffect(() => {
    const api = window.__cielo;
    if (!ready || !api || api.forced || api.state.temp !== null) return;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 6000);
    loadWeather(sector, ctrl.signal).then((w) => api.setWeather(w.rain, w.temp)).catch(() => undefined).finally(() => clearTimeout(timer));
    return () => { clearTimeout(timer); ctrl.abort(); };
  }, [sector, ready]);

  const place = SECTORS.find((s) => s.id === sector) ?? SECTORS[0];
  const open = () => { setStep(0); dialog.current?.showModal(); };
  const close = () => dialog.current?.close();
  const wa = waLink(`Hola David, vi la web de Manabit. Mi local queda en ${place.name}. Es: ${kind.toLowerCase()}. ¿Sale en Google Maps? ${maps}. ¿Qué me conviene primero?`);
  const TITLES = ["¿Dónde queda tu local?", "¿Qué tienes ahí?", "Si lo busco en Google Maps, ¿sale?", "¡Lo encontré!"];

  return (
    <>
      <button type="button" onClick={open} aria-haspopup="dialog" className="sky-bar cut-sm">
        <span className="sky-icon" aria-hidden />
        <span>{sky ? [place.name, sky.temp !== null && `${sky.temp} °C`, sky.rain ? "con lluvia" : sky.night ? "de noche" : "de día"].filter(Boolean).join(", ") : "Portoviejo"}</span>
        <span className="font-bold underline underline-offset-4">¿Tu local queda en otro lado?</span>
      </button>
      <dialog ref={dialog} data-theme="night" aria-labelledby="buscar-titulo" className="find" onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
        <div className="find-in bg-card text-card-fg">
          <div className="flex items-start justify-between gap-4">
            <h2 id="buscar-titulo" aria-live="polite" className="text-[clamp(1.625rem,4vw,2.25rem)] font-extrabold leading-[1.02] tracking-[-0.03em]">{TITLES[step]}</h2>
            <button type="button" onClick={close} aria-label="Cerrar" className="grid size-11 shrink-0 cursor-pointer place-items-center">
              <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden><path d="M5 5l14 14M5 19L19 5" /></svg>
            </button>
          </div>
          {step === 0 && (
            <>
              <p className="mt-2 text-card-muted">La ciudad de esta página toma la hora y el clima de tu sector.</p>
              <div className="mt-5 grid grid-cols-2 gap-2.5">{SECTORS.map((s) => <Option key={s.id} onClick={() => { window.__cielo?.setSector(s.id); setStep(1); }}>{s.name}</Option>)}</div>
            </>
          )}
          {step === 1 && <div className="mt-5 grid gap-2.5">{KINDS.map((k) => <Option key={k} onClick={() => { setKind(k); setStep(2); }}>{k}</Option>)}</div>}
          {step === 2 && <div className="mt-5 grid gap-2.5">{MAPS.map((k) => <Option key={k} onClick={() => { setMaps(k); setStep(3); }}>{k}</Option>)}</div>}
          {step === 3 && (
            <>
              <dl className="mt-4">
                {[["Sector", place.name], ["Negocio", kind], ["En Google Maps", maps]].map(([k, v]) => <div key={k} className="flex justify-between gap-5 border-t border-card-fg/20 py-3 first:border-0"><dt className="text-card-muted">{k}</dt><dd className="text-right font-bold">{v}</dd></div>)}
              </dl>
              <p className="mt-3">Así de completo te puede escribir un cliente. Mándame este y te digo por dónde empezar.</p>
              <a href={wa} target="_blank" rel="noopener noreferrer" data-place="buscador" className="cut-sm mt-5 flex min-h-14 items-center justify-center bg-card-fg px-6 text-lg font-bold text-card">Enviar por WhatsApp</a>
            </>
          )}
          <div className="mt-6 flex items-center justify-between gap-4 text-[15px] text-card-muted">
            {step > 0 ? <button type="button" onClick={() => setStep(step - 1)} className="min-h-11 cursor-pointer font-bold text-card-fg underline underline-offset-4">Volver</button> : <span>Clima: <a href="https://api.met.no/" target="_blank" rel="noopener noreferrer" className="underline">MET Norway</a> (CC BY 4.0)</span>}
            <span className="flex gap-1.5" role="img" aria-label={`Paso ${step + 1} de 4`}>{TITLES.map((t, i) => <i key={t} className={`size-3 ${i <= step ? "bg-card-accent" : "bg-card-chip"}`} />)}</span>
          </div>
        </div>
      </dialog>
    </>
  );
}

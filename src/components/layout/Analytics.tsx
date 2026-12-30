"use client";
import { useEffect } from "react";

/** Clave pública de PostHog (solo permite enviar eventos). Vacía = sin medición. */
const KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY ?? "phc_5L3amPVcpOJxG0EnYQCw2hnssFPF8wRCrSKmSCnTdiR";
const HOST = "https://us.i.posthog.com/i/v0/e/";

/** Identificador al azar que dura lo que la pestaña: no es una cookie ni sigue a la persona. */
function visitId(): string {
  try {
    const saved = sessionStorage.getItem("visita");
    if (saved) return saved;
    const id = crypto.randomUUID();
    sessionStorage.setItem("visita", id);
    return id;
  } catch {
    return crypto.randomUUID();
  }
}

function send(event: string, props: Record<string, string>) {
  const { hostname, pathname, search } = window.location;
  const noTrack = navigator.doNotTrack === "1" || (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl;
  if (!KEY || noTrack || hostname === "localhost" || hostname === "127.0.0.1") return;
  const utm = Object.fromEntries([...new URLSearchParams(search)].filter(([k]) => k.startsWith("utm_")));
  const body = JSON.stringify({
    api_key: KEY,
    event,
    distinct_id: visitId(),
    properties: {
      ...utm,
      ...props,
      sitio: "manabit",
      $current_url: window.location.origin + pathname,
      $host: hostname,
      $pathname: pathname,
      $referrer: document.referrer ? new URL(document.referrer).origin : "$direct",
      $screen_width: String(window.innerWidth),
      $process_person_profile: false,
    },
  });
  void fetch(HOST, { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true }).catch(() => undefined);
}

/** Cuenta visitas y toques en WhatsApp. No lee mensajes ni formularios. */
export function Analytics() {
  useEffect(() => {
    send("$pageview", { titulo: document.title });
    const onClick = (e: MouseEvent) => {
      const link = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>('a[href^="https://wa.me/"]') : null;
      if (link) send("whatsapp_click", { lugar: link.dataset.place ?? "sin-etiqueta" });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}

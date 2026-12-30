"use client";
import { useEffect, useState } from "react";
import { SKY_EVENT } from "@/lib/sky";

/** Saludo de la fiesta del momento, colgado bajo el titular. Sin fiesta no ocupa espacio. */
export function Greeting() {
  const [text, setText] = useState("");
  useEffect(() => {
    const sync = () => setText(window.__cielo?.state.greeting ?? "");
    sync();
    window.addEventListener(SKY_EVENT, sync);
    return () => window.removeEventListener(SKY_EVENT, sync);
  }, []);
  return text ? <span className="greeting">{text}</span> : null;
}

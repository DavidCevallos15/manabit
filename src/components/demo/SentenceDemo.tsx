"use client";
import { useState } from "react";
import { SENTENCES, type DemoId } from "@/content/demos";
import { cn } from "@/lib/cn";

const IDS = Object.keys(SENTENCES) as DemoId[];

/** El mensaje que recibe el dueño, con los datos que elige el cliente dentro de la misma frase. */
export function SentenceDemo() {
  const [id, setId] = useState<DemoId>("taller");
  const demo = SENTENCES[id];
  return (
    <div className="mx-auto w-full max-w-[860px]">
      <div role="group" aria-label="Elige un ejemplo" className="flex justify-center gap-1.5 px-4">
        {IDS.map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={k === id}
            onClick={() => setId(k)}
            className={cn("tab min-h-11 cursor-pointer px-4 text-[15px] font-semibold", k === id ? "bg-card text-card-fg" : "bg-surface text-fg")}
          >
            {SENTENCES[k].label}
          </button>
        ))}
      </div>
      <div className="cut -mt-px bg-card px-[clamp(20px,4vw,48px)] py-[clamp(20px,2.6vw,32px)] text-card-fg">
        <p key={id} className="sentence text-[clamp(1.25rem,2.15vw,1.75rem)] font-semibold leading-[1.75] tracking-[-0.015em]">
          {demo.start}{" "}
          {demo.fields.map((f, i) => (
            <span key={f.name}>
              <select name={f.name} aria-label={f.name} className="blank" defaultValue={f.options[f.initial]}>
                {f.options.map((o) => <option key={o}>{o}</option>)}
              </select>
              {i < demo.fields.length - 1 ? " " : ". "}
            </span>
          ))}
          {demo.end}
        </p>
      </div>
      <p className="mt-3 text-balance text-[15px] text-soft">Ejemplo. Cambia lo subrayado como si fueras el cliente.</p>
    </div>
  );
}


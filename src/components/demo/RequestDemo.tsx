"use client";
import { useState } from "react";
import { DEMOS, type DemoId } from "@/content/demos";
import { Choice } from "./Choice";

/** El visitante arma la solicitud y ve el mensaje que recibiría el dueño. No envía ni guarda nada. */
export function RequestDemo({ ids }: { ids: readonly DemoId[] }) {
  const [id, setId] = useState<DemoId>(ids[0] ?? "taller");
  const [picked, setPicked] = useState<Record<DemoId, readonly number[]>>({
    taller: DEMOS.taller.initial,
    consultorio: DEMOS.consultorio.initial,
  });
  const demo = DEMOS[id];
  const answers = demo.steps.map((s, i) => s.options[picked[id][i] ?? 0] ?? "");

  return (
    <div className="ticket cut-lg bg-card text-card-fg">
      <div>
      {ids.length > 1 && (
        <div role="group" aria-label="Elige un ejemplo" className="mb-5 flex flex-wrap gap-2">
          {ids.map((k) => <Choice key={k} label={DEMOS[k].label} on={k === id} onPick={() => setId(k)} />)}
        </div>
      )}
      <h2 className="text-[1.625rem] font-extrabold leading-[1.1] tracking-[-0.02em]">{demo.business}</h2>
      <p className="mt-1 text-[15px] text-card-muted">Ejemplo. Pruébalo: elige como si fueras el cliente.</p>
      {demo.steps.map((step, i) => (
        <fieldset key={step.question} className="mt-4 min-w-0">
          <legend className="font-bold">{step.question}</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {step.options.map((o, j) => (
              <Choice key={o} label={o} on={picked[id][i] === j} onPick={() => setPicked({ ...picked, [id]: picked[id].map((v, k) => (k === i ? j : v)) })} />
            ))}
          </div>
        </fieldset>
      ))}
      </div>
      <div className="grid content-center">
        <p className="mb-3 text-card-muted">Así le llega al dueño</p>
        <p aria-live="polite" className="cut bg-card-fg p-[clamp(20px,2.4vw,32px)] text-[clamp(1.1875rem,1.8vw,1.5rem)] font-semibold leading-[1.45] text-card">{demo.message(answers)}</p>
      </div>
    </div>
  );
}

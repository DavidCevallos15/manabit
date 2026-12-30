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
    <div className="cut bg-card p-[clamp(22px,2.6vw,34px)] text-card-fg">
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
      <div className="mt-6 border-t-2 border-dashed border-card-fg/30 pt-5">
        <p className="mb-2.5 font-mono text-[13px] font-bold text-card-muted">Así le llega al dueño</p>
        <p aria-live="polite" className="bg-card-fg px-[18px] py-4 text-[17px] leading-[1.45] text-card">{demo.message(answers)}</p>
      </div>
    </div>
  );
}

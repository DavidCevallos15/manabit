import type { Question } from "@/content/faq";
import { H2, Section } from "./Section";

export function Faq({ items, title = "Antes de escribirme" }: { items: readonly Question[]; title?: string }) {
  return (
    <Section tone="paper" id="preguntas" >
      <H2 className="text-center">{title}</H2>
      <div className="mx-auto mt-10 max-w-[860px]">
        {items.map((f, i) => (
          <details key={f.q} open={i === 0} className="ask border-t border-fg/25 py-4 last:border-b">
            <summary className="min-h-11 cursor-pointer py-1.5 text-xl font-bold">{f.q}</summary>
            <p className="mt-2 max-w-[40em] pb-1">{f.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

import type { Question } from "@/content/faq";
import { H2, Section } from "./Section";

export function Faq({ items, title = "Antes de escribirme" }: { items: readonly Question[]; title?: string }) {
  return (
    <Section tone="paper" id="preguntas" className="flex flex-wrap gap-x-[clamp(40px,6vw,96px)] gap-y-8">
      <H2 className="flex-[1_1_300px]">{title}</H2>
      <div className="min-w-0 flex-[2_1_520px]">
        {items.map((f, i) => (
          <details key={f.q} open={i === 0} className="border-t border-fg/25 py-4 first:border-t-2 first:border-fg last:border-b">
            <summary className="min-h-11 cursor-pointer py-1.5 text-xl font-bold">{f.q}</summary>
            <p className="mt-2 max-w-[40em] pb-1">{f.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

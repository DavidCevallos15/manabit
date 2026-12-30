import type { CSSProperties, ReactNode } from "react";
import { City } from "@/components/city/City";
import { cn } from "@/lib/cn";
import { Section } from "./Section";

type Props = { title: string; text: string; tone?: "night" | "paper"; id?: string; className?: string; children?: ReactNode };

/** Cabecera centrada sobre la ciudad, común a las páginas internas. */
export function PageHero({ title, text, tone = "night", id, className, children }: Props) {
  return (
    <Section tone={tone} id={id} bare className={cn("scene grid min-h-[min(74svh,680px)] items-center pb-20 pt-32", className)}>
      <City scene="band" tone={tone} priority />
      <div className="scene-in">
        <h1 className="mx-auto max-w-[17em] text-[clamp(2.375rem,4.9vw,4.875rem)] font-extrabold leading-[0.98] tracking-[-0.04em]">{title}</h1>
        <p className="settle mx-auto mt-6 max-w-[32em] text-balance text-xl leading-normal text-soft" style={{ "--d": 120 } as CSSProperties}>{text}</p>
        {children && <div className="settle mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-3" style={{ "--d": 200 } as CSSProperties}>{children}</div>}
      </div>
    </Section>
  );
}

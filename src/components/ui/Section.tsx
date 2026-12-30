import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type Props = HTMLAttributes<HTMLElement> & { tone?: "night" | "paper"; bare?: boolean };

/** Banda a todo el ancho con el tema de marca (noche o vainilla) y el margen de la página. */
export function Section({ tone = "night", bare = false, className, ...props }: Props) {
  return <section data-theme={tone} className={cn("bg-bg px-section-x text-fg", !bare && "py-section-y", className)} {...props} />;
}

export function H2({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return <h2 className={cn("text-[clamp(2.125rem,3.8vw,3.5rem)] font-extrabold leading-[1.02] tracking-[-0.03em]", className)} {...props} />;
}

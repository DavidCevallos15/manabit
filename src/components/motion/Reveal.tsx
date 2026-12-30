import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

/** Aparición suave al entrar en pantalla, solo con CSS (ver .reveal en globals.css). */
export function Reveal({ className, delay: _delay, ...props }: HTMLAttributes<HTMLDivElement> & { delay?: number }) {
  return <div className={cn("reveal", className)} {...props} />;
}

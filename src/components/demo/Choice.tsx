"use client";
import { cn } from "@/lib/cn";

type Props = { label: string; on: boolean; onPick: () => void };

/** Opción de un toque, dentro de una placa. */
export function Choice({ label, on, onPick }: Props) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onPick}
      className={cn(
        "cut-sm min-h-11 cursor-pointer px-3.5 py-2.5 text-[15px] font-semibold leading-tight",
        on ? "bg-card-fg text-card" : "bg-card-chip text-card-fg",
      )}
    >
      {label}
    </button>
  );
}

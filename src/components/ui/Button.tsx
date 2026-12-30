import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: "solid" | "ghost" | "card";
  size?: "md" | "lg";
  /** Desde dónde se tocó, para medir qué botón trae conversaciones. */
  place?: string;
  children: ReactNode;
};

const variants = {
  solid: "bg-fg text-bg",
  ghost: "bg-surface text-fg",
  card: "bg-card-fg text-card",
} as const;

/** Botón-enlace con chaflán. Los externos (WhatsApp) abren en otra pestaña. */
export function Button({ variant = "solid", size = "md", place, className, children, href = "#", ...rest }: Props) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      data-place={place}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "cut-sm lift inline-flex items-center justify-center gap-3 text-center font-bold leading-tight",
        size === "lg" ? "min-h-14 px-6 py-4 text-lg" : "min-h-11 px-5 py-3 text-base",
        variants[variant],
        className,
      )}
      {...rest}
    >
      {children}
    </a>
  );
}

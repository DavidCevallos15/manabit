import { ManabitLogo } from "@/components/brand/ManabitLogo";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { CLASSES_PATH, CLINIC_PATH, GALLERY_PATH, SERVICES_PATH, WA_GENERAL, WORKSHOP_PATH } from "@/lib/site";

const NAV = [
  { href: SERVICES_PATH, label: "Precios" },
  { href: WORKSHOP_PATH, label: "Talleres" },
  { href: CLINIC_PATH, label: "Consultorios" },
  { href: GALLERY_PATH, label: "Galería" },
  { href: CLASSES_PATH, label: "Clases de IA" },
] as const;

/** Sin JavaScript: el menú del celular es un <details>. */
export function SiteHeader({ tone = "night", overlay = false, sky = false }: { tone?: "night" | "paper"; overlay?: boolean; sky?: boolean }) {
  return (
    <header data-theme={tone} className={cn("inset-x-0 top-0 z-20 flex items-center justify-between gap-2 px-section-x py-5 text-fg sm:gap-4 [--manabit-bit:var(--accent)]", overlay ? "absolute" : "relative bg-bg", sky && "sky")}>
      <a href="/" aria-label="Manabit, inicio" className={cn("relative shrink-0", overlay && "cut-sm -ml-2 bg-bg px-2 py-2 sm:-ml-3 sm:px-3")}>
        <ManabitLogo className="h-8 w-auto sm:h-9" />
        {sky && <img src="/galeria/santa-hat.svg" alt="" width={38} height={28} className="only-xmas logo-hat" />}
      </a>
      <nav aria-label="Principal" className={cn("hidden gap-7 font-semibold lg:flex", overlay && "cut-sm bg-bg px-6")}>
        {NAV.map((n) => (
          <a key={n.href} href={n.href} className="py-2.5 underline-offset-4 hover:underline">{n.label}</a>
        ))}
      </nav>
      <div className="flex items-center gap-2">
        <Button href={WA_GENERAL} place="encabezado" className="max-[380px]:px-3.5">Escríbeme</Button>
        <details className="group lg:hidden">
          <summary aria-label="Menú" className="cut-sm grid size-11 cursor-pointer bg-bg list-none place-items-center [&::-webkit-details-marker]:hidden">
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
              <path className="group-open:hidden" d="M3 7h18M3 17h18" />
              <path className="hidden group-open:block" d="M5 5l14 14M5 19L19 5" />
            </svg>
          </summary>
          <nav aria-label="Menú" className="absolute inset-x-0 top-full grid bg-surface px-section-x py-4 text-lg font-semibold">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="border-b border-line py-3.5 last:border-0">{n.label}</a>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}

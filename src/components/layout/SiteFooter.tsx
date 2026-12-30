import { FloatingCta } from "./FloatingCta";
import { City } from "@/components/city/City";
import { ManabitLogo } from "@/components/brand/ManabitLogo";
import { Button } from "@/components/ui/Button";
import { CLASSES_PATH, CLINIC_PATH, GALLERY_PATH, PRIVACY_PATH, SERVICES_PATH, WA_GENERAL, WORKSHOP_PATH, site } from "@/lib/site";

const LINKS = [
  { href: SERVICES_PATH, label: "Precios" },
  { href: WORKSHOP_PATH, label: "Talleres" },
  { href: CLINIC_PATH, label: "Consultorios" },
  { href: CLASSES_PATH, label: "Clases de IA" },
  { href: GALLERY_PATH, label: "Galería" },
  { href: site.social.facebook, label: "Facebook" },
  { href: site.portfolio, label: "Sobre David" },
  { href: PRIVACY_PATH, label: "Privacidad" },
] as const;

export function SiteFooter({ invite = true }: { invite?: boolean }) {
  return (
    <footer data-theme="night" id="contacto" className="overflow-clip bg-bg text-fg [--manabit-bit:var(--accent)]">
      {invite && (
        <section className="scene px-section-x pb-[270px] sm:pb-[380px] pt-[clamp(72px,9vw,130px)] min-[900px]:min-h-[720px] min-[900px]:pb-[190px]">
          <City scene="close" />
          <div className="scene-in">
          <h2 className="mx-auto max-w-[12em] text-[clamp(2.375rem,5.4vw,5.25rem)] font-extrabold leading-[0.98] tracking-[-0.04em]">
            Muéstrame las últimas cinco personas que te escribieron
          </h2>
          <p className="mx-auto mt-6 max-w-[32em] text-balance text-xl leading-normal text-soft">
            Con eso te digo si te falta que te encuentren o que les respondas a tiempo. Si no te sirvo, también te lo digo.
          </p>
          <Button href={WA_GENERAL} size="lg" place="cierre" className="mt-8 !bg-accent !text-bg">Escribir al {site.whatsappDisplay}</Button>
          </div>
        </section>
      )}
      <div className="px-section-x pt-10">
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5 text-muted">
        <a href="/" aria-label="Manabit, inicio" className="text-fg"><ManabitLogo className="h-8 w-auto" /></a>
        <span>{site.name}. Portoviejo, Manabí.</span>
        <nav aria-label="Pie de página" className="flex flex-wrap gap-x-6">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-fg hover:underline">{l.label}</a>
          ))}
        </nav>
      </div>
      <ManabitLogo variant="wordmark" title="" aria-hidden className="wordmark mt-14 h-auto w-full text-surface" />
      </div>
      <FloatingCta />
    </footer>
  );
}

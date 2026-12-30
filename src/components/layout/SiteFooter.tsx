import type { CSSProperties } from "react";
import { City } from "@/components/city/City";
import { ManabitLogo } from "@/components/brand/ManabitLogo";
import { Button } from "@/components/ui/Button";
import { CLASSES_PATH, CLINIC_PATH, GALLERY_PATH, PRIVACY_PATH, SERVICES_PATH, WA_GENERAL, WORKSHOP_PATH, site } from "@/lib/site";
import { FloatingCta } from "./FloatingCta";

/** Los locales de la cuadra: cada fachada lleva a una página. `h` es la altura y `w` las ventanas por piso. */
const SHOPS = [
  { href: SERVICES_PATH, label: "Precios", h: 250, w: 4, awning: true },
  { href: WORKSHOP_PATH, label: "Talleres", h: 330, w: 3, awning: false },
  { href: CLINIC_PATH, label: "Consultorios", h: 280, w: 4, awning: true },
  { href: GALLERY_PATH, label: "Galería", h: 380, w: 3, awning: true },
  { href: CLASSES_PATH, label: "Clases de IA", h: 300, w: 4, awning: false },
  { href: site.portfolio, label: "Sobre David", h: 240, w: 3, awning: true },
] as const;
const LIT = [1, 0, 1, 1, 0, 1, 0, 0, 1, 1, 0, 1, 1, 0, 0, 1];

const CARS = [
  { kind: "", d: 17, w: 0, color: "#eeebda" }, { kind: "", d: 17, w: -6.5, color: "#f2c05a" }, { kind: "bus", d: 24, w: -13, color: "#8f93c4" },
  { kind: "back", d: 20, w: -3, color: "#7fa8b8" }, { kind: "back", d: 20, w: -11, color: "#dfe3ee" },
] as const;

/** Pie a nivel de calle: la cuadra con sus locales, los carros y el nombre pintado en el asfalto. */
function Street() {
  return (
    <div className="block-row">
      <nav aria-label="Pie de página" className="shops">
        {SHOPS.map((s, i) => (
          <a key={s.href} href={s.href} className="shop" style={{ "--h": `${s.h}px` } as CSSProperties}>
            <span className="shop-win" aria-hidden style={{ gridTemplateColumns: `repeat(${s.w}, 1fr)` }}>
              {Array.from({ length: s.w * 8 }, (_, k) => <i key={k} className={LIT[(k * 3 + i * 5) % LIT.length] ? "on" : undefined} />)}
            </span>
            <span className="shop-sign">{s.label}</span>
            <span className={s.awning ? "shop-front has-awning" : "shop-front"} aria-hidden><i /><b /></span>
          </a>
        ))}
      </nav>
      <div className="road" aria-hidden>
        {CARS.map((c, i) => (
          <svg key={i} viewBox="0 0 92 40" className={`side-car ${c.kind}`} style={{ "--d": `${c.d}s`, "--w": `${c.w}s`, color: c.color } as CSSProperties}>
            {c.kind === "bus"
              ? <><path d="M4 2H84L90 8V32H4Z" fill="currentColor" /><path d="M10 8H24V18H10ZM29 8H43V18H29ZM48 8H62V18H48ZM67 8H86V20H67Z" fill="#282b4a" /></>
              : <><path d="M4 18H18L28 5H58L70 18H84L88 22V32H4Z" fill="currentColor" /><path d="M31 9H42V18H24ZM46 9H56L64 18H46Z" fill="#282b4a" /></>}
            <path d="M84 23H90V28H84Z" fill="#fff3c9" /><path d="M2 23H7V28H2Z" fill="#d4573f" />
            <path d="M14 26H30V38H14ZM62 26H78V38H62Z" fill="#101223" /><path d="M19 30H25V35H19ZM67 30H73V35H67Z" fill="#b7b5ad" />
          </svg>
        ))}
      </div>
    </div>
  );
}

export function SiteFooter({ invite = true }: { invite?: boolean }) {
  return (
    <footer data-theme="night" id="contacto" className="sky overflow-clip bg-bg text-fg [--manabit-bit:var(--accent)]">
      {invite && (
        <section className="scene px-section-x pb-[270px] pt-[clamp(72px,9vw,130px)] min-[640px]:pb-[380px] min-[900px]:min-h-[720px] min-[900px]:pb-[190px]">
          <City scene="close" live />
          <div className="scene-in">
            <h2 className="mx-auto max-w-[12em] text-[clamp(2.375rem,5.4vw,5.25rem)] font-extrabold leading-[0.98] tracking-[-0.04em]">
              Muéstrame las últimas cinco personas que te escribieron
            </h2>
            <p className="mx-auto mt-6 max-w-[32em] text-balance text-xl leading-normal text-soft">
              Con eso te digo si te falta que te encuentren o que les respondas a tiempo. Si no te sirvo, también te lo digo.
            </p>
            <Button href={WA_GENERAL} size="lg" place="cierre" className="cta mt-8">Escribir al {site.whatsappDisplay}</Button>
          </div>
        </section>
      )}
      <Street />
      <div className="asphalt">
        <div className="flex flex-wrap items-start justify-between gap-x-12 gap-y-6">
          <div>
            <a href="/" aria-label="Manabit, inicio"><ManabitLogo className="h-9 w-auto" /></a>
            <p className="mt-3 max-w-[24em] text-[#dedbd0]">{site.name}. Webs para negocios de Portoviejo, Manta y todo Manabí.</p>
          </div>
          <ul className="flex flex-wrap gap-x-7">
            {[[WA_GENERAL, `WhatsApp ${site.whatsappDisplay}`], [`mailto:${site.email}`, "Correo"], [site.social.facebook, "Facebook"], [PRIVACY_PATH, "Privacidad"]].map(([href, label]) => (
              <li key={href}><a href={href} data-place="pie" className="inline-flex min-h-11 items-center font-semibold underline-offset-4 hover:underline">{label}</a></li>
            ))}
          </ul>
        </div>
        <ManabitLogo variant="wordmark" title="" aria-hidden className="painted" />
      </div>
      <FloatingCta />
    </footer>
  );
}

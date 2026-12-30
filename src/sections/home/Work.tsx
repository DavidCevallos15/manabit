import { H2, Section } from "@/components/ui/Section";
import { GALLERY_PATH } from "@/lib/site";

const DEMO = "https://manabit-propuestas.pages.dev/demos";
const DEMOS = [
  { name: "Dintel", about: "Demo para remodelación", image: "dintel", href: `${DEMO}/dintel/` },
  { name: "Navaja Norte", about: "Demo para barbería", image: "navaja", href: `${DEMO}/navaja-norte/` },
  { name: "Contrapared", about: "Demo para canchas, con reservas", image: "contrapared", href: `${DEMO}/contrapared/` },
] as const;
const external = { target: "_blank", rel: "noopener noreferrer" } as const;

export function Work() {
  return (
    <Section tone="paper" id="trabajos">
      <H2>Trabajos que puedes abrir y tocar</H2>
      <div className="mt-11 flex flex-wrap gap-7">
        <a href="https://www.restorechiropracticcare.com/" {...external} className="group flex min-w-0 flex-[2_1_560px] flex-col gap-3.5">
          <div className="cut"><img src="/media/work/restore.webp" alt="Portada de la web de Restore Chiropractic" width={1200} height={675} loading="lazy" className="expand aspect-video w-full object-cover" /></div>
          <span><b className="text-[1.3125rem] underline-offset-4 group-hover:underline">Restore Chiropractic</b><br />Cliente en Charlotte, Estados Unidos. Web en dos idiomas con acceso a sus citas.</span>
        </a>
        <div className="grid min-w-0 flex-[1_1_320px] content-start gap-5">
          {DEMOS.map((d) => (
            <a key={d.name} href={d.href} {...external} className="group grid grid-cols-[clamp(110px,34%,148px)_minmax(0,1fr)] items-center gap-4">
              <img src={`/media/work/${d.image}.webp`} alt="" width={296} height={208} loading="lazy" className="cut-sm h-[104px] w-full bg-white object-cover" />
              <span><b className="text-lg underline-offset-4 group-hover:underline">{d.name}</b><br />{d.about}</span>
            </a>
          ))}
          <p className="text-[15px] text-muted">Las demos son marcas inventadas para mostrar cómo funcionaría la tuya.</p>
          <a href={GALLERY_PATH} className="inline-flex min-h-11 items-center font-bold underline underline-offset-[5px]">Ver toda la galería</a>
        </div>
      </div>
    </Section>
  );
}

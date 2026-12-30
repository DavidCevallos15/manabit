import { Page } from "@/components/layout/Page";
import { Section } from "@/components/ui/Section";
import { pageMeta } from "@/lib/seo";
import { PRIVACY_PATH, site, waLink } from "@/lib/site";

export const metadata = pageMeta(PRIVACY_PATH, "Privacidad | Manabit", "Qué datos usa Manabit Sistemas, para qué, cuánto tiempo y cómo pedir que se borren.");
const WA_DELETE = waLink("Hola David, quiero que borres mis datos y no me vuelvas a escribir.");

const TEXT: readonly (readonly [string, string])[] = [
  ["Quién responde", `${site.founder}, Portoviejo, Ecuador. Correo: ${site.email}. WhatsApp: ${site.whatsappDisplay}.`],
  ["Los ejemplos de esta web", "Los formularios de prueba arman un texto en tu pantalla. No se envían ni se guardan. Los botones de WhatsApp abren la aplicación con el mensaje escrito y tú decides si lo mandas."],
  ["Las visitas", "Cuento qué páginas se abren y qué botón de WhatsApp se toca, con el servicio PostHog, en Estados Unidos. Uso un número al azar que dura mientras la pestaña está abierta. No uso cookies ni grabo la pantalla. PostHog recibe también tu dirección IP y el tipo de navegador, como cualquier sitio web. Si tu navegador pide no ser rastreado, no cuento nada."],
  ["La hora y el clima de la portada", "La ciudad de la portada cambia con la hora y el clima del sector que elijas. No pido tu ubicación. El sector se guarda solo en tu navegador, y el clima se consulta a MET Norway, el instituto meteorológico de Noruega, que recibe tu dirección IP como cualquier sitio web. Lo que respondas en «¿Dónde queda tu local?» no se envía ni se guarda: arma el mensaje de WhatsApp que tú decides mandar."],
  ["Las reseñas de las clases", "Si dejas una, guardo tu nombre, calificación y comentario en Google Firebase. Se publica después de que la apruebo."],
  ["Si te escribí primero", "Tomé el teléfono que tu negocio publica en Google, Facebook o Instagram para ofrecerte un servicio. Anoto de dónde salió y si respondiste. Si me dices que no, dejo de escribirte."],
  ["Si eres cliente", "Guardo tu nombre, teléfono, cotizaciones y pagos mientras trabajamos juntos y el tiempo que pida la ley tributaria. No vendo ni presto tus datos."],
  ["Dónde guardo todo", "La lista de negocios, las cotizaciones y los pagos están en una base de datos de Supabase, en Estados Unidos. Solo entro yo, con mi correo. La web se publica con Vercel, que recibe tu dirección IP al abrirla. Bajo copias de seguridad que guardo yo."],
  ["Si algo falla", "Si alguien accede a tus datos sin permiso y eso te pone en riesgo, te aviso a ti y a la Superintendencia de Protección de Datos Personales."],
  ["Tus derechos", "Puedes pedirme que te muestre, corrija o borre tus datos, o que deje de usarlos. También puedes reclamar ante la Superintendencia de Protección de Datos Personales del Ecuador."],
];

export default function PrivacyPage() {
  return (
    <Page tone="paper" invite={false}>
      <Section tone="paper" bare className="pb-section-y pt-[clamp(28px,4vw,56px)]">
        <h1 className="text-[clamp(2.5rem,5vw,4.5rem)] font-extrabold leading-none tracking-[-0.035em]">Qué hago con tus datos</h1>
        <p className="mt-5 text-muted">Vigente desde el 30 de diciembre de 2026.</p>
        <div className="mt-12 grid max-w-[46em] gap-8">
          {TEXT.map(([title, text]) => (
            <section key={title}><h2 className="text-2xl font-bold leading-tight">{title}</h2><p className="mt-2 text-lg">{text}</p></section>
          ))}
          <p className="text-lg"><a href={WA_DELETE} target="_blank" rel="noopener noreferrer" data-place="privacidad" className="font-bold underline underline-offset-4">Pedir que borre mis datos por WhatsApp</a></p>
        </div>
      </Section>
    </Page>
  );
}

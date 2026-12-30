# Manabit Sistemas

Web de Manabit Sistemas, la marca de [David Cevallos](https://davidcevallos.me) en Portoviejo. Vende solo lo que ya existe y tiene precio.

[Ver la web](https://manabitsistemas.vercel.app/) · [Precios](https://manabitsistemas.vercel.app/servicios) · [WhatsApp](https://wa.me/593979107716)

![Portada](docs/portada.png)

## Páginas

| Ruta | Para qué |
| --- | --- |
| `/` | Oferta principal con el mensaje de ejemplo que se edita, precios, rubros, trabajos, David y preguntas |
| `/servicios` | Los cuatro servicios con precio, detalle y botón de WhatsApp |
| `/paginas-web-aluminio-y-vidrio` | Talleres de aluminio y vidrio, con el configurador de medidas |
| `/paginas-web-consultorios-y-estetica` | Consultorios y estética, con el pedido de cita |
| `/clases` | Clases de IA y reseñas (`/clases#resenas` es el enlace que se comparte al terminar) |
| `/privacidad` | Qué datos se usan y cómo pedir que se borren |
| `/galeria`, `/anio-viejo` | Páginas independientes en `public/`, sin React |

## La ciudad

`src/lib/city.ts` dibuja un plano inventado con manzanas de esquinas cortadas, como el logo, y deja libre la zona del texto. También reparte los carros: van entre fila y fila de edificios, por eso pasan por detrás de los altos. Los encuadres y colores están en `src/lib/city-scenes.ts`; al compilar, `/ciudad/[file]` los guarda como SVG.

- `CityLive` cambia la imagen quieta por el mismo SVG en línea. Se detiene fuera de pantalla y se aligera sola en equipos lentos.
- `src/lib/sky.ts` decide antes de pintar si es de día, de noche o con lluvia, y qué fiesta toca. Los sectores y las fechas se cambian ahí.
- El clima sale de MET Norway (CC BY 4.0, crédito en el diálogo del sector) y se guarda una hora en el navegador.
- Para revisar o grabar: `/?cielo=dia|noche|lluvia|noche-lluvia&fiesta=navidad|finde|carnaval|amor|fiesta|patria&carga=1`. Con `fiesta=0` se ve sin fiesta.

## Admin

`/admin` es una página estática (`public/admin/`, sin React) con sus datos en Supabase, proyecto «Manabit». Solo entra el correo que está en `private.owners`, con un enlace al correo; las reglas están en `supabase/migrations`. En Supabase, Authentication > URL Configuration debe tener `https://manabitsistemas.vercel.app/admin` como Site URL.

Aparte, `/anio-viejo` es una herramienta gratuita e independiente (`public/anio-viejo/index.html`, sin React): arma el prompt para crear un monigote de año viejo en Gemini. Sus redes se editan en la constante `REDES` del mismo archivo.

El menú, la sección Trabajos y el pie enlazan a `/galeria`. Agrega cada web en `public/galeria/catalogo.js` del repositorio `propuestas-manabit-enero` y publica la galería original. Manabit consulta su [catálogo público](https://manabit-propuestas.pages.dev/galeria/catalogo.json) al abrir la página, al volver a la pestaña y cada minuto mientras está visible. Las demos y sus portadas conservan sus direcciones originales. El modo Navidad se activa en diciembre y hasta el 6 de enero, y el interruptor recuerda la elección del visitante.

## Stack

Next.js 16 con exportación estática, React 19, TypeScript estricto y Tailwind CSS v4. Sin librerías de animación: el movimiento es CSS y se apaga con movimiento reducido. Las dos escenas fijadas (`Order` y `Work`) reciben el avance del scroll en la variable `--p` (`src/lib/useScene.ts`) y el resto lo calcula el CSS. Fuentes locales: Bricolage Grotesque y JetBrains Mono.

## Desarrollo

Requiere Node.js 20.9 o superior.

```bash
npm ci
npm run dev
npm run typecheck
npm run build                                        # genera out/
python -m http.server 4173 --directory out           # solo /, /galeria y /anio-viejo resuelven sin .html
```

## Dónde se cambia cada cosa

- `src/content/services.ts`: servicios, precios y mensajes de WhatsApp. Es la única fuente para la portada, `/servicios` y los datos estructurados.
- `src/content/demos.ts`: preguntas y opciones de los ejemplos interactivos.
- `src/content/faq.ts` y `classes.ts`: preguntas frecuentes y clases.
- `src/lib/site.ts`: teléfono, correo, redes y rutas.
- `public/media/work/`: por cada trabajo, un video corto (`.mp4`, 1024 px, menos de 800 KB) y su primer cuadro (`.webp`). La lista está en `src/sections/home/Work.tsx`; si cambia la cantidad, ajusta el `6` y el `5` de `--travel` (cuentan la tarjeta de la galería) en `globals.css`.
- `src/sections/home/Order.tsx`: mensajes de la escena que se ordena al bajar.
- `public/opengraph-image.png`: imagen al compartir (1200 × 630). Rehacerla si cambia el precio.

Los precios no se inventan: un servicio sin precio confirmado no se publica.

## Medición

`src/components/layout/Analytics.tsx` envía dos eventos a PostHog: `$pageview` y `whatsapp_click`, con `lugar` (el botón tocado). Sin cookies, con un identificador al azar por pestaña, y respeta "no rastrear". No envía nada en `localhost`. La clave incluida es pública y solo permite enviar eventos; `NEXT_PUBLIC_POSTHOG_KEY` la reemplaza y, vacía, apaga la medición.

## Reseñas de las clases

El formulario de `/clases#resenas` guarda cada reseña en la colección `reviews` de Firestore con `approved: false`. La página solo lista las que tienen `approved: true`.

- **Publicar una reseña:** consola de Firebase → Firestore → `reviews` → abre el documento → cambia `approved` a `true`.
- **Configuración:** define `NEXT_PUBLIC_FIREBASE_API_KEY` y `NEXT_PUBLIC_FIREBASE_PROJECT_ID` (ver `.env.example`) en Vercel y en `.env.local`. Son los valores de la configuración web de Firebase; no son secretos. Sin ellos, la sección ofrece enviar la reseña por WhatsApp en lugar del formulario.
- **Reglas:** `firestore.rules` permite crear reseñas válidas y pendientes, leer solo las aprobadas y nada más. Publícalas con `firebase deploy --only firestore:rules` o pégalas en la consola (Firestore → Reglas).
- **Código:** `src/lib/reviews.ts` (lectura, envío y validación) y `src/sections/classes/Reviews.tsx` (lista y formulario).

Para probar en local con el emulador: `firebase emulators:start --only firestore --project demo-manabit` y compila con `NEXT_PUBLIC_FIREBASE_API_KEY=demo NEXT_PUBLIC_FIREBASE_PROJECT_ID=demo-manabit NEXT_PUBLIC_FIRESTORE_EMULATOR=127.0.0.1:8080`.

## Publicación

Vercel publica `main`. Las cabeceras de seguridad están en `vercel.json` y, para Cloudflare Pages, en `public/_headers`.

El plan gratis de Vercel no admite uso comercial, así que el destino es Cloudflare Pages:

1. Compra el dominio y agrégalo a tu cuenta de Cloudflare.
2. Workers & Pages → crear proyecto de Pages → conecta este repositorio. Comando `npm run build`, salida `out`.
3. Variables: `NEXT_PUBLIC_SITE_URL=https://manabitsistemas.com` y las dos `NEXT_PUBLIC_FIREBASE_*` que ya están en Vercel.
4. Agrega el dominio en el proyecto y revisa `/sitemap.xml`: todas las direcciones deben usar el dominio nuevo.
5. En Vercel, redirige `manabitsistemas.vercel.app` al dominio nuevo para no perder los enlaces ya compartidos.

## Marca

| Color | Hex |
| --- | --- |
| Noche | `#1C1E35` |
| Medianoche | `#282B4A` |
| Vainilla | `#EEEBDA` |
| Coral | `#D4573F` |
| Coral claro | `#F08A74` |

Esquinas cortadas, nunca redondas. Texto a la izquierda y en primera persona.

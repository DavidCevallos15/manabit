/**
 * Escribe la política de seguridad (CSP) de cada página pública después de compilar.
 * Solo corren los scripts propios y los que van dentro del HTML con su huella exacta; el resto se bloquea.
 * El admin no pasa por aquí: su política va en vercel.json. `frame-ancestors` tampoco, porque no funciona en <meta>.
 */
import { createHash } from "node:crypto";
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const OUT = "out";
const files = (await readdir(OUT, { recursive: true })).filter((f) => f.endsWith(".html") && !f.startsWith("admin"));

for (const file of files) {
  const path = join(OUT, file);
  const html = await readFile(path, "utf8");
  const hashes = new Set();
  for (const [, attrs, code] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/\ssrc=/.test(attrs) || /application\/(ld\+)?json/.test(attrs)) continue;
    hashes.add(`'sha256-${createHash("sha256").update(code).digest("base64")}'`);
  }
  // El catálogo y las fotos de la galería vienen del sitio de propuestas; solo esa página lo necesita.
  const demos = file.startsWith("galeria") ? " https://manabit-propuestas.pages.dev" : "";
  const policy = [
    "default-src 'none'",
    `script-src 'self' ${[...hashes].join(" ")}`,
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' data: https://fonts.gstatic.com",
    `img-src 'self' data: blob:${demos}`,
    "media-src 'self'",
    "manifest-src 'self'",
    `connect-src 'self' https://us.i.posthog.com https://api.met.no https://firestore.googleapis.com${demos}`,
    "form-action 'self'",
    "base-uri 'self'",
    "object-src 'none'",
  ].join("; ");
  // Va antes que cualquier script: la política solo vale para lo que viene después.
  if (!/<head[^>]*>/.test(html)) throw new Error(`Sin <head>: ${file}`);
  await writeFile(path, html.replace(/<head[^>]*>/, (head) => `${head}<meta http-equiv="Content-Security-Policy" content="${policy}">`));
}
console.log(`CSP escrita en ${files.length} páginas.`);

/** Pone el dominio definitivo en las páginas estáticas que no pasan por Next (/galeria y /anio-viejo). */
import { readFile, writeFile } from "node:fs/promises";

const DEFAULT_URL = "https://manabitsistemas.vercel.app";
const url = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");

if (url && url !== DEFAULT_URL) {
  for (const file of ["out/galeria/index.html", "out/anio-viejo/index.html"]) {
    const html = await readFile(file, "utf8");
    await writeFile(file, html.replaceAll(DEFAULT_URL, url));
  }
}

import { CITY_FILES, citySvg } from "@/lib/city-scenes";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => CITY_FILES.map((file) => ({ file }));

/** Los fondos se dibujan al compilar y quedan como SVG estáticos: no pesan en el HTML. */
export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  return new Response(citySvg(file), { headers: { "Content-Type": "image/svg+xml" } });
}

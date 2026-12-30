import type { MetadataRoute } from "next";
import { absolute } from "@/lib/seo";
import { CLASSES_PATH, CLINIC_PATH, GALLERY_PATH, PRIVACY_PATH, SERVICES_PATH, WORKSHOP_PATH } from "@/lib/site";

export const dynamic = "force-static";
const PATHS = ["/", SERVICES_PATH, WORKSHOP_PATH, CLINIC_PATH, CLASSES_PATH, GALLERY_PATH, "/anio-viejo", PRIVACY_PATH];
export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({ url: absolute(path) }));
}

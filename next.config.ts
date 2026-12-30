import type { NextConfig } from "next";

/** Export estático: se despliega igual en Vercel o Azure Static Web Apps. */
const nextConfig: NextConfig = {
  // En producción el hosting estático resuelve los índices de directorio.
  ...(process.env.NODE_ENV === "development"
    ? { rewrites: async () => [{ source: "/galeria", destination: "/galeria/index.html" }, { source: "/admin", destination: "/admin/index.html" }] }
    : { output: "export" }),
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;

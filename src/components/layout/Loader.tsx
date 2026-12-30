import { EMBLEM_BASE, EMBLEM_BIT } from "@/components/brand/manabit-paths";

/** Pantalla de carga con el loader del kit de marca. La abre y la cierra `boot` (src/lib/sky.ts). */
export function Loader() {
  return (
    <div className="loader" role="status" aria-label="Cargando">
      <div className="loader-in">
        <div className="loader-ball" aria-hidden />
        <div className="relative">
          <img src="/galeria/santa-hat.svg" alt="" width={74} height={56} className="only-xmas loader-hat" />
          <svg viewBox="0 0 48 48" width="112" height="112" aria-hidden>
            <path fillRule="evenodd" d={EMBLEM_BASE} fill="currentColor" opacity={0.15} />
            <path className="mnb-body" fillRule="evenodd" d={EMBLEM_BASE} fill="currentColor" />
            <path className="mnb-bit" d={EMBLEM_BIT} fill="#f08a74" />
          </svg>
        </div>
        <div className="loader-road" aria-hidden><i /></div>
      </div>
    </div>
  );
}

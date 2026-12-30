import type { CSSProperties } from "react";

const BULBS = Array.from({ length: 34 }, (_, i) => i);
/** Guirnalda con comba: foquitos en Navidad y fin de año, banderines en las demás fiestas. */
function Garland() {
  const drop = (i: number) => 10 + 16 * Math.sin(Math.PI * ((i % 6.8) / 6.8));
  return (
    <div className="garland">
      {BULBS.map((i) => <i key={i} style={{ left: `${(i + 0.5) * (100 / BULBS.length)}%`, top: `${drop(i).toFixed(1)}px`, "--n": i % 4, "--w": `${(i % 7) * -0.35}s` } as CSSProperties} />)}
    </div>
  );
}

const BURSTS = [[16, 24, 0], [82, 20, 0.9], [66, 12, 1.9], [30, 10, 2.6], [90, 46, 3.3]] as const;
function Fireworks() {
  return (
    <div className="fireworks">
      {BURSTS.map(([x, y, w], i) => (
        <span key={i} style={{ left: `${x}%`, top: `${y}%`, "--w": `${w}s`, "--n": i % 4 } as CSSProperties}>
          {Array.from({ length: 12 }, (_, k) => <i key={k} style={{ "--a": `${k * 30}deg` } as CSSProperties} />)}
        </span>
      ))}
    </div>
  );
}

/** Lluvia, nieve, papelitos y luces. Qué se ve lo decide <html data-rain data-season> en el CSS. */
export function Festive() {
  return (
    <>
      <div className="fall fall-far" /><div className="fall fall-mid" /><div className="fall fall-near" />
      <div className="rain rain-far" /><div className="rain rain-near" />
      <Fireworks />
      <Garland />
    </>
  );
}

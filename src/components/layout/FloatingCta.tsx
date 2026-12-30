"use client";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { WA_GENERAL } from "@/lib/site";

/** Botón que acompaña la lectura: aparece al dejar la portada y se retira al llegar al pie. */
export function FloatingCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const footer = document.getElementById("contacto");
    let frame = 0;
    const update = () => {
      frame = 0;
      const nearFooter = footer ? footer.getBoundingClientRect().top < window.innerHeight : false;
      setShow(window.scrollY > window.innerHeight * 0.9 && !nearFooter);
    };
    const request = () => { frame ||= requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", request, { passive: true });
    return () => { window.removeEventListener("scroll", request); cancelAnimationFrame(frame); };
  }, []);
  return (
    <div className="floating" data-theme="night" data-show={show}>
      <Button href={WA_GENERAL} place="flotante" className="!bg-accent !text-bg">Escríbeme por WhatsApp</Button>
    </div>
  );
}

/* Luz y movimiento progresivos, exclusivos del modo Navidad. */
(() => {
  "use strict";
  const root = document.documentElement, hero = document.querySelector('.portada'), pause = hero?.querySelector('.navidad-pausa');
  if (!hero || !pause) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)'), fine = matchMedia('(hover: hover) and (pointer: fine)');
  let frame=0, point=null, manual=false, visible=true;
  const active=()=>root.dataset.tema==='navidad';
  const enabled=()=>active()&&!manual&&!reduced.matches&&visible&&!document.hidden&&fine.matches;
  const reset=()=>{hero.style.setProperty('--esfera-x','0px');hero.style.setProperty('--esfera-y','0px');hero.style.setProperty('--esfera-rot','0deg');hero.style.setProperty('--luz-x','48%');hero.style.setProperty('--luz-y','28%');hero.style.setProperty('--luz-opacidad','.25')};
  const paint=()=>{
    frame=0;if(!enabled()||!point)return;
    const r=hero.getBoundingClientRect(),x=Math.max(0,Math.min(1,(point.clientX-r.left)/r.width)),y=Math.max(0,Math.min(1,(point.clientY-r.top)/r.height));
    hero.style.setProperty('--esfera-x',((x-.5)*40)+'px');hero.style.setProperty('--esfera-y',((y-.5)*20)+'px');hero.style.setProperty('--esfera-rot',((x-.5)*6)+'deg');
    hero.style.setProperty('--luz-x',(20+x*60)+'%');hero.style.setProperty('--luz-y',(12+y*60)+'%');hero.style.setProperty('--luz-opacidad','.72');
  };
  const sync=()=>{pause.hidden=!active()||reduced.matches;hero.toggleAttribute('data-esfera-pausa',manual||reduced.matches||document.hidden||!active());pause.setAttribute('aria-pressed',String(manual));pause.querySelector('.navidad-pausa-texto').textContent=manual?'Reanudar esfera':'Pausar esfera';pause.querySelector('.navidad-pausa-icono').textContent=manual?'▶':'Ⅱ';if(!enabled())reset()};
  hero.addEventListener('pointermove',e=>{if(!enabled())return;point=e;if(!frame)frame=requestAnimationFrame(paint)});
  hero.addEventListener('pointerleave',()=>{point=null;cancelAnimationFrame(frame);frame=0;reset()});
  pause.addEventListener('click',()=>{manual=!manual;sync()});
  new MutationObserver(sync).observe(root,{attributes:true,attributeFilter:['data-tema']});
  reduced.addEventListener('change',sync);fine.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);
  if('IntersectionObserver' in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;hero.toggleAttribute('data-esfera-fuera',!visible);if(!visible)reset()}).observe(hero);
  sync();
})();

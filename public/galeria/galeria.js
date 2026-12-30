/* Galería Manabit: filtros, tarjetas y modo Navidad */
(function () {
  'use strict';
  let C;
  let webs = [];
  let nuevas = [];
  let esNueva = new Set();
  const raiz = document.documentElement;
  raiz.classList.add('js');
  const $ = (s, el = document) => el.querySelector(s);
  const reducir = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ── Iconos por rubro (trazos 24×24) ── */
  const ICONOS = {
    salud: '<path d="M12 20.5s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.9c0 5.6-7.5 10-7.5 10Z"/><path d="M9 12h6M12 9v6"/>',
    belleza: '<path d="M12 3c.6 3.8 2.2 5.4 6 6-3.8.6-5.4 2.2-6 6-.6-3.8-2.2-5.4-6-6 3.8-.6 5.4-2.2 6-6Z"/><path d="M18.5 15.5c.3 1.6 1 2.3 2.5 2.5-1.5.2-2.2.9-2.5 2.5-.2-1.6-.9-2.3-2.5-2.5 1.6-.2 2.3-.9 2.5-2.5Z"/>',
    fitness: '<path d="M6.5 7v10M17.5 7v10M3.5 9.5v5M20.5 9.5v5M6.5 12h11"/>',
    gastronomia: '<path d="M5 10h11v3.5A5.5 5.5 0 0 1 10.5 19h0A5.5 5.5 0 0 1 5 13.5Z"/><path d="M16 11h1.5a2.5 2.5 0 0 1 0 5H16M8 3.5c-.8 1.2.8 2.3 0 3.5M11.5 3.5c-.8 1.2.8 2.3 0 3.5"/>',
    hoteleria: '<path d="M3 18V7M3 14h18v4M21 14v-2.5A2.5 2.5 0 0 0 18.5 9H11v5"/><circle cx="7" cy="11" r="1.8"/>',
    hogar: '<path d="M4 11.5 12 5l8 6.5V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1Z"/><path d="M9.5 20v-5h5v5"/>',
    mascotas: '<circle cx="7" cy="10" r="1.7"/><circle cx="10.5" cy="6.5" r="1.7"/><circle cx="14.5" cy="6.5" r="1.7"/><circle cx="18" cy="10" r="1.7"/><path d="M12.5 11.5c2.8 0 5 3.4 5 5.4 0 1.6-1.3 2.4-2.6 2.1-1-.2-1.6-.7-2.4-.7s-1.4.5-2.4.7c-1.3.3-2.6-.5-2.6-2.1 0-2 2.2-5.4 5-5.4Z"/>',
    servicios: '<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><path d="M13 16.5h7M16.5 13v7"/>',
    comercio: '<path d="M5 8h14l-1.2 11.1a1 1 0 0 1-1 .9H7.2a1 1 0 0 1-1-.9Z"/><path d="M9 10V7a3 3 0 0 1 6 0v3"/>',
    cultura: '<path d="M4 4h16v6.5A8 8 0 0 1 12 18.5 8 8 0 0 1 4 10.5Z"/><path d="M8.5 9h.01M15.5 9h.01M9 13.5c1.8 1.4 4.2 1.4 6 0"/>',
    movilidad: '<circle cx="6.5" cy="16.5" r="3"/><circle cx="17.5" cy="16.5" r="3"/><path d="M6.5 16.5 10 9h5l2.5 7.5M10 9H8M15 9l1-3h2.5"/>',
    deportes: '<circle cx="12" cy="12" r="8.5"/><path d="m12 7.5 3.6 2.6-1.4 4.2H9.8l-1.4-4.2Z"/><path d="M12 3.5v4M15.6 10.1l4.3-1.3M14.2 14.3l2.6 3.6M9.8 14.3l-2.6 3.6M8.4 10.1 4.1 8.8"/>',
    eventos: '<path d="M7 21h10M12 21v-6.5M5.5 3.5h13L17 9a5 5 0 0 1-10 0Z"/><path d="M7.5 6.5h9"/>',
    ferreteria: '<path d="M14.5 6.5a4 4 0 0 0-5.3 5.2L4 17l3 3 5.3-5.2a4 4 0 0 0 5.2-5.3l-2.4 2.4-2.6-.6-.6-2.6Z"/>',
    surf: '<path d="M3 15c2 0 2-1.5 4.5-1.5S9.5 15 12 15s2.5-1.5 4.5-1.5S19 15 21 15M3 19c2 0 2-1.5 4.5-1.5S9.5 19 12 19s2.5-1.5 4.5-1.5S19 19 21 19"/><path d="M14 4c-3 2-5 5-5.5 8M14 4c1 3 .5 6-1.5 8"/>',
    autos: '<path d="M4 15.5V12l2-5h12l2 5v3.5a1 1 0 0 1-1 1h-1.5M6.5 16.5H5a1 1 0 0 1-1-1M4 12h16M9.5 16.5h5"/><circle cx="8" cy="16.5" r="1.8"/><circle cx="16" cy="16.5" r="1.8"/>',
  };
  const svg = (cuerpo, clase) => `<svg class="${clase}" viewBox="0 0 24 24" aria-hidden="true">${cuerpo}</svg>`;
  const FLECHA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>';
  const COPIAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>';
  const LAZO = '<svg viewBox="0 0 64 44"><path d="M32 22C24 8 6 2 5 12s16 13 27 10Z" fill="#d8323a"/><path d="M32 22C40 8 58 2 59 12s-16 13-27 10Z" fill="#c42634"/><path d="M30 24 20 42l6-2 4 4 2-20Z" fill="#b01f2e"/><path d="M34 24l10 18-6-2-4 4-2-20Z" fill="#9c1a29"/><path d="M12 11c4-2 11 3 16 9M52 11c-4-2-11 3-16 9" stroke="#ff8a8a" stroke-width="1.6" fill="none" opacity=".7"/><rect x="27" y="17" width="10" height="10" rx="3" fill="#f2c05a"/></svg>';
  const LISTO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';

  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const sinAcentos = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const origenDemos = 'https://manabit-propuestas.pages.dev/';
  function urlDemo(ruta) {
    const url = new URL(ruta, origenDemos);
    if (!['https:', 'http:'].includes(url.protocol)) throw new Error('Enlace de catálogo inválido');
    return url.href;
  }
  const host = (u) => { const url = new URL(u); return url.host + url.pathname.replace(/\/$/, ''); };
  const ciudadGrupo = (w) => (w.ciudad === 'Portoviejo' || w.ciudad === 'Manta' ? w.ciudad : 'otras');

  function prepararWeb(w, i, catalogo) {
    const foto = w.imagen || (w.enlaces[0].url.startsWith('/demos/') ? `/assets/${w.id}/og.jpg` : '');
    return {
      ...w,
      mono: w.mono ?? '',
      n: i + 1,
      busca: sinAcentos([w.nombre, w.detalle, catalogo.rubros[w.rubro], w.ciudad || '', catalogo.tipos[w.tipo].nombre].join(' ')),
      colores: w.colores.map((color) => /^#[\da-f]{3,8}$/i.test(color) ? color : 'transparent'),
      enlaces: w.enlaces.map((enlace) => ({ ...enlace, url: urlDemo(enlace.url) })),
      imagen: foto ? urlDemo(foto) : '',
    };
  }

  /* ── Fechas de alta en Ecuador ── */
  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const hoy = new Date(Date.now() - 5 * 36e5).toISOString().slice(0, 10); // día en Ecuador
  function salio(alta) {
    const dia = alta.slice(0, 10), dias = Math.round((Date.parse(hoy) - Date.parse(dia)) / 864e5);
    if (dias <= 0) return 'Salió hoy';
    if (dias === 1) return 'Salió ayer';
    if (dias < 7) return `Salió hace ${dias} días`;
    return `Salió el ${+dia.slice(8)} de ${MESES[+dia.slice(5, 7) - 1]}`;
  }

  /* ── Estado de filtros (se refleja en la URL) ── */
  const q = new URLSearchParams(location.search);
  const filtro = { tipo: q.get('tipo') || 'todas', ciudad: q.get('ciudad') || 'todas', rubro: q.get('rubro') || 'todos', estado: q.get('estado') || 'todos', texto: q.get('q') || '' };
  function guardarURL() {
    const p = new URLSearchParams(location.search);
    const set = (k, v, def) => (v && v !== def ? p.set(k, v) : p.delete(k));
    set('tipo', filtro.tipo, 'todas'); set('ciudad', filtro.ciudad, 'todas'); set('rubro', filtro.rubro, 'todos'); set('estado', filtro.estado, 'todos'); set('q', filtro.texto.trim(), '');
    const s = p.toString();
    history.replaceState(null, '', location.pathname + (s ? '?' + s : '') + location.hash);
  }

  const pasa = (w, excepto) =>
    (excepto === 'tipo' || filtro.tipo === 'todas' || (filtro.tipo === 'nuevo' ? esNueva.has(w.id) : w.tipo === filtro.tipo)) &&
    (excepto === 'ciudad' || filtro.ciudad === 'todas' || ciudadGrupo(w) === filtro.ciudad) &&
    (excepto === 'rubro' || filtro.rubro === 'todos' || w.rubro === filtro.rubro) &&
    (excepto === 'estado' || filtro.estado === 'todos' || w.estado === filtro.estado) &&
    (!filtro.texto.trim() || sinAcentos(filtro.texto).split(/\s+/).every((t) => w.busca.includes(t)));

  /* ── Controles ── */
  function botones(cont, clave, opciones, clase) {
    cont.innerHTML = opciones.map(([v, t]) => `<button type="button" class="${clase}" data-${clave}="${esc(v)}" aria-pressed="${filtro[clave] === v}">${esc(t)} <small></small></button>`).join('');
    cont.onclick = (e) => {
      const b = e.target.closest('button'); if (!b) return;
      filtro[clave] = b.dataset[clave]; pintar(true);
    };
  }
  botones($('#f-ciudad'), 'ciudad', [['todas', 'Todas las ciudades'], ['Portoviejo', 'Portoviejo'], ['Manta', 'Manta'], ['otras', 'Otras o sin ciudad']], 'chip');
  const selEstado = $('#f-estado');
  function pintarControles() {
    botones($('#f-tipo'), 'tipo', [['todas', 'Todas'], ['nuevo', C.nuevo.corto], ...Object.entries(C.tipos).map(([id, tipo]) => [id, tipo.corto])], 'pestana');
    const rubrosUsados = Object.entries(C.rubros).filter(([id]) => webs.some((w) => w.rubro === id));
    botones($('#f-rubro'), 'rubro', [['todos', 'Todos los rubros'], ...rubrosUsados], 'chip');
    selEstado.innerHTML = [['todos', 'Todos'], ...Object.entries(C.estados)].map(([v, t]) => `<option value="${esc(v)}">${esc(t)}</option>`).join('');
    selEstado.value = filtro.estado;
  }
  selEstado.addEventListener('change', () => { filtro.estado = selEstado.value; pintar(true); });
  const inTexto = $('#f-texto');
  inTexto.value = filtro.texto;
  inTexto.addEventListener('input', () => { filtro.texto = inTexto.value; pintar(true); });
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); inTexto.focus(); }
    if (e.key === 'Escape' && document.activeElement === inTexto && inTexto.value) { inTexto.value = ''; filtro.texto = ''; pintar(true); }
  });
  function limpiarFiltros() {
    Object.assign(filtro, { tipo: 'todas', ciudad: 'todas', rubro: 'todos', estado: 'todos', texto: '' });
    inTexto.value = ''; selEstado.value = 'todos'; pintar(true);
  }
  $('#limpiar').addEventListener('click', limpiarFiltros);
  $('.atajos').addEventListener('click', (e) => {
    const enlace = e.target.closest('a');
    if (enlace && !document.getElementById(enlace.hash.slice(1))) limpiarFiltros();
  });

  /* ── Tarjeta ── */
  function tarjeta(w) {
    const [c1, c2, c3] = w.colores;
    const principal = w.enlaces[0];
    const otras = w.enlaces.slice(1);
    const lugar = [C.rubros[w.rubro], w.ciudad].filter(Boolean).join(' · ');
    return `<article class="tarjeta t-${esc(w.tipo)}" style="--c1:${c1};--c2:${c2};--c3:${c3};--bx:${Math.min(w.mono.length, 3) * 0.62 + 0.4}em" data-id="${esc(w.id)}">
      <a class="cartel" href="${esc(principal.url)}" target="_blank" rel="noopener" aria-label="Abrir ${esc(w.nombre)} (${esc(principal.etiqueta)}) en una pestaña nueva">
        <span class="cartel-num" aria-hidden="true">${String(w.n).padStart(2, '0')} / ${esc(C.tipos[w.tipo].corto)}</span>
        ${svg(ICONOS[w.rubro] || ICONOS.servicios, 'cartel-icono')}
        <span class="cartel-mono" aria-hidden="true">${esc(w.mono)}</span>
        <span class="cartel-bit" aria-hidden="true"></span>
        <span class="cartel-abrir" aria-hidden="true">Abrir ${FLECHA}</span>
        <span class="cartel-lazo" aria-hidden="true">${LAZO}</span>
      </a>
      <div class="cuerpo">
        <div class="meta"><span class="estado e-${esc(w.estado)}">${esc(C.estados[w.estado])}</span><span>${esc(lugar)}</span></div>
        <h3>${esc(w.nombre)}</h3>
        <p class="detalle">${esc(w.detalle)}</p>
        <p class="nota">${esc(w.nota)}</p>
        <span class="host">${esc(host(principal.url))}</span>
        <div class="acciones">
          <a class="boton" href="${esc(principal.url)}" target="_blank" rel="noopener">Ver web ${FLECHA}<span class="sr"> de ${esc(w.nombre)}, pestaña nueva</span></a>
          <button type="button" class="boton-icono" data-copiar="${esc(principal.url)}" aria-label="Copiar enlace de ${esc(w.nombre)}" title="Copiar enlace">${COPIAR}</button>
        </div>
        ${otras.length ? `<p class="versiones"><span>Otras versiones:</span>${otras.map((o) => `<a href="${esc(o.url)}" target="_blank" rel="noopener">${esc(o.etiqueta)}<span class="sr"> de ${esc(w.nombre)}</span></a>`).join('')}</p>` : ''}
      </div>
    </article>`;
  }

  /* ── Tarjeta de estreno: con foto real; la primera va a lo ancho ── */
  function estreno(w, i) {
    const [c1, c2, c3] = w.colores, principal = w.enlaces[0], img = w.imagen;
    return `<article class="estreno${i ? '' : ' estreno-1'}" style="--c1:${c1};--c2:${c2};--c3:${c3}">
      <a class="estreno-foto" href="${esc(principal.url)}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"><span>${esc(w.mono)}</span>${img ? `<img src="${esc(img)}" alt="" width="1200" height="630" ${i ? 'loading="lazy" decoding="async"' : 'fetchpriority="high"'}>` : ''}</a>
      <div class="estreno-texto"><time datetime="${esc(w.alta)}">${esc(salio(w.alta))}</time>
        <h3><a href="${esc(principal.url)}" target="_blank" rel="noopener">${esc(w.nombre)}<span class="sr">, abrir en una pestaña nueva</span></a></h3>
        <p class="detalle">${esc(w.detalle)}</p>${i ? '' : `<p class="nota">${esc(w.nota)}</p><span class="boton" aria-hidden="true">Abrir ${esc(w.nombre)} ${FLECHA}</span>`}
      </div>
    </article>`;
  }

  /* ── Pintar resultados ── */
  const resultados = $('#resultados');
  function pintar(cambio) {
    if (cambio) guardarURL();
    if (!C) return;
    // contadores de cada control, según los demás filtros
    const contar = (clave, valor, fn) => webs.filter((w) => pasa(w, clave) && fn(w, valor)).length;
    document.querySelectorAll('[data-tipo]').forEach((b) => { const v = b.dataset.tipo; b.setAttribute('aria-pressed', filtro.tipo === v); b.querySelector('small').textContent = contar('tipo', v, (w, x) => x === 'todas' || (x === 'nuevo' ? esNueva.has(w.id) : w.tipo === x)); });
    document.querySelectorAll('[data-ciudad]').forEach((b) => { const v = b.dataset.ciudad; b.setAttribute('aria-pressed', filtro.ciudad === v); b.querySelector('small').textContent = contar('ciudad', v, (w, x) => x === 'todas' || ciudadGrupo(w) === x); });
    document.querySelectorAll('[data-rubro]').forEach((b) => { const v = b.dataset.rubro; b.setAttribute('aria-pressed', filtro.rubro === v); b.querySelector('small').textContent = contar('rubro', v, (w, x) => x === 'todos' || w.rubro === x); });

    const lista = webs.filter((w) => pasa(w));
    const activos = ['tipo', 'ciudad', 'rubro', 'estado'].some((k) => !['todas', 'todos'].includes(filtro[k])) || filtro.texto.trim();
    // Lo nuevo encabeza la galería completa o se ve sola en su pestaña; con otros filtros no se repite
    const soloNuevo = filtro.tipo === 'nuevo', delDia = soloNuevo ? nuevas.filter((w) => pasa(w)) : activos ? [] : nuevas;
    const bloqueNuevo = delDia.length ? `<section class="grupo grupo-nuevo" id="tipo-nuevo" aria-labelledby="h-nuevo">
        <div class="grupo-cabeza"><div><h2 id="h-nuevo">${esc(C.nuevo.nombre)}</h2><p>${esc(C.nuevo.bajada)}</p></div><span class="grupo-n" aria-hidden="true">${String(delDia.length).padStart(2, '0')}</span></div>
        <div class="estrenos">${delDia.map(estreno).join('')}</div>
      </section>` : '';
    const tipos = soloNuevo ? [] : Object.keys(C.tipos).filter((t) => lista.some((w) => w.tipo === t));
    resultados.innerHTML = bloqueNuevo + tipos.map((t) => {
      const grupo = lista.filter((w) => w.tipo === t);
      const info = C.tipos[t];
      return `<section class="grupo" id="tipo-${esc(t)}" aria-labelledby="h-${esc(t)}">
        <div class="grupo-cabeza"><div><h2 id="h-${esc(t)}">${esc(info.nombre)}</h2><p>${esc(info.bajada)}</p></div><span class="grupo-n" aria-hidden="true">${String(grupo.length).padStart(2, '0')}</span></div>
        <div class="rejilla">${grupo.map(tarjeta).join('')}</div>
      </section>`;
    }).join('');
    $('#vacio').hidden = lista.length > 0;
    $('#resumen').textContent = activos ? `${lista.length} de ${webs.length} webs con estos filtros.` : `${webs.length} webs en ${tipos.length} grupos. Toca una tarjeta para abrirla en una pestaña nueva.`;
  }

  /* ── Copiar enlace ── */
  const aviso = $('#aviso');
  let tAviso;
  function avisar(t) { aviso.textContent = t; aviso.classList.add('ver'); clearTimeout(tAviso); tAviso = setTimeout(() => aviso.classList.remove('ver'), 2200); }
  // Una foto que no carga se quita y queda el monograma.
  resultados.addEventListener('error', (e) => { if (e.target.matches?.('.estreno-foto img')) e.target.remove(); }, true);
  resultados.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-copiar]'); if (!b) return;
    const url = b.dataset.copiar;
    try { await navigator.clipboard.writeText(url); }
    catch (err) { const t = document.createElement('textarea'); t.value = url; t.style.position = 'fixed'; t.style.opacity = '0'; document.body.append(t); t.select(); document.execCommand('copy'); t.remove(); }
    b.innerHTML = LISTO; b.classList.add('copiado'); avisar('Enlace copiado');
    setTimeout(() => { b.innerHTML = COPIAR; b.classList.remove('copiado'); }, 1800);
  });

  /* ── Portada: cifras, cinta y bits ── */
  document.querySelectorAll('h1 .linea').forEach((l, i) => l.style.setProperty('--i', i));
  const cinta = $('#cinta');
  const ritmoCinta = () => cinta.style.setProperty('--cinta-t', Math.round(cinta.scrollWidth / 2 / (window.innerWidth < 700 ? 34 : 48)) + 's');
  document.fonts?.ready.then(ritmoCinta);
  function pintarPortada(animar) {
    const cuenta = (t) => webs.filter((w) => w.tipo === t).length;
    const cifras = [
      [webs.length, 'webs en total'],
      [cuenta('propuesta'), 'propuestas'],
      [cuenta('plantilla') + cuenta('menu'), 'plantillas y menús'],
      [webs.filter((w) => w.estado === 'publicada' || w.estado === 'en-produccion').length, 'publicadas'],
    ];
    $('#cifras').innerHTML = cifras.map(([n, t]) => `<div><dt>${t}</dt><dd data-n="${n}">${n}</dd></div>`).join('');
    if (animar && !reducir.matches) {
      document.querySelectorAll('#cifras dd').forEach((dd) => {
        const fin = +dd.dataset.n; const t0 = performance.now() + 300;
        dd.textContent = '0';
        const paso = (t) => { const p = Math.min(1, Math.max(0, (t - t0) / 1100)); dd.textContent = Math.round(fin * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(paso); };
        requestAnimationFrame(paso);
      });
    }
    const nombres = webs.filter((w) => !['plantilla', 'menu'].includes(w.tipo)).map((w) => `<span>${esc(w.nombre)}</span>`).join('');
    cinta.innerHTML = nombres + nombres;
    ritmoCinta();
  }

  const bits = $('.bits');
  const LUCES = ['#e0433f', '#f2c05a', '#6fd39a', '#9fd3ff', '#fff3d6'];
  function crearBits() {
    const ancho = bits.clientWidth;
    const cols = ancho < 600 ? 12 : ancho < 1000 ? 18 : 26;
    const lado = (ancho - 36 - (cols - 1) * 10) / cols;
    const filas = Math.ceil((bits.clientHeight - 36) / (lado + 10));
    bits.style.setProperty('--cols', cols);
    let html = '';
    for (let f = 0; f < filas; f++) for (let c = 0; c < cols; c++) {
      const d = (c * 0.11 + f * 0.17 + ((c * 7 + f * 3) % 5) * 0.05).toFixed(2);
      html += `<i style="--d:${d}s;--c:${LUCES[(c + f * 2) % LUCES.length]}"></i>`;
    }
    bits.innerHTML = html;
  }
  crearBits();
  let tRes; window.addEventListener('resize', () => { clearTimeout(tRes); tRes = setTimeout(() => { crearBits(); colgarLuces(); }, 200); });

  /* ── Guirnalda de la barra ── */
  const guirnalda = $('.guirnalda');
  (function () {
    let h = '';
    for (let i = 0; i < 40; i++) h += `<i style="left:${(i + 0.5) * 2.5}%;--c:${LUCES[i % 4]};--d:${(i % 7) * 0.3}s"></i>`;
    guirnalda.innerHTML = h;
  })();

  /* ── Textos que cambian con el tema ── */
  function textosTema(nav) {
    document.querySelectorAll('[data-normal]').forEach((el) => { el.textContent = nav ? el.dataset.navidad : el.dataset.normal; });
    document.querySelector('meta[name="theme-color"]').setAttribute('content', nav ? '#0a1f17' : '#1c1e35');
    document.title = nav ? 'Manabit · Todas las webs · Navidad' : 'Manabit · Todas las webs';
  }

  /* ── Sábana con luces ── */
  const sabana = $('#sabana');
  const luces = $('#sabana-luces');
  function colgarLuces() {
    const W = window.innerWidth, H = window.innerHeight * 1.04;
    luces.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const COLORES = ['#ff4b4b', '#ffd25a', '#57e08f', '#66c6ff', '#fff4d6', '#ff8ad0'];
    const hilos = W < 600 ? 5 : 6;
    let s = '<defs><filter id="brillo" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>';
    for (let h = 0; h < hilos; h++) {
      const y0 = (H / (hilos + 0.4)) * (h + 0.55);
      const tramos = W < 600 ? 2 : 3;
      const ancho = W / tramos, comba = 34 + (h % 3) * 10;
      let d = `M 0 ${y0}`;
      for (let t = 0; t < tramos; t++) d += ` Q ${ancho * t + ancho / 2} ${y0 + comba * 2} ${ancho * (t + 1)} ${y0}`;
      s += `<path class="cable" d="${d}"/>`;
      const focos = Math.round(W / 46);
      for (let k = 0; k <= focos; k++) {
        const x = (W / focos) * k;
        const t = (x % ancho) / ancho;
        const y = y0 + comba * 2 * 2 * t * (1 - t);
        const col = COLORES[(k + h * 2) % COLORES.length];
        s += `<g class="foco" style="--d:${((k * 37 + h * 13) % 16) / 10}s;--e:${Math.round((x / W) * 380 + h * 40)}ms" filter="url(#brillo)"><rect x="${(x - 2.5).toFixed(1)}" y="${(y - 1).toFixed(1)}" width="5" height="5" rx="1" fill="#1b3323"/><ellipse cx="${x.toFixed(1)}" cy="${(y + 10).toFixed(1)}" rx="5" ry="8" fill="${col}"/></g>`;
      }
    }
    luces.innerHTML = s;
  }
  colgarLuces();

  const interruptor = $('#modo-navidad');
  const sabanaTexto = $('#sabana-texto');
  let animando = false;
  const esNavidad = () => raiz.dataset.tema === 'navidad';
  function aplicarTema(nav, guardar) {
    raiz.dataset.tema = nav ? 'navidad' : 'manabit';
    interruptor.setAttribute('aria-checked', String(nav));
    textosTema(nav);
    nieve(nav);
    if (guardar) {
      try { localStorage.setItem('manabit-navidad', nav ? '1' : '0'); } catch (e) {}
      const url = new URL(location.href);
      if (url.searchParams.has('navidad')) {
        url.searchParams.set('navidad', nav ? '1' : '0');
        history.replaceState(null, '', url);
      }
    }
  }
  /* Elemento visible bajo la barra, para no perder la posición cuando el tema cambia de alto */
  function anclaVisible() {
    if (window.scrollY < 40) return null;
    const cand = document.querySelectorAll('.tarjeta, .grupo-cabeza, .filtros, .portada');
    for (const el of cand) { const r = el.getBoundingClientRect(); if (r.bottom > 90) return { el, top: r.top }; }
    return null;
  }
  async function cambiarTema() {
    if (animando) return;
    const nav = !esNavidad();
    if (reducir.matches || !sabana.animate) { const a0 = anclaVisible(); aplicarTema(nav, true); if (a0) window.scrollBy(0, a0.el.getBoundingClientRect().top - a0.top); avisar(nav ? 'Modo Navidad activado' : 'Modo Navidad desactivado'); return; }
    animando = true;
    sabanaTexto.textContent = nav ? 'Modo Navidad' : 'De vuelta a Manabit';
    sabana.classList.add('activa');
    // Al activar baja desde arriba y se va hacia arriba; al desactivar sube desde abajo y se va hacia abajo.
    const desde = nav ? '-110%' : '110%';
    const entrar = sabana.animate([
      { transform: `translateY(${desde}) rotate(${nav ? -1.2 : 1.2}deg)` },
      { transform: 'translateY(2%) rotate(0.4deg)', offset: 0.82 },
      { transform: 'translateY(0) rotate(0deg)' },
    ], { duration: 760, easing: 'cubic-bezier(.7,0,.25,1)', fill: 'forwards' });
    await entrar.finished;
    sabana.classList.add('encendida');
    const ancla = anclaVisible();
    aplicarTema(nav, true);
    if (ancla) window.scrollBy(0, ancla.el.getBoundingClientRect().top - ancla.top);
    await new Promise((r) => setTimeout(r, 640));
    const salir = sabana.animate([
      { transform: 'translateY(0)' },
      { transform: `translateY(${nav ? '-112%' : '112%'})` },
    ], { duration: 820, easing: 'cubic-bezier(.65,0,.3,1)', fill: 'forwards' });
    await salir.finished;
    sabana.classList.remove('activa', 'encendida');
    entrar.cancel(); salir.cancel();
    animando = false;
    avisar(nav ? 'Modo Navidad activado' : 'Modo Navidad desactivado');
  }
  interruptor.addEventListener('click', cambiarTema);

  /* ── Nieve ligera ── */
  const lienzo = $('#nieve');
  const ctx = lienzo.getContext('2d');
  let copos = [], rafNieve = 0;
  function nieve(on) {
    cancelAnimationFrame(rafNieve);
    if (!on || reducir.matches) { ctx.clearRect(0, 0, lienzo.width, lienzo.height); return; }
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    lienzo.width = innerWidth * dpr; lienzo.height = innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = innerWidth < 600 ? 26 : 54;
    copos = Array.from({ length: n }, () => ({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, r: Math.random() * 1.8 + 0.5, v: Math.random() * 0.5 + 0.25, f: Math.random() * Math.PI * 2 }));
    const paso = () => {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      ctx.fillStyle = 'rgba(255,255,255,.5)';
      for (const c of copos) {
        c.y += c.v; c.f += 0.012; c.x += Math.sin(c.f) * 0.35;
        if (c.y > innerHeight + 4) { c.y = -4; c.x = Math.random() * innerWidth; }
        ctx.beginPath(); ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2); ctx.fill();
      }
      rafNieve = requestAnimationFrame(paso);
    };
    paso();
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) cancelAnimationFrame(rafNieve); else nieve(esNavidad()); });
  window.addEventListener('resize', () => { if (esNavidad()) nieve(true); });
  reducir.addEventListener?.('change', () => nieve(esNavidad()));

  /* ── Catálogo publicado por la galería original ── */
  const fuente = new URL('galeria/catalogo.json', origenDemos);
  const claveCopia = 'manabit-galeria-catalogo-v1';
  const estadoCatalogo = $('#estado-catalogo');
  const reintentar = $('#reintentar');
  let ultimaVersion, consultando = false;

  function mostrarCatalogo(texto) {
    const catalogo = JSON.parse(texto);
    if (!Array.isArray(catalogo?.webs) || !catalogo.tipos || !catalogo.rubros || !catalogo.estados || !catalogo.nuevo) {
      throw new Error('Formato de catálogo desconocido');
    }
    const lista = catalogo.webs.map((w, i) => prepararWeb(w, i, catalogo));
    const recientes = lista.filter((w) => w.alta).sort((a, b) => b.alta.localeCompare(a.alta) || a.n - b.n).slice(0, catalogo.nuevo.cuantas);
    C = catalogo;
    webs = lista;
    nuevas = recientes;
    esNueva = new Set(nuevas.map((w) => w.id));
    pintarControles();
    const primeraCarga = ultimaVersion === undefined;
    pintarPortada(primeraCarga);
    pintar(false);
    const pie = $('#actualizado');
    if (nuevas.length) {
      const [a, m, d] = nuevas[0].alta.slice(0, 10).split('-');
      pie.textContent = `Última web agregada el ${+d} de ${MESES[+m - 1]} de ${a}`;
    } else {
      pie.textContent = '';
    }
    ultimaVersion = texto;
    if (primeraCarga && location.hash.startsWith('#tipo-')) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
    }
  }

  async function actualizarCatalogo() {
    if (consultando || document.hidden) return;
    consultando = true;
    try {
      const respuesta = await fetch(fuente, { cache: 'no-cache', credentials: 'omit', signal: AbortSignal.timeout(12000) });
      if (!respuesta.ok) throw new Error('Catálogo no disponible');
      const texto = await respuesta.text();
      if (texto !== ultimaVersion) {
        mostrarCatalogo(texto);
        try { localStorage.setItem(claveCopia, texto); } catch {}
      }
      estadoCatalogo.hidden = true;
      reintentar.hidden = true;
    } catch {
      if (!ultimaVersion) {
        try {
          const copia = localStorage.getItem(claveCopia);
          if (copia) mostrarCatalogo(copia);
        } catch {}
      }
      estadoCatalogo.textContent = ultimaVersion ? 'Mostrando la última copia disponible.' : 'No se pudo cargar el catálogo.';
      estadoCatalogo.hidden = false;
      reintentar.hidden = false;
    } finally {
      consultando = false;
    }
  }

  aplicarTema(esNavidad(), false);
  actualizarCatalogo();
  reintentar.addEventListener('click', actualizarCatalogo);
  document.addEventListener('visibilitychange', actualizarCatalogo);
  window.addEventListener('pageshow', (e) => { if (e.persisted) actualizarCatalogo(); });
  window.addEventListener('online', actualizarCatalogo);
  setInterval(actualizarCatalogo, 60000);
})();

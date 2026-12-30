/* Entrada y datos del admin. La seguridad vive en la base: solo el dueño puede leer o escribir (ver supabase/migrations).
   La clave de abajo es pública por diseño; sin sesión no abre nada. */
(() => {
  const URL_BASE = 'https://icbdkabsmfgmbcrfwxld.supabase.co', CLAVE = 'sb_publishable_bh4T-KxdE_vG9ZTcuvvFTA_BznYtbts';
  const sb = window.supabase.createClient(URL_BASE, CLAVE, { auth: { flowType: 'pkce', detectSessionInUrl: true, persistSession: true } });
  const $ = (s) => document.querySelector(s);
  const oyentes = [];
  const falla = ({ error, data }) => { if (error) throw new Error(error.message); return data; };

  const leer = async (col) => {
    const filas = falla(await sb.from('docs').select('id,data').eq('col', col).limit(1000));
    return { docs: filas.map((f) => ({ id: f.id, data: () => f.data })) };
  };
  const leerUno = async (col, id) => {
    const f = falla(await sb.from('docs').select('data').eq('col', col).eq('id', id).maybeSingle());
    return { exists: !!f, data: () => f?.data };
  };
  const escuchar = (pedir, bien, mal) => {
    let antes;
    const o = async () => {
      try {
        const s = await pedir(), huella = JSON.stringify(s.docs ? s.docs.map((d) => [d.id, d.data()]) : s.data());
        if (huella !== antes) { antes = huella; bien(s); }
      } catch (e) { if (antes === undefined) mal?.(e); }
    };
    oyentes.push(o); o();
  };
  const db = {
    collection: (col) => ({ limit: () => ({ onSnapshot: (bien, mal) => escuchar(() => leer(col), bien, mal) }) }),
    doc: (ruta) => {
      const [col, id] = ruta.split('/');
      return {
        onSnapshot: (bien, mal) => escuchar(() => leerUno(col, id), bien, mal),
        set: async (data) => void falla(await sb.from('docs').upsert({ col, id, data })),
        delete: async () => void falla(await sb.from('docs').delete().eq('col', col).eq('id', id)),
      };
    },
    salir: async () => { await sb.auth.signOut(); location.replace('/admin'); },
  };
  // Al volver a la pestaña trae lo que hayas cambiado en otro equipo.
  document.addEventListener('visibilitychange', () => { if (!document.hidden) oyentes.forEach((o) => o()); });

  const downloads = {
    save: async ({ filename, data }) => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(data); a.download = filename; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 10000);
    },
  };
  /* Segundo factor (código de una app) y copia de los datos. */
  const seguridad = {
    activo: async () => !!falla(await sb.auth.mfa.listFactors()).totp.length,
    empezar: async () => {
      // Un intento a medias deja un factor sin verificar que impide crear otro.
      for (const f of falla(await sb.auth.mfa.listFactors()).all) if (f.status === 'unverified') falla(await sb.auth.mfa.unenroll({ factorId: f.id }));
      const f = falla(await sb.auth.mfa.enroll({ factorType: 'totp', friendlyName: 'Celular', issuer: 'Manabit' }));
      return { id: f.id, qr: f.totp.qr_code, clave: f.totp.secret };
    },
    confirmar: async (factorId, code) => void falla(await sb.auth.mfa.challengeAndVerify({ factorId, code })),
    copia: async () => {
      const filas = [];
      for (let i = 0; ; i += 1000) {
        const parte = falla(await sb.from('docs').select('col,id,data,updated_at').order('col').order('id').range(i, i + 999));
        filas.push(...parte);
        if (parte.length < 1000) break;
      }
      const dia = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Guayaquil' }).format(new Date());
      await downloads.save({ filename: `manabit-copia-${dia}.json`, data: new Blob([JSON.stringify({ hecha: new Date().toISOString(), docs: filas })], { type: 'application/json' }) });
      return filas.length;
    },
  };
  window.manabit = { seguridad, use: async (que) => ({ db, downloads })[que] ?? null };

  const decir = (t, p, form) => { $('#gateT').textContent = t; $('#gateP').textContent = p; $('#gateF').hidden = !form; $('#gateM').hidden = true; };
  const pedirCorreo = (p = 'Te llega un enlace al correo. Lo abres en este mismo navegador y ya estás dentro.') => decir('Admin de Manabit', p, true);
  $('#gateF').addEventListener('submit', async (e) => {
    e.preventDefault();
    const boton = $('#gateF button'), email = $('#gateE').value.trim();
    boton.disabled = true;
    const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: location.origin + '/admin', shouldCreateUser: false } });
    boton.disabled = false;
    // Un correo sin acceso recibe la misma respuesta que uno con acceso.
    if (error && error.code !== 'otp_disabled' && error.code !== 'signup_disabled') pedirCorreo(error.status === 429 ? 'Ya se enviaron varios enlaces. Espera una hora e intenta de nuevo.' : 'No se pudo enviar el enlace. Revisa el correo e intenta de nuevo.');
    else decir('Revisa tu correo', `Si ${email} tiene acceso, te llega un enlace en un minuto. Mira también en spam.`, false);
  });
  $('#gateLogo').innerHTML = '';
  fetch('/galeria/manabit-horizontal-negativo.svg').then((r) => r.text()).then((t) => {
    const s = new DOMParser().parseFromString(t, 'image/svg+xml').documentElement;
    $('#gateLogo').replaceWith(document.adoptNode(s));
  }).catch(() => undefined);

  const pedirCodigo = (p = 'Abre tu app de códigos y escribe el de Manabit.') => { decir('Un paso más', p, false); $('#gateM').hidden = false; $('#gateC').value = ''; $('#gateC').focus(); };
  $('#gateM').addEventListener('submit', async (e) => {
    e.preventDefault();
    const boton = $('#gateM button');
    boton.disabled = true;
    try {
      const [f] = falla(await sb.auth.mfa.listFactors()).totp;
      await seguridad.confirmar(f.id, $('#gateC').value.trim());
      await entrar();
    } catch { pedirCodigo('Ese código no sirvió. Espera al siguiente e intenta de nuevo.'); }
    boton.disabled = false;
  });

  let abierto = false, turno = Promise.resolve();
  // De uno en uno: la sesión y el código avisan casi a la vez, y el panel no debe cargarse dos veces.
  const entrar = () => (turno = turno.then(abrirPanel, abrirPanel));
  const abrirPanel = async () => {
    if (abierto) return;
    const nivel = await sb.auth.mfa.getAuthenticatorAssuranceLevel();
    if (nivel.error) return decir('No pude abrir tus datos', 'Revisa tu internet y recarga la página.', false);
    if (nivel.data.nextLevel === 'aal2' && nivel.data.currentLevel !== 'aal2') { if ($('#gateM').hidden) pedirCodigo(); return; }
    // Con sesión pero sin permiso la base devuelve cero filas: se nota aquí y no se abre el panel vacío.
    const { count, error } = await sb.from('docs').select('id', { count: 'exact', head: true });
    if (error) return decir('No pude abrir tus datos', 'Revisa tu internet y recarga la página.', false);
    if (!count) { await sb.auth.signOut(); return pedirCorreo('Ese correo no tiene acceso al admin.'); }
    abierto = true;
    if (location.search) history.replaceState(null, '', location.pathname + location.hash);
    const js = document.createElement('script');
    js.src = '/admin/admin.js';
    js.onload = () => { $('#gate').remove(); };
    document.body.append(js);
  };
  sb.auth.getSession().then(({ data }) => (data.session ? entrar() : pedirCorreo())).catch(() => pedirCorreo());
  sb.auth.onAuthStateChange((_e, sesion) => { if (sesion) setTimeout(entrar, 0); });
})();

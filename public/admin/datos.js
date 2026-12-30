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
  window.manabit = { use: async (que) => ({ db, downloads })[que] ?? null };

  const decir = (t, p, form) => { $('#gateT').textContent = t; $('#gateP').textContent = p; $('#gateF').hidden = !form; };
  const pedirCorreo = (p = 'Te llega un enlace al correo. Lo abres en este mismo navegador y ya estás dentro.') => decir('Admin de Manabit', p, true);
  $('#gateF').addEventListener('submit', async (e) => {
    e.preventDefault();
    const boton = $('#gateF button'), email = $('#gateE').value.trim();
    boton.disabled = true;
    const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: location.origin + '/admin' } });
    boton.disabled = false;
    if (error) pedirCorreo(error.status === 429 ? 'Ya se enviaron varios enlaces. Espera una hora e intenta de nuevo.' : 'No se pudo enviar el enlace. Revisa el correo e intenta de nuevo.');
    else decir('Revisa tu correo', `Si ${email} tiene acceso, te llega un enlace en un minuto. Mira también en spam.`, false);
  });
  $('#gateLogo').innerHTML = '';
  fetch('/galeria/manabit-horizontal-negativo.svg').then((r) => r.text()).then((t) => {
    const s = new DOMParser().parseFromString(t, 'image/svg+xml').documentElement;
    $('#gateLogo').replaceWith(document.adoptNode(s));
  }).catch(() => undefined);

  let abierto = false;
  const entrar = async () => {
    if (abierto) return;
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

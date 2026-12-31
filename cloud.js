/* Google sign-in and private, versioned reading snapshots via Firebase. */
(() => {
  'use strict';
  const app = window.WannaVerseApp;
  const config = window.WANNAVERSE_CONFIG || {};
  const configured = Boolean(config.firebase?.apiKey && config.firebase?.projectId);
  let client = null, user = null, ready = false, revision = null;
  let dirty = false, conflict = false, busy = null, timer = null, sequence = 0;
  let authChecking = true, signingIn = false;
  let status = configured ? 'Comprobando sesión…' : 'Modo local · Tus datos se guardan en este dispositivo.';
  let loadId = 0;
  const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const cacheKey = id => 'wannaverse_account_' + id;
  const pendingKey = id => 'wannaverse_pending_' + id;
  function lockGate() { document.documentElement.classList.remove('wv-authenticated'); }
  function refresh() {
    const gate = document.getElementById('auth-gate');
    if (gate) {
      gate.querySelector('#gate-status').textContent = status;
      gate.querySelector('[data-cloud="login"]').disabled = !client || authChecking || signingIn || Boolean(user);
      gate.querySelector('#gate-retry').hidden = !user || ready;
      gate.querySelector('#gate-logout').hidden = !user;
    }
    app.refreshProfile();
  }
  function read(key) {
    try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch { return null; }
  }
  function write(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }
  function clearTimer() { clearTimeout(timer); timer = null; }
  function panel() {
    const name = user?.user_metadata?.full_name || user?.email || 'Lector';
    return `<section class="wv-panel wv-account mb-5">
      <div class="wv-kicker mb-2">Cuenta WannaVerse</div>
      <h2 class="text-xl font-black mb-1">${user ? escape(name) : 'Tu espacio de lectura'}</h2>
      <p class="wv-status opacity-80 mb-3" role="status">${escape(status)}</p>
      ${!configured ? '<p class="text-xs opacity-70">El acceso con Google requiere configurar Firebase. Consulta la guía del repositorio.</p>' :
        !user ? '<button class="wv-primary" data-cloud="login" type="button">Continuar con Google</button>' :
        `<div class="flex flex-wrap gap-2">
          <button class="wv-small" data-cloud="logout" type="button">Cerrar sesión</button>
          ${!ready || dirty ? '<button class="wv-small" data-cloud="retry" type="button">Reintentar</button>' : ''}
          ${conflict ? '<button class="wv-small" data-cloud="reload" type="button">Cargar nube</button><button class="wv-small" data-cloud="overwrite" type="button">Guardar versión local</button>' : ''}
          ${ready ? '<button class="wv-small" data-cloud="import" type="button">Importar progreso del dispositivo</button>' : ''}
        </div>`}
    </section>`;
  }
  function schedule() {
    clearTimer();
    if (ready && dirty && !conflict) timer = setTimeout(() => flush(), 800);
  }
  function queue() {
    if (!ready || !user) return;
    dirty = true; sequence++;
    try { write(pendingKey(user.id), { base: revision, data: app.snapshot() }); }
    catch { status = 'No hay espacio local para guardar los cambios pendientes.'; refresh(); return; }
    if (!conflict) status = 'Cambios pendientes de sincronizar…';
    schedule();
  }
  async function flush() {
    if (busy) return busy;
    if (!ready || !user || !dirty || conflict) return !dirty;
    clearTimer();
    const id = user.id, seq = sequence, data = app.snapshot(), base = revision;
    busy = (async () => {
      try {
        let result;
        if (base === null) {
          result = await client.from('reading_profiles').insert({ user_id:id, payload:data, version:1 }).select('version').single();
        } else {
          result = await client.from('reading_profiles').update({ payload:data, version:base+1, updated_at:new Date().toISOString() })
            .eq('user_id', id).eq('version', base).select('version').maybeSingle();
        }
        if (result.error) {
          if (result.error.code === '23505') { conflict = true; throw new Error('conflict'); }
          throw result.error;
        }
        if (!result.data) { conflict = true; throw new Error('conflict'); }
        revision = result.data.version;
        if (sequence === seq) {
          dirty = false; localStorage.removeItem(pendingKey(id)); status = 'Sincronizado con tu cuenta.';
        } else {
          write(pendingKey(id), { base:revision, data:app.snapshot() });
          status = 'Sincronizando cambios nuevos…';
        }
        return true;
      } catch {
        status = conflict ? 'Hay cambios en otro dispositivo. Elige qué versión conservar.' : 'Sin conexión o error de guardado. Tus cambios siguen pendientes en este dispositivo.';
        return false;
      }
    })();
    try { return await busy; }
    finally { busy = null; refresh(); if (dirty && sequence !== seq && !conflict) schedule(); }
  }
  async function loadAccount(nextUser) {
    const token = ++loadId;
    lockGate();
    clearTimer(); ready = false; user = nextUser; conflict = false; dirty = false;
    status = 'Cargando tu historial…'; refresh();
    try {
      const { data, error } = await client.from('reading_profiles').select('payload,version').eq('user_id', nextUser.id).maybeSingle();
      if (token !== loadId) return;
      if (error) throw error;
      revision = data?.version ?? null;
      const pending = read(pendingKey(nextUser.id));
      const matches = pending && pending.base === revision;
      conflict = Boolean(pending && !matches);
      const snapshot = pending ? pending.data : (data?.payload || {});
      app.switchStorage(cacheKey(nextUser.id), snapshot);
      ready = true; dirty = Boolean(pending);
      document.documentElement.classList.add('wv-authenticated');
      status = conflict ? 'Hay cambios en otro dispositivo. Elige qué versión conservar.' :
        dirty ? 'Recuperando cambios pendientes…' : data ? 'Sincronizado con tu cuenta.' : 'Cuenta lista. Tu progreso se guardará en la nube.';
      if (dirty && !conflict) schedule();
    } catch {
      if (token !== loadId) return;
      status = 'No se pudo cargar tu cuenta. Reintenta antes de continuar.';
    }
    refresh();
  }
  function guest() {
    lockGate();
    ++loadId; clearTimer();
    const old = user?.id;
    user = null; ready = false; dirty = false; conflict = false; revision = null;
    if (old) localStorage.removeItem(cacheKey(old));
    app.switchStorage('wannaverse_signed_out', {});
    status = 'Inicia sesión con Google para acceder a WannaVerse.'; refresh();
  }
  async function reloadCloud() {
    const { data, error } = await client.from('reading_profiles').select('payload,version').eq('user_id', user.id).maybeSingle();
    if (error) throw error;
    return data;
  }
  async function act(action) {
    if (!client) return;
    if (action === 'login') {
      if (signingIn || authChecking || user) return;
      signingIn = true; status = 'Abriendo Google…'; refresh();
      try {
        const { error } = await client.auth.signInWithOAuth({ provider:'google' });
        if (error) status = authMessage(error);
      } catch (error) { status = authMessage(error); }
      finally { signingIn = false; refresh(); }
    } else if (action === 'logout') {
      if (busy) await busy;
      if (dirty) await flush();
      if (dirty && !confirm('Hay cambios pendientes en este dispositivo. ¿Cerrar sesión y conservarlos para la próxima entrada?')) return;
      const { error } = await client.auth.signOut();
      if (error) { status = error.message; refresh(); }
      else if (user) guest();
    } else if (action === 'retry') {
      if (!ready && user) await loadAccount(user);
      else if (conflict) { status = 'Elige cargar la nube o guardar tu versión local.'; refresh(); }
      else await flush();
    } else if (action === 'reload' && conflict) {
      if (!confirm('¿Descartar los cambios locales pendientes y cargar la versión de la nube?')) return;
      const data = await reloadCloud();
      localStorage.removeItem(pendingKey(user.id));
      revision = data?.version ?? null; dirty = false; conflict = false;
      app.switchStorage(cacheKey(user.id), data?.payload || {});
      status = 'Versión de la nube cargada.'; refresh();
    } else if (action === 'overwrite' && conflict) {
      if (!confirm('¿Reemplazar la versión de la nube con los cambios de este dispositivo?')) return;
      const data = await reloadCloud();
      revision = data?.version ?? null; conflict = false; queue(); await flush();
    } else if (action === 'import' && ready) {
      const data = read(app.guestKey) || read('wannaverse_state_v1');
      if (!data) { status = 'No hay progreso local para importar.'; refresh(); return; }
      if (!confirm('¿Reemplazar el progreso de tu cuenta con el progreso local de este dispositivo?')) return;
      if (busy) await busy;
      if (conflict) { status = 'Resuelve primero el conflicto de sincronización.'; refresh(); return; }
      app.switchStorage(cacheKey(user.id), data); queue(); await flush();
    }
  }
  function authMessage(error) {
    switch (error?.code) {
      case 'auth/unauthorized-domain':
        return 'Este dominio no está autorizado para Google. Abre la versión oficial de WannaVerse.';
      case 'auth/popup-blocked':
        return 'El navegador bloqueó la ventana de Google. Permite ventanas emergentes o abre el enlace en Chrome o Safari.';
      case 'auth/popup-closed-by-user':
      case 'auth/cancelled-popup-request':
        return 'El inicio de sesión se canceló. Puedes intentarlo de nuevo.';
      case 'auth/network-request-failed':
        return 'No hay conexión con Google. Revisa tu conexión e inténtalo de nuevo.';
      case 'auth/operation-not-supported-in-this-environment':
        return 'Abre WannaVerse en un navegador compatible para iniciar sesión.';
      default:
        return 'No se pudo iniciar sesión con Google. Inténtalo de nuevo desde la web oficial.';
    }
  }
  window.WannaCloud = { panel, queue };
  document.addEventListener('click', e => {
    const button = e.target.closest('[data-cloud]');
    if (!button) return;
    button.disabled = true;
    Promise.resolve(act(button.dataset.cloud)).catch(() => {
      status = 'No se pudo completar la operación. Reintenta cuando tengas conexión.'; refresh();
    }).finally(() => { button.disabled = false; });
  });
  // OAuth requiere un origen HTTP(S) autorizado. Los archivos locales no lo tienen.
  if (location.protocol === 'file:') {
    authChecking = false;
    status = 'Para iniciar sesión, abre la versión web oficial. Google no admite el acceso desde archivos locales.';
    const link = document.getElementById('gate-web-link');
    if (link) link.hidden = false;
    refresh();
    return;
  }
  if (/WhatsApp|FBAN|FBAV|Instagram/i.test(navigator.userAgent)) {
    const link = document.getElementById('gate-web-link');
    if (link) { link.hidden = false; link.textContent = 'Abrir enlace oficial'; }
    const hint = document.getElementById('gate-browser-hint');
    if (hint) hint.hidden = false;
  }
  window.addEventListener('online', () => { if (dirty && !conflict) flush(); });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && dirty) flush(); });
  if (!configured) {
    authChecking = false; status = 'El acceso con Google no está configurado.'; refresh(); return;
  }
  try {
    client = window.WannaFirebaseAdapter.createClient(config.firebase);
    client.auth.onAuthStateChange((event, session) => {
      if (!session || session.user.id !== user?.id) lockGate();
      // Run database requests outside the auth callback's lock.
      setTimeout(() => {
        authChecking = false;
        if (session?.user && session.user.id !== user?.id) loadAccount(session.user);
        else if (!session && user) guest();
        else if (!session && !user) { status = 'Inicia sesión con Google para acceder a WannaVerse.'; refresh(); }
      }, 0);
    });
  } catch {
    authChecking = false; status = 'No se pudo iniciar el servicio de cuentas. Revisa la conexión.'; refresh();
  }
})();

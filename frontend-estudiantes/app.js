/* ============================================================
   SISTEMA DE CAJA — IESTP HUANCANÉ (frontend)
   Habla con el backend Express via fetch(); la sesion se maneja
   con una cookie que pone el servidor (cookie-session).
   ============================================================ */

const ICONS = {
  crest: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="4" width="16" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/><circle cx="12" cy="9" r="2.2"/></svg>`,
  cash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/></svg>`,
  wallet: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 7a2 2 0 012-2h13a1 1 0 011 1v3"/><rect x="3" y="7" width="18" height="12" rx="2"/><circle cx="16.5" cy="13" r="1.4"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8.5 16l1.5 1.5L13 14"/></svg>`,
  chart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 20V10M11 20V4M18 20v-7"/><path d="M2.5 20h19"/></svg>`,
  list: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/></svg>`,
  gear: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="3"/><path d="M19.4 13.5a1.7 1.7 0 000-3l1-1.7-1.7-1.7-1.7 1a1.7 1.7 0 00-3 0l-1-1.7H11l-1 1.7a1.7 1.7 0 00-3 0l-1.7-1-1.7 1.7 1 1.7a1.7 1.7 0 000 3l-1 1.7 1.7 1.7 1.7-1a1.7 1.7 0 003 0l1 1.7h1.9l1-1.7a1.7 1.7 0 003 0l1.7 1 1.7-1.7z"/></svg>`,
  close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg>`,
  print: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M6 9V3h12v6"/><rect x="4" y="9" width="16" height="8" rx="1.5"/><rect x="7" y="14" width="10" height="7"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>`,
  warn: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3.5l9.5 16.5H2.5z"/><path d="M12 10v4.2M12 17v.1"/></svg>`,
  info: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M12 11v5.2M12 8v.1"/></svg>`,
  menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,
  download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3v12m0 0l-4-4m4 4l4-4"/><path d="M4 19h16"/></svg>`,
  trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>`,
  users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 8.5a2.5 2.5 0 110-5M17.5 14c2 .4 3.5 2 3.5 4"/></svg>`,
  key: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="8" cy="15" r="3.5"/><path d="M10.8 12.2L18 5m-3 3l2 2m-6.2 1.2L13 8"/></svg>`,
};

const ROLE_LABEL = { administrador: 'Administrador', tesorero: 'Tesorero', cajero: 'Cajero' };
const CATEGORIA_ORDEN = ['Examen de Admisión','Matrículas','Convalidaciones','Certificados','Constancias','Titulación','Recuperaciones','Repitencias','Formatos y otros','Moras y recargos','Examen de Admision','Matriculas','Titulacion','Formatos y otros','Moras y recargos'];
const DENOMS = [200,100,50,20,10,5,2,1,0.5,0.2,0.1];

const S = {
  user: null,
  catalog: [], comprobantes: [], cajaChica: [], arqueos: [], bitacora: [], usuarios: [],
  fondoChica: 0,
  view: 'caja', sidebarOpen: false, booted: false, loginError: '',
};

/* ---------------- helpers ---------------- */
function fmt(n){ n = Number(n)||0; return 'S/ ' + n.toLocaleString('es-PE',{minimumFractionDigits:2,maximumFractionDigits:2}); }
function todayStr(){ const d=new Date(); const off = d.getTimezoneOffset(); const local = new Date(d.getTime()-off*60000); return local.toISOString().slice(0,10); }
function fmtDate(s){ if(!s) return '—'; const [y,m,d]=s.split('-'); return `${d}/${m}/${y}`; }
function esc(s){ const d=document.createElement('div'); d.textContent = s==null?'':String(s); return d.innerHTML; }
function initials(name){ return (name||'?').trim().split(/\s+/).slice(0,2).map(w=>w[0]).join('').toUpperCase(); }

function toast(msg, isErr){
  const wrap = document.getElementById('toasts');
  const el = document.createElement('div');
  el.className = 'toast' + (isErr?' err':'');
  el.textContent = msg;
  wrap.appendChild(el);
  setTimeout(()=>{ el.style.opacity='0'; el.style.transition='opacity .3s'; setTimeout(()=>el.remove(),300); }, 3400);
}

async function api(path, opts){
  opts = opts || {};
  const res = await fetch('/api' + path, {
    method: opts.method || 'GET',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'same-origin',
    body: opts.body ? JSON.stringify(opts.body) : undefined,
  });
  let data = {};
  try{ data = await res.json(); }catch(e){ /* respuesta sin cuerpo (ej. CSV) */ }
  if(!res.ok){
    const err = new Error((data && data.error) || ('Error ' + res.status));
    err.status = res.status;
    throw err;
  }
  return data;
}

/* ---------------- arranque ---------------- */
async function boot(){
  try{
    const data = await api('/auth/me');
    S.user = data.user;
  }catch(e){
    S.user = null;
  }
  S.booted = true;
  if(S.user) await loadAll();
  render();
  // refresco periodico ligero para que varios cajeros vean datos actualizados
  setInterval(()=>{ if(S.user) loadAll(true); }, 45000);
}

async function loadAll(silent){
  try{
    const tasks = [
      api('/catalogo').then(d=> S.catalog = d.catalogo),
      api('/comprobantes').then(d=> S.comprobantes = d.comprobantes),
      api('/cajachica').then(d=> S.cajaChica = d.movimientos),
      api('/cajachica/fondo').then(d=> S.fondoChica = d.fondoChica),
      api('/arqueos').then(d=> S.arqueos = d.arqueos),
    ];
    if(S.user.rol === 'administrador' || S.user.rol === 'tesorero'){
      tasks.push(api('/bitacora').then(d=> S.bitacora = d.bitacora));
    }
    if(S.user.rol === 'administrador'){
      tasks.push(api('/usuarios').then(d=> S.usuarios = d.usuarios));
    }
    await Promise.all(tasks);
    if(!silent) render(); else renderIfIdle();
  }catch(e){
    if(!silent) toast('No se pudieron cargar los datos: ' + e.message, true);
  }
}
function renderIfIdle(){
  // Evita que el refresco automático en segundo plano borre lo que la
  // persona esta escribiendo ahora mismo (por ejemplo, a mitad de un
  // registro de ingreso). Si hay un campo de formulario con el foco
  // dentro de la app, nos saltamos este render y probamos de nuevo en
  // el siguiente ciclo.
  const active = document.activeElement;
  const appEl = document.getElementById('app');
  const isEditing = active && appEl && appEl.contains(active) &&
    ['INPUT', 'SELECT', 'TEXTAREA'].includes(active.tagName);
  if (isEditing) return;
  if (document.getElementById('receiptBackdrop')) return; // comprobante abierto en pantalla
  render();
}

/* ============================================================
   RENDER RAIZ
   ============================================================ */
function render(){
  const app = document.getElementById('app');
  if(!S.booted){
    app.innerHTML = `<div class="pending-wrap"><div class="crest-big"><img src="/img/logo-huancane.png" alt="Escudo IESTP Huancané"></div><p class="muted">Cargando…</p></div>`;
    return;
  }
  if(!S.user){
    app.innerHTML = renderLoginHTML();
    wireLogin();
    return;
  }
  app.innerHTML = `
    ${renderTopbarHTML()}
    <div class="shell">
      ${renderSidebarHTML()}
      <div class="main"><div class="main-inner">${renderViewHTML()}</div></div>
    </div>
  `;
  wireTopbar();
  wireSidebar();
  wireView();
}

/* ---------------- login ---------------- */
function renderLoginHTML(){
  return `
  <div class="login-wrap">
    <div class="login-card">
      <div class="crest"><img src="/img/logo-huancane.png" alt="Escudo IESTP Huancané"></div>
      <h1>Instituto de Educación Superior Tecnológico Público Huancané</h1>
      <div class="sub">Sistema de Caja — inicia sesión para continuar</div>
      <div class="login-error ${S.loginError?'show':''}" id="loginError">${esc(S.loginError||'')}</div>
      <form id="formLogin">
        <div class="field"><label>Usuario</label><input type="text" id="loginUsuario" autocomplete="username" required></div>
        <div class="field"><label>Contraseña</label><input type="password" id="loginPassword" autocomplete="current-password" required></div>
        <button class="btn btn-primary btn-block" type="submit">Ingresar</button>
      </form>
    </div>
  </div>`;
}
function wireLogin(){
  document.getElementById('formLogin').onsubmit = async (e)=>{
    e.preventDefault();
    const usuario = document.getElementById('loginUsuario').value.trim();
    const password = document.getElementById('loginPassword').value;
    const btn = e.target.querySelector('button');
    btn.disabled = true;
    try{
      const data = await api('/auth/login', { method:'POST', body:{ usuario, password } });
      S.user = data.user;
      S.loginError = '';
      await loadAll();
      render();
    }catch(err){
      S.loginError = err.message;
      render();
    }finally{
      btn.disabled = false;
    }
  };
}

/* ---------------- topbar / sidebar ---------------- */
function renderTopbarHTML(){
  return `
  <div class="topbar">
    <button class="mobile-nav-toggle no-print" id="btnMenu">${ICONS.menu}</button>
    <div class="crest"><img src="/img/logo-huancane.png" alt="Escudo IESTP Huancané"></div>
    <div class="brand"><b>IESTP Huancané</b><span>Sistema de Caja · TUPA 2026</span></div>
    <div class="spacer"></div>
    <div class="who">
      <div class="avatar">${esc(initials(S.user.nombre))}</div>
      <div class="meta"><b>${esc(S.user.nombre)}</b><span class="role-pill">${ROLE_LABEL[S.user.rol]||S.user.rol}</span></div>
    </div>
    <button class="logout-btn no-print" id="btnLogout">Salir</button>
  </div>`;
}
function wireTopbar(){
  document.getElementById('btnMenu').onclick = ()=>{ S.sidebarOpen = !S.sidebarOpen; render(); };
  document.getElementById('btnLogout').onclick = async ()=>{
    try{ await api('/auth/logout', { method:'POST' }); }catch(e){}
    S.user = null; S.view='caja';
    render();
  };
}
function navItem(id, label, icon){
  return `<button class="nav-item ${S.view===id?'active':''}" data-nav="${id}">${icon}<span>${label}</span></button>`;
}
function renderSidebarHTML(){
  let items = '';
  items += navItem('caja','Registrar ingreso', ICONS.cash);
  if(S.user.rol==='administrador' || S.user.rol==='tesorero') items += navItem('cajachica','Caja chica', ICONS.wallet);
  items += navItem('arqueo','Arqueo de caja', ICONS.check);
  items += navItem('reportes','Reportes', ICONS.chart);
  if(S.user.rol==='administrador' || S.user.rol==='tesorero') items += navItem('bitacora','Bitácora', ICONS.list);
  if(S.user.rol==='administrador') items += `<div class="nav-sep"></div>` + navItem('usuarios','Usuarios', ICONS.users) + navItem('catalogo','Catálogo TUPA', ICONS.gear);
  items += `<div class="nav-sep"></div>` + navItem('cuenta','Mi cuenta', ICONS.key);
  return `<div class="sidebar ${S.sidebarOpen?'open':''}" id="sidebar">${items}</div>`;
}
function wireSidebar(){
  document.querySelectorAll('[data-nav]').forEach(b=>{
    b.onclick = ()=>{ S.view = b.getAttribute('data-nav'); S.sidebarOpen=false; render(); };
  });
}

function renderViewHTML(){
  switch(S.view){
    case 'caja': return renderCaja();
    case 'cajachica': return renderCajaChica();
    case 'arqueo': return renderArqueo();
    case 'reportes': return renderReportes();
    case 'bitacora': return renderBitacora();
    case 'usuarios': return renderUsuarios();
    case 'catalogo': return renderCatalogoAdmin();
    case 'cuenta': return renderCuenta();
    default: return '';
  }
}
function wireView(){
  switch(S.view){
    case 'caja': wireCaja(); break;
    case 'cajachica': wireCajaChica(); break;
    case 'arqueo': wireArqueo(); break;
    case 'reportes': wireReportes(); break;
    case 'usuarios': wireUsuarios(); break;
    case 'catalogo': wireCatalogoAdmin(); break;
    case 'cuenta': wireCuenta(); break;
  }
}

/* ============================================================
   CAJA — registrar ingreso
   ============================================================ */
function renderCaja(){
  const cats = [...new Set(S.catalog.map(c=>c.categoria))];
  cats.sort((a,b)=>{
    const ia = CATEGORIA_ORDEN.indexOf(a), ib = CATEGORIA_ORDEN.indexOf(b);
    return (ia<0?999:ia) - (ib<0?999:ib);
  });
  const catalogOptions = cats.map(cat=>{
    const items = S.catalog.filter(c=>c.categoria===cat);
    return `<optgroup label="${esc(cat)}">` + items.map(it=>`<option value="${it.id}">${esc(it.numero)}. ${esc(it.concepto)} — ${fmt(it.monto)}</option>`).join('') + `</optgroup>`;
  }).join('');

  const myToday = S.comprobantes.filter(c=> c.cajeroId===S.user.id && c.fecha===todayStr());
  const totalHoy = myToday.reduce((s,c)=>s+Number(c.monto||0),0);

  return `
  <div class="page-head"><div><h1>Registrar ingreso</h1><div class="page-sub">Cobros por matrícula, trámites y otros servicios — TUPA 2026</div></div></div>

  <div class="kpi-row">
    <div class="kpi"><div class="label">Comprobantes hoy</div><div class="value">${myToday.length}</div></div>
    <div class="kpi"><div class="label">Recaudado hoy (tú)</div><div class="value">${fmt(totalHoy)}</div></div>
    <div class="kpi"><div class="label">Último folio</div><div class="value" style="font-size:16px;">${S.comprobantes[0]?esc(S.comprobantes[0].folio):'—'}</div></div>
  </div>

  <div class="card">
    <h2>${ICONS.cash} Nuevo comprobante</h2>
    <form id="formCaja">
      <div class="field">
        <label>Buscar estudiante por DNI (escribe el DNI y presiona Enter)</label>
        <input type="text" id="fBuscarDni" inputmode="numeric" maxlength="12" placeholder="Ej. 71991633" autocomplete="off">
        <div id="studentCard" style="margin-top:8px;"></div>
      </div>
      <div class="field">
        <label>Concepto (TUPA)</label>
        <select id="fConcepto" required><option value="">Selecciona un concepto…</option>${catalogOptions}</select>
      </div>
      <div class="grid2">
        <div class="field"><label>Monto a cobrar (S/)</label><input type="number" id="fMonto" step="0.10" min="0" required></div>
        <div class="field"><label>Método de pago</label>
          <select id="fMetodo"><option>Efectivo</option><option>Yape</option><option>Plin</option></select>
        </div>
      </div>
      <div class="grid2">
        <div class="field"><label>Apellidos y nombres del estudiante / usuario</label><input type="text" id="fAlumno" required placeholder="Ej. Quispe Mamani, Rosa"></div>
        <div class="field"><label>DNI</label><input type="text" id="fDni" maxlength="15" placeholder="Ej. 70123456"></div>
      </div>
      <div class="field"><label>Programa de estudios (opcional)</label><input type="text" id="fPrograma" placeholder="Ej. Computación e Informática"></div>
      <div class="field"><label>Observaciones (opcional)</label><textarea id="fObs"></textarea></div>
      <button class="btn btn-primary" type="submit">${ICONS.print} Emitir comprobante</button>
    </form>
  </div>

  <div class="card">
    <h2>${ICONS.list} Tus últimos comprobantes</h2>
    <div class="tbl-wrap">
    <table>
      <thead><tr><th>Folio</th><th>Fecha</th><th>Concepto</th><th>Estudiante</th><th class="num">Monto</th><th></th></tr></thead>
      <tbody>
        ${ myToday.slice(0,10).map(c=>`
          <tr>
            <td>${esc(c.folio)}</td><td>${fmtDate(c.fecha)}</td>
            <td>${esc(c.concepto)}</td><td>${esc(c.alumno)}</td>
            <td class="num">${fmt(c.monto)}</td>
            <td><button class="btn btn-ghost btn-sm" data-print="${c.id}">${ICONS.print}</button></td>
          </tr>`).join('') || `<tr><td colspan="6" class="empty">Aún no registras comprobantes hoy.</td></tr>` }
      </tbody>
    </table>
    </div>
  </div>
  <div id="receiptHost"></div>
  `;
}
function wireCaja(){
  const sel = document.getElementById('fConcepto');
  const montoEl = document.getElementById('fMonto');
  sel.onchange = ()=>{ const it = S.catalog.find(c=>c.id===sel.value); if(it) montoEl.value = it.monto; };

  // --- búsqueda de estudiante por DNI (Enter) ---
  const dniBox = document.getElementById('fBuscarDni');
  const card = document.getElementById('studentCard');
  async function buscarPorDni(){
    const dni = dniBox.value.replace(/\D/g,'');
    if(!dni){ return; }
    try{
      const data = await api('/estudiantes/dni/' + dni);
      const e = data.estudiante;
      S._semestre = e.semestre || '';
      document.getElementById('fAlumno').value = e.nombre;
      document.getElementById('fDni').value = e.dni;
      document.getElementById('fPrograma').value = e.programa;
      card.innerHTML = `<div class="notice info" style="margin:0;"><div>
        <b>${esc(e.nombre)}</b><br>
        DNI ${esc(e.dni)} · ${e.sexo==='F'?'Mujer':'Varón'}, ${esc(e.edad)} años · ${esc(e.semestre)} semestre · turno ${esc(e.turno)} · sección ${esc(e.seccion)}<br>
        <span class="muted">${esc(e.programa)}</span></div></div>`;
      sel.focus();
    }catch(err){
      S._semestre = '';
      card.innerHTML = `<div class="notice" style="margin:0;">${ICONS.warn}<div>${esc(err.message)} Puedes llenar los datos manualmente abajo.</div></div>`;
      document.getElementById('fAlumno').value = '';
      document.getElementById('fDni').value = dni;
      document.getElementById('fPrograma').value = '';
      document.getElementById('fAlumno').focus();
    }
  }
  dniBox.addEventListener('keydown', (ev)=>{
    if(ev.key === 'Enter'){ ev.preventDefault(); buscarPorDni(); }
  });
  if(!document.activeElement || document.activeElement === document.body) dniBox.focus();

  document.getElementById('formCaja').onsubmit = async (e)=>{
    e.preventDefault();
    const btn = e.target.querySelector('button[type=submit]');
    btn.disabled = true;
    try{
      const data = await api('/comprobantes', { method:'POST', body:{
        conceptoId: sel.value,
        monto: parseFloat(montoEl.value),
        metodoPago: document.getElementById('fMetodo').value,
        alumno: document.getElementById('fAlumno').value.trim(),
        dni: document.getElementById('fDni').value.trim(),
        programa: document.getElementById('fPrograma').value.trim(),
        semestre: S._semestre || '',
        observaciones: document.getElementById('fObs').value.trim(),
      }});
      toast('Comprobante ' + data.comprobante.folio + ' emitido');
      e.target.reset();
      S._semestre = '';
      await loadAll(true);
      openReceipt(data.comprobante);
    }catch(err){
      toast(err.message, true);
    }finally{
      btn.disabled = false;
    }
  };
  document.querySelectorAll('[data-print]').forEach(b=>{
    b.onclick = ()=>{ const c = S.comprobantes.find(x=>x.id===b.getAttribute('data-print')); if(c) openReceipt(c); };
  });
}
function openReceipt(c){
  const host = document.getElementById('receiptHost');
  if(!host) return;
  host.innerHTML = `
  <div class="modal-backdrop no-print" id="receiptBackdrop">
    <div class="modal wide">
      <div class="modal-head"><h3>Comprobante emitido</h3><button class="icon-btn" id="closeReceipt">${ICONS.close}</button></div>
      <div class="modal-body">
        <div id="print-area
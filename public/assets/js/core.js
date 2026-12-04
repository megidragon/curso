/* ==========================================================================
   core.js — Núcleo del curso: maquetación, navegación, progreso, tema,
   fórmulas (KaTeX) y componentes de las clases.
   Se carga en <head> (script clásico) DESPUÉS de curso-data.js.
   API pública: window.Curso
   ========================================================================== */
(function () {
  'use strict';

  const DATA = window.CURSO_DATA || { fases: [], listos: [] };
  const KATEX_VER = '0.16.11';
  const KATEX_CDN = 'https://cdn.jsdelivr.net/npm/katex@' + KATEX_VER + '/dist/';

  /* ---------- Registro de errores (lo leen las pruebas automáticas) ---------- */
  const errores = (window.__cursoErrores = window.__cursoErrores || []);
  window.addEventListener('error', function (e) {
    if (e && e.target && e.target !== window && (e.target.src || e.target.href)) {
      errores.push('Recurso no cargado: ' + (e.target.src || e.target.href));
      return;
    }
    errores.push('JS: ' + (e.message || e) + (e.filename ? ' @ ' + e.filename.split('/').pop() + ':' + e.lineno : ''));
  }, true);
  window.addEventListener('unhandledrejection', function (e) {
    errores.push('Promesa: ' + (e.reason && e.reason.message ? e.reason.message : e.reason));
  });

  /* ---------- Índice del curso ---------- */
  const listos = new Set(DATA.listos || []);
  const subs = [];            // lista lineal de submódulos en orden
  const porId = {};           // id -> {tipo, obj, fase, modulo}
  DATA.fases.forEach(function (f) {
    porId['F' + f.n] = { tipo: 'fase', obj: f };
    f.modulos.forEach(function (m) {
      porId[m.id] = { tipo: 'modulo', obj: m, fase: f };
      m.submodulos.forEach(function (s) {
        const info = { tipo: 'sub', obj: s, fase: f, modulo: m, indice: subs.length };
        porId[s.id] = info;
        subs.push(info);
      });
    });
  });

  /* Cursos distintos de Física llevan un prefijo en sus ids ('ia-0.1.1') y viven en su carpeta:
   *   clase  ia/fase0/0-1-1.html   ·   banco  assets/quiz/ia/0-1-1.js
   * Física no tiene prefijo ni carpeta (fase1/1-1-1.html, assets/quiz/1-1-1.js). */
  const PREFIJO = DATA.prefijo || '';
  const CARPETA = DATA.carpeta || '';
  function sinPrefijo(id) { return PREFIJO && id.indexOf(PREFIJO) === 0 ? id.slice(PREFIJO.length) : id; }
  function rutaSub(id) {
    const corto = sinPrefijo(id);
    return CARPETA + 'fase' + corto.split('.')[0] + '/' + corto.replace(/\./g, '-') + '.html';
  }
  function rutaQuiz(id) { return 'assets/quiz/' + CARPETA + sinPrefijo(id).replace(/\./g, '-') + '.js'; }
  /** Parámetro ?curso= para las páginas compartidas (examen.html, progreso.html). */
  const QCURSO = DATA.id && DATA.id !== 'fisica' ? 'curso=' + DATA.id : '';
  function rutaExamen(consulta) { const q = [QCURSO, consulta].filter(Boolean).join('&'); return 'examen.html' + (q ? '?' + q : ''); }
  function rutaProgreso() { return 'progreso.html' + (QCURSO ? '?' + QCURSO : ''); }
  /** Clave con la que se guarda el examen final de una fase ('F3' en Física, 'Fia-3' en otro curso). */
  function claveFase(n) { return 'F' + PREFIJO + n; }
  /** ¿Pertenece esta clave (id de clase o clave de examen) al curso cargado en la página? */
  function esDelCurso(clave) {
    clave = String(clave);
    if (porId[clave] && porId[clave].tipo === 'sub') return true;
    if (clave.charAt(0) === 'M') return !!(porId[clave.slice(1)] && porId[clave.slice(1)].tipo === 'modulo');
    if (clave.charAt(0) === 'F') { const r = clave.slice(1); return PREFIJO ? r.indexOf(PREFIJO) === 0 : /^\d+$/.test(r); }
    return false;
  }

  /* ---------- Utilidades ---------- */
  function el(tag, attrs, html) {
    const e = document.createElement(tag);
    if (attrs) for (const k in attrs) {
      if (k === 'class') e.className = attrs[k];
      else if (k === 'text') e.textContent = attrs[k];
      else if (k.slice(0, 2) === 'on' && typeof attrs[k] === 'function') e.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] !== undefined && attrs[k] !== null) e.setAttribute(k, attrs[k]);
    }
    if (html !== undefined) e.innerHTML = html;
    return e;
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  const SUP = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
  /** Formatea un número con `cifras` cifras significativas; notación científica legible si hace falta. */
  function fmt(x, cifras, opciones) {
    cifras = cifras || 4;
    if (x === null || x === undefined || typeof x !== 'number') return String(x);
    if (!isFinite(x)) return isNaN(x) ? '—' : (x > 0 ? '∞' : '−∞');
    if (x === 0) return '0';
    const ax = Math.abs(x);
    if (ax >= 1e5 || ax < 1e-3) {
      const partes = x.toExponential(Math.max(0, cifras - 1)).split('e');
      const ms = parseFloat(partes[0]).toString();
      const sup = String(parseInt(partes[1], 10)).split('').map(function (c) { return SUP[c] || c; }).join('');
      return ms.replace('-', '−') + '×10' + sup;
    }
    let s = parseFloat(x.toPrecision(cifras)).toString();
    if (opciones && opciones.fijo !== undefined) s = x.toFixed(opciones.fijo);
    return s.replace('-', '−');
  }

  /* ---------- Almacenamiento seguro ---------- */
  const store = {
    get: function (k, def) { try { const v = localStorage.getItem(k); return v === null ? def : JSON.parse(v); } catch (e) { return def; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ } }
  };

  /* ---------- Tema claro / oscuro ---------- */
  function temaPreferido() {
    const g = store.get('curso-tema', null);
    if (g === 'claro' || g === 'oscuro') return g;
    try { return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'oscuro' : 'claro'; } catch (e) { return 'claro'; }
  }
  function aplicarTema(t) {
    document.documentElement.setAttribute('data-tema', t);
  }
  aplicarTema(temaPreferido());
  function alternarTema() {
    const t = document.documentElement.getAttribute('data-tema') === 'oscuro' ? 'claro' : 'oscuro';
    aplicarTema(t);
    store.set('curso-tema', t);
    emitir('tema', t);
  }

  /* ---------- Eventos simples ---------- */
  const oyentes = {};
  function on(ev, fn) { (oyentes[ev] = oyentes[ev] || []).push(fn); }
  function emitir(ev, dato) { (oyentes[ev] || []).forEach(function (fn) { try { fn(dato); } catch (e) { errores.push('Evento ' + ev + ': ' + e.message); console.error(e); } }); }

  /* ---------- Servidor Node.js (opcional) ----------
   * Si la página se sirve por http(s) desde el servidor del curso, el progreso y los intentos
   * se guardan en la base de datos de la cuenta del usuario. Abriendo los archivos directamente
   * (file://) o sin sesión, todo se guarda solo en este navegador (localStorage). */
  const servidor = { activo: /^https?:$/.test(location.protocol), comprobado: false, usuario: null, registroAbierto: true };
  const CLAVE_ANON = 'curso-fisica-progreso-v2';
  const CLAVE_UID = 'curso-fisica-ultimo-uid';
  const CLAVE_PEND = 'curso-fisica-pendientes';
  let claveProg = CLAVE_ANON;
  if (servidor.activo) { const uid0 = store.get(CLAVE_UID, null); if (uid0) claveProg = 'curso-fisica-u' + uid0; }
  const colaSesion = [];

  function api(metodo, ruta, datos) {
    const op = { method: metodo, credentials: 'same-origin', headers: {} };
    if (datos !== undefined) { op.headers['Content-Type'] = 'application/json'; op.body = JSON.stringify(datos); }
    return fetch(ruta, op).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (!r.ok) { const e = new Error(j.error || ('Error HTTP ' + r.status)); e.estado = r.status; throw e; }
        return j;
      });
    });
  }
  function encolarPendiente(ruta, datos) {
    const l = store.get(CLAVE_PEND, []);
    l.push({ ruta: ruta, datos: datos, uid: servidor.usuario ? servidor.usuario.id : null, t: Date.now() });
    store.set(CLAVE_PEND, l.slice(-300));
  }
  function vaciarPendientes() {
    if (!servidor.usuario) return;
    const l = store.get(CLAVE_PEND, []);
    if (!l.length) return;
    const mios = l.filter(function (x) { return x.uid === servidor.usuario.id; });
    store.set(CLAVE_PEND, l.filter(function (x) { return x.uid !== servidor.usuario.id; }));
    mios.forEach(function (x) { api('POST', x.ruta, x.datos).catch(function (e) { if (e.estado === undefined || e.estado >= 500) encolarPendiente(x.ruta, x.datos); }); });
  }
  function remoto(ruta, datos, critico) {
    if (!servidor.usuario || !ruta) return;
    api('POST', ruta, datos).catch(function (e) {
      if (critico && (e.estado === undefined || e.estado >= 500)) encolarPendiente(ruta, datos);
      console.warn('[curso] No se pudo guardar en el servidor (' + ruta + '): ' + e.message);
    });
  }
  function comprobarSesion() {
    if (!servidor.activo) { servidor.comprobado = true; return Promise.resolve(null); }
    return api('GET', '/api/sesion').then(function (d) {
      servidor.usuario = d.usuario || null;
      servidor.registroAbierto = d.registroAbierto !== false;
      if (!servidor.usuario) { claveProg = CLAVE_ANON; store.set(CLAVE_UID, null); return; }
      claveProg = 'curso-fisica-u' + servidor.usuario.id;
      store.set(CLAVE_UID, servidor.usuario.id);
      return api('GET', '/api/progreso').then(function (p) {
        store.set(claveProg, { subs: p.subs || {}, examenes: p.examenes || {}, ultimo: p.ultimo || null });
      }).catch(function () { /* se usa la copia local */ });
    }).catch(function () {
      // Sitio estático sin API (p. ej. otro servidor web): modo local.
      servidor.activo = false; servidor.usuario = null; claveProg = CLAVE_ANON;
    }).then(function () {
      servidor.comprobado = true;
      colaSesion.splice(0).forEach(function (c) {
        const p = progreso.todo(); c[0](p); store.set(claveProg, p);
        remoto(c[1], c[2], c[3]);
      });
      vaciarPendientes();
      emitir('sesion', servidor.usuario);
      emitir('progreso', progreso.todo());
    });
  }

  /* ---------- Progreso ---------- */
  function vacio() { return { subs: {}, examenes: {}, ultimo: null, intentos: [] }; }
  function subDe(p, id) { p.subs[id] = p.subs[id] || {}; return p.subs[id]; }
  /** Texto plano (sin HTML) para guardar enunciados y respuestas en el historial. */
  function textoPlano(html, max) {
    const d = document.createElement('div'); d.innerHTML = String(html || '');
    d.querySelectorAll('.katex-mathml').forEach(function (m) { m.remove(); });
    return (d.textContent || '').replace(/\s+/g, ' ').trim().slice(0, max || 600);
  }
  const progreso = {
    todo: function () { const p = store.get(claveProg, null) || vacio(); p.subs = p.subs || {}; p.examenes = p.examenes || {}; p.intentos = p.intentos || []; return p; },
    guardar: function (p) { store.set(claveProg, p); emitir('progreso', p); },
    get: function (id) { return this.todo().subs[id] || {}; },
    /** Aplica un cambio local y, si hay sesión, lo envía al servidor. */
    accion: function (aplicar, ruta, datos, critico) {
      const p = this.todo(); aplicar(p); this.guardar(p);
      if (servidor.activo && !servidor.comprobado) { colaSesion.push([aplicar, ruta, datos, critico]); return; }
      remoto(ruta, datos, critico);
    },
    visitar: function (id) {
      this.accion(function (p) {
        const s = subDe(p, id), a = Date.now();
        s.visitado = true; s.visitas = (s.visitas || 0) + 1; s.ultimaVisita = a; s.primeraVisita = s.primeraVisita || a; p.ultimo = id;
      }, '/api/progreso/visita', { sub: id });
    },
    seccionVista: function (id, sec) {
      if ((this.get(id).secciones || []).indexOf(sec) >= 0) return;
      this.accion(function (p) { const s = subDe(p, id); s.secciones = s.secciones || []; if (s.secciones.indexOf(sec) < 0) s.secciones.push(sec); }, '/api/progreso/seccion', { sub: id, seccion: sec });
    },
    /** Suma tiempo de estudio (segundos). El envío al servidor lo hace el contador de tiempo con sendBeacon. */
    sumarTiempo: function (id, seg) { const p = this.todo(); const s = subDe(p, id); s.tiempo = (s.tiempo || 0) + seg; store.set(claveProg, p); },
    /** info: {correctas, total, duracion (s), detalle: [{n, tipo, sub, enunciado, respuesta, esperada, ok}]} */
    registrarQuiz: function (id, frac, info) {
      info = info || {};
      const it = registroIntento('quiz', id, frac, info);
      this.accion(function (p) {
        const s = subDe(p, id);
        s.quiz = s.quiz || { mejor: 0, intentos: 0 };
        s.quiz.intentos++; s.quiz.ultimo = frac; s.quiz.mejor = Math.max(s.quiz.mejor || 0, frac);
        if (s.quiz.mejor >= 0.7) s.completado = true;
        p.intentos.unshift(it); p.intentos = p.intentos.slice(0, 300);
      }, '/api/intentos', { tipo: 'quiz', clave: id, correctas: it.correctas, total: it.total, duracion: it.duracion, detalle: it.detalle }, true);
    },
    registrarExamen: function (clave, frac, info) {
      info = info || {};
      const it = registroIntento('examen', clave, frac, info);
      this.accion(function (p) {
        const ex = p.examenes[clave] || { mejor: 0, intentos: 0 };
        ex.intentos++; ex.ultimo = frac; ex.mejor = Math.max(ex.mejor || 0, frac); ex.fecha = Date.now();
        p.examenes[clave] = ex;
        p.intentos.unshift(it); p.intentos = p.intentos.slice(0, 300);
      }, '/api/intentos', { tipo: 'examen', clave: clave, correctas: it.correctas, total: it.total, duracion: it.duracion, detalle: it.detalle }, true);
    },
    /** Última clase visitada de ESTE curso (la cuenta guarda una sola «última» para todos los cursos). */
    ultimoDelCurso: function () {
      const p = this.todo();
      if (p.ultimo && porId[p.ultimo] && porId[p.ultimo].tipo === 'sub') return p.ultimo;
      let mejor = null, t = 0;
      subs.forEach(function (info) { const s = p.subs[info.obj.id]; if (s && s.visitado && (s.ultimaVisita || 1) > t) { t = s.ultimaVisita || 1; mejor = info.obj.id; } });
      return mejor;
    },
    estado: function (id) {
      const s = this.get(id);
      if (s.completado) return 'ok';
      if (s.visitado) return 'visto';
      return 'pend';
    },
    resumen: function (filtro) {
      let total = 0, ok = 0, vistos = 0;
      const self = this;
      subs.forEach(function (info) {
        if (filtro && !filtro(info)) return;
        total++;
        const e = self.estado(info.obj.id);
        if (e === 'ok') ok++;
        if (e !== 'pend') vistos++;
      });
      return { total: total, completados: ok, vistos: vistos };
    },
    /** Historial de intentos: del servidor si hay sesión, si no, el guardado en el navegador. Devuelve una promesa. */
    intentos: function (filtro) {
      filtro = filtro || {};
      if (servidor.usuario) {
        const q = new URLSearchParams(); if (filtro.tipo) q.set('tipo', filtro.tipo); if (filtro.clave) q.set('clave', filtro.clave); q.set('limite', filtro.limite || 500);
        return api('GET', '/api/intentos?' + q.toString()).then(function (r) { return r.intentos; });
      }
      const l = this.todo().intentos.filter(function (it) { return (!filtro.tipo || it.tipo === filtro.tipo) && (!filtro.clave || it.clave === filtro.clave); })
        .map(function (it, i) { return Object.assign({ id: 'L' + i }, it); });
      return Promise.resolve(l);
    },
    intento: function (id) {
      if (servidor.usuario && !/^L/.test(String(id))) return api('GET', '/api/intentos/' + id);
      const l = this.todo().intentos;
      return Promise.resolve(l[parseInt(String(id).slice(1), 10)] || null);
    },
    /** Copia local sin cuenta (para importarla al iniciar sesión). */
    local: function () { const p = store.get(CLAVE_ANON, null) || vacio(); p.intentos = p.intentos || []; return p; },
    hayLocal: function () { const p = this.local(); return Object.keys(p.subs || {}).length > 0 || p.intentos.length > 0; },
    borrarLocal: function () { store.set(CLAVE_ANON, vacio()); },
    reiniciar: function () { store.set(claveProg, vacio()); emitir('progreso', null); }
  };
  function registroIntento(tipo, clave, frac, info) {
    const total = info.total || 0, correctas = info.correctas !== undefined ? info.correctas : Math.round(frac * total);
    return {
      tipo: tipo, clave: clave, correctas: correctas, total: total, puntuacion: total ? correctas / total : frac,
      duracion: info.duracion !== undefined ? Math.round(info.duracion) : null, fecha: Date.now(),
      detalle: (info.detalle || []).map(function (q) {
        return { n: q.n, tipo: q.tipo, sub: q.sub || '', enunciado: textoPlano(q.enunciado, 600), respuesta: textoPlano(q.respuesta, 300), esperada: textoPlano(q.esperada, 300), ok: !!q.ok };
      })
    };
  }

  /* ---------- Cuenta (para cuenta.html, progreso.html y admin.html) ---------- */
  const cuenta = {
    api: api,
    entrar: function (usuario, clave) { return api('POST', '/api/login', { usuario: usuario, clave: clave }).then(trasEntrar); },
    registrar: function (usuario, nombre, clave) { return api('POST', '/api/registro', { usuario: usuario, nombre: nombre, clave: clave }).then(trasEntrar); },
    salir: function () {
      return api('POST', '/api/logout', {}).catch(function () { }).then(function () {
        servidor.usuario = null; claveProg = CLAVE_ANON; store.set(CLAVE_UID, null); emitir('sesion', null); emitir('progreso', progreso.todo());
      });
    },
    /** Sube a la cuenta el progreso que se hizo en este navegador sin sesión. */
    importarLocal: function () {
      const l = progreso.local();
      return api('POST', '/api/progreso/importar', { subs: l.subs, intentos: l.intentos, ultimo: l.ultimo }).then(function (r) {
        progreso.borrarLocal();
        if (r.progreso) store.set(claveProg, { subs: r.progreso.subs, examenes: r.progreso.examenes, ultimo: r.progreso.ultimo });
        emitir('progreso', progreso.todo());
        return r;
      });
    }
  };
  function trasEntrar(r) {
    servidor.usuario = r.usuario; servidor.comprobado = true;
    claveProg = 'curso-fisica-u' + r.usuario.id; store.set(CLAVE_UID, r.usuario.id);
    return api('GET', '/api/progreso').then(function (p) {
      store.set(claveProg, { subs: p.subs, examenes: p.examenes, ultimo: p.ultimo });
      emitir('sesion', servidor.usuario); emitir('progreso', progreso.todo());
      return r.usuario;
    });
  }

  /* ---------- Tiempo de estudio (solo en las clases) ---------- */
  function contarTiempo(id) {
    let acumulado = 0, desde = document.hidden ? null : Date.now(), ultimaActividad = Date.now();
    const INACTIVO = 5 * 60 * 1000;
    ['scroll', 'pointermove', 'keydown', 'pointerdown', 'input'].forEach(function (ev) { window.addEventListener(ev, function () { ultimaActividad = Date.now(); }, { passive: true }); });
    function cortar() {
      if (desde === null) return;
      const ahora = Date.now();
      acumulado += Math.max(0, Math.min(ahora, ultimaActividad + INACTIVO) - desde) / 1000;
      desde = document.hidden ? null : ahora;
    }
    function enviar() {
      cortar();
      const seg = Math.floor(acumulado);
      if (seg < 5) return;
      acumulado -= seg;
      progreso.sumarTiempo(id, seg);
      if (servidor.usuario && navigator.sendBeacon) {
        try { navigator.sendBeacon('/api/progreso/tiempo', new Blob([JSON.stringify({ sub: id, segundos: seg })], { type: 'text/plain' })); } catch (e) { /* */ }
      }
    }
    document.addEventListener('visibilitychange', function () { if (document.hidden) enviar(); else { desde = Date.now(); ultimaActividad = Date.now(); } });
    window.addEventListener('pagehide', enviar);
    setInterval(function () { if (!document.hidden) enviar(); }, 120000);
  }

  /* ---------- KaTeX ---------- */
  const MACROS = {
    '\\R': '\\mathbb{R}', '\\C': '\\mathbb{C}', '\\N': '\\mathbb{N}', '\\Z': '\\mathbb{Z}', '\\Q': '\\mathbb{Q}',
    '\\vb': '\\mathbf{#1}', '\\vu': '\\hat{\\mathbf{#1}}',
    '\\dd': '\\mathrm{d}',
    '\\dv': '\\frac{\\mathrm{d} #1}{\\mathrm{d} #2}',
    '\\pdv': '\\frac{\\partial #1}{\\partial #2}',
    '\\abs': '\\left|#1\\right|', '\\norm': '\\left\\lVert #1 \\right\\rVert',
    '\\mel': '\\left\\langle #1 \\middle| #2 \\middle| #3 \\right\\rangle',
    '\\expval': '\\left\\langle #1 \\right\\rangle',
    '\\comm': '\\left[ #1, #2 \\right]', '\\acomm': '\\left\\{ #1, #2 \\right\\}',
    '\\Tr': '\\operatorname{Tr}', '\\tr': '\\operatorname{tr}', '\\sgn': '\\operatorname{sgn}', '\\Res': '\\operatorname{Res}',
    '\\sen': '\\operatorname{sen}', '\\senh': '\\operatorname{senh}', '\\arcsen': '\\operatorname{arcsen}',
    '\\grad': '\\nabla', '\\divg': '\\nabla\\cdot', '\\rot': '\\nabla\\times',
    '\\e': '\\mathrm{e}', '\\ii': '\\mathrm{i}',
    '\\order': '\\mathcal{O}\\left( #1 \\right)',
    '\\slashed': '\\cancel{#1}',
    '\\cte': '\\text{cte}'
  };
  const katexOpciones = {
    delimiters: [
      { left: '$$', right: '$$', display: true },
      { left: '\\[', right: '\\]', display: true },
      { left: '\\(', right: '\\)', display: false },
      { left: '$', right: '$', display: false }
    ],
    ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code', 'option', 'input'],
    ignoredClasses: ['sin-math'],
    throwOnError: false,
    strict: 'ignore',
    trust: false,
    macros: MACROS,
    errorCallback: function (msg, err) { errores.push('KaTeX: ' + msg + ' ' + (err && err.message ? err.message : '')); }
  };
  let katexListo = false;
  const colaMath = [];
  function cargarKatex() {
    const base = DATA.katexLocal ? (raiz() + '/assets/vendor/katex/') : KATEX_CDN;
    const css = document.createElement('link');
    css.rel = 'stylesheet'; css.href = base + 'katex.min.css';
    document.head.appendChild(css);
    const s1 = document.createElement('script');
    s1.src = base + 'katex.min.js';
    s1.onload = function () {
      const s2 = document.createElement('script');
      s2.src = base + 'contrib/auto-render.min.js';
      s2.onload = function () {
        katexListo = true;
        const ejecutar = function () {
          renderMath(document.body);
          colaMath.splice(0).forEach(function (f) { f(); });
          emitir('math', null);
        };
        if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ejecutar);
        else ejecutar();
      };
      s2.onerror = function () { errores.push('No se pudo cargar auto-render de KaTeX'); };
      document.head.appendChild(s2);
    };
    s1.onerror = function () { errores.push('No se pudo cargar KaTeX (¿sin conexión?)'); document.documentElement.classList.add('sin-katex'); };
    document.head.appendChild(s1);
  }
  function renderMath(nodo) {
    if (!nodo) return;
    if (!katexListo || !window.renderMathInElement) { colaMath.push(function () { renderMath(nodo); }); return; }
    try { window.renderMathInElement(nodo, katexOpciones); } catch (e) { errores.push('KaTeX render: ' + e.message); }
  }
  /** Devuelve HTML de una fórmula (si KaTeX no está aún cargado, devuelve el texto). */
  function tex(str, display) {
    str = String(str).trim();
    const m = str.match(/^\$\$([\s\S]*)\$\$$/) || str.match(/^\$([^$]*)\$$/) || str.match(/^\\\(([\s\S]*)\\\)$/) || str.match(/^\\\[([\s\S]*)\\\]$/);
    if (m) str = m[1];
    if (katexListo && window.katex) {
      try { return window.katex.renderToString(str, { displayMode: !!display, throwOnError: false, strict: 'ignore', macros: MACROS }); }
      catch (e) { errores.push('KaTeX: ' + e.message); }
    }
    return '<span class="tex-pendiente">' + esc(str) + '</span>';
  }
  /** Escribe una fórmula en un elemento (ahora o cuando KaTeX termine de cargar). */
  function texEn(nodo, str, display) {
    if (typeof nodo === 'string') nodo = document.querySelector(nodo);
    if (!nodo) return;
    if (katexListo && window.katex) { nodo.innerHTML = tex(str, display); }
    else { nodo.textContent = str; colaMath.push(function () { nodo.innerHTML = tex(str, display); }); }
  }

  /* ---------- Ruta raíz ---------- */
  function raiz() {
    const b = document.body;
    const r = (b && b.getAttribute('data-root')) || (document.documentElement.getAttribute('data-root')) || '.';
    return r.replace(/\/$/, '');
  }
  function url(rel) { return raiz() + '/' + rel; }

  /* ---------- Iconos ---------- */
  const ICONOS = {
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
    luna: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
    sol: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    lupa: '<svg class="lupa" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    flecha: '<svg class="sb-flecha" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
    ok: '<svg class="estado estado-ok" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="currentColor"/><path d="M7 12.5l3.2 3.2L17 9" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    visto: '<svg class="estado estado-visto" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/></svg>',
    pend: '<svg class="estado estado-pend" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>',
    logo: '<svg class="marca-logo" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="var(--primary)"/><path d="M4.5 19c3.2-9 6.4-9 9.6-1.5s6.4 7.5 9.6-1.5" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><circle cx="24" cy="12" r="3" fill="#fbbf24"/></svg>'
  };
  function iconoEstado(id) { return ICONOS[progreso.estado(id)].replace('<svg ', '<svg data-estado-id="' + id + '" '); }

  /* ---------- Construcción de la interfaz ---------- */
  /** Páginas de la plataforma (catálogo, cuenta, cursos sin estructura) no cargan curso-data.js. */
  const enCurso = DATA.fases.length > 0;
  const PLATAFORMA = 'Aula Morkuler';
  function inicioCurso() { return url(DATA.inicio || 'fisica.html'); }

  function construirTopbar() {
    const t = el('header', { class: 'topbar' });
    t.innerHTML =
      (enCurso ? '<button class="btn-icono menu-btn" aria-label="Abrir índice del curso">' + ICONOS.menu + '</button>' : '') +
      (enCurso
        ? '<a class="marca" href="' + inicioCurso() + '">' + ICONOS.logo + '<span class="txt">' + esc(DATA.tituloCorto || 'Curso') + '<small>' + PLATAFORMA + '</small></span></a>' +
          '<nav class="enlaces"><a href="' + url('index.html') + '">Cursos</a>' + (DATA.herramientas === false ? '' : '<a href="' + url('herramientas.html') + '">Herramientas</a>') +
          '<a href="' + url(rutaExamen()) + '">Exámenes</a><a href="' + url(rutaProgreso()) + '">Mi progreso</a></nav>'
        : '<a class="marca" href="' + url('index.html') + '">' + ICONOS.logo + '<span class="txt">' + PLATAFORMA + '<small>Cursos interactivos</small></span></a>' +
          '<nav class="enlaces"><a href="' + url('index.html') + '">Cursos</a></nav>') +
      '<span class="espacio"></span>' +
      (enCurso ? '<div class="buscador">' + ICONOS.lupa + '<input type="search" placeholder="Buscar tema… (p. ej. «' + esc(DATA.ejemploBusqueda || 'Fourier') + '»)" aria-label="Buscar en el curso"><div class="resultados" role="listbox"></div></div>' : '') +
      '<div class="usuario-zona"></div>' +
      '<button class="btn-icono tema-btn" aria-label="Cambiar tema claro/oscuro"></button>';
    document.body.insertBefore(t, document.body.firstChild);
    const temaBtn = t.querySelector('.tema-btn');
    const pintarTema = function () { temaBtn.innerHTML = document.documentElement.getAttribute('data-tema') === 'oscuro' ? ICONOS.sol : ICONOS.luna; };
    pintarTema();
    temaBtn.addEventListener('click', function () { alternarTema(); pintarTema(); });
    if (enCurso) {
      t.querySelector('.menu-btn').addEventListener('click', function () { document.body.classList.toggle('menu-abierto'); });
      construirBuscador(t.querySelector('.buscador'));
    }
    pintarUsuario();
    on('sesion', pintarUsuario);
  }

  /** Zona de usuario en la barra superior (iniciar sesión / menú de la cuenta). */
  function pintarUsuario() {
    const z = document.querySelector('.topbar .usuario-zona');
    if (!z) return;
    if (!servidor.activo || !servidor.comprobado) { z.innerHTML = servidor.activo ? '' : ''; return; }
    const u = servidor.usuario;
    if (!u) {
      z.innerHTML = '<a class="btn btn-peq btn-primario" href="' + url('cuenta.html') + '?volver=' + encodeURIComponent(location.pathname + location.search) + '">Iniciar sesión</a>';
      return;
    }
    const ini = (u.nombre || u.usuario).trim().charAt(0).toUpperCase();
    z.innerHTML = '<button class="usuario-btn" type="button" aria-haspopup="true" aria-expanded="false"><span class="avatar">' + esc(ini) + '</span><span class="u-nombre">' + esc(u.nombre) + '</span></button>' +
      '<div class="menu-usuario" role="menu"><div class="mu-cab"><strong>' + esc(u.nombre) + '</strong><span>@' + esc(u.usuario) + (u.rol === 'admin' ? ' · administrador' : '') + '</span></div>' +
      '<a role="menuitem" href="' + url('index.html') + '">📚 Mis cursos</a>' +
      (enCurso ? '<a role="menuitem" href="' + url(rutaProgreso()) + '">📈 Mi progreso en este curso</a>' : '') +
      (u.rol === 'admin' ? '<a role="menuitem" href="' + url('admin.html') + '">🛠 Administración</a>' : '') +
      '<a role="menuitem" href="' + url('cuenta.html') + '">⚙ Mi cuenta</a>' +
      '<button role="menuitem" type="button" class="mu-salir">↩ Cerrar sesión</button></div>';
    const b = z.querySelector('.usuario-btn'), m = z.querySelector('.menu-usuario');
    b.addEventListener('click', function (e) { e.stopPropagation(); const ab = m.classList.toggle('abierto'); b.setAttribute('aria-expanded', ab); });
    document.addEventListener('click', function (e) { if (!z.contains(e.target)) { m.classList.remove('abierto'); b.setAttribute('aria-expanded', 'false'); } });
    z.querySelector('.mu-salir').addEventListener('click', function () { cuenta.salir().then(function () { aviso('Sesión cerrada'); setTimeout(function () { location.reload(); }, 400); }); });
  }

  /** Actualiza iconos de estado y barras de progreso cuando cambia el progreso. */
  function refrescarEstados() {
    document.querySelectorAll('[data-estado-id]').forEach(function (e) {
      const id = e.getAttribute('data-estado-id');
      const nuevo = document.createElement('span'); nuevo.innerHTML = iconoEstado(id);
      const svg = nuevo.firstChild; svg.setAttribute('data-estado-id', id);
      e.replaceWith(svg);
    });
    const r = progreso.resumen();
    const sp = document.querySelector('.sb-progreso');
    if (sp) {
      const pct = r.total ? Math.round(100 * r.completados / r.total) : 0;
      sp.querySelector('.etq span:last-child').textContent = r.completados + ' / ' + r.total;
      const bar = sp.querySelector('.barra'); bar.classList.toggle('ok', pct >= 100); bar.querySelector('i').style.width = pct + '%';
    }
    const id = document.body.getAttribute('data-id');
    if (id) {
      const vistas = progreso.get(id).secciones || [];
      document.querySelectorAll('.etapas a[data-sec]').forEach(function (a) { if (vistas.indexOf(a.getAttribute('data-sec')) >= 0) a.classList.add('hecho'); });
    }
  }

  function normalizar(s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function construirBuscador(caja) {
    const input = caja.querySelector('input');
    const res = caja.querySelector('.resultados');
    let activos = [], idx = -1;
    function buscar() {
      const q = normalizar(input.value.trim());
      res.innerHTML = '';
      idx = -1;
      if (q.length < 2) { res.classList.remove('abierto'); return; }
      const terms = q.split(/\s+/);
      activos = subs.filter(function (info) {
        const s = info.obj;
        const hay = normalizar(s.id + ' ' + s.titulo + ' ' + s.descripcion + ' ' + info.modulo.titulo);
        return terms.every(function (t) { return hay.indexOf(t) >= 0; });
      }).slice(0, 12);
      if (!activos.length) { res.innerHTML = '<div class="r-vacio">Sin resultados para «' + esc(input.value) + '».</div>'; }
      activos.forEach(function (info) {
        const s = info.obj;
        const listo = listos.has(s.id);
        const a = el('a', { href: listo ? url(rutaSub(s.id)) : '#', role: 'option' });
        a.innerHTML = '<span class="r-id">' + s.id + '</span>' + esc(s.titulo) + (listo ? '' : ' <span class="etq-prep">(en preparación)</span>') +
          '<span class="r-desc">' + esc(s.descripcion) + '</span>';
        if (!listo) a.addEventListener('click', function (e) { e.preventDefault(); aviso('Esta clase aún está en preparación.'); });
        res.appendChild(a);
      });
      res.classList.add('abierto');
    }
    input.addEventListener('input', buscar);
    input.addEventListener('focus', buscar);
    input.addEventListener('keydown', function (e) {
      const items = res.querySelectorAll('a');
      if (e.key === 'ArrowDown') { idx = Math.min(items.length - 1, idx + 1); e.preventDefault(); }
      else if (e.key === 'ArrowUp') { idx = Math.max(0, idx - 1); e.preventDefault(); }
      else if (e.key === 'Enter') { if (items[Math.max(0, idx)]) items[Math.max(0, idx)].click(); return; }
      else if (e.key === 'Escape') { res.classList.remove('abierto'); input.blur(); return; }
      items.forEach(function (a, i) { a.classList.toggle('activo', i === idx); });
    });
    document.addEventListener('click', function (e) { if (!caja.contains(e.target)) res.classList.remove('abierto'); });
  }

  function construirSidebar(idActual) {
    const sb = el('nav', { class: 'sidebar', 'aria-label': 'Índice del curso' });
    const r = progreso.resumen();
    const pct = r.total ? Math.round(100 * r.completados / r.total) : 0;
    let html = '<div class="sb-progreso"><div class="etq"><span>Progreso del curso</span><span>' + r.completados + ' / ' + r.total + '</span></div>' +
      '<div class="barra' + (pct >= 100 ? ' ok' : '') + '"><i style="width:' + pct + '%"></i></div></div>';
    const actual = idActual ? porId[idActual] : null;
    DATA.fases.forEach(function (f) {
      const abiertaF = actual && actual.fase && actual.fase.n === f.n;
      html += '<div class="sb-fase' + (abiertaF ? ' abierto' : '') + '" style="--fase-color:' + f.color + '">' +
        '<button>' + ICONOS.flecha + '<span><span class="num">Fase ' + f.n + '</span> · ' + esc(f.titulo) + '</span></button><div class="sb-hijos">';
      f.modulos.forEach(function (m) {
        const abiertoM = actual && actual.modulo && actual.modulo.id === m.id;
        html += '<div class="sb-modulo' + (abiertoM ? ' abierto' : '') + '"><button>' + ICONOS.flecha + '<span class="mid">' + m.id + '</span><span>' + esc(m.titulo) + '</span></button><div class="sb-hijos">';
        m.submodulos.forEach(function (s) {
          const listo = listos.has(s.id);
          const cls = 'sb-sub' + (s.id === idActual ? ' actual' : '') + (listo ? '' : ' no-listo');
          html += listo
            ? '<a class="' + cls + '" href="' + url(rutaSub(s.id)) + '"><span class="sid">' + s.id + '</span><span>' + esc(s.titulo) + '</span>' + iconoEstado(s.id) + '</a>'
            : '<span class="' + cls + '" title="En preparación"><span class="sid">' + s.id + '</span><span>' + esc(s.titulo) + '</span></span>';
        });
        const algunoListo = m.submodulos.some(function (s) { return listos.has(s.id); });
        if (algunoListo) html += '<a class="sb-examen" href="' + url(rutaExamen('modulo=' + m.id)) + '">✎ Examen del módulo ' + m.id + '</a>';
        html += '</div></div>';
      });
      html += '</div></div>';
    });
    sb.innerHTML = html;
    sb.addEventListener('click', function (e) {
      const b = e.target.closest('button');
      if (b && b.parentElement && (b.parentElement.classList.contains('sb-fase') || b.parentElement.classList.contains('sb-modulo'))) {
        b.parentElement.classList.toggle('abierto');
      }
    });
    document.body.insertBefore(sb, document.body.children[1] || null);
    const velo = el('div', { class: 'velo' });
    velo.addEventListener('click', function () { document.body.classList.remove('menu-abierto'); });
    document.body.appendChild(velo);
    // desplazar el elemento actual a la vista
    const act = sb.querySelector('.sb-sub.actual');
    if (act) setTimeout(function () { act.scrollIntoView({ block: 'center' }); }, 0);
  }

  function slug(s) { return normalizar(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60); }

  function construirLeccion(id) {
    const info = porId[id];
    const articulo = document.querySelector('article.leccion') || document.querySelector('main');
    if (!info || !articulo) { if (id) errores.push('Id de lección desconocido: ' + id); return; }
    document.documentElement.style.setProperty('--fase-color', info.fase.color);
    document.title = id + ' ' + info.obj.titulo + ' · ' + (DATA.tituloCorto || 'Curso');

    // Cabecera: migas + etiqueta
    const cab = articulo.querySelector('.leccion-cabecera');
    if (cab) {
      const migas = el('div', { class: 'migas' });
      migas.innerHTML = '<a href="' + url('index.html') + '">Cursos</a><span class="sep">›</span>' +
        '<a href="' + inicioCurso() + '">' + esc(DATA.tituloCorto || 'Curso') + '</a><span class="sep">›</span>' +
        '<a href="' + inicioCurso() + '#fase-' + info.fase.n + '">Fase ' + info.fase.n + '</a><span class="sep">›</span>' +
        '<span>Módulo ' + info.modulo.id + ': ' + esc(info.modulo.titulo) + '</span>';
      cab.insertBefore(migas, cab.firstChild);
      if (!cab.querySelector('.etiqueta-id')) {
        const etq = el('span', { class: 'etiqueta-id', text: 'Submódulo ' + id });
        cab.insertBefore(etq, migas.nextSibling);
      }
      // Versión Markdown de la clase (la genera _dev/cursos/ia/markdown.py a partir de esta misma página)
      if (DATA.markdown && !cab.querySelector('.descarga-md')) {
        const corto = sinPrefijo(id).replace(/\./g, '-');
        const caja = el('div', { class: 'descarga-md' });
        caja.appendChild(el('a', { class: 'btn btn-peq', href: url(CARPETA + 'md/' + corto + '.md'), download: id + '.md',
          title: 'Toda la clase en un archivo de texto Markdown: explicación, fórmulas, código con su salida, ejercicios y cuestionario con respuestas',
          text: '⬇ Descargar la clase en Markdown' }));
        cab.appendChild(caja);
      }
    }

    // Numerar etapas y construir el indicador
    const etapas = Array.prototype.slice.call(articulo.querySelectorAll('section.etapa'));
    let n = 0;
    const indicador = el('nav', { class: 'etapas', 'aria-label': 'Etapas de la clase' });
    const vistas = (progreso.get(id).secciones || []);
    etapas.forEach(function (sec) {
      const h2 = sec.querySelector('h2');
      if (!sec.id) sec.id = slug(h2 ? h2.textContent : 'etapa-' + n);
      n++;
      if (h2 && !h2.querySelector('.num-etapa')) h2.insertAdjacentHTML('afterbegin', '<span class="num-etapa">' + n + '</span>');
      const nombre = sec.getAttribute('data-corto') || (h2 ? h2.textContent.replace(/^\d+\s*\.?\s*/, '').replace(/^\d+/, '').trim() : sec.id);
      const a = el('a', { href: '#' + sec.id, 'data-sec': sec.id });
      a.innerHTML = '<span class="n">' + n + '</span><span>' + esc(nombre.length > 26 ? nombre.slice(0, 25) + '…' : nombre) + '</span>';
      if (vistas.indexOf(sec.id) >= 0) a.classList.add('hecho');
      indicador.appendChild(a);
    });
    if (cab && etapas.length) cab.appendChild(indicador);

    // Índice lateral (TOC)
    const toc = el('aside', { class: 'toc', 'aria-label': 'En esta página' });
    toc.innerHTML = '<div class="toc-titulo">En esta clase</div>';
    articulo.querySelectorAll('h2, h3').forEach(function (h) {
      if (h.closest('.quiz, .lab, .ejemplo, .ejercicio, .caja, .derivacion')) return;
      if (!h.id) h.id = (h.closest('section') && h.tagName === 'H2' && h.closest('section').id) ? h.closest('section').id + '-t' : slug(h.textContent);
      const a = el('a', { href: '#' + h.id, class: h.tagName === 'H3' ? 'n3' : 'n2' });
      a.textContent = h.textContent.replace(/^\d+(?=\D)/, function (m) { return m + '. '; });
      toc.appendChild(a);
    });
    document.body.appendChild(toc);
    document.body.classList.add('con-toc');

    // Observador de desplazamiento: resalta etapa/índice y marca secciones vistas
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (en) {
          if (!en.isIntersecting) return;
          const sid = en.target.id;
          indicador.querySelectorAll('a').forEach(function (a) { a.classList.toggle('activo', a.getAttribute('data-sec') === sid); });
          toc.querySelectorAll('a').forEach(function (a) {
            const h = document.getElementById(a.getAttribute('href').slice(1));
            a.classList.toggle('activo', !!h && (h === en.target || en.target.contains(h)) && a.classList.contains('n2'));
          });
          if (sid && en.target.classList.contains('etapa')) {
            progreso.seccionVista(id, sid);
            const a = indicador.querySelector('a[data-sec="' + sid + '"]');
            if (a) a.classList.add('hecho');
          }
        });
      }, { rootMargin: '-30% 0px -60% 0px' });
      etapas.forEach(function (s) { obs.observe(s); });
    }

    // Navegación anterior / siguiente
    const ant = subs[info.indice - 1], sig = subs[info.indice + 1];
    const pie = el('nav', { class: 'nav-pie', 'aria-label': 'Navegación entre clases' });
    function enlace(x, dir, cls) {
      if (!x) return '';
      const listo = listos.has(x.obj.id);
      return '<a class="' + cls + (listo ? '' : ' deshabilitado') + '" href="' + (listo ? url(rutaSub(x.obj.id)) : '#') + '"><span class="dir">' + dir + '</span>' +
        '<span class="tit">' + x.obj.id + ' · ' + esc(x.obj.titulo) + (listo ? '' : ' (en preparación)') + '</span></a>';
    }
    pie.innerHTML = enlace(ant, '← Anterior', 'ant') + enlace(sig, 'Siguiente →', 'sig');
    articulo.appendChild(pie);
    const ultimoDelModulo = !sig || sig.modulo.id !== info.modulo.id;
    if (ultimoDelModulo) {
      const ex = el('div', { class: 'caja aplicacion' });
      ex.innerHTML = '<div class="caja-titulo">Fin del módulo ' + info.modulo.id + '</div><p>Has llegado a la última clase del módulo. ' +
        'Comprueba lo aprendido con el <a href="' + url(rutaExamen('modulo=' + info.modulo.id)) + '">examen del módulo ' + info.modulo.id + '</a>.</p>';
      articulo.insertBefore(ex, pie);
    }
    progreso.visitar(id);
    contarTiempo(id);
    on('sesion', function (u) {
      if (!servidor.activo || u || document.querySelector('.aviso-cuenta')) return;
      let visto = false;
      try { visto = sessionStorage.getItem('curso-aviso-cuenta') === '1'; sessionStorage.setItem('curso-aviso-cuenta', '1'); } catch (e) { /* */ }
      if (visto) return;
      const a = el('div', { class: 'caja nota aviso-cuenta' });
      a.innerHTML = '<div class="caja-titulo">Sin sesión iniciada</div><p>Tu progreso se está guardando solo en este navegador. ' +
        '<a href="' + url('cuenta.html') + '?volver=' + encodeURIComponent(location.pathname) + '">Inicia sesión o crea una cuenta</a> para guardar en la base de datos del curso tus clases, cuestionarios y exámenes (lo que hayas hecho hasta ahora se puede importar).</p>';
      const cab2 = articulo.querySelector('.leccion-cabecera');
      if (cab2 && cab2.nextSibling) articulo.insertBefore(a, cab2.nextSibling);
    });
  }

  /* ---------- Componentes ---------- */
  /* Bloques de código Python de las clases (curso de IA):
   *   <div class="bloque-py" data-bloque="2" data-titulo="…"> <p>antes</p> <pre class="codigo"><code>…</code></pre> <pre class="salida">…</pre> <p>lectura</p> </div>
   * El núcleo añade la cabecera «Bloque 2 de 4 · título», el botón de copiar y el coloreado. */
  const PY_CLAVES = /^(False|None|True|and|as|assert|async|await|break|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|nonlocal|not|or|pass|raise|return|try|while|with|yield)$/;
  const PY_FUNC = /^(print|len|range|int|float|str|list|dict|set|tuple|sum|min|max|abs|round|type|input|open|enumerate|zip|sorted|isinstance|bool|map|filter|any|all)$/;
  function colorearPython(src) {
    const re = /(#[^\n]*)|((?:[rRbBfFuU]{0,2})(?:"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'))|(\b\d+(?:\.\d+)?(?:[eE][+-]?\d+)?\b)|([A-Za-z_]\w*)/g;
    let out = '', i = 0, m;
    while ((m = re.exec(src))) {
      out += esc(src.slice(i, m.index));
      const t = m[0];
      if (m[1]) out += '<span class="py-com">' + esc(t) + '</span>';
      else if (m[2]) out += '<span class="py-cad">' + esc(t) + '</span>';
      else if (m[3]) out += '<span class="py-num">' + esc(t) + '</span>';
      else if (PY_CLAVES.test(t)) out += '<span class="py-cla">' + t + '</span>';
      else if (PY_FUNC.test(t) && src.charAt(re.lastIndex) === '(') out += '<span class="py-fun">' + t + '</span>';
      else out += t;
      i = re.lastIndex;
    }
    return out + esc(src.slice(i));
  }
  function copiarTexto(texto) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(texto);
    return new Promise(function (ok, mal) {
      const ta = el('textarea', { style: 'position:fixed;opacity:0' }); ta.value = texto; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); ok(); } catch (e) { mal(e); } finally { ta.remove(); }
    });
  }
  function iniciarBloquesPy(raizNodo) {
    const bloques = raizNodo.querySelectorAll('.bloque-py');
    bloques.forEach(function (b) {
      if (b.querySelector(':scope > .bp-cab')) return;
      const n = b.getAttribute('data-bloque'), tit = b.getAttribute('data-titulo') || '';
      const cab = el('div', { class: 'bp-cab' });
      cab.innerHTML = '<span class="bp-etq">Bloque ' + esc(n || '') + (bloques.length > 1 ? ' de ' + bloques.length : '') + '</span><span class="bp-titulo">' + esc(tit) + '</span>';
      b.insertBefore(cab, b.firstChild);
    });
    raizNodo.querySelectorAll('pre.codigo').forEach(function (pre) {
      if (pre.getAttribute('data-listo')) return;
      pre.setAttribute('data-listo', '1');
      const code = pre.querySelector('code') || pre;
      const fuente = code.textContent;
      if (pre.getAttribute('data-lenguaje') !== 'texto') code.innerHTML = colorearPython(fuente);
      const caja = el('div', { class: 'codigo-caja' });
      pre.parentNode.insertBefore(caja, pre); caja.appendChild(pre);
      const boton = el('button', { class: 'copiar-btn', type: 'button', 'aria-label': 'Copiar el código', text: 'Copiar' });
      boton.addEventListener('click', function () {
        copiarTexto(fuente).then(function () { boton.textContent = 'Copiado ✓'; }, function () { boton.textContent = 'No se pudo copiar'; })
          .then(function () { setTimeout(function () { boton.textContent = 'Copiar'; }, 1600); });
      });
      caja.appendChild(boton);
    });
  }

  function iniciarDerivaciones(raizNodo) {
    raizNodo.querySelectorAll('.derivacion[data-revelar]').forEach(function (d) { revelador(d, d.querySelectorAll(':scope > .paso'), false); });
  }
  /** Revela pasos uno a uno. */
  function revelador(contenedor, pasos, conBotonInicial) {
    pasos = Array.prototype.slice.call(pasos);
    if (!pasos.length) return;
    let visibles = conBotonInicial ? 0 : 1;
    const ctr = el('div', { class: 'controles-pasos' });
    const bSig = el('button', { class: 'btn btn-primario btn-peq', type: 'button' }, conBotonInicial ? 'Ver primer paso' : 'Siguiente paso ▸');
    const bTodo = el('button', { class: 'btn btn-sutil btn-peq', type: 'button' }, 'Mostrar todo');
    const bOcultar = el('button', { class: 'btn btn-sutil btn-peq', type: 'button' }, 'Reiniciar');
    const cont = el('span', { class: 'contador' });
    ctr.appendChild(bSig); ctr.appendChild(bTodo); ctr.appendChild(bOcultar); ctr.appendChild(cont);
    contenedor.appendChild(ctr);
    function pintar(nuevo) {
      pasos.forEach(function (p, i) {
        const vis = i < visibles;
        p.classList.toggle('oculto', !vis);
        if (nuevo && i === visibles - 1) { p.classList.remove('recien'); void p.offsetWidth; p.classList.add('recien'); }
      });
      cont.textContent = 'Paso ' + Math.min(visibles, pasos.length) + ' de ' + pasos.length;
      bSig.disabled = visibles >= pasos.length;
      bTodo.style.display = visibles >= pasos.length ? 'none' : '';
      bOcultar.style.display = visibles > (conBotonInicial ? 0 : 1) ? '' : 'none';
      bSig.textContent = visibles === 0 ? 'Ver primer paso' : 'Siguiente paso ▸';
      emitir('pasos', contenedor);
    }
    bSig.addEventListener('click', function () { visibles++; pintar(true); });
    bTodo.addEventListener('click', function () { visibles = pasos.length; pintar(false); });
    bOcultar.addEventListener('click', function () { visibles = conBotonInicial ? 0 : 1; pintar(false); });
    pintar(false);
  }

  function iniciarEjemplos(raizNodo) {
    raizNodo.querySelectorAll('.ejemplo > .solucion').forEach(function (sol) {
      const pasos = sol.querySelectorAll(':scope > .paso');
      if (sol.hasAttribute('data-pasos') && pasos.length) {
        revelador(sol, pasos, true);
        return;
      }
      if (sol.hasAttribute('data-abierta')) return;
      sol.classList.add('cerrada');
      const ctr = el('div', { class: 'controles-pasos' });
      const b = el('button', { class: 'btn btn-primario btn-peq', type: 'button' }, 'Ver solución');
      ctr.appendChild(b);
      sol.insertBefore(ctr, sol.firstChild);
      b.addEventListener('click', function () {
        const cerrada = sol.classList.toggle('cerrada');
        b.textContent = cerrada ? 'Ver solución' : 'Ocultar solución';
      });
    });
  }

  function iniciarPestanas(raizNodo) {
    raizNodo.querySelectorAll('.pestanas').forEach(function (p) {
      const paneles = Array.prototype.slice.call(p.querySelectorAll(':scope > .pst-panel'));
      if (!paneles.length) return;
      const barra = el('div', { class: 'pst-barra', role: 'tablist' });
      paneles.forEach(function (pan, i) {
        const b = el('button', { type: 'button', role: 'tab' }, pan.getAttribute('data-titulo') || ('Pestaña ' + (i + 1)));
        b.addEventListener('click', function () {
          paneles.forEach(function (q, j) { q.classList.toggle('activo', j === i); });
          barra.querySelectorAll('button').forEach(function (q, j) { q.classList.toggle('activo', j === i); });
          emitir('pestana', pan);
          window.dispatchEvent(new Event('resize'));
        });
        barra.appendChild(b);
      });
      p.insertBefore(barra, p.firstChild);
      paneles[0].classList.add('activo');
      barra.firstChild.classList.add('activo');
    });
  }

  /** Comprobadores de respuesta en ejercicios: <div class="comprobar" data-tipo="num|expr|texto" ...> */
  function iniciarComprobadores(raizNodo) {
    raizNodo.querySelectorAll('.comprobar').forEach(function (c) {
      if (c.getAttribute('data-hecho')) return;
      c.setAttribute('data-hecho', '1');
      const tipo = c.getAttribute('data-tipo') || 'num';
      const etq = c.getAttribute('data-etiqueta') || 'Tu respuesta:';
      const unidad = c.getAttribute('data-unidad') || '';
      const ph = c.getAttribute('data-placeholder') || (tipo === 'expr' ? 'p. ej. 2*x*cos(x^2)' : 'número');
      c.innerHTML = '<label>' + etq + '</label><input type="text" autocomplete="off" spellcheck="false" placeholder="' + esc(ph) + '">' +
        (unidad ? '<span class="unidad">' + unidad + '</span>' : '') +
        '<button class="btn btn-peq" type="button">Comprobar</button>' +
        (tipo === 'expr' ? '<div class="vista-previa"></div>' : '') + '<div class="veredicto"></div>';
      const input = c.querySelector('input'), ver = c.querySelector('.veredicto'), prev = c.querySelector('.vista-previa');
      renderMath(c.querySelector('label'));
      if (unidad) renderMath(c.querySelector('.unidad'));
      if (prev) input.addEventListener('input', function () {
        if (!window.Quiz) return;
        try { const ast = window.Quiz.Expr.parse(input.value, c.getAttribute('data-vars') ? c.getAttribute('data-vars').split(/[ ,]+/) : undefined); prev.innerHTML = input.value.trim() ? 'Se interpreta como: ' + tex(window.Quiz.Expr.toTex(ast)) : ''; }
        catch (e) { prev.textContent = input.value.trim() ? 'Expresión incompleta o no válida' : ''; }
      });
      function comprobar() {
        if (!window.Quiz) { ver.textContent = 'Motor de evaluación no disponible.'; return; }
        const r = window.Quiz.comprobarRespuesta({
          tipo: tipo === 'expr' ? 'expresion' : (tipo === 'texto' ? 'texto' : 'numerica'),
          respuesta: c.getAttribute('data-respuesta'),
          tolerancia: c.getAttribute('data-tol') ? parseFloat(c.getAttribute('data-tol')) : undefined,
          tolAbs: c.getAttribute('data-tol-abs') ? parseFloat(c.getAttribute('data-tol-abs')) : undefined,
          variables: c.getAttribute('data-vars') ? c.getAttribute('data-vars').split(/[ ,]+/) : undefined,
          dominio: c.getAttribute('data-dominio') ? JSON.parse(c.getAttribute('data-dominio')) : undefined,
          aceptar: c.getAttribute('data-aceptar') ? c.getAttribute('data-aceptar').split('|') : undefined
        }, input.value);
        ver.className = 'veredicto ' + (r.ok ? 'bien' : 'mal');
        ver.textContent = r.ok ? '✓ ¡Correcto!' + (r.nota ? ' ' + r.nota : '') : '✗ ' + (r.nota || 'No es correcto todavía. Revisa las pistas.');
      }
      c.querySelector('button').addEventListener('click', comprobar);
      input.addEventListener('keydown', function (e) { if (e.key === 'Enter') comprobar(); });
    });
  }

  function aviso(msj) {
    let a = document.querySelector('.aviso');
    if (!a) { a = el('div', { class: 'aviso', role: 'status' }); document.body.appendChild(a); }
    a.textContent = msj;
    a.classList.add('visible');
    clearTimeout(a._t);
    a._t = setTimeout(function () { a.classList.remove('visible'); }, 2600);
  }

  /* ---------- Arranque ---------- */
  let iniciado = false;
  const colaCarga = [];
  function alCargar(fn) {
    if (iniciado) { try { fn(); } catch (e) { errores.push('alCargar: ' + e.message); console.error(e); } }
    else colaCarga.push(fn);
  }
  function iniciar() {
    const body = document.body;
    const id = body.getAttribute('data-id');
    on('progreso', refrescarEstados);
    comprobarSesion();
    try {
      construirTopbar();
      if (!body.classList.contains('sin-sidebar')) construirSidebar(id);
      if (id) {
        construirLeccion(id);
        // Glosario emergente: el de Física por defecto; otros cursos indican el suyo en DATA.glosario (o ninguno).
        const glos = DATA.glosario !== undefined ? DATA.glosario : (PREFIJO ? null : 'assets/js/glosario.js');
        if (glos && !window.Glosario) { const sg = document.createElement('script'); sg.src = url(glos); document.head.appendChild(sg); }
      }
      iniciarBloquesPy(body);
      iniciarDerivaciones(body);
      iniciarEjemplos(body);
      iniciarPestanas(body);
      iniciarComprobadores(body);
      const pie = document.querySelector('.contenido > .ancho');
      if (pie && !document.querySelector('.pie-sitio')) {
        const f = el('footer', { class: 'pie-sitio' });
        const pintarPie = function () {
          f.textContent = (enCurso ? DATA.titulo : PLATAFORMA) + ' · Curso interactivo · ' + (servidor.usuario ? 'Progreso guardado en la cuenta de ' + servidor.usuario.nombre + '.' : 'Progreso guardado en este navegador' + (servidor.activo ? ' (inicia sesión para guardarlo en tu cuenta).' : '.'));
        };
        pintarPie(); on('sesion', pintarPie);
        pie.appendChild(f);
      }
    } catch (e) {
      errores.push('Inicio del núcleo: ' + e.message);
      console.error(e);
    }
    iniciado = true;
    colaCarga.splice(0).forEach(function (fn) { try { fn(); } catch (e) { errores.push('alCargar: ' + e.message + (e.stack ? ' ' + e.stack.split('\n')[1] : '')); console.error(e); } });
    if (id && window.Quiz && document.querySelector('[data-quiz]')) { /* el quiz se monta solo (quiz.js) */ }
    emitir('listo', null);
  }

  (function () { // icono de la pestaña
    const l = document.createElement('link'); l.rel = 'icon'; l.type = 'image/svg+xml';
    const r = (document.currentScript && document.currentScript.src) ? document.currentScript.src.replace(/assets\/js\/core\.js.*$/, '') : '';
    l.href = r + 'assets/img/icono.svg'; document.head.appendChild(l);
  })();
  cargarKatex();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else setTimeout(iniciar, 0);

  /* ---------- API ---------- */
  window.Curso = {
    data: DATA,
    subs: subs,
    porId: porId,
    listos: listos,
    rutaSub: rutaSub,
    rutaQuiz: rutaQuiz,
    rutaExamen: rutaExamen,
    rutaProgreso: rutaProgreso,
    claveFase: claveFase,
    esDelCurso: esDelCurso,
    sinPrefijo: sinPrefijo,
    url: url,
    raiz: raiz,
    enCurso: enCurso,
    plataforma: PLATAFORMA,
    el: el,
    esc: esc,
    fmt: fmt,
    store: store,
    progreso: progreso,
    servidor: servidor,
    cuenta: cuenta,
    on: on,
    emitir: emitir,
    alCargar: alCargar,
    renderMath: renderMath,
    tex: tex,
    texEn: texEn,
    katexListo: function () { return katexListo; },
    macros: MACROS,
    tema: function () { return document.documentElement.getAttribute('data-tema') === 'oscuro' ? 'oscuro' : 'claro'; },
    alternarTema: alternarTema,
    aviso: aviso,
    iconoEstado: iconoEstado,
    revelador: revelador,
    iniciarComponentes: function (n) { iniciarBloquesPy(n); iniciarDerivaciones(n); iniciarEjemplos(n); iniciarPestanas(n); iniciarComprobadores(n); renderMath(n); },
    errores: errores
  };
})();

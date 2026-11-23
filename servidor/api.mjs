/* API JSON del curso: cuentas, sesiones, progreso e intentos de cuestionarios y exámenes. */
import { hashClave, verificarClave, nuevoToken, hashToken, leerCookies, cookie, limitador } from './auth.mjs';

const COOKIE = 'curso_sid';
const DURACION_SESION = 30 * 24 * 3600 * 1000; // 30 días
const MAX_CUERPO = 512 * 1024;

class ErrorHTTP extends Error { constructor(estado, mensaje) { super(mensaje); this.estado = estado; } }

/** Texto plano seguro: sin etiquetas HTML, recortado. */
function textoPlano(s, max = 600) {
  if (s === null || s === undefined) return '';
  return String(s).replace(/<[^>]*>/g, ' ').replace(/[<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);
}

/**
 * @param {object} p
 * @param {ReturnType<import('./db.mjs').abrirBD>} p.db
 * @param {{subs:Set<string>, modulos:Set<string>, fases:Set<string>, totalSubs:number}} p.curso
 */
export function crearAPI({ db, curso, registroAbierto = true }) {
  const limLogin = limitador(10, 15 * 60 * 1000);
  const limRegistro = limitador(20, 60 * 60 * 1000);
  const rutas = [];
  const ruta = (metodo, patron, opciones, manejador) => rutas.push({ metodo, patron, ...opciones, manejador });

  /* ---------- utilidades HTTP ---------- */
  function json(res, estado, obj, extra = {}) {
    const cuerpo = JSON.stringify(obj);
    res.writeHead(estado, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'Content-Length': Buffer.byteLength(cuerpo), ...extra });
    res.end(cuerpo);
  }
  function leerCuerpo(req, permitirTexto) {
    return new Promise((resolver, rechazar) => {
      const tipo = (req.headers['content-type'] || '').toLowerCase();
      const esJSON = tipo.startsWith('application/json');
      const esTexto = permitirTexto && tipo.startsWith('text/plain');
      if (!esJSON && !esTexto) return rechazar(new ErrorHTTP(415, 'Se esperaba Content-Type: application/json'));
      let tam = 0; const trozos = [];
      req.on('data', c => { tam += c.length; if (tam > MAX_CUERPO) { rechazar(new ErrorHTTP(413, 'Petición demasiado grande')); req.destroy(); } else trozos.push(c); });
      req.on('end', () => {
        if (!trozos.length) return resolver({});
        try { resolver(JSON.parse(Buffer.concat(trozos).toString('utf8'))); }
        catch { rechazar(new ErrorHTTP(400, 'JSON no válido')); }
      });
      req.on('error', rechazar);
    });
  }
  function mismoOrigen(req) {
    const o = req.headers.origin;
    if (!o) return true;
    try { return new URL(o).host === req.headers.host; } catch { return false; }
  }
  function esSeguro(req) { return req.socket.encrypted || req.headers['x-forwarded-proto'] === 'https'; }
  function ip(req) { return (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.socket.remoteAddress || '?'; }
  function usuarioPublico(u) { return u ? { id: u.id, usuario: u.usuario, nombre: u.nombre, rol: u.rol, creado: u.creado } : null; }
  function iniciarSesion(req, res, usuario, estado, extra = {}) {
    const token = nuevoToken();
    db.crearSesion(usuario.id, hashToken(token), DURACION_SESION);
    db.tocarAcceso(usuario.id);
    json(res, estado, { ok: true, usuario: usuarioPublico(usuario), ...extra }, { 'Set-Cookie': cookie(COOKIE, token, { maxAge: DURACION_SESION / 1000, seguro: esSeguro(req) }) });
  }

  /* ---------- validación ---------- */
  const reUsuario = /^[A-Za-z0-9._-]{3,32}$/;
  function validarSub(sub) { if (typeof sub !== 'string' || !curso.subs.has(sub)) throw new ErrorHTTP(400, 'Submódulo desconocido'); return sub; }
  function validarClaveIntento(tipo, clave) {
    if (tipo === 'quiz') return validarSub(clave);
    if (tipo === 'examen' && typeof clave === 'string') {
      // 'M1.2' / 'F3' en Física; 'Mia-0.1' / 'Fia-0' en los cursos con prefijo.
      if (clave.length <= 24 && clave[0] === 'M' && curso.modulos.has(clave.slice(1))) return clave;
      if (clave.length <= 24 && clave[0] === 'F' && curso.fases.has(clave.slice(1))) return clave;
    }
    throw new ErrorHTTP(400, 'Clave de intento no válida');
  }
  function entero(v, min, max, nombre) {
    const n = Number(v);
    if (!Number.isInteger(n) || n < min || n > max) throw new ErrorHTTP(400, `Valor no válido para «${nombre}»`);
    return n;
  }
  function limpiarDetalle(detalle) {
    if (!Array.isArray(detalle)) return null;
    return detalle.slice(0, 120).map((q, i) => ({
      n: Number.isInteger(q && q.n) ? q.n : i + 1,
      tipo: textoPlano(q && q.tipo, 20),
      sub: textoPlano(q && q.sub, 12),
      enunciado: textoPlano(q && q.enunciado, 700),
      respuesta: textoPlano(q && q.respuesta, 300),
      esperada: textoPlano(q && q.esperada, 300),
      ok: !!(q && q.ok)
    }));
  }

  /* ---------- sesión y cuentas ---------- */
  ruta('GET', '/api/salud', {}, (req, res) => json(res, 200, { ok: true, version: 2, registroAbierto }));

  ruta('GET', '/api/sesion', {}, (req, res, ctx) => json(res, 200, { usuario: usuarioPublico(ctx.usuario), registroAbierto }));

  ruta('POST', '/api/registro', {}, async (req, res, ctx) => {
    if (!registroAbierto && db.contarUsuarios() > 0) throw new ErrorHTTP(403, 'El registro de nuevas cuentas está cerrado');
    const k = ip(req);
    if (limRegistro.bloqueado(k)) throw new ErrorHTTP(429, 'Demasiados registros desde esta dirección. Inténtalo más tarde.');
    const b = await leerCuerpo(req);
    const usuario = String(b.usuario || '').trim(), nombre = textoPlano(b.nombre, 60), clave = String(b.clave || '');
    if (!reUsuario.test(usuario)) throw new ErrorHTTP(400, 'El usuario debe tener entre 3 y 32 caracteres: letras, números, punto, guion o guion bajo');
    if (!nombre) throw new ErrorHTTP(400, 'Escribe tu nombre');
    if (clave.length < 8 || clave.length > 200) throw new ErrorHTTP(400, 'La contraseña debe tener al menos 8 caracteres');
    if (db.usuarioPorNombre(usuario)) throw new ErrorHTTP(409, 'Ese nombre de usuario ya existe');
    limRegistro.fallo(k);
    const { hash, sal } = hashClave(clave);
    const rol = db.contarUsuarios() === 0 ? 'admin' : 'estudiante'; // la primera cuenta administra el curso
    const id = db.crearUsuario({ usuario, nombre, hash, sal, rol });
    iniciarSesion(req, res, db.usuarioPorId(id), 201);
  });

  ruta('POST', '/api/login', {}, async (req, res) => {
    const b = await leerCuerpo(req);
    const usuario = String(b.usuario || '').trim(), clave = String(b.clave || '');
    const k = ip(req) + '|' + usuario.toLowerCase();
    if (limLogin.bloqueado(k)) throw new ErrorHTTP(429, 'Demasiados intentos fallidos. Espera unos minutos.');
    const u = db.usuarioPorNombre(usuario);
    if (!u || !verificarClave(clave, u.sal, u.hash)) { limLogin.fallo(k); throw new ErrorHTTP(401, 'Usuario o contraseña incorrectos'); }
    limLogin.limpiar(k);
    iniciarSesion(req, res, u, 200);
  });

  ruta('POST', '/api/logout', {}, async (req, res, ctx) => {
    if (ctx.token) db.borrarSesion(hashToken(ctx.token));
    json(res, 200, { ok: true }, { 'Set-Cookie': cookie(COOKIE, '', { maxAge: 0, seguro: esSeguro(req) }) });
  });

  ruta('POST', '/api/cuenta/clave', { auth: true }, async (req, res, ctx) => {
    const b = await leerCuerpo(req);
    if (!verificarClave(String(b.actual || ''), ctx.usuario.sal, ctx.usuario.hash)) throw new ErrorHTTP(401, 'La contraseña actual no es correcta');
    const nueva = String(b.nueva || '');
    if (nueva.length < 8 || nueva.length > 200) throw new ErrorHTTP(400, 'La nueva contraseña debe tener al menos 8 caracteres');
    const { hash, sal } = hashClave(nueva);
    db.cambiarClave(ctx.usuario.id, hash, sal);
    db.borrarSesionesUsuario(ctx.usuario.id);
    iniciarSesion(req, res, db.usuarioPorId(ctx.usuario.id), 200);
  });

  ruta('DELETE', '/api/cuenta', { auth: true }, async (req, res, ctx) => {
    const b = await leerCuerpo(req);
    if (!verificarClave(String(b.clave || ''), ctx.usuario.sal, ctx.usuario.hash)) throw new ErrorHTTP(401, 'Contraseña incorrecta');
    db.borrarUsuario(ctx.usuario.id);
    json(res, 200, { ok: true }, { 'Set-Cookie': cookie(COOKIE, '', { maxAge: 0 }) });
  });

  /* ---------- progreso ---------- */
  ruta('GET', '/api/progreso', { auth: true }, (req, res, ctx) => json(res, 200, db.progreso(ctx.usuario.id)));

  ruta('POST', '/api/progreso/visita', { auth: true }, async (req, res, ctx) => {
    const b = await leerCuerpo(req);
    db.visita(ctx.usuario.id, validarSub(b.sub));
    json(res, 200, { ok: true });
  });

  ruta('POST', '/api/progreso/seccion', { auth: true }, async (req, res, ctx) => {
    const b = await leerCuerpo(req);
    const sec = String(b.seccion || '');
    if (!/^[a-z0-9-]{2,40}$/.test(sec)) throw new ErrorHTTP(400, 'Sección no válida');
    db.seccion(ctx.usuario.id, validarSub(b.sub), sec);
    json(res, 200, { ok: true });
  });

  // Acepta text/plain para poder usar navigator.sendBeacon al cerrar la página.
  ruta('POST', '/api/progreso/tiempo', { auth: true, texto: true }, async (req, res, ctx) => {
    const b = await leerCuerpo(req, true);
    db.tiempo(ctx.usuario.id, validarSub(b.sub), entero(b.segundos, 1, 4 * 3600, 'segundos'));
    json(res, 200, { ok: true });
  });

  ruta('POST', '/api/progreso/importar', { auth: true }, async (req, res, ctx) => {
    const b = await leerCuerpo(req);
    const local = { subs: {}, intentos: [], ultimo: null };
    for (const [sub, s] of Object.entries(b.subs || {})) {
      if (!curso.subs.has(sub) || !s || typeof s !== 'object') continue;
      local.subs[sub] = {
        visitado: !!s.visitado, completado: !!s.completado,
        secciones: Array.isArray(s.secciones) ? s.secciones.filter(x => typeof x === 'string' && /^[a-z0-9-]{2,40}$/.test(x)).slice(0, 40) : [],
        quiz: s.quiz ? { mejor: Math.min(1, Math.max(0, Number(s.quiz.mejor) || 0)), intentos: Math.min(10000, Math.max(0, Number(s.quiz.intentos) | 0)) } : null,
        tiempo: Math.min(1e7, Math.max(0, Number(s.tiempo) | 0)),
        ultimaVisita: Number(s.ultimaVisita) || null
      };
    }
    for (const it of (Array.isArray(b.intentos) ? b.intentos.slice(0, 2000) : [])) {
      try {
        const tipo = it.tipo === 'examen' ? 'examen' : 'quiz';
        const clave = validarClaveIntento(tipo, it.clave);
        const total = entero(it.total, 1, 500, 'total'), correctas = entero(it.correctas, 0, total, 'correctas');
        local.intentos.push({ tipo, clave, total, correctas, puntuacion: correctas / total, duracion: Number.isFinite(+it.duracion) ? Math.round(+it.duracion) : null,
          detalle: limpiarDetalle(it.detalle), fecha: Math.min(Date.now(), Math.max(0, Number(it.fecha) || Date.now())) });
      } catch { /* se ignoran intentos mal formados */ }
    }
    if (typeof b.ultimo === 'string' && curso.subs.has(b.ultimo)) local.ultimo = b.ultimo;
    const r = db.importar(ctx.usuario.id, local);
    json(res, 200, { ok: true, ...r, progreso: db.progreso(ctx.usuario.id) });
  });

  /* ---------- intentos ---------- */
  ruta('POST', '/api/intentos', { auth: true }, async (req, res, ctx) => {
    const b = await leerCuerpo(req);
    const tipo = b.tipo === 'examen' ? 'examen' : (b.tipo === 'quiz' ? 'quiz' : null);
    if (!tipo) throw new ErrorHTTP(400, 'Tipo de intento no válido');
    const clave = validarClaveIntento(tipo, b.clave);
    const total = entero(b.total, 1, 500, 'total');
    const correctas = entero(b.correctas, 0, total, 'correctas');
    const duracion = b.duracion === undefined || b.duracion === null ? null : entero(Math.round(b.duracion), 0, 24 * 3600, 'duración');
    const id = db.registrarIntento(ctx.usuario.id, { tipo, clave, correctas, total, puntuacion: correctas / total, duracion, detalle: limpiarDetalle(b.detalle) });
    json(res, 201, { ok: true, id, progreso: tipo === 'quiz' ? db.progreso(ctx.usuario.id).subs[clave] : undefined });
  });

  ruta('GET', '/api/intentos', { auth: true }, (req, res, ctx, url) => {
    const tipo = url.searchParams.get('tipo') || undefined, clave = url.searchParams.get('clave') || undefined;
    const limite = Number(url.searchParams.get('limite')) || 200, desplazamiento = Number(url.searchParams.get('desde')) || 0;
    json(res, 200, { intentos: db.intentos(ctx.usuario.id, { tipo, clave, limite, desplazamiento }), total: db.contarIntentos(ctx.usuario.id) });
  });

  ruta('GET', /^\/api\/intentos\/(\d+)$/, { auth: true }, (req, res, ctx, url, m) => {
    const it = db.intento(ctx.usuario.id, Number(m[1]));
    if (!it) throw new ErrorHTTP(404, 'Intento no encontrado');
    json(res, 200, it);
  });

  ruta('GET', '/api/estadisticas', { auth: true }, (req, res, ctx) => json(res, 200, { ...db.estadisticas(ctx.usuario.id), totalSubs: curso.totalSubs }));

  /* ---------- administración ---------- */
  ruta('GET', '/api/admin/usuarios', { admin: true }, (req, res) => json(res, 200, { usuarios: db.resumenUsuarios(), totalSubs: curso.totalSubs }));

  ruta('GET', /^\/api\/admin\/usuarios\/(\d+)$/, { admin: true }, (req, res, ctx, url, m) => {
    const u = db.usuarioPorId(Number(m[1]));
    if (!u) throw new ErrorHTTP(404, 'Usuario no encontrado');
    json(res, 200, { usuario: usuarioPublico(u), progreso: db.progreso(u.id), intentos: db.intentos(u.id, { limite: 500 }), estadisticas: db.estadisticas(u.id) });
  });

  ruta('GET', /^\/api\/admin\/usuarios\/(\d+)\/intentos\/(\d+)$/, { admin: true }, (req, res, ctx, url, m) => {
    const it = db.intento(Number(m[1]), Number(m[2]));
    if (!it) throw new ErrorHTTP(404, 'Intento no encontrado');
    json(res, 200, it);
  });

  ruta('POST', /^\/api\/admin\/usuarios\/(\d+)\/rol$/, { admin: true }, async (req, res, ctx, url, m) => {
    const b = await leerCuerpo(req);
    const rol = b.rol === 'admin' ? 'admin' : 'estudiante';
    const id = Number(m[1]);
    if (id === ctx.usuario.id && rol !== 'admin') throw new ErrorHTTP(400, 'No puedes quitarte a ti mismo el rol de administrador');
    if (!db.usuarioPorId(id)) throw new ErrorHTTP(404, 'Usuario no encontrado');
    db.cambiarRol(id, rol);
    json(res, 200, { ok: true });
  });

  ruta('DELETE', /^\/api\/admin\/usuarios\/(\d+)$/, { admin: true }, async (req, res, ctx, url, m) => {
    const id = Number(m[1]);
    if (id === ctx.usuario.id) throw new ErrorHTTP(400, 'Usa «Eliminar mi cuenta» para borrar tu propia cuenta');
    if (!db.usuarioPorId(id)) throw new ErrorHTTP(404, 'Usuario no encontrado');
    db.borrarUsuario(id);
    json(res, 200, { ok: true });
  });

  /* ---------- despachador ---------- */
  return async function manejar(req, res, url) {
    const ctx = { usuario: null, token: null };
    try {
      const token = leerCookies(req.headers.cookie)[COOKIE];
      if (token) { ctx.token = token; ctx.usuario = db.sesion(hashToken(token), DURACION_SESION); }
      let encontrada = null, m = null, metodoValido = false;
      for (const r of rutas) {
        const coincide = typeof r.patron === 'string' ? (r.patron === url.pathname ? [url.pathname] : null) : url.pathname.match(r.patron);
        if (!coincide) continue;
        if (r.metodo === req.method || (r.metodo === 'GET' && req.method === 'HEAD')) { encontrada = r; m = coincide; break; }
        metodoValido = true;
      }
      if (!encontrada) throw new ErrorHTTP(metodoValido ? 405 : 404, metodoValido ? 'Método no permitido' : 'Ruta de la API desconocida');
      if (req.method !== 'GET' && req.method !== 'HEAD' && !mismoOrigen(req)) throw new ErrorHTTP(403, 'Origen no permitido');
      if ((encontrada.auth || encontrada.admin) && !ctx.usuario) throw new ErrorHTTP(401, 'Inicia sesión para continuar');
      if (encontrada.admin && ctx.usuario.rol !== 'admin') throw new ErrorHTTP(403, 'Solo para administradores');
      await encontrada.manejador(req, res, ctx, url, m);
    } catch (e) {
      if (e instanceof ErrorHTTP) return json(res, e.estado, { error: e.message });
      console.error('[api]', req.method, url.pathname, e);
      json(res, 500, { error: 'Error interno del servidor' });
    }
  };
}

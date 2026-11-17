/* Base de datos SQLite del curso (módulo nativo node:sqlite, sin dependencias externas).
 * Tablas: usuarios, sesiones, progreso (por usuario y submódulo), intentos (cuestionarios y exámenes).
 * Las fechas se guardan como milisegundos desde 1970 (Date.now()).
 */
import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';

const ESQUEMA = `
PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS usuarios (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  usuario TEXT NOT NULL UNIQUE COLLATE NOCASE,
  nombre TEXT NOT NULL,
  hash TEXT NOT NULL,
  sal TEXT NOT NULL,
  rol TEXT NOT NULL DEFAULT 'estudiante' CHECK (rol IN ('estudiante', 'admin')),
  ultimo_sub TEXT,
  creado INTEGER NOT NULL,
  ultimo_acceso INTEGER
);
CREATE TABLE IF NOT EXISTS sesiones (
  token_hash TEXT PRIMARY KEY,
  usuario_id INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  creada INTEGER NOT NULL,
  expira INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_sesiones_usuario ON sesiones(usuario_id);
CREATE TABLE IF NOT EXISTS progreso (
  usuario_id INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  sub_id TEXT NOT NULL,
  visitas INTEGER NOT NULL DEFAULT 0,
  secciones TEXT NOT NULL DEFAULT '[]',
  mejor_quiz REAL,
  ultimo_quiz REAL,
  intentos_quiz INTEGER NOT NULL DEFAULT 0,
  completado INTEGER NOT NULL DEFAULT 0,
  tiempo_seg INTEGER NOT NULL DEFAULT 0,
  primera_visita INTEGER,
  ultima_visita INTEGER,
  PRIMARY KEY (usuario_id, sub_id)
);
CREATE TABLE IF NOT EXISTS intentos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  usuario_id INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  tipo TEXT NOT NULL CHECK (tipo IN ('quiz', 'examen')),
  clave TEXT NOT NULL,
  correctas INTEGER NOT NULL,
  total INTEGER NOT NULL,
  puntuacion REAL NOT NULL,
  duracion_seg INTEGER,
  detalle TEXT,
  fecha INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_intentos_usuario ON intentos(usuario_id, fecha DESC);
CREATE INDEX IF NOT EXISTS idx_intentos_clave ON intentos(usuario_id, clave);
`;

export const APROBADO = 0.7;

export function abrirBD(ruta) {
  if (ruta !== ':memory:') fs.mkdirSync(path.dirname(ruta), { recursive: true });
  const db = new DatabaseSync(ruta);
  if (ruta !== ':memory:') db.exec('PRAGMA journal_mode = WAL;');
  db.exec(ESQUEMA);
  db.exec('PRAGMA user_version = 1;');

  const st = {
    contarUsuarios: db.prepare('SELECT COUNT(*) AS n FROM usuarios'),
    crearUsuario: db.prepare('INSERT INTO usuarios (usuario, nombre, hash, sal, rol, creado) VALUES (?, ?, ?, ?, ?, ?)'),
    usuarioPorNombre: db.prepare('SELECT * FROM usuarios WHERE usuario = ?'),
    usuarioPorId: db.prepare('SELECT * FROM usuarios WHERE id = ?'),
    tocarAcceso: db.prepare('UPDATE usuarios SET ultimo_acceso = ? WHERE id = ?'),
    cambiarClave: db.prepare('UPDATE usuarios SET hash = ?, sal = ? WHERE id = ?'),
    cambiarRol: db.prepare('UPDATE usuarios SET rol = ? WHERE id = ?'),
    borrarUsuario: db.prepare('DELETE FROM usuarios WHERE id = ?'),
    ultimoSub: db.prepare('UPDATE usuarios SET ultimo_sub = ? WHERE id = ?'),
    crearSesion: db.prepare('INSERT INTO sesiones (token_hash, usuario_id, creada, expira) VALUES (?, ?, ?, ?)'),
    sesion: db.prepare('SELECT s.expira, u.* FROM sesiones s JOIN usuarios u ON u.id = s.usuario_id WHERE s.token_hash = ?'),
    renovarSesion: db.prepare('UPDATE sesiones SET expira = ? WHERE token_hash = ?'),
    borrarSesion: db.prepare('DELETE FROM sesiones WHERE token_hash = ?'),
    borrarSesionesUsuario: db.prepare('DELETE FROM sesiones WHERE usuario_id = ?'),
    purgarSesiones: db.prepare('DELETE FROM sesiones WHERE expira < ?'),
    progreso: db.prepare('SELECT * FROM progreso WHERE usuario_id = ?'),
    progresoSub: db.prepare('SELECT * FROM progreso WHERE usuario_id = ? AND sub_id = ?'),
    visita: db.prepare(`INSERT INTO progreso (usuario_id, sub_id, visitas, primera_visita, ultima_visita) VALUES (?, ?, 1, ?, ?)
      ON CONFLICT(usuario_id, sub_id) DO UPDATE SET visitas = visitas + 1, ultima_visita = excluded.ultima_visita,
      primera_visita = COALESCE(primera_visita, excluded.primera_visita)`),
    asegurar: db.prepare('INSERT OR IGNORE INTO progreso (usuario_id, sub_id, primera_visita, ultima_visita) VALUES (?, ?, ?, ?)'),
    secciones: db.prepare('UPDATE progreso SET secciones = ? WHERE usuario_id = ? AND sub_id = ?'),
    tiempo: db.prepare('UPDATE progreso SET tiempo_seg = tiempo_seg + ? WHERE usuario_id = ? AND sub_id = ?'),
    quiz: db.prepare(`UPDATE progreso SET intentos_quiz = intentos_quiz + 1, ultimo_quiz = ?,
      mejor_quiz = MAX(COALESCE(mejor_quiz, 0), ?), completado = CASE WHEN MAX(COALESCE(mejor_quiz, 0), ?) >= ? THEN 1 ELSE completado END
      WHERE usuario_id = ? AND sub_id = ?`),
    importarSub: db.prepare(`UPDATE progreso SET visitas = MAX(visitas, ?), secciones = ?, mejor_quiz = MAX(COALESCE(mejor_quiz, 0), ?),
      intentos_quiz = MAX(intentos_quiz, ?), completado = MAX(completado, ?), tiempo_seg = MAX(tiempo_seg, ?),
      ultima_visita = MAX(COALESCE(ultima_visita, 0), ?) WHERE usuario_id = ? AND sub_id = ?`),
    crearIntento: db.prepare('INSERT INTO intentos (usuario_id, tipo, clave, correctas, total, puntuacion, duracion_seg, detalle, fecha) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)'),
    existeIntento: db.prepare('SELECT id FROM intentos WHERE usuario_id = ? AND clave = ? AND fecha = ?'),
    intento: db.prepare('SELECT * FROM intentos WHERE usuario_id = ? AND id = ?'),
    examenes: db.prepare(`SELECT clave, MAX(puntuacion) AS mejor, COUNT(*) AS intentos, MAX(fecha) AS fecha,
      (SELECT puntuacion FROM intentos i2 WHERE i2.usuario_id = i.usuario_id AND i2.clave = i.clave ORDER BY fecha DESC LIMIT 1) AS ultimo
      FROM intentos i WHERE usuario_id = ? AND tipo = 'examen' GROUP BY clave`),
    resumenUsuarios: db.prepare(`SELECT u.id, u.usuario, u.nombre, u.rol, u.creado, u.ultimo_acceso, u.ultimo_sub,
      (SELECT COUNT(*) FROM progreso p WHERE p.usuario_id = u.id AND p.visitas > 0) AS visitadas,
      (SELECT COUNT(*) FROM progreso p WHERE p.usuario_id = u.id AND p.completado = 1) AS completadas,
      (SELECT COALESCE(SUM(tiempo_seg), 0) FROM progreso p WHERE p.usuario_id = u.id) AS tiempo_seg,
      (SELECT COUNT(*) FROM intentos i WHERE i.usuario_id = u.id AND i.tipo = 'quiz') AS intentos_quiz,
      (SELECT COUNT(*) FROM intentos i WHERE i.usuario_id = u.id AND i.tipo = 'examen') AS intentos_examen,
      (SELECT AVG(puntuacion) FROM intentos i WHERE i.usuario_id = u.id) AS media
      FROM usuarios u ORDER BY u.creado`),
    actividad: db.prepare(`SELECT CAST(fecha / 86400000 AS INTEGER) AS dia, COUNT(*) AS n, AVG(puntuacion) AS media FROM intentos
      WHERE usuario_id = ? AND fecha >= ? GROUP BY dia ORDER BY dia`)
  };

  function filaProgreso(f) {
    let secs = [];
    try { secs = JSON.parse(f.secciones || '[]'); } catch { secs = []; }
    const r = { visitado: f.visitas > 0, visitas: f.visitas, secciones: secs, completado: !!f.completado, tiempo: f.tiempo_seg, ultimaVisita: f.ultima_visita, primeraVisita: f.primera_visita };
    if (f.intentos_quiz > 0 || f.mejor_quiz !== null) r.quiz = { mejor: f.mejor_quiz || 0, ultimo: f.ultimo_quiz, intentos: f.intentos_quiz };
    return r;
  }
  function transaccion(fn) {
    db.exec('BEGIN');
    try { const r = fn(); db.exec('COMMIT'); return r; }
    catch (e) { db.exec('ROLLBACK'); throw e; }
  }

  const api = {
    db,
    cerrar() { db.close(); },
    contarUsuarios() { return st.contarUsuarios.get().n; },
    crearUsuario({ usuario, nombre, hash, sal, rol }) {
      return Number(st.crearUsuario.run(usuario, nombre, hash, sal, rol || 'estudiante', Date.now()).lastInsertRowid);
    },
    usuarioPorNombre(u) { return st.usuarioPorNombre.get(u) || null; },
    usuarioPorId(id) { return st.usuarioPorId.get(id) || null; },
    tocarAcceso(id) { st.tocarAcceso.run(Date.now(), id); },
    cambiarClave(id, hash, sal) { st.cambiarClave.run(hash, sal, id); },
    cambiarRol(id, rol) { st.cambiarRol.run(rol, id); },
    borrarUsuario(id) { st.borrarUsuario.run(id); },

    crearSesion(usuarioId, tokenHash, duracionMs) { const ahora = Date.now(); st.crearSesion.run(tokenHash, usuarioId, ahora, ahora + duracionMs); },
    /** Devuelve el usuario de una sesión vigente (o null). Renueva la sesión si le queda poco. */
    sesion(tokenHash, duracionMs) {
      const f = st.sesion.get(tokenHash);
      if (!f) return null;
      const ahora = Date.now();
      if (f.expira < ahora) { st.borrarSesion.run(tokenHash); return null; }
      if (duracionMs && f.expira - ahora < duracionMs / 4) st.renovarSesion.run(ahora + duracionMs, tokenHash);
      return f;
    },
    borrarSesion(tokenHash) { st.borrarSesion.run(tokenHash); },
    borrarSesionesUsuario(id) { st.borrarSesionesUsuario.run(id); },
    purgarSesiones() { st.purgarSesiones.run(Date.now()); },

    /** Progreso completo con la misma forma que usa el navegador: {subs, examenes, ultimo}. */
    progreso(uid) {
      const subs = {};
      for (const f of st.progreso.all(uid)) subs[f.sub_id] = filaProgreso(f);
      const examenes = {};
      for (const e of st.examenes.all(uid)) examenes[e.clave] = { mejor: e.mejor, intentos: e.intentos, ultimo: e.ultimo, fecha: e.fecha };
      const u = st.usuarioPorId.get(uid);
      return { subs, examenes, ultimo: u ? u.ultimo_sub : null };
    },
    visita(uid, sub) { const a = Date.now(); st.visita.run(uid, sub, a, a); st.ultimoSub.run(sub, uid); },
    seccion(uid, sub, seccion) {
      const a = Date.now();
      st.asegurar.run(uid, sub, a, a);
      const f = st.progresoSub.get(uid, sub);
      let secs = [];
      try { secs = JSON.parse(f.secciones || '[]'); } catch { secs = []; }
      if (!secs.includes(seccion)) { secs.push(seccion); st.secciones.run(JSON.stringify(secs.slice(0, 40)), uid, sub); }
    },
    tiempo(uid, sub, seg) { const a = Date.now(); st.asegurar.run(uid, sub, a, a); st.tiempo.run(seg, uid, sub); },

    /** Guarda un intento. Para cuestionarios de submódulo actualiza también el progreso. Devuelve el id. */
    registrarIntento(uid, d) {
      return transaccion(() => {
        const fecha = d.fecha || Date.now();
        const id = Number(st.crearIntento.run(uid, d.tipo, d.clave, d.correctas, d.total, d.puntuacion, d.duracion ?? null, d.detalle ? JSON.stringify(d.detalle) : null, fecha).lastInsertRowid);
        if (d.tipo === 'quiz') {
          st.asegurar.run(uid, d.clave, fecha, fecha);
          st.quiz.run(d.puntuacion, d.puntuacion, d.puntuacion, APROBADO, uid, d.clave);
        }
        return id;
      });
    },
    intentos(uid, { tipo, clave, limite = 100, desplazamiento = 0 } = {}) {
      let sql = 'SELECT id, tipo, clave, correctas, total, puntuacion, duracion_seg, fecha FROM intentos WHERE usuario_id = ?';
      const p = [uid];
      if (tipo) { sql += ' AND tipo = ?'; p.push(tipo); }
      if (clave) { sql += ' AND clave = ?'; p.push(clave); }
      sql += ' ORDER BY fecha DESC, id DESC LIMIT ? OFFSET ?';
      p.push(Math.min(Math.max(1, limite | 0), 1000), Math.max(0, desplazamiento | 0));
      return db.prepare(sql).all(...p).map(f => ({ ...f }));
    },
    contarIntentos(uid) { return db.prepare('SELECT COUNT(*) AS n FROM intentos WHERE usuario_id = ?').get(uid).n; },
    intento(uid, id) {
      const f = st.intento.get(uid, id);
      if (!f) return null;
      let detalle = null;
      try { detalle = f.detalle ? JSON.parse(f.detalle) : null; } catch { detalle = null; }
      return { ...f, detalle };
    },
    /** Fusiona el progreso guardado en el navegador (modo sin cuenta) con la cuenta. */
    importar(uid, local) {
      return transaccion(() => {
        let subs = 0, intentos = 0;
        const a = Date.now();
        for (const [sub, s] of Object.entries(local.subs || {})) {
          st.asegurar.run(uid, sub, s.primeraVisita || s.ultimaVisita || a, s.ultimaVisita || a);
          const f = st.progresoSub.get(uid, sub);
          let secs = [];
          try { secs = JSON.parse(f.secciones || '[]'); } catch { secs = []; }
          for (const x of (Array.isArray(s.secciones) ? s.secciones : [])) if (!secs.includes(x)) secs.push(x);
          st.importarSub.run(s.visitado ? 1 : 0, JSON.stringify(secs.slice(0, 40)), s.quiz ? s.quiz.mejor || 0 : 0, s.quiz ? s.quiz.intentos || 0 : 0,
            s.completado ? 1 : 0, s.tiempo || 0, s.ultimaVisita || 0, uid, sub);
          subs++;
        }
        for (const it of (local.intentos || [])) {
          if (st.existeIntento.get(uid, it.clave, it.fecha)) continue;
          st.crearIntento.run(uid, it.tipo, it.clave, it.correctas, it.total, it.puntuacion, it.duracion ?? null, it.detalle ? JSON.stringify(it.detalle) : null, it.fecha);
          intentos++;
        }
        if (local.ultimo) st.ultimoSub.run(local.ultimo, uid);
        return { subs, intentos };
      });
    },
    estadisticas(uid) {
      const p = st.progreso.all(uid);
      const desde = Date.now() - 90 * 86400000;
      return {
        visitadas: p.filter(f => f.visitas > 0).length,
        completadas: p.filter(f => f.completado).length,
        tiempo_seg: p.reduce((s, f) => s + f.tiempo_seg, 0),
        intentos: this.contarIntentos(uid),
        actividad: st.actividad.all(uid, desde).map(f => ({ dia: f.dia, n: f.n, media: f.media }))
      };
    },
    resumenUsuarios() { return st.resumenUsuarios.all().map(f => ({ ...f })); }
  };
  return api;
}

/* Pruebas de la API y del servidor estático: node --test servidor/ */
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { crearServidor } from './index.mjs';

let srv, base;
before(async () => {
  srv = crearServidor({ rutaBD: ':memory:' });
  await new Promise(r => srv.servidor.listen(0, '127.0.0.1', r));
  base = 'http://127.0.0.1:' + srv.servidor.address().port;
});
after(() => new Promise(r => srv.servidor.close(r)));

/** Cliente mínimo con cookie de sesión. */
function cliente() {
  let galleta = '';
  return async function pedir(ruta, { metodo = 'GET', datos, tipo = 'application/json', origen } = {}) {
    const cab = {};
    if (galleta) cab.Cookie = galleta;
    if (datos !== undefined) cab['Content-Type'] = tipo;
    if (origen) cab.Origin = origen;
    const r = await fetch(base + ruta, { method: metodo, headers: cab, body: datos === undefined ? undefined : (typeof datos === 'string' ? datos : JSON.stringify(datos)), redirect: 'manual' });
    const sc = r.headers.get('set-cookie');
    if (sc) { const v = sc.split(';')[0]; galleta = v.endsWith('=') ? '' : v; }
    const texto = await r.text();
    let cuerpo = texto;
    try { cuerpo = JSON.parse(texto); } catch { /* html */ }
    return { estado: r.status, cuerpo, cabeceras: r.headers };
  };
}

test('salud y sesión anónima', async () => {
  const c = cliente();
  assert.equal((await c('/api/salud')).estado, 200);
  const s = await c('/api/sesion');
  assert.equal(s.estado, 200);
  assert.equal(s.cuerpo.usuario, null);
});

test('registro, validaciones, rol de administrador y progreso', async () => {
  const a = cliente();
  assert.equal((await a('/api/registro', { metodo: 'POST', datos: { usuario: 'ab', nombre: 'X', clave: '12345678' } })).estado, 400, 'usuario corto');
  assert.equal((await a('/api/registro', { metodo: 'POST', datos: { usuario: 'ana', nombre: 'Ana', clave: '123' } })).estado, 400, 'clave corta');
  assert.equal((await a('/api/registro', { metodo: 'POST', datos: 'usuario=ana', tipo: 'application/x-www-form-urlencoded' })).estado, 415, 'tipo de contenido');
  assert.equal((await a('/api/registro', { metodo: 'POST', datos: { usuario: 'ana', nombre: 'Ana', clave: 'secreta123' }, origen: 'http://malicioso.example' })).estado, 403, 'origen ajeno');
  const r = await a('/api/registro', { metodo: 'POST', datos: { usuario: 'ana', nombre: 'Ana <b>López</b>', clave: 'secreta123' } });
  assert.equal(r.estado, 201);
  assert.equal(r.cuerpo.usuario.rol, 'admin', 'la primera cuenta es administradora');
  assert.equal(r.cuerpo.usuario.nombre, 'Ana López', 'el nombre se guarda sin HTML');
  assert.match(r.cabeceras.get('set-cookie'), /HttpOnly/);
  assert.equal((await a('/api/registro', { metodo: 'POST', datos: { usuario: 'ANA', nombre: 'Otra', clave: 'secreta123' } })).estado, 409, 'usuario duplicado sin distinguir mayúsculas');

  const s = await a('/api/sesion');
  assert.equal(s.cuerpo.usuario.usuario, 'ana');

  let p = await a('/api/progreso');
  assert.deepEqual(p.cuerpo, { subs: {}, examenes: {}, ultimo: null });
  assert.equal((await a('/api/progreso/visita', { metodo: 'POST', datos: { sub: '9.9.9' } })).estado, 400);
  assert.equal((await a('/api/progreso/visita', { metodo: 'POST', datos: { sub: '1.1.1' } })).estado, 200);
  assert.equal((await a('/api/progreso/seccion', { metodo: 'POST', datos: { sub: '1.1.1', seccion: 'intuicion' } })).estado, 200);
  assert.equal((await a('/api/progreso/seccion', { metodo: 'POST', datos: { sub: '1.1.1', seccion: 'intuicion' } })).estado, 200);
  assert.equal((await a('/api/progreso/tiempo', { metodo: 'POST', datos: JSON.stringify({ sub: '1.1.1', segundos: 90 }), tipo: 'text/plain' })).estado, 200);
  p = await a('/api/progreso');
  assert.equal(p.cuerpo.ultimo, '1.1.1');
  assert.equal(p.cuerpo.subs['1.1.1'].visitado, true);
  assert.deepEqual(p.cuerpo.subs['1.1.1'].secciones, ['intuicion']);
  assert.equal(p.cuerpo.subs['1.1.1'].tiempo, 90);
});

test('intentos de cuestionario y de examen', async () => {
  const a = cliente();
  assert.equal((await a('/api/login', { metodo: 'POST', datos: { usuario: 'ana', clave: 'mala' } })).estado, 401);
  assert.equal((await a('/api/login', { metodo: 'POST', datos: { usuario: 'Ana', clave: 'secreta123' } })).estado, 200);
  const detalle = [{ n: 1, tipo: 'opcion', enunciado: '<script>alert(1)</script>¿Qué es $e^x$?', respuesta: 'a', esperada: 'a', ok: true }];
  let r = await a('/api/intentos', { metodo: 'POST', datos: { tipo: 'quiz', clave: '1.1.1', correctas: 7, total: 10, duracion: 300, detalle } });
  assert.equal(r.estado, 201);
  assert.equal(r.cuerpo.progreso.completado, true);
  r = await a('/api/intentos', { metodo: 'POST', datos: { tipo: 'quiz', clave: '1.1.1', correctas: 5, total: 10 } });
  assert.equal(r.cuerpo.progreso.quiz.mejor, 0.7, 'se conserva la mejor nota');
  assert.equal(r.cuerpo.progreso.quiz.intentos, 2);
  assert.equal((await a('/api/intentos', { metodo: 'POST', datos: { tipo: 'quiz', clave: '1.1.1', correctas: 11, total: 10 } })).estado, 400);
  assert.equal((await a('/api/intentos', { metodo: 'POST', datos: { tipo: 'examen', clave: 'M9.9', correctas: 1, total: 2 } })).estado, 400);
  r = await a('/api/intentos', { metodo: 'POST', datos: { tipo: 'examen', clave: 'M1.1', correctas: 12, total: 16, duracion: 900 } });
  assert.equal(r.estado, 201);
  const lista = await a('/api/intentos');
  assert.equal(lista.cuerpo.intentos.length, 3);
  assert.equal(lista.cuerpo.intentos[0].clave, 'M1.1', 'orden: más reciente primero');
  const p = await a('/api/progreso');
  assert.equal(p.cuerpo.examenes['M1.1'].mejor, 0.75);
  const primero = lista.cuerpo.intentos[2];
  const det = await a('/api/intentos/' + primero.id);
  assert.equal(det.estado, 200);
  assert.ok(!det.cuerpo.detalle[0].enunciado.includes('<'), 'el detalle no conserva etiquetas HTML');

  // Otro usuario no puede ver intentos ajenos ni la administración
  const b = cliente();
  assert.equal((await b('/api/registro', { metodo: 'POST', datos: { usuario: 'beto', nombre: 'Beto', clave: 'otraclave1' } })).cuerpo.usuario.rol, 'estudiante');
  assert.equal((await b('/api/intentos/' + primero.id)).estado, 404);
  assert.equal((await b('/api/admin/usuarios')).estado, 403);
  const adm = await a('/api/admin/usuarios');
  assert.equal(adm.estado, 200);
  assert.equal(adm.cuerpo.usuarios.length, 2);
  const ana = adm.cuerpo.usuarios.find(u => u.usuario === 'ana');
  assert.equal(ana.completadas, 1);
  assert.equal(ana.intentos_quiz, 2);
});

test('importar progreso local y cerrar sesión', async () => {
  const c = cliente();
  await c('/api/registro', { metodo: 'POST', datos: { usuario: 'carla', nombre: 'Carla', clave: 'clave-larga' } });
  const local = {
    subs: { '1.1.1': { visitado: true, secciones: ['intuicion', 'desarrollo'], quiz: { mejor: 0.9, intentos: 3 }, completado: true, tiempo: 600 }, '9.9.9': { visitado: true } },
    intentos: [{ tipo: 'quiz', clave: '1.1.1', correctas: 9, total: 10, fecha: Date.now() - 86400000 }, { tipo: 'examen', clave: 'X', correctas: 1, total: 1 }],
    ultimo: '1.1.1'
  };
  const r = await c('/api/progreso/importar', { metodo: 'POST', datos: local });
  assert.equal(r.estado, 200);
  assert.equal(r.cuerpo.subs, 1, 'ignora submódulos desconocidos');
  assert.equal(r.cuerpo.intentos, 1, 'ignora intentos no válidos');
  assert.equal(r.cuerpo.progreso.subs['1.1.1'].completado, true);
  const r2 = await c('/api/progreso/importar', { metodo: 'POST', datos: local });
  assert.equal(r2.cuerpo.intentos, 0, 'no duplica intentos ya importados');
  assert.equal((await c('/api/logout', { metodo: 'POST', datos: {} })).estado, 200);
  assert.equal((await c('/api/progreso')).estado, 401);
});

test('cambio de contraseña y borrado de cuenta', async () => {
  const c = cliente();
  await c('/api/registro', { metodo: 'POST', datos: { usuario: 'dani', nombre: 'Dani', clave: 'primera-clave' } });
  assert.equal((await c('/api/cuenta/clave', { metodo: 'POST', datos: { actual: 'mal', nueva: 'segunda-clave' } })).estado, 401);
  assert.equal((await c('/api/cuenta/clave', { metodo: 'POST', datos: { actual: 'primera-clave', nueva: 'segunda-clave' } })).estado, 200);
  const d = cliente();
  assert.equal((await d('/api/login', { metodo: 'POST', datos: { usuario: 'dani', clave: 'primera-clave' } })).estado, 401);
  assert.equal((await d('/api/login', { metodo: 'POST', datos: { usuario: 'dani', clave: 'segunda-clave' } })).estado, 200);
  assert.equal((await d('/api/cuenta', { metodo: 'DELETE', datos: { clave: 'segunda-clave' } })).estado, 200);
  assert.equal((await d('/api/login', { metodo: 'POST', datos: { usuario: 'dani', clave: 'segunda-clave' } })).estado, 401);
});

test('servidor estático: páginas, tipos MIME y protección de rutas', async () => {
  const c = cliente();
  const i = await c('/');
  assert.equal(i.estado, 200);
  assert.match(i.cabeceras.get('content-type'), /text\/html/);
  assert.match(i.cabeceras.get('content-security-policy'), /default-src 'self'/);
  const js = await c('/assets/js/core.js');
  assert.match(js.cabeceras.get('content-type'), /javascript/);
  assert.equal((await c('/fase1/1-1-1.html')).estado, 200);
  assert.equal((await c('/%2e%2e/servidor/db.mjs')).estado, 404, 'no sale de public/');
  assert.equal((await c('/..%2fpackage.json')).estado, 404);
  assert.equal((await c('/datos/curso.db')).estado, 404);
  assert.equal((await c('/no-existe.html')).estado, 404);
  assert.equal((await c('/api/no-existe')).estado, 404);
  assert.equal((await c('/api/sesion', { metodo: 'POST', datos: {} })).estado, 405);
});

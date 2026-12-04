/* Servidor del Curso de Física: sirve el sitio (carpeta public/) y la API con la base de datos SQLite.
 *
 *   npm start                 → http://127.0.0.1:3000
 *   PORT=8080 npm start       → otro puerto
 *   HOST=0.0.0.0 npm start    → accesible desde otros equipos de la red local
 *   CURSO_BD=ruta.db          → otra ubicación para la base de datos (por defecto datos/curso.db)
 *   CURSO_REGISTRO=cerrado    → solo se puede crear la primera cuenta (administrador)
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { abrirBD } from './db.mjs';
import { crearAPI } from './api.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUBLICO = path.join(RAIZ, 'public');

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.txt': 'text/plain; charset=utf-8',
  '.py': 'text/plain; charset=utf-8', '.csv': 'text/csv; charset=utf-8', '.md': 'text/markdown; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.webp': 'image/webp',
  '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.pdf': 'application/pdf'
};
const CABECERAS_SEGURIDAD = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'same-origin',
  'X-Frame-Options': 'SAMEORIGIN',
  'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net; style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net; font-src 'self' data: https://cdn.jsdelivr.net; img-src 'self' data: blob:; connect-src 'self'; media-src 'self' blob:; object-src 'none'; base-uri 'self'; form-action 'self'"
};

/** Lee la estructura de todos los cursos para validar identificadores:
 *  Física (public/assets/js/curso-data.js) y los demás (public/assets/js/cursos/*-data.js, con ids con prefijo). */
export function cargarCurso() {
  const subs = new Set(), modulos = new Set(), fases = new Set();
  let titulo = '';
  const dirCursos = path.join(PUBLICO, 'assets/js/cursos');
  const archivos = [path.join(PUBLICO, 'assets/js/curso-data.js')];
  if (fs.existsSync(dirCursos)) for (const n of fs.readdirSync(dirCursos).sort()) if (n.endsWith('-data.js')) archivos.push(path.join(dirCursos, n));
  for (const archivo of archivos) {
    const ctx = { window: {} };
    vm.createContext(ctx);
    vm.runInContext(fs.readFileSync(archivo, 'utf8'), ctx);
    const datos = ctx.window.CURSO_DATA;
    titulo = titulo || datos.titulo;
    for (const f of datos.fases) {
      fases.add((datos.prefijo || '') + f.n);
      for (const m of f.modulos) { modulos.add(m.id); for (const s of m.submodulos) subs.add(s.id); }
    }
  }
  return { subs, modulos, fases, totalSubs: subs.size, titulo };
}

function servirEstatico(req, res, url) {
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405, { Allow: 'GET, HEAD' }); return res.end(); }
  let rel;
  try { rel = decodeURIComponent(url.pathname); } catch { res.writeHead(400); return res.end('Ruta no válida'); }
  if (rel.includes('\0')) { res.writeHead(400); return res.end(); }
  let archivo = path.normalize(path.join(PUBLICO, rel));
  if (archivo !== PUBLICO && !archivo.startsWith(PUBLICO + path.sep)) return noEncontrado(res);
  let info;
  try { info = fs.statSync(archivo); } catch { return noEncontrado(res); }
  if (info.isDirectory()) {
    if (!url.pathname.endsWith('/')) { res.writeHead(301, { Location: url.pathname + '/' + url.search }); return res.end(); }
    archivo = path.join(archivo, 'index.html');
    try { info = fs.statSync(archivo); } catch { return noEncontrado(res); }
  }
  const base = path.basename(archivo);
  if (base.startsWith('.')) return noEncontrado(res);
  const etag = `W/"${info.size}-${Math.floor(info.mtimeMs)}"`;
  const cab = { ...CABECERAS_SEGURIDAD, 'Content-Type': MIME[path.extname(archivo).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-cache', ETag: etag, 'Last-Modified': info.mtime.toUTCString() };
  if (req.headers['if-none-match'] === etag) { res.writeHead(304, cab); return res.end(); }
  cab['Content-Length'] = info.size;
  res.writeHead(200, cab);
  if (req.method === 'HEAD') return res.end();
  fs.createReadStream(archivo).on('error', () => res.destroy()).pipe(res);
}

function noEncontrado(res) {
  const html = '<!DOCTYPE html><html lang="es"><meta charset="utf-8"><title>No encontrado</title><link rel="stylesheet" href="/assets/css/curso.css">' +
    '<body class="sin-sidebar"><main class="contenido"><div class="ancho"><h1>Página no encontrada</h1><p>La página que buscas no existe o aún está en preparación.</p><p><a class="btn btn-primario" href="/">Volver al inicio</a></p></div></main></body></html>';
  res.writeHead(404, { ...CABECERAS_SEGURIDAD, 'Content-Type': 'text/html; charset=utf-8' });
  res.end(html);
}

/** Crea el servidor (exportado para las pruebas). */
export function crearServidor({ rutaBD, registroAbierto = true } = {}) {
  const db = abrirBD(rutaBD || process.env.CURSO_BD || path.join(RAIZ, 'datos', 'curso.db'));
  const curso = cargarCurso();
  const api = crearAPI({ db, curso, registroAbierto });
  const servidor = http.createServer(async (req, res) => {
    let url;
    try { url = new URL(req.url, 'http://localhost'); } catch { res.writeHead(400); return res.end(); }
    try {
      if (url.pathname === '/api' || url.pathname.startsWith('/api/')) return await api(req, res, url);
      return servirEstatico(req, res, url);
    } catch (e) {
      console.error('[servidor]', e);
      if (!res.headersSent) { res.writeHead(500); res.end('Error interno'); }
    }
  });
  const purga = setInterval(() => { try { db.purgarSesiones(); } catch { /* */ } }, 6 * 3600 * 1000);
  purga.unref();
  servidor.on('close', () => { clearInterval(purga); try { db.cerrar(); } catch { /* */ } });
  return { servidor, db, curso };
}

// Arranque directo: node servidor/index.mjs
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const PUERTO = Number(process.env.PORT) || 3000;
  const HOST = process.env.HOST || '127.0.0.1';
  const { servidor, curso } = crearServidor({ registroAbierto: process.env.CURSO_REGISTRO !== 'cerrado' });
  servidor.listen(PUERTO, HOST, () => {
    const dir = servidor.address();
    const host = HOST === '0.0.0.0' || HOST === '::' ? 'localhost' : HOST;
    console.log(`\n  ${curso.titulo}`);
    console.log(`  Servidor listo en http://${host}:${dir.port}/`);
    console.log(`  Base de datos: ${process.env.CURSO_BD || path.join('datos', 'curso.db')}  ·  ${curso.totalSubs} clases en el temario`);
    console.log('  (Ctrl+C para detener)\n');
  });
  const cerrar = () => { console.log('\nCerrando servidor…'); servidor.close(() => process.exit(0)); setTimeout(() => process.exit(0), 2000).unref(); };
  process.on('SIGINT', cerrar);
  process.on('SIGTERM', cerrar);
}

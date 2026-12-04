#!/usr/bin/env node
/* ==========================================================================
   Pruebas automáticas del curso.
   Uso:
     node _dev/test/probar.mjs [rutas o patrones…] [opciones]
       rutas:  fase1/1-1-1.html  "fase1/1-1-*.html"  fase2   (carpeta = todas sus páginas)
               sin rutas = todas las páginas del curso
     opciones:
       --estatico      solo comprobaciones sin navegador (estructura, enlaces, bancos de preguntas)
       --interactuar   mueve deslizadores, pulsa botones de los laboratorios y revela pasos (detecta errores en tiempo de ejecución)
       --capturas      guarda capturas (cabecera, laboratorios, cuestionario) en --salida
       --movil         emula un teléfono (390×844) además de escritorio
       --salida DIR    carpeta para capturas (por defecto _dev/test/capturas)
       --json          imprime el informe completo en JSON
       --enlaces       comprueba que existen los enlaces externos (fuentes, Wikipedia) de las clases de IA
       --servidor      arranca el servidor Node (BD temporal), crea una cuenta de prueba y carga las páginas por http
   Requisitos: Node ≥ 22 (WebSocket global) y Chrome o Edge instalados (o variable CHROME_PATH).
   ========================================================================== */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import vm from 'node:vm';
import { fileURLToPath, pathToFileURL } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const WEB = path.join(RAIZ, 'public');
const args = process.argv.slice(2);
const opt = { estatico: false, interactuar: false, capturas: false, movil: false, json: false, servidor: false, salida: path.join(RAIZ, '_dev/test/capturas') };
const rutas = [];
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === '--estatico') opt.estatico = true;
  else if (a === '--interactuar') opt.interactuar = true;
  else if (a === '--capturas') opt.capturas = true;
  else if (a === '--movil') opt.movil = true;
  else if (a === '--json') opt.json = true;
  else if (a === '--servidor') opt.servidor = true;
  else if (a === '--enlaces') opt.enlaces = true;
  else if (a === '--salida') opt.salida = path.resolve(args[++i]);
  else rutas.push(a);
}

/* ---------- Selección de páginas ---------- */
function todasLasPaginas() {
  const r = [];
  for (const curso of ['', 'ia/']) for (let f = 0; f <= 9; f++) {   // Física en fase{N}/; los demás cursos en <curso>/fase{N}/
    const d = path.join(WEB, curso + 'fase' + f);
    if (!fs.existsSync(d)) continue;
    for (const n of fs.readdirSync(d)) if (/^\d+-\d+-\d+\.html$/.test(n)) r.push(path.join(d, n));
  }
  for (const n of fs.readdirSync(WEB)) if (n.endsWith('.html')) r.push(path.join(WEB, n));
  return r;
}
function expandir(p) {
  const abs = fs.existsSync(path.resolve(WEB, p)) || p.includes('*') && !p.startsWith('public') ? path.resolve(WEB, p) : path.resolve(RAIZ, p);
  if (fs.existsSync(abs) && fs.statSync(abs).isDirectory()) return fs.readdirSync(abs).filter(n => n.endsWith('.html')).map(n => path.join(abs, n));
  if (p.includes('*')) {
    const dir = path.resolve(p.startsWith('public') ? RAIZ : WEB, path.dirname(p)), pat = new RegExp('^' + path.basename(p).replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*') + '$');
    return fs.existsSync(dir) ? fs.readdirSync(dir).filter(n => pat.test(n)).map(n => path.join(dir, n)) : [];
  }
  return fs.existsSync(abs) ? [abs] : (console.error('No existe: ' + p), []);
}
const paginas = (rutas.length ? rutas.flatMap(expandir) : todasLasPaginas()).sort();
if (!paginas.length) { console.error('No hay páginas que probar.'); process.exit(1); }

/* ---------- Entorno para validar bancos de preguntas ---------- */
function crearContexto() {
  const ctx = { console, Math, JSON, Date, Array, Object, String, Number, Set, Map, Error, parseFloat, parseInt, isFinite, isNaN, Uint8Array, Float64Array, Symbol };
  ctx.window = ctx;
  ctx.document = { readyState: 'loading', addEventListener() {}, querySelectorAll() { return []; }, querySelector() { return null; } };
  vm.createContext(ctx);
  for (const f of ['assets/js/num.js', 'assets/js/quiz.js']) vm.runInContext(fs.readFileSync(path.join(WEB, f), 'utf8'), ctx, { filename: f });
  return ctx;
}
const TIPOS = new Set(['opcion', 'multiple', 'vf', 'numerica', 'expresion']);
function validarPregunta(Q, q0, i, ctx) {
  const prob = [];
  const pref = 'P' + (i + 1) + ': ';
  let variantes = [q0];
  if (typeof q0.generar === 'function') {
    variantes = [];
    for (let k = 0; k < 30; k++) {
      try { variantes.push(Object.assign({}, q0, q0.generar(ctx.Num.rng(1000 + k)))); }
      catch (e) { prob.push(pref + 'generar() lanza: ' + e.message); break; }
    }
  }
  for (const q of variantes) {
    if (!TIPOS.has(q.tipo)) { prob.push(pref + 'tipo desconocido «' + q.tipo + '»'); continue; }
    if (!q.enunciado || String(q.enunciado).trim().length < 8) prob.push(pref + 'enunciado vacío o muy corto');
    if (!q.explicacion || String(q.explicacion).trim().length < 15) prob.push(pref + 'falta explicación');
    if (q.tipo === 'opcion' || q.tipo === 'multiple') {
      if (!Array.isArray(q.opciones) || q.opciones.length < 2) prob.push(pref + 'opciones insuficientes');
      else {
        if (new Set(q.opciones.map(String)).size !== q.opciones.length) prob.push(pref + 'opciones repetidas');
        if (q.tipo === 'opcion' && !(Number.isInteger(q.correcta) && q.correcta >= 0 && q.correcta < q.opciones.length)) prob.push(pref + 'índice «correcta» fuera de rango');
        if (q.tipo === 'multiple' && !(Array.isArray(q.correctas) && q.correctas.length && q.correctas.every(c => Number.isInteger(c) && c >= 0 && c < q.opciones.length))) prob.push(pref + '«correctas» inválidas');
      }
    }
    if (q.tipo === 'vf' && typeof q.correcta !== 'boolean') prob.push(pref + '«correcta» debe ser true/false');
    if (q.tipo === 'numerica') {
      let v = q.respuesta;
      try { if (typeof v === 'string') v = Q.Expr.numero(v); } catch (e) { prob.push(pref + 'respuesta no evaluable: ' + e.message); }
      if (typeof v !== 'number' || !isFinite(v)) prob.push(pref + 'respuesta numérica no finita');
      else if (v !== 0 && Math.abs(v) < 1e-13 && q.tolAbs === undefined) prob.push(pref + 'respuesta casi nula (' + v + '): parece ruido de coma flotante; devuelve 0 exacto o define tolAbs');
      else {
        // la respuesta exacta debe aceptarse
        const r = Q.comprobarRespuesta(q, String(v));
        if (!r.ok) prob.push(pref + 'la propia respuesta no se acepta (tolerancia)');
      }
    }
    if (q.tipo === 'expresion') {
      try {
        const vars = q.variables || ['x'];
        const ast = Q.Expr.parse(String(q.respuesta), vars);
        const r = Q.comprobarRespuesta(q, String(q.respuesta));
        if (!r.ok) prob.push(pref + 'la expresión de referencia no se valida a sí misma (¿dominio con singularidades?)');
        const usadas = Q.Expr.variables(ast).filter(v => !vars.includes(v) && v !== 'pi' && v !== 'e');
        if (usadas.length) prob.push(pref + 'la respuesta usa variables no declaradas: ' + usadas.join(', '));
        if (Array.isArray(q.aceptables)) for (const alt of q.aceptables) { if (!Q.comprobarRespuesta(q, alt).ok) prob.push(pref + 'alternativa aceptable rechazada: ' + alt); }
      } catch (e) { prob.push(pref + 'respuesta simbólica no analizable: ' + e.message); }
    }
  }
  return [...new Set(prob)];
}
function validarBanco(rutaBanco, idEsperado) {
  const res = { problemas: [], n: 0 };
  if (!fs.existsSync(rutaBanco)) { res.problemas.push('No existe el banco ' + path.relative(WEB, rutaBanco)); return res; }
  const ctx = crearContexto();
  try { vm.runInContext(fs.readFileSync(rutaBanco, 'utf8'), ctx, { filename: rutaBanco }); }
  catch (e) { res.problemas.push('Error de sintaxis/ejecución en el banco: ' + e.message); return res; }
  const b = ctx.Quiz.bancos[idEsperado];
  if (!b) { res.problemas.push('El banco no registra el id ' + idEsperado + ' (registrados: ' + Object.keys(ctx.Quiz.bancos).join(', ') + ')'); return res; }
  res.n = b.preguntas.length;
  if (res.n < 6) res.problemas.push('Solo ' + res.n + ' preguntas (mínimo 6)');
  const tipos = new Set(b.preguntas.map(q => q.tipo));
  if (tipos.size < 2) res.problemas.push('Poca variedad de tipos de pregunta (' + [...tipos].join(', ') + ')');
  b.preguntas.forEach((q, i) => res.problemas.push(...validarPregunta(ctx.Quiz, q, i, ctx)));
  res.tipos = [...tipos];
  return res;
}

/* ---------- Comprobaciones estáticas de una página ---------- */
const SECCIONES = ['intuicion', 'desarrollo', 'laboratorio', 'ejemplos', 'ejercicios', 'evaluacion'];
// Curso de IA: estructura de clase de _dev/cursos/ia/ESTRUCTURA_DE_CLASE.md
const SECCIONES_IA = ['para-que', 'idea', 'paso-a-paso', 'python', 'laboratorio', 'ejemplos', 'errores', 'ejercicios', 'evaluacion', 'resumen', 'fuentes'];
function estatico(archivo) {
  const html = fs.readFileSync(archivo, 'utf8');
  const rel = path.relative(WEB, archivo).split(path.sep).join('/');
  const r = { pagina: rel, problemas: [], avisos: [] };
  const m = rel.match(/^(?:(ia)\/)?fase(\d)\/(\d+)-(\d+)-(\d+)\.html$/);
  const curso = m && m[1] ? m[1] : '';                 // '' = Física
  const sube = curso ? '../../' : '../';               // de la clase a public/
  // enlaces y recursos locales
  const refs = [...html.matchAll(/\b(?:href|src)\s*=\s*"([^"]+)"/g)].map(x => x[1]);
  for (const u of refs) {
    if (/^(https?:|mailto:|#|javascript:|data:)/.test(u) || u.includes("'+") || u.includes('" +') || u.includes('+ ')) continue;
    const limpio = u.split('#')[0].split('?')[0];
    if (!limpio) continue;
    const destino = path.resolve(path.dirname(archivo), limpio);
    if (!fs.existsSync(destino)) {
      const id = path.basename(limpio).match(/^(\d+)-(\d+)-(\d+)\.html$/);
      (id ? r.avisos : r.problemas).push('Enlace a archivo inexistente: ' + u);
    }
  }
  if (!/<title>[^<]{3,}<\/title>/.test(html)) r.problemas.push('Falta <title>');
  if (/\b(TODO|FIXME|XXX)\b/.test(html) || /lorem ipsum/i.test(html)) r.problemas.push('Contiene marcadores TODO/FIXME/lorem');
  if (!m) return r;
  const corto = m[3] + '-' + m[4] + '-' + m[5];
  const id = (curso ? curso + '-' : '') + m[3] + '.' + m[4] + '.' + m[5];
  r.id = id;
  const dataId = (html.match(/<body[^>]*data-id="([^"]+)"/) || [])[1];
  if (dataId !== id) r.problemas.push('data-id del <body> («' + dataId + '») no coincide con el archivo (' + id + ')');
  const raizEsperada = sube.slice(0, -1);
  if ((html.match(/<body[^>]*data-root="([^"]+)"/) || [])[1] !== raizEsperada) r.problemas.push('Falta data-root="' + raizEsperada + '" en <body>');
  const datos = curso ? 'assets/js/cursos/' + curso + '-data.js' : 'assets/js/curso-data.js';
  for (const s of [datos, 'assets/js/core.js', 'assets/js/num.js', 'assets/js/viz.js', 'assets/js/quiz.js', 'assets/css/curso.css']) if (!html.includes(sube + s)) r.problemas.push('No incluye ' + sube + s);
  const banco = 'assets/quiz/' + (curso ? curso + '/' : '') + corto + '.js';
  if (!html.includes(sube + banco)) r.problemas.push('No incluye el banco ' + sube + banco);
  for (const s of (curso === 'ia' ? SECCIONES_IA : SECCIONES)) if (!new RegExp('<section[^>]*id="' + s + '"').test(html)) r.problemas.push('Falta la sección #' + s);
  if (curso === 'ia') {
    // Código Python: cada bloque debe estar relleno por _dev/cursos/ia/sincronizar.py (código y salida reales).
    const nBloques = (html.match(/class="bloque-py"/g) || []).length, nRellenos = (html.match(/<!-- py:inicio -->\s*<pre class="codigo">/g) || []).length;
    const sinCodigo = /<body[^>]*data-sin-codigo/.test(html);
    if (!nBloques && !sinCodigo) r.problemas.push('No hay ningún bloque de código Python (.bloque-py)');
    if (nRellenos !== nBloques) r.problemas.push(nBloques - nRellenos + ' bloque(s) Python sin sincronizar: ejecuta python _dev/cursos/ia/sincronizar.py ' + corto);
    if (nBloques && !fs.existsSync(path.join(WEB, 'ia/codigo', corto + '.py'))) r.problemas.push('Falta el código de la clase: ia/codigo/' + corto + '.py');
    // Versión Markdown descargable (la genera _dev/cursos/ia/markdown.py; sincronizar.py la rehace sola).
    const rutaMd = path.join(WEB, 'ia/md', corto + '.md');
    if (!fs.existsSync(rutaMd)) r.problemas.push('Falta la versión Markdown: ejecuta python _dev/cursos/ia/markdown.py ' + corto);
    else if (fs.statSync(rutaMd).size < 2000) r.problemas.push('La versión Markdown (ia/md/' + corto + '.md) está casi vacía');
    // Fichas de fórmula: las seis partes y un enlace a Wikipedia.
    for (const f of html.split('<div class="ficha-formula">').slice(1)) {
      const cuerpo = f.split('</dl>')[0], nombre = (cuerpo.match(/<span class="nombre">([^<]*)/) || [])[1] || '?';
      for (const parte of ['Qué es', 'Cada símbolo', 'Cómo trabaja', 'En Python', 'Para qué la usamos aquí', 'Saber más']) if (!cuerpo.includes('<dt>' + parte + '</dt>')) r.problemas.push('Ficha «' + nombre + '»: falta «' + parte + '»');
      if (!/href="https:\/\/(es|en)\.wikipedia\.org\/wiki\//.test(cuerpo)) r.problemas.push('Ficha «' + nombre + '»: falta el enlace a Wikipedia');
    }
    // Fuentes: enlaces externos reales que respaldan el contenido.
    const fuentes = (html.split(/<section[^>]*id="fuentes"/)[1] || '').split('</section>')[0];
    const nFuentes = (fuentes.match(/href="https?:\/\//g) || []).length;
    if (nFuentes < 4) r.problemas.push('Pocas fuentes en #fuentes (' + nFuentes + ' enlaces, mínimo 4)');
    // El atributo href lleva el HTML escapado (&amp;): el navegador pide la URL ya decodificada, y así se comprueba.
    r.externos = [...new Set([...html.matchAll(/href="(https?:\/\/[^"]+)"/g)].map(x => x[1].replace(/&amp;/g, '&')))];
  }
  if (!/data-quiz="' + id + '"/.test(html) && !html.includes('data-quiz="' + id + '"')) r.problemas.push('Falta <div class="quiz" data-quiz="' + id + '">');
  const nEj = (html.match(/class="ejemplo"/g) || []).length, nEx = (html.match(/class="ejercicio"/g) || []).length, nLab = (html.match(/class="lab"/g) || []).length;
  if (nEj < 2) r.problemas.push('Pocos ejemplos resueltos (' + nEj + ', mínimo 2)');
  if (nEx < 3) r.problemas.push('Pocos ejercicios guiados (' + nEx + ', mínimo 3)');
  if (nLab < 1) r.problemas.push('No hay laboratorio interactivo');
  r.conteo = { ejemplos: nEj, ejercicios: nEx, labs: nLab, kb: Math.round(html.length / 1024) };
  // atributos de comprobadores
  const ctx = crearContexto();
  for (const mm of html.matchAll(/<div class="comprobar"([^>]*)>/g)) {
    const at = mm[1], g = (k) => (at.match(new RegExp(k + '="([^"]*)"')) || [])[1];
    const tipo = g('data-tipo') || 'num', resp = g('data-respuesta');
    if (resp === undefined) { r.problemas.push('Comprobador sin data-respuesta'); continue; }
    const q = { tipo: tipo === 'expr' ? 'expresion' : tipo === 'texto' ? 'texto' : 'numerica', respuesta: tipo === 'num' ? resp : resp, tolerancia: g('data-tol') ? parseFloat(g('data-tol')) : undefined, variables: g('data-vars') ? g('data-vars').split(/[ ,]+/) : undefined, dominio: g('data-dominio') ? JSON.parse(g('data-dominio').replace(/&quot;/g, '"')) : undefined, aceptar: g('data-aceptar') ? g('data-aceptar').split('|') : undefined };
    try { const ok = ctx.Quiz.comprobarRespuesta(q, resp).ok; if (!ok) r.problemas.push('Comprobador: la respuesta de referencia «' + resp + '» no se acepta a sí misma'); }
    catch (e) { r.problemas.push('Comprobador con respuesta no válida «' + resp + '»: ' + e.message); }
  }
  const b = validarBanco(path.join(WEB, banco), id);
  r.banco = { preguntas: b.n, tipos: b.tipos };
  r.problemas.push(...b.problemas.map(p => 'Banco: ' + p));
  return r;
}

/* ---------- Chrome por CDP ---------- */
function buscarChrome() {
  const c = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].filter(Boolean);
  return c.find(p => fs.existsSync(p));
}
async function lanzarChrome() {
  const exe = buscarChrome();
  if (!exe) throw new Error('No se encontró Chrome/Edge (define CHROME_PATH)');
  const perfil = fs.mkdtempSync(path.join(os.tmpdir(), 'curso-prueba-'));
  const proc = spawn(exe, ['--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check', '--remote-debugging-port=0', '--user-data-dir=' + perfil,
    '--hide-scrollbars', '--mute-audio', '--disable-extensions', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  const ws = await new Promise((res, rej) => {
    let buf = '';
    const t = setTimeout(() => rej(new Error('Chrome no respondió')), 20000);
    proc.stderr.on('data', d => { buf += d; const m = buf.match(/DevTools listening on (ws:\/\/\S+)/); if (m) { clearTimeout(t); res(m[1]); } });
    proc.on('exit', c => rej(new Error('Chrome terminó (' + c + ')')));
  });
  return { proc, ws, perfil };
}
class CDP {
  constructor(url) { this.url = url; this.id = 0; this.pend = new Map(); this.oyentes = new Map(); }
  abrir() {
    return new Promise((res, rej) => {
      this.sock = new WebSocket(this.url);
      this.sock.onopen = () => res();
      this.sock.onerror = e => rej(e);
      this.sock.onmessage = ev => {
        const m = JSON.parse(ev.data);
        if (m.id && this.pend.has(m.id)) { const p = this.pend.get(m.id); this.pend.delete(m.id); m.error ? p.rej(new Error(m.error.message)) : p.res(m.result); }
        else if (m.method) { const l = this.oyentes.get(m.sessionId || '') || []; l.forEach(f => f(m.method, m.params)); }
      };
    });
  }
  send(method, params = {}, sessionId, ms = 30000) {
    const id = ++this.id;
    return new Promise((res, rej) => {
      const t = setTimeout(() => { if (this.pend.has(id)) { this.pend.delete(id); rej(new Error('Tiempo agotado en ' + method)); } }, ms);
      this.pend.set(id, { res: v => { clearTimeout(t); res(v); }, rej: e => { clearTimeout(t); rej(e); } });
      this.sock.send(JSON.stringify({ id, method, params, sessionId }));
    });
  }
  on(sessionId, f) { if (!this.oyentes.has(sessionId)) this.oyentes.set(sessionId, []); this.oyentes.get(sessionId).push(f); }
}
const espera = ms => new Promise(r => setTimeout(r, ms));

const SCRIPT_REVISION = `(() => {
  const r = {};
  r.errores = (window.__cursoErrores || []).slice(0, 40);
  r.katexOk = !!(window.Curso && Curso.katexListo && Curso.katexListo());
  r.katexErr = [...document.querySelectorAll('.katex-error')].slice(0, 8).map(e => (e.getAttribute('title') || '').slice(0, 160) + ' «' + e.textContent.slice(0, 60) + '»');
  r.nKatexErr = document.querySelectorAll('.katex-error').length;
  r.nMath = document.querySelectorAll('.katex').length;
  r.texPend = document.querySelectorAll('.tex-pendiente').length;
  const crudos = [];
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = w.nextNode())) {
    const p = n.parentElement;
    if (!p || p.closest('script,style,code,pre,textarea,.katex,.sin-math,option')) continue;
    const t = n.textContent;
    if (/\\$|\\\\\\(|\\\\\\[|\\\\(frac|sqrt|mathbf|vec|int|sum|partial|nabla|alpha|omega|theta|left|right)\\b/.test(t)) crudos.push(t.trim().slice(0, 90));
  }
  r.mathCruda = crudos.slice(0, 8);
  r.nMathCruda = crudos.length;
  r.desbordeX = Math.max(0, document.documentElement.scrollWidth - window.innerWidth);
  const anchos = [];
  document.querySelectorAll('article *').forEach(e => { const b = e.getBoundingClientRect(); if (b.right > window.innerWidth + 2 && getComputedStyle(e).position !== 'fixed' && !e.closest('.katex-display, .tabla-scroll, pre, .pst-barra')) anchos.push(e.tagName.toLowerCase() + (e.className ? '.' + String(e.className).split(' ')[0] : '') + ' ' + Math.round(b.right - window.innerWidth) + 'px'); });
  r.desbordados = [...new Set(anchos)].slice(0, 6);
  const id = document.body.getAttribute('data-id');
  r.id = id;
  if (id) {
    r.quizMontado = !!document.querySelector('[data-quiz][data-montado]');
    r.nPreguntas = document.querySelectorAll('.quiz .pregunta').length;
    r.canvas = [...document.querySelectorAll('canvas')].map(c => {
      const w = c.width, h = c.height; let distintos = 0;
      try { const ctx = c.getContext('2d'); const d = ctx.getImageData(0, 0, w, h).data; const base = d[0] + ',' + d[1] + ',' + d[2]; const sx = Math.max(1, Math.floor(w / 220)), sy = Math.max(1, Math.floor(h / 140)); for (let y = 0; y < h && distintos <= 20; y += sy) for (let x = 0; x < w; x += sx) { const i = 4 * (y * w + x); if (d[i] + ',' + d[i+1] + ',' + d[i+2] !== base) { distintos++; if (distintos > 20) break; } } } catch (e) { distintos = -1; }
      const cont = c.closest('[id]');
      return { w, h, dibujado: distintos > 20, id: cont ? cont.id : '?' };
    });
    const art = document.querySelector('article');
    r.palabras = art ? art.innerText.split(/\\s+/).filter(Boolean).length : 0;
    r.secciones = [...document.querySelectorAll('section.etapa')].map(s => s.id);
  }
  return r;
})()`;

const SCRIPT_INTERACCION = `(async () => {
  const pausa = ms => new Promise(r => setTimeout(r, ms));
  const antes = (window.__cursoErrores || []).length;
  let acciones = 0;
  for (const inp of document.querySelectorAll('.lab input[type=range], .viz-panel input[type=range]')) {
    for (const v of [inp.max, inp.min, (parseFloat(inp.min) + parseFloat(inp.max)) / 2]) { inp.value = v; inp.dispatchEvent(new Event('input', { bubbles: true })); inp.dispatchEvent(new Event('change', { bubbles: true })); acciones++; }
  }
  for (const s of document.querySelectorAll('.lab select')) { for (const o of s.options) { s.value = o.value; s.dispatchEvent(new Event('change', { bubbles: true })); acciones++; await pausa(30); } }
  for (const c of document.querySelectorAll('.lab input[type=checkbox]')) { c.click(); acciones++; await pausa(20); c.click(); }
  for (const b of document.querySelectorAll('.lab button')) { b.click(); acciones++; await pausa(150); }
  await pausa(400);
  for (const b of document.querySelectorAll('.lab button')) { if (/Pausa/.test(b.textContent)) b.click(); }
  for (const b of document.querySelectorAll('.controles-pasos button')) { if (/Mostrar todo|Ver solución/.test(b.textContent)) { b.click(); acciones++; } }
  for (const c of document.querySelectorAll('.comprobar')) { const i = c.querySelector('input'); if (i) { i.value = c.getAttribute('data-respuesta') || '1'; i.dispatchEvent(new Event('input', { bubbles: true })); c.querySelector('button').click(); acciones++; const v = c.querySelector('.veredicto'); if (v && !v.classList.contains('bien')) (window.__cursoErrores = window.__cursoErrores || []).push('Comprobador no acepta su propia respuesta: ' + c.getAttribute('data-respuesta')); } }
  // responder el cuestionario completo (prueba el guardado del intento)
  for (const q of document.querySelectorAll('.quiz .pregunta')) {
    const op = q.querySelector('.opcion input'); if (op) op.click();
    const tx = q.querySelector('.p-entrada input'); if (tx) { tx.value = '1'; tx.dispatchEvent(new Event('input', { bubbles: true })); }
    const b = q.querySelector('.b-comprobar'); if (b) { b.click(); acciones++; }
  }
  await pausa(300);
  const resultado = document.querySelector('.quiz-resultado .q-nota');
  if (document.querySelector('.quiz .pregunta') && !resultado) (window.__cursoErrores = window.__cursoErrores || []).push('El cuestionario no mostró el resultado final tras responder todo');
  await pausa(300);
  return { acciones, nuevos: (window.__cursoErrores || []).slice(antes) };
})()`;

async function probarEnNavegador(cdp, archivo, vista) {
  const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true });
  const consola = [], red = [];
  let cargado = false;
  cdp.on(sessionId, (met, p) => {
    if (met === 'Runtime.exceptionThrown') consola.push('Excepción: ' + (p.exceptionDetails.exception?.description || p.exceptionDetails.text).split('\n').slice(0, 2).join(' '));
    if (met === 'Runtime.consoleAPICalled' && (p.type === 'error' || p.type === 'warning')) consola.push('console.' + p.type + ': ' + p.args.map(a => a.value ?? a.description ?? '').join(' ').slice(0, 200));
    if (met === 'Log.entryAdded' && p.entry.level === 'error') red.push(p.entry.text.slice(0, 200) + (p.entry.url ? ' ' + p.entry.url : ''));
    if (met === 'Page.loadEventFired') cargado = true;
  });
  await cdp.send('Runtime.enable', {}, sessionId);
  await cdp.send('Log.enable', {}, sessionId);
  await cdp.send('Network.enable', {}, sessionId);
  await cdp.send('Page.enable', {}, sessionId);
  await cdp.send('Emulation.setDeviceMetricsOverride', vista.movil ? { width: 390, height: 844, deviceScaleFactor: 2, mobile: true } : { width: 1366, height: 900, deviceScaleFactor: 1, mobile: false }, sessionId);
  if (SERVIDOR) await cdp.send('Network.setCookie', { name: 'curso_sid', value: SERVIDOR.token, url: SERVIDOR.base + '/', httpOnly: true, sameSite: 'Lax' }, sessionId);
  const destino = SERVIDOR ? SERVIDOR.base + '/' + path.relative(WEB, archivo).split(path.sep).join('/') : pathToFileURL(archivo).href;
  await cdp.send('Page.navigate', { url: destino }, sessionId);
  for (let i = 0; i < 100 && !cargado; i++) await espera(100);
  // esperar a KaTeX (CDN) y al montaje del cuestionario
  for (let i = 0; i < 80; i++) {
    const { result } = await cdp.send('Runtime.evaluate', { expression: '!!(window.Curso && Curso.katexListo())', returnByValue: true }, sessionId);
    if (result.value) break;
    await espera(100);
  }
  await espera(1700);
  const evalv = async (expr, aw) => { const { result, exceptionDetails } = await cdp.send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: !!aw }, sessionId); if (exceptionDetails) throw new Error(exceptionDetails.text); return result.value; };
  const r = await evalv(SCRIPT_REVISION);
  r.consola = consola; r.red = red;
  if (opt.interactuar && !vista.movil) { try { r.interaccion = await evalv(SCRIPT_INTERACCION, true); } catch (e) { r.interaccion = { error: e.message }; } }
  if (opt.capturas) {
    fs.mkdirSync(opt.salida, { recursive: true });
    const base = path.basename(archivo, '.html') + (vista.movil ? '-movil' : '');
    const cap = async (nombre) => {
      const p = { format: 'png' };
      const { data } = await cdp.send('Page.captureScreenshot', p, sessionId);
      const f = path.join(opt.salida, base + '-' + nombre + '.png');
      fs.writeFileSync(f, Buffer.from(data, 'base64'));
      (r.capturas = r.capturas || []).push(path.relative(RAIZ, f));
    };
    await evalv('window.scrollTo(0,0)');
    await espera(200);
    await cap('inicio');
    const rects = await evalv(`[...document.querySelectorAll('.lab, #evaluacion .pregunta:first-of-type, .ejemplo')].slice(0, 6).map((e, i) => { const b = e.getBoundingClientRect(); return { n: e.classList.contains('lab') ? 'lab' + i : e.classList.contains('ejemplo') ? 'ejemplo' + i : 'quiz', x: 0, y: b.top + window.scrollY - 10, w: window.innerWidth, h: Math.min(b.height + 20, 1600) }; })`);
    for (const q of rects) {
      await evalv('window.scrollTo(0,' + Math.max(0, q.y - 70) + ')'); await espera(450);
      await cap(q.n);
    }
  }
  await cdp.send('Target.closeTarget', { targetId });
  return r;
}

function problemasNavegador(r, vista) {
  const p = [], av = [];
  const v = vista.movil ? '[móvil] ' : '';
  r.errores.forEach(e => p.push(v + e));
  r.consola.forEach(e => (/console.warning/.test(e) ? av : p).push(v + e));
  r.red.forEach(e => p.push(v + 'Red/recurso: ' + e));
  if (!r.katexOk) p.push(v + 'KaTeX no cargó');
  if (r.nKatexErr) p.push(v + r.nKatexErr + ' fórmulas con error de KaTeX: ' + r.katexErr.join(' | '));
  if (r.nMathCruda) p.push(v + r.nMathCruda + ' fragmentos con LaTeX sin renderizar: ' + r.mathCruda.join(' | '));
  if (r.desbordeX > 4) p.push(v + 'Desbordamiento horizontal de ' + r.desbordeX + ' px' + (r.desbordados.length ? ' (' + r.desbordados.join(', ') + ')' : ''));
  if (r.id) {
    if (!r.quizMontado) p.push(v + 'El cuestionario no se montó');
    if (r.canvas && r.canvas.some(c => !c.dibujado)) av.push(v + 'Lienzo(s) sin dibujo visible al cargar: ' + r.canvas.filter(c => !c.dibujado).map(c => '#' + c.id + ' (' + c.w + '×' + c.h + ')').join(', '));
    if (r.palabras < 2500 && !vista.movil) av.push('Clase corta: ' + r.palabras + ' palabras (recomendado ≥ 3000)');
  }
  if (r.interaccion) { (r.interaccion.nuevos || []).forEach(e => p.push('Interacción: ' + e)); if (r.interaccion.error) p.push('Interacción: ' + r.interaccion.error); }
  return { p, av };
}

/* ---------- Servidor de pruebas (--servidor) ---------- */
let SERVIDOR = null;
async function arrancarServidor() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'curso-bd-'));
  const puerto = 41000 + Math.floor(Math.random() * 8000);
  const proc = spawn(process.execPath, [path.join(RAIZ, 'servidor/index.mjs')], { env: { ...process.env, PORT: String(puerto), HOST: '127.0.0.1', CURSO_BD: path.join(dir, 'prueba.db') }, stdio: ['ignore', 'pipe', 'pipe'] });
  await new Promise((res, rej) => {
    const t = setTimeout(() => rej(new Error('El servidor no arrancó')), 15000);
    proc.stdout.on('data', d => { if (/Servidor listo/.test(String(d))) { clearTimeout(t); res(); } });
    proc.stderr.on('data', d => process.stderr.write('[servidor] ' + d));
    proc.on('exit', c => rej(new Error('El servidor terminó (' + c + ')')));
  });
  const base = 'http://127.0.0.1:' + puerto;
  const r = await fetch(base + '/api/registro', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ usuario: 'prueba', nombre: 'Cuenta de prueba', clave: 'clave-de-prueba' }) });
  const token = (r.headers.get('set-cookie') || '').match(/curso_sid=([^;]+)/);
  if (!token) throw new Error('No se pudo crear la cuenta de prueba');
  SERVIDOR = { proc, base, dir, token: decodeURIComponent(token[1]) };
  return SERVIDOR;
}
async function comprobarServidor(informes) {
  const cab = { Cookie: 'curso_sid=' + encodeURIComponent(SERVIDOR.token) };
  const p = await (await fetch(SERVIDOR.base + '/api/progreso', { headers: cab })).json();
  const its = await (await fetch(SERVIDOR.base + '/api/intentos', { headers: cab })).json();
  const lecciones = informes.filter(i => i.id).map(i => i.id);
  const sinVisita = lecciones.filter(id => !(p.subs[id] && p.subs[id].visitado));
  return { visitas: Object.keys(p.subs).length, sinVisita, intentos: its.total };
}

/* ---------- Enlaces externos (fuentes y Wikipedia de las clases de IA): --enlaces ---------- */
async function comprobarEnlaces(informes) {
  const urls = [...new Set(informes.flatMap(i => i.externos || []))];
  const estado = new Map();
  async function mirar(u) {
    for (let intento = 0; intento < 2; intento++) {
      try {
        const r = await fetch(encodeURI(decodeURI(u.split('#')[0])), { redirect: 'follow', signal: AbortSignal.timeout(20000), headers: { 'User-Agent': 'Mozilla/5.0 (comprobador-de-enlaces; uso educativo)', Accept: 'text/html,*/*' } });
        if (r.status === 429) { await new Promise(s => setTimeout(s, 2500)); continue; }
        return estado.set(u, r.status);
      } catch (e) { if (intento === 1) return estado.set(u, 'sin respuesta'); }
    }
    estado.set(u, 429);
  }
  for (let i = 0; i < urls.length; i += 5) { await Promise.all(urls.slice(i, i + 5).map(mirar)); await new Promise(s => setTimeout(s, 200)); }
  for (const inf of informes) for (const u of inf.externos || []) {
    const e = estado.get(u);
    if (e === 200) continue;
    if (e === 404 || e === 410) inf.problemas.push('Enlace externo roto (' + e + '): ' + u);
    else inf.avisos.push('Enlace externo sin verificar (' + e + '): ' + u);
  }
  console.log('Enlaces externos comprobados: ' + urls.length + ' · correctos: ' + [...estado.values()].filter(v => v === 200).length);
}

/* ---------- Programa principal ---------- */
(async () => {
  const informes = [];
  if (opt.servidor && !opt.estatico) {
    try { await arrancarServidor(); console.log('Servidor de pruebas en ' + SERVIDOR.base + ' (BD temporal)'); }
    catch (e) { console.error('⚠ No se pudo arrancar el servidor: ' + e.message); process.exitCode = 1; return; }
  }
  for (const a of paginas) informes.push(estatico(a));
  if (opt.enlaces) await comprobarEnlaces(informes);
  if (!opt.estatico) {
    let chrome;
    try { chrome = await lanzarChrome(); }
    catch (e) { console.error('⚠ ' + e.message + ' — solo se hicieron comprobaciones estáticas.'); }
    if (chrome) {
      const cdp = new CDP(chrome.ws); await cdp.abrir();
      const vistas = [{ movil: false }].concat(opt.movil ? [{ movil: true }] : []);
      const cola = [];
      for (const inf of informes) for (const vista of vistas) cola.push({ inf, vista });
      const trabajadores = Array.from({ length: Math.min(4, cola.length) }, async () => {
        while (cola.length) {
          const { inf, vista } = cola.shift();
          try {
            const r = await probarEnNavegador(cdp, path.join(WEB, inf.pagina), vista);
            const { p, av } = problemasNavegador(r, vista);
            inf.problemas.push(...p); inf.avisos.push(...av);
            if (!vista.movil) { inf.navegador = { formulas: r.nMath, palabras: r.palabras, lienzos: r.canvas ? r.canvas.length : 0, preguntas: r.nPreguntas, interaccion: r.interaccion ? r.interaccion.acciones : undefined }; }
            if (r.capturas) inf.capturas = (inf.capturas || []).concat(r.capturas);
          } catch (e) { inf.problemas.push((vista.movil ? '[móvil] ' : '') + 'Fallo al probar en navegador: ' + e.message); }
        }
      });
      await Promise.all(trabajadores);
      try { await cdp.send('Browser.close'); } catch (e) { /* */ }
      setTimeout(() => { try { chrome.proc.kill(); } catch (e) { /* */ } try { fs.rmSync(chrome.perfil, { recursive: true, force: true }); } catch (e) { /* */ } }, 500);
    }
  }
  if (SERVIDOR) {
    try {
      const c = await comprobarServidor(informes);
      const inf = { pagina: '[servidor] base de datos', problemas: [], avisos: [] };
      inf.avisos.push(c.visitas + ' clases con visita registrada en la BD · ' + c.intentos + ' intentos guardados');
      if (c.sinVisita.length) inf.problemas.push('Visitas no registradas en la BD: ' + c.sinVisita.join(', '));
      informes.push(inf);
    } catch (e) { informes.push({ pagina: '[servidor]', problemas: ['Error consultando la API: ' + e.message], avisos: [] }); }
    try { SERVIDOR.proc.kill(); } catch (e) { /* */ }
    setTimeout(() => { try { fs.rmSync(SERVIDOR.dir, { recursive: true, force: true }); } catch (e) { /* */ } }, 800);
  }
  if (opt.json) { console.log(JSON.stringify(informes, null, 2)); }
  else {
    let total = 0;
    for (const inf of informes) {
      const ok = !inf.problemas.length;
      total += inf.problemas.length;
      const c = inf.conteo ? ` [${inf.conteo.ejemplos} ej · ${inf.conteo.ejercicios} ejerc · ${inf.conteo.labs} lab · ${inf.banco ? inf.banco.preguntas : 0} preg · ${inf.conteo.kb} KB${inf.navegador ? ' · ' + inf.navegador.palabras + ' palabras · ' + inf.navegador.formulas + ' fórmulas · ' + inf.navegador.lienzos + ' lienzos' : ''}]` : '';
      console.log((ok ? '✔ ' : '✘ ') + inf.pagina + c);
      inf.problemas.forEach(p => console.log('    ✘ ' + p));
      inf.avisos.forEach(p => console.log('    · ' + p));
      (inf.capturas || []).forEach(p => console.log('    📷 ' + p));
    }
    console.log('\n' + informes.length + ' páginas · ' + total + ' problemas');
  }
  process.exitCode = informes.some(i => i.problemas.length) ? 1 : 0;
})();

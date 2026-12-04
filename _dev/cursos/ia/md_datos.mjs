// Ayudante de markdown.py: imprime en JSON lo que la versión Markdown de una clase necesita y que vive en JavaScript.
//   node _dev/cursos/ia/md_datos.mjs 1-2-1 1-2-2 …
// Devuelve { macros, clases: { '1-2-1': { id, titulo, fase, modulo, quiz: [preguntas] } } }.
// Las preguntas con generar() se instancian con una semilla fija, como hace el cuestionario de la web.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const WEB = path.join(RAIZ, 'public');

// Mismo generador que Num.rng (mulberry32), para que las preguntas generadas sean reproducibles.
function rng(semilla) {
  let a = semilla >>> 0;
  const f = function () {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  f.gauss = function () { let u = 0; while (u === 0) u = f(); const v = f(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  f.int = function (a, b) { return a + Math.floor(f() * (b - a + 1)); };
  f.uniform = function (a, b) { return a + (b - a) * f(); };
  f.pick = function (arr) { return arr[Math.floor(f() * arr.length)]; };
  f.shuffle = function (arr) { const r = arr.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); const t = r[i]; r[i] = r[j]; r[j] = t; } return r; };
  return f;
}

function cargar(archivo, contexto) {
  vm.runInContext(fs.readFileSync(archivo, 'utf8'), contexto, { filename: archivo });
}

// Temario del curso
const ctxDatos = vm.createContext({ window: {} });
cargar(path.join(WEB, 'assets/js/cursos/ia-data.js'), ctxDatos);
const DATA = ctxDatos.window.CURSO_DATA;
const porId = {};
for (const f of DATA.fases) for (const m of f.modulos) for (const s of m.submodulos) {
  porId[s.id] = { id: s.id, titulo: s.titulo, fase: { n: f.n, titulo: f.titulo }, modulo: { id: m.id, titulo: m.titulo } };
}

// Macros de KaTeX de core.js: se copian del objeto MACROS sin ejecutar el resto del archivo.
const core = fs.readFileSync(path.join(WEB, 'assets/js/core.js'), 'utf8');
const ini = core.indexOf('const MACROS = {');
const fin = core.indexOf('};', ini);
const macros = vm.runInNewContext('(' + core.slice(ini + 'const MACROS = '.length, fin + 1) + ')');

const clases = {};
for (const corto of process.argv.slice(2)) {
  const id = 'ia-' + corto.replace(/-/g, '.');
  const info = porId[id];
  if (!info) { console.error('Clase desconocida en el temario: ' + id); process.exit(1); }
  const banco = path.join(WEB, 'assets/quiz/ia', corto + '.js');
  let quiz = [];
  if (fs.existsSync(banco)) {
    const registrados = {};
    const ctx = vm.createContext({ window: {}, Math, Quiz: { registrar(i, qs) { registrados[i] = qs; } } });
    ctx.window.Quiz = ctx.Quiz;
    cargar(banco, ctx);
    const r = rng(12345), mezcla = rng(2024);
    quiz = (registrados[id] || []).map(function (q0) {
      const q = Object.assign({}, q0);
      if (typeof q0.generar === 'function') { Object.assign(q, q0.generar(r)); q.generada = true; }
      delete q.generar;
      // Como en la web, se barajan las opciones (si no se pide lo contrario), para que la correcta no sea siempre la primera.
      if (Array.isArray(q.opciones) && q.mezclar !== false && (q.tipo === 'opcion' || q.tipo === 'multiple' || q.tipo === undefined)) {
        const orden = mezcla.shuffle(q.opciones.map(function (_o, i) { return i; }));
        const viejas = q.opciones;
        q.opciones = orden.map(function (i) { return viejas[i]; });
        if (typeof q.correcta === 'number') q.correcta = orden.indexOf(q.correcta);
        if (Array.isArray(q.correctas)) q.correctas = q.correctas.map(function (c) { return orden.indexOf(c); }).sort(function (a, b) { return a - b; });
      }
      return q;
    });
  }
  clases[corto] = Object.assign({}, info, { quiz });
}
process.stdout.write(JSON.stringify({ macros, clases }));

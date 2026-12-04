#!/usr/bin/env node
/* Genera public/assets/js/cursos/ia-data.js (estructura del curso de IA para la web) a partir de
 * los temarios TEMARIO_FASE_N.md de esta carpeta. Conserva la lista `listos` del archivo existente.
 *   node _dev/cursos/ia/generar_datos.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const SALIDA = path.resolve(AQUI, '../../../public/assets/js/cursos/ia-data.js');
// Descripción corta de cada fase para la portada (el temario tiene el objetivo completo).
const DESCRIPCIONES = [
  'Python desde cero, las cuatro ideas matemáticas que sostienen el curso y tu primer modelo entrenado y evaluado.',
  'Qué significa entrenar un modelo: regresión, clasificación, descenso de gradiente, sobreajuste y regularización.',
  'Cómo funciona y cómo aprende una red neuronal, construida pieza a pieza, y el paso a PyTorch.',
  'Las grandes familias de redes: convolucionales, recurrentes, autocodificadores, modelos generativos y otras.',
  'Entrenar redes sin gradientes, imitando la evolución: algoritmos genéticos, estrategias evolutivas y NEAT.',
  'Agentes que juegan: búsqueda, aprendizaje por refuerzo y auto-juego al estilo AlphaZero.',
  'Del texto a los números y de ahí a tu propio modelo de lenguaje tipo GPT, programado y entrenado desde cero.',
  'Qué cambia al escalar hasta un LLM, y cómo se evalúa, se adapta y se conecta a documentos y herramientas.',
  'Datos reales, despliegue, interpretabilidad, seguridad y un proyecto final propio.'
];
const COLORES = ['#0891b2', '#2563eb', '#7c3aed', '#c026d3', '#16a34a', '#d97706', '#dc2626', '#be185d', '#475569'];

let listos = [];
if (fs.existsSync(SALIDA)) {
  const ctx = { window: {} }; vm.createContext(ctx); vm.runInContext(fs.readFileSync(SALIDA, 'utf8'), ctx);
  listos = ctx.window.CURSO_DATA.listos || [];
}

const q = s => "'" + String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
const limpio = s => s.replace(/\*\*?|`/g, '').trim();
const fases = [];
for (let n = 0; n <= 9; n++) {
  const archivo = path.join(AQUI, 'TEMARIO_FASE_' + n + '.md');
  if (!fs.existsSync(archivo)) continue;
  const lineas = fs.readFileSync(archivo, 'utf8').split(/\r?\n/);
  const fase = { n, titulo: '', descripcion: '', modulos: [] };
  let modulo = null;
  lineas.forEach((l, i) => {
    let m;
    if ((m = l.match(/^# Fase \d+ · (.+)$/))) fase.titulo = limpio(m[1]);
    else if ((m = l.match(/^\*\*Objetivo de la fase:\*\*\s*(.+)$/))) fase.descripcion = limpio(m[1]).split(/(?<=\.)\s/)[0];
    else if ((m = l.match(/^## Módulo (ia-\d+\.\d+) · (.+)$/))) { modulo = { id: m[1], titulo: limpio(m[2]), submodulos: [] }; fase.modulos.push(modulo); }
    else if ((m = l.match(/^### (ia-\d+\.\d+\.\d+) · (.+)$/))) {
      const d = (lineas[i + 1] || '').match(/^\*(.+)\*$/);
      modulo.submodulos.push({ id: m[1], titulo: limpio(m[2]), descripcion: d ? limpio(d[1]) : '' });
    }
  });
  fases.push(fase);
}

const todos = fases.flatMap(f => f.modulos.flatMap(m => m.submodulos.map(s => s.id)));
listos = listos.filter(id => todos.includes(id));
let out = `/* Estructura del curso de IA para la web. ARCHIVO GENERADO: no lo edites a mano.
 * Fuente: _dev/cursos/ia/TEMARIO_FASE_N.md → node _dev/cursos/ia/generar_datos.mjs
 * - Ruta de cada clase:   ia/fase{N}/{N-M-C}.html   (p. ej. ia/fase0/0-1-1.html para 'ia-0.1.1')
 * - Banco de preguntas:   assets/quiz/ia/{N-M-C}.js
 * - "listos": clases publicadas (se añaden con: node _dev/publicar.mjs ia-0.1)
 */
window.CURSO_DATA = {
  titulo: 'Redes neuronales e inteligencia artificial: de la neurona al LLM',
  tituloCorto: 'Redes neuronales e IA',
  id: 'ia',
  prefijo: 'ia-',          // prefijo de todos los ids de este curso
  carpeta: 'ia/',          // carpeta de sus clases dentro de public/
  inicio: 'ia.html',       // portada del curso
  herramientas: false,     // no usa la página de herramientas de Física
  markdown: true,          // cada clase ofrece su versión Markdown (ia/md/N-M-C.md, de _dev/cursos/ia/markdown.py)
  glosario: null,          // sin glosario emergente por ahora
  ejemploBusqueda: 'gradiente',
  version: '1.0',
  listos: [${listos.map(q).join(', ')}],
  fases: [
`;
out += fases.map((f, i) => `    {
      n: ${f.n}, titulo: ${q(f.titulo)}, color: '${COLORES[i % COLORES.length]}',
      descripcion: ${q(DESCRIPCIONES[f.n] || f.descripcion)},
      modulos: [
${f.modulos.map(m => `        { id: ${q(m.id)}, titulo: ${q(m.titulo)}, submodulos: [
${m.submodulos.map(s => `          { id: ${q(s.id)}, titulo: ${q(s.titulo)}, descripcion: ${q(s.descripcion)} }`).join(',\n')}
        ]}`).join(',\n')}
      ]
    }`).join(',\n');
out += '\n  ]\n};\n';
fs.mkdirSync(path.dirname(SALIDA), { recursive: true });
fs.writeFileSync(SALIDA, out);
console.log('Escrito ' + path.relative(process.cwd(), SALIDA) + ': ' + fases.length + ' fases, ' + fases.reduce((a, f) => a + f.modulos.length, 0) + ' módulos, ' + todos.length + ' clases, ' + listos.length + ' publicadas.');

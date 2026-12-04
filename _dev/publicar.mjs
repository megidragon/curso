#!/usr/bin/env node
/* Publica clases añadiendo sus ids a `listos` en el temario web de su curso (solo toca esa línea).
 *   node _dev/publicar.mjs 1.6              → todas las clases del módulo 1.6 de Física (curso-data.js)
 *   node _dev/publicar.mjs 1.6.1 1.6.2      → clases concretas
 *   node _dev/publicar.mjs ia-0.1 ia-0.2.1  → curso de IA (cursos/ia-data.js); no mezcles cursos en una llamada
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const prefijos = [...new Set(args.map(a => (a.match(/^([a-z]+)-/) || [])[1] || ''))];
if (prefijos.length !== 1) { console.error('Indica clases de un solo curso por llamada.'); process.exit(1); }
const archivo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../public/assets/js/' + (prefijos[0] ? 'cursos/' + prefijos[0] + '-data.js' : 'curso-data.js'));
const src = fs.readFileSync(archivo, 'utf8');
const leer = s => { const c = { window: {} }; vm.createContext(c); vm.runInContext(s, c); return c.window.CURSO_DATA; };
const D = leer(src);
const todos = D.fases.flatMap(f => f.modulos.flatMap(m => m.submodulos.map(s => s.id)));
const pedidos = args.flatMap(a => /^([a-z]+-)?\d\.\d$/.test(a) ? todos.filter(id => id.startsWith(a + '.')) : [a]);
const malos = pedidos.filter(id => !todos.includes(id));
if (!pedidos.length || malos.length) { console.error('Ids no válidos: ' + (malos.join(', ') || '(ninguno)')); process.exit(1); }
const listos = [...new Set([...D.listos, ...pedidos])].sort((a, b) => todos.indexOf(a) - todos.indexOf(b));
const nueva = src.replace(/^(\s*)listos:\s*\[[^\]]*\],/m, (m, sp) => sp + 'listos: [' + listos.map(i => "'" + i + "'").join(', ') + '],');
const D2 = leer(nueva);
if (D2.listos.length !== listos.length || D2.fases.flatMap(f => f.modulos.flatMap(m => m.submodulos)).length !== todos.length) { console.error('Comprobación fallida; no se escribe.'); process.exit(1); }
// Curso de IA: cada clase publicada lleva su versión Markdown al día (_dev/cursos/ia/markdown.py).
if (prefijos[0] === 'ia') {
  const { spawnSync } = await import('node:child_process');
  const cortos = pedidos.map(id => id.slice(3).replace(/\./g, '-'));
  const r = spawnSync('python', [path.resolve(path.dirname(fileURLToPath(import.meta.url)), 'cursos/ia/markdown.py'), ...cortos], { stdio: 'inherit' });
  if (r.status !== 0) { console.error('No se pudo generar la versión Markdown; no se publica.'); process.exit(1); }
}
fs.writeFileSync(archivo, nueva);
console.log('Publicadas ' + listos.length + ' clases: ' + listos.join(' '));

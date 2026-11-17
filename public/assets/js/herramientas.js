/* ==========================================================================
   herramientas.js — Herramientas de uso general del curso (herramientas.html).
   1 Graficador · 2 Vectores 3D · 3 Plano complejo · 4 Matrices · 5 Campos 2D
   6 EDO · 7 Fourier · 8 Constantes y unidades · 9 Incertidumbres
   Las expresiones del usuario se analizan SIEMPRE con Quiz.Expr.parse (analizador
   seguro del curso) y se convierten en cierres JS recorriendo el árbol: nunca eval/Function.
   ========================================================================== */
(function () {
  'use strict';
  const fmt = Curso.fmt;
  const graficos = [];

  /* ---------------- Compilación segura de expresiones ---------------- */
  const FN = {
    sin: Math.sin, sen: Math.sin, cos: Math.cos, tan: Math.tan, tg: Math.tan,
    asin: Math.asin, arcsin: Math.asin, acos: Math.acos, arccos: Math.acos, atan: Math.atan, arctan: Math.atan,
    sinh: Math.sinh, senh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh, asinh: Math.asinh, acosh: Math.acosh, atanh: Math.atanh,
    exp: Math.exp, ln: Math.log, log: Math.log10, log10: Math.log10, log2: Math.log2,
    sqrt: Math.sqrt, raiz: Math.sqrt, cbrt: Math.cbrt, abs: Math.abs, sign: Math.sign, sgn: Math.sign,
    floor: Math.floor, ceil: Math.ceil, round: Math.round, atan2: Math.atan2, hypot: Math.hypot, max: Math.max, min: Math.min
  };
  function potencia(b, e) {
    if (b < 0 && e !== Math.round(e)) { const inv = 1 / e; if (Math.abs(inv - Math.round(inv)) < 1e-9 && Math.round(inv) % 2 !== 0) return -Math.pow(-b, e); }
    return Math.pow(b, e);
  }
  function construir(n, idx) {
    switch (n.t) {
      case 'num': { const v = n.v; return function () { return v; }; }
      case 'const': { const v = Quiz.Expr.evaluate(n, {}); return function () { return v; }; }
      case 'var': {
        const i = idx[n.n];
        if (i === undefined) throw new Error('«' + n.n + '» no es una variable de esta herramienta');
        return function (a) { return a[i]; };
      }
      case 'par': return construir(n.a, idx);
      case 'neg': { const f = construir(n.a, idx); return function (a) { return -f(a); }; }
      case 'pow': {
        const f = construir(n.a, idx);
        if (n.b.t === 'num' && n.b.v === 2) return function (a) { const u = f(a); return u * u; };
        const g = construir(n.b, idx);
        return function (a) { return potencia(f(a), g(a)); };
      }
      case 'op': {
        const f = construir(n.a, idx), g = construir(n.b, idx);
        if (n.op === '+') return function (a) { return f(a) + g(a); };
        if (n.op === '-') return function (a) { return f(a) - g(a); };
        if (n.op === '*') return function (a) { return f(a) * g(a); };
        return function (a) { return f(a) / g(a); };
      }
      case 'call': {
        const args = n.args.map(function (x) { return construir(x, idx); }), fn = FN[n.f];
        if (fn && args.length === 1) { const g = args[0]; return function (a) { return fn(g(a)); }; }
        if (fn) return function (a) { return fn.apply(null, args.map(function (g) { return g(a); })); };
        return function (a) { return Quiz.Expr.evaluate({ t: 'call', f: n.f, args: args.map(function (g) { return { t: 'num', v: g(a) }; }) }); };
      }
    }
    throw new Error('Expresión no admitida');
  }
  /** Compila `texto` como función de las variables `vars` (en ese orden). Lanza un Error con un mensaje legible si no es válida. */
  function compilar(texto, vars) {
    if (!String(texto).trim()) throw new Error('Expresión vacía');
    const ast = Quiz.Expr.parse(texto, vars);
    const idx = {}; vars.forEach(function (v, i) { idx[v] = i; });
    const g = construir(ast, idx);
    const f = function () { try { return g(arguments); } catch (e) { return NaN; } };
    f.ast = ast; f.tex = Quiz.Expr.toTex(ast); f.texto = texto;
    return f;
  }
  /** Número a partir de un texto (admite expresiones sin variables). NaN si no es válido. */
  function numero(texto) {
    try { const v = Quiz.Expr.numero(texto); return typeof v === 'number' && isFinite(v) ? v : NaN; } catch (e) { return NaN; }
  }
  /** Entrada de expresión en un panel con validación (clase «invalido») y vista previa. op: {label, value, vars, opcional, placeholder, onValido(f|null)} */
  function entradaExpr(ui, op) {
    let actual = null, error = '', prev = null;
    function validar(t) {
      if (!String(t).trim() && op.opcional) { actual = null; error = ''; return true; }
      try { actual = compilar(t, op.vars); error = ''; return true; } catch (e) { error = e.message; return false; }
    }
    function pintar() {
      if (!prev) return;
      prev.classList.toggle('herr-err', !!error);
      if (error) prev.textContent = '✗ ' + error;
      else if (actual) Curso.texEn(prev, (op.prefijo || '') + actual.tex);
      else prev.textContent = op.opcional ? '(vacía: no se usa)' : '';
    }
    const ctl = ui.input({ label: op.label, value: op.value, placeholder: op.placeholder || '', validate: validar, onChange: function (t, ok) { pintar(); if (ok && op.onValido) op.onValido(actual); } });
    prev = document.createElement('div'); prev.className = 'herr-prev';
    ctl.el.appendChild(prev);
    pintar();
    ctl.f = function () { return actual; };
    ctl.poner = function (t) { ctl.input.value = t; validar(t); ctl.input.classList.toggle('invalido', !!error); pintar(); return actual; };
    return ctl;
  }
  /** Entrada numérica (admite expresiones). op: {label, value, onValido(v)} */
  function entradaNum(ui, op) {
    let v = numero(op.value);
    const ctl = ui.input({ label: op.label, value: op.value, validate: function (t) { v = numero(t); return isFinite(v) && (!op.positivo || v > 0); }, onChange: function (t, ok) { if (ok && op.onValido) op.onValido(v); } });
    ctl.num = function () { return v; };
    ctl.poner = function (t) { ctl.input.value = String(t); v = numero(t); ctl.input.classList.toggle('invalido', !isFinite(v)); return v; };
    return ctl;
  }
  /** Número en LaTeX con c cifras significativas. */
  function texNum(x, c) {
    c = c || 4;
    if (typeof x !== 'number' || !isFinite(x)) return (typeof x === 'number' && !isNaN(x)) ? (x > 0 ? '\\infty' : '-\\infty') : '\\text{—}';
    if (x === 0) return '0';
    const ax = Math.abs(x);
    if (ax >= 1e5 || ax < 1e-3) { const p = x.toExponential(c - 1).split('e'); return parseFloat(p[0]) + '\\times10^{' + parseInt(p[1], 10) + '}'; }
    return String(parseFloat(x.toPrecision(c)));
  }
  const SUPN = { '⁻': '−', '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9' };
  /** Pasa los exponentes «×10⁻¹⁹» a HTML con <sup> (se lee mejor en fuente monoespaciada). */
  function supHTML(t) { return String(t).replace(/×10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, function (m, e) { return '×10<sup>' + e.split('').map(function (c) { return SUPN[c]; }).join('') + '</sup>'; }); }
  function fmtH(x, c) { return supHTML(fmt(x, c)); }
  function limpio(x, escala) { return Math.abs(x) < 1e-11 * (escala || 1) ? 0 : x; }
  function vecTxt(v, c) { return '(' + v.map(function (x) { return fmt(x, c || 4); }).join(', ') + ')'; }
  /** Separa por comas de primer nivel (no dentro de paréntesis). */
  function partirComas(t) {
    const r = []; let prof = 0, ini = 0;
    for (let i = 0; i < t.length; i++) { const ch = t[i]; if (ch === '(' || ch === '[') prof++; else if (ch === ')' || ch === ']') prof--; else if ((ch === ',' || ch === ';') && prof === 0) { r.push(t.slice(ini, i)); ini = i + 1; } }
    r.push(t.slice(ini));
    return r;
  }
  function cuantil(ordenado, q) {
    if (!ordenado.length) return NaN;
    const p = (ordenado.length - 1) * q, i = Math.floor(p), f = p - i;
    return i + 1 < ordenado.length ? ordenado[i] * (1 - f) + ordenado[i + 1] * f : ordenado[i];
  }
  function registrar(p) { graficos.push(p); return p; }
  function html(sel, h) { const e = typeof sel === 'string' ? document.querySelector(sel) : sel; e.innerHTML = h; Curso.renderMath(e); return e; }
  Curso.on('math', function () { setTimeout(function () { graficos.forEach(function (p) { try { p.redraw(); } catch (e) { /* */ } }); }, 50); });

  /* =====================================================================
     1. Graficador de funciones
     ===================================================================== */
  Curso.alCargar(function () {
    const COL = [0, 1, 2, 4];
    const S = { a: 1, b: 1, c: 0, deriv: false, raices: true, extremos: true };
    const fs = [null, null, null, null];
    const ini = ['sin(a x) + b', 'x^3/10 - x + c', '', ''];
    const p = registrar(new Viz.Plot2D('#graf-lienzo', { xmin: -8, xmax: 8, ymin: -5, ymax: 5, height: 420, zoom: true, pan: true, coords: true, xlabel: 'x', ylabel: 'y' }));
    const resEl = document.getElementById('graf-res');
    function F(i) { const f = fs[i]; return function (x) { return f(x, S.a, S.b, S.c); }; }
    function analizar(f, a, b) {
      const n = 900, xs = [], ys = [];
      for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; xs.push(x); ys.push(f(x)); }
      const raices = [], extremos = [];
      const tolX = (b - a) * 1e-13;
      for (let i = 0; i < n; i++) {
        const y0 = ys[i], y1 = ys[i + 1];
        if (!isFinite(y0) || !isFinite(y1)) continue;
        if (y0 === 0 && i > 0) { raices.push(xs[i]); continue; }
        if (y0 * y1 < 0) {
          const r = Num.bisect(f, xs[i], xs[i + 1], tolX), fr = f(r);
          if (isFinite(fr) && Math.abs(fr) <= 1e-6 * (1 + Math.abs(y0) + Math.abs(y1))) raices.push(r);
        }
      }
      const h = (b - a) * 2e-6, d = function (x) { return Num.deriv(f, x, h); };
      const ds = xs.map(d);
      for (let i = 1; i < n - 1; i++) {
        const d0 = ds[i], d1 = ds[i + 1];
        if (!isFinite(d0) || !isFinite(d1) || !(d0 * d1 < 0)) continue;
        const r = Num.bisect(d, xs[i], xs[i + 1], tolX), fr = f(r);
        const esc = Math.max(Math.abs(ds[i - 1]), Math.abs(ds[i + 2] === undefined ? 0 : ds[i + 2]), 1e-12);
        if (!isFinite(fr) || Math.abs(d(r)) > 1e-3 * (1 + esc)) continue;
        // continuidad: f no debe saltar alrededor de r
        const dx = (b - a) / n, fl = f(r - dx), fd = f(r + dx);
        if (!isFinite(fl) || !isFinite(fd) || Math.abs(fl - fr) + Math.abs(fd - fr) > 20 * (Math.abs(d0) + Math.abs(d1) + 1e-9) * dx + 1e-9 * (1 + Math.abs(fr))) continue;
        extremos.push({ x: r, y: fr, max: d0 > 0 });
        if (Math.abs(fr) < 1e-7 * (1 + Math.abs(ys[i]) + Math.abs(ys[i + 1])) && !raices.some(function (q) { return Math.abs(q - r) < 1e-6 * (b - a); })) raices.push(r);
      }
      raices.sort(function (u, v) { return u - v; });
      return { raices: raices, extremos: extremos };
    }
    const nombres = ['f_1', 'f_2', 'f_3', 'f_4'];
    let textoRes = '';
    p.draw = function (q) {
      const partes = [];
      for (let i = 0; i < 4; i++) {
        if (!fs[i]) continue;
        const f = F(i);
        q.fn(f, { color: COL[i], width: 2.4 });
        const h = (q.xmax - q.xmin) * 2e-6;
        if (S.deriv) q.fn(function (x) { return Num.deriv(f, x, h); }, { color: COL[i], width: 1.4, dash: [6, 4], alpha: 0.85 });
        if (!S.raices && !S.extremos) continue;
        const r = analizar(f, q.xmin, q.xmax);
        let t = '<p><strong>$' + nombres[i] + '$</strong>: ';
        if (S.raices) {
          r.raices.forEach(function (x) { q.point(x, 0, { r: 4.5, color: COL[i], hueco: true }); });
          t += 'raíces ' + (r.raices.length ? (r.raices.length > 8 ? r.raices.length + ' en la vista (primeras: ' : '') + r.raices.slice(0, 8).map(function (x) { return '$' + texNum(limpio(x, q.xmax - q.xmin), 5) + '$'; }).join(', ') + (r.raices.length > 8 ? '…)' : '') : 'ninguna en la vista');
        }
        if (S.extremos) {
          r.extremos.forEach(function (e) { q.point(e.x, e.y, { r: 4.5, color: COL[i] }); q.text(e.max ? 'máx' : 'mín', e.x, e.y, { dy: e.max ? -13 : 13, size: 11, color: COL[i], bold: true }); });
          t += (S.raices ? '; ' : '') + 'extremos ' + (r.extremos.length ? r.extremos.slice(0, 6).map(function (e) { return (e.max ? 'máx' : 'mín') + ' $(' + texNum(limpio(e.x, q.xmax - q.xmin), 4) + ',\\,' + texNum(e.y, 4) + ')$'; }).join(', ') + (r.extremos.length > 6 ? '…' : '') : 'ninguno en la vista');
        }
        partes.push(t + '</p>');
      }
      const nuevo = partes.join('') || '<p class="herr-nota">Activa «raíces» o «extremos» para ver los puntos notables.</p>';
      if (nuevo !== textoRes) { textoRes = nuevo; html(resEl, nuevo); }
    };
    function leyenda() {
      const it = [];
      for (let i = 0; i < 4; i++) if (fs[i]) it.push({ label: '$' + nombres[i] + '(x)=' + fs[i].tex + '$', color: COL[i] });
      if (S.deriv) it.push({ label: 'derivadas (discontinuas)', color: 'tenue', dash: true });
      p.legend(it);
    }
    const ui = Viz.panel('#graf-panel');
    ui.title('Funciones (parámetros a, b, c)');
    for (let i = 0; i < 4; i++) {
      (function (i) {
        const c = entradaExpr(ui, { label: '$' + nombres[i] + '(x)=$', value: ini[i], vars: ['x', 'a', 'b', 'c'], opcional: i > 0, placeholder: i ? 'opcional' : '', onValido: function (f) { fs[i] = f; leyenda(); p.redraw(); } });
        fs[i] = c.f();
      })(i);
    }
    ui.title('Parámetros');
    ['a', 'b', 'c'].forEach(function (k) { ui.slider({ label: '$' + k + '$', min: -5, max: 5, step: 0.01, value: S[k], onInput: function (v) { S[k] = v; p.redraw(); } }); });
    ui.checkbox({ label: 'Mostrar la derivada numérica', value: S.deriv, onChange: function (v) { S.deriv = v; leyenda(); p.redraw(); } });
    ui.checkbox({ label: 'Marcar raíces', value: S.raices, onChange: function (v) { S.raices = v; p.redraw(); } });
    ui.checkbox({ label: 'Marcar máximos y mínimos', value: S.extremos, onChange: function (v) { S.extremos = v; p.redraw(); } });
    ui.buttons([{ label: 'Ajustar eje y', primary: true, onClick: function () {
      const ys = [];
      for (let i = 0; i < 4; i++) { if (!fs[i]) continue; const f = F(i); for (let k = 0; k <= 400; k++) { const y = f(p.xmin + (p.xmax - p.xmin) * k / 400); if (isFinite(y)) ys.push(y); } }
      if (!ys.length) return;
      ys.sort(function (u, v) { return u - v; });
      let lo = cuantil(ys, 0.02), hi = cuantil(ys, 0.98);
      if (!(hi - lo > 1e-9)) { lo -= 1; hi += 1; }
      const m = 0.12 * (hi - lo);
      p.setView(p.xmin, p.xmax, lo - m, hi + m, false);
    } }, { label: 'Vista inicial', onClick: function () { p.setView(-8, 8, -5, 5); } }]);
    leyenda();
    p.redraw();
  });

  /* =====================================================================
     2. Calculadora vectorial 3D
     ===================================================================== */
  Curso.alCargar(function () {
    const S = { A: [1, 2, 3], B: [4, 5, 6], C: [5, 7, 9], cruz: true, proy: true, verC: false };
    const p = registrar(new Viz.Plot3D('#vec-lienzo', { height: 420, rango: 8, az: -2.3, el: 0.4 }));
    const sumar = Num.add, esc = Num.scale;
    p.draw = function (q) {
      const A = S.A, B = S.B, C = S.C, AxB = Num.cross(A, B);
      const nB2 = Num.dot(B, B);
      q.polygon([[0, 0, 0], A, sumar(A, B), B], { color: 2, alpha: 0.16, shade: false, zbias: 0.5 });
      q.line(A, sumar(A, B), { color: 'tenue', width: 1, dash: true });
      q.line(B, sumar(A, B), { color: 'tenue', width: 1, dash: true });
      if (S.verC) {
        const O = [0, 0, 0], v = [O, A, B, C, sumar(A, B), sumar(A, C), sumar(B, C), sumar(sumar(A, B), C)];
        [[0, 1], [0, 2], [0, 3], [1, 4], [1, 5], [2, 4], [2, 6], [3, 5], [3, 6], [4, 7], [5, 7], [6, 7]].forEach(function (e) { q.line(v[e[0]], v[e[1]], { color: 4, width: 1, alpha: 0.6 }); });
        q.arrow(O, C, { color: 4, label: 'C' });
      }
      if (S.proy && nB2 > 0) {
        const P = esc(B, Num.dot(A, B) / nB2);
        q.line(A, P, { color: 3, width: 1.2, dash: true });
        q.arrow([0, 0, 0], P, { color: 3, width: 3.2, label: 'A∥' });
      }
      q.arrow([0, 0, 0], A, { color: 0, label: 'A' });
      q.arrow([0, 0, 0], B, { color: 1, label: 'B' });
      if (S.cruz && Num.norm(AxB) > 0) q.arrow([0, 0, 0], AxB, { color: 2, label: 'A×B' });
    };
    const ui = Viz.panel('#vec-panel');
    function entradaVec(k, label) {
      return ui.input({ label: label, value: S[k].join(', '), validate: function (t) {
        const c = partirComas(t).map(numero);
        if ((c.length !== 3 && c.length !== 2) || c.some(function (x) { return !isFinite(x); })) return false;
        if (c.length === 2) c.push(0);
        S['_' + k] = c; return true;
      }, onChange: function (t, ok) { if (ok) { S[k] = S['_' + k]; act(); } } });
    }
    ui.title('Vectores (componentes x, y, z)');
    entradaVec('A', '$\\mathbf{A}=$');
    entradaVec('B', '$\\mathbf{B}=$');
    entradaVec('C', '$\\mathbf{C}=$ (para el producto mixto)');
    ui.checkbox({ label: 'Dibujar $\\mathbf{A}\\times\\mathbf{B}$', value: S.cruz, onChange: function (v) { S.cruz = v; act(); } });
    ui.checkbox({ label: 'Dibujar la proyección de $\\mathbf{A}$ sobre $\\mathbf{B}$', value: S.proy, onChange: function (v) { S.proy = v; act(); } });
    ui.checkbox({ label: 'Dibujar $\\mathbf{C}$ y el paralelepípedo', value: S.verC, onChange: function (v) { S.verC = v; act(); } });
    const L = ui.readouts([['nA', '$|\\mathbf{A}|$'], ['nB', '$|\\mathbf{B}|$'], ['dot', '$\\mathbf{A}\\cdot\\mathbf{B}$'], ['cr', '$\\mathbf{A}\\times\\mathbf{B}$'], ['area', 'Área $|\\mathbf{A}\\times\\mathbf{B}|$'], ['ang', 'Ángulo $\\theta$'],
      ['comp', 'Componente $\\frac{\\mathbf{A}\\cdot\\mathbf{B}}{|\\mathbf{B}|}$'], ['par', '$\\mathbf{A}_\\parallel$'], ['perp', '$\\mathbf{A}_\\perp$'], ['bxc', '$\\mathbf{B}\\times\\mathbf{C}$'], ['mix', '$\\mathbf{A}\\cdot(\\mathbf{B}\\times\\mathbf{C})$']]);
    function act() {
      const A = S.A, B = S.B, C = S.C, nA = Num.norm(A), nB = Num.norm(B), d = Num.dot(A, B), cr = Num.cross(A, B), bc = Num.cross(B, C);
      const escala = Math.max(nA, nB, Num.norm(C), 1e-300);
      L.set('nA', fmt(nA, 5)); L.set('nB', fmt(nB, 5)); L.set('dot', fmt(limpio(d, escala * escala), 5));
      L.set('cr', vecTxt(cr.map(function (x) { return limpio(x, escala * escala); })));
      L.set('area', fmt(limpio(Num.norm(cr), escala * escala), 5));
      if (nA > 0 && nB > 0) { const th = Num.angle(A, B); L.set('ang', fmt(th * 180 / Math.PI, 5) + '° (' + fmt(th, 4) + ' rad)'); } else L.set('ang', '— (vector nulo)');
      if (nB > 0) {
        const P = esc(B, d / (nB * nB));
        L.set('comp', fmt(limpio(d / nB, escala), 5)); L.set('par', vecTxt(P.map(function (x) { return limpio(x, escala); }))); L.set('perp', vecTxt(Num.sub(A, P).map(function (x) { return limpio(x, escala); })));
      } else { L.set('comp', '—'); L.set('par', '—'); L.set('perp', '—'); }
      L.set('bxc', vecTxt(bc.map(function (x) { return limpio(x, escala * escala); })));
      L.set('mix', fmt(limpio(Num.dot(A, bc), escala * escala * escala), 5));
      const R = Math.max(nA, nB, S.cruz ? Num.norm(cr) : 0, S.verC ? Num.norm(sumar(sumar(A, B), C)) : Num.norm(sumar(A, B)) * 0.8, 1);
      p.o.rango = R * 0.9;
      p.redraw();
    }
    act();
  });

  /* =====================================================================
     3. Plano complejo
     ===================================================================== */
  Curso.alCargar(function () {
    const cx = Num.cx;
    function cpow(z, w) {
      if (Math.abs(w.im) < 1e-15 && Number.isInteger(w.re) && Math.abs(w.re) <= 64) {
        let n = Math.abs(w.re), r = cx(1, 0), b = z;
        while (n) { if (n & 1) r = r.mul(b); b = b.mul(b); n >>= 1; }
        return w.re < 0 ? cx(1, 0).div(r) : r;
      }
      return z.pow(w);
    }
    const FC = {
      exp: function (z) { return z.exp(); }, ln: function (z) { return z.log(); }, log: function (z) { return z.log().scale(1 / Math.LN10); },
      sqrt: function (z) { return z.sqrt(); }, raiz: function (z) { return z.sqrt(); }, sin: function (z) { return z.sin(); }, sen: function (z) { return z.sin(); }, cos: function (z) { return z.cos(); },
      tan: function (z) { return z.sin().div(z.cos()); },
      sinh: function (z) { return z.exp().sub(z.neg().exp()).scale(0.5); }, cosh: function (z) { return z.exp().add(z.neg().exp()).scale(0.5); },
      abs: function (z) { return cx(z.abs(), 0); }
    };
    function evalC(n) {
      switch (n.t) {
        case 'num': return cx(n.v, 0);
        case 'const': return cx(Quiz.Expr.evaluate(n, {}), 0);
        case 'var': if (n.n === 'i' || n.n === 'j') return cx(0, 1); throw new Error('Símbolo no admitido: ' + n.n);
        case 'par': return evalC(n.a);
        case 'neg': return evalC(n.a).neg();
        case 'pow': return cpow(evalC(n.a), evalC(n.b));
        case 'op': { const a = evalC(n.a), b = evalC(n.b); return n.op === '+' ? a.add(b) : n.op === '-' ? a.sub(b) : n.op === '*' ? a.mul(b) : a.div(b); }
        case 'call': { const f = FC[n.f]; if (!f || n.args.length !== 1) throw new Error('Función no disponible para complejos: ' + n.f); return f(evalC(n.args[0])); }
      }
      throw new Error('Expresión no válida');
    }
    function complejo(t) {
      const z = evalC(Quiz.Expr.parse(t, ['i', 'j']));
      if (!isFinite(z.re) || !isFinite(z.im)) throw new Error('Resultado no finito');
      return z;
    }
    const S = { z1: cx(1, 1), z2: cx(3, -1), op: 'mul', n: 3, unidad: true };
    const p = registrar(new Viz.Plot2D('#cx-lienzo', { xmin: -4, xmax: 4, ymin: -4, ymax: 4, height: 420, equal: true, axes: 'center', grid: true, zoom: true, coords: true, xlabel: 'Re', ylabel: 'Im' }));
    function resultado() {
      const a = S.z1, b = S.z2;
      switch (S.op) {
        case 'add': return a.add(b);
        case 'sub': return a.sub(b);
        case 'mul': return a.mul(b);
        case 'div': return a.div(b);
        case 'pow': return cpow(a, cx(S.n, 0));
        case 'raiz': return raices()[0];
        case 'conj': return a.conj();
      }
    }
    function raices() {
      const r = Math.pow(S.z1.abs(), 1 / S.n), th = S.z1.arg(), l = [];
      for (let k = 0; k < S.n; k++) l.push(Num.Complex.polar(r, (th + 2 * Math.PI * k) / S.n));
      return l;
    }
    function arco(q, r, a0, a1, color) { if (Math.abs(a1 - a0) < 1e-3) return; q.param(function (u) { return [r * Math.cos(u), r * Math.sin(u)]; }, a0, a1, { color: color, width: 1.6, samples: 60 }); }
    p.draw = function (q) {
      const R = (q.xmax - q.xmin) / 2;
      if (S.unidad) q.circle(0, 0, 1, { color: 'tenue', width: 1, dash: [4, 4] });
      const a = S.z1, b = S.z2, w = resultado();
      const usaB = ['add', 'sub', 'mul', 'div'].indexOf(S.op) >= 0;
      if (S.op === 'add') { q.line(a.re, a.im, w.re, w.im, { color: 1, width: 1, dash: true }); q.line(b.re, b.im, w.re, w.im, { color: 0, width: 1, dash: true }); }
      if (S.op === 'sub') { q.arrow(0, 0, -b.re, -b.im, { color: 1, width: 1.3, alpha: 0.5 }); q.line(a.re, a.im, w.re, w.im, { color: 1, width: 1, dash: true }); q.line(-b.re, -b.im, w.re, w.im, { color: 0, width: 1, dash: true }); }
      if (S.op === 'mul' || S.op === 'div') {
        const r0 = 0.06 * R * 2;
        arco(q, r0, 0, a.arg(), 0); arco(q, r0 * 1.35, 0, b.arg(), 1); arco(q, r0 * 1.7, 0, w.arg(), 2);
      }
      if (S.op === 'pow') {
        const pts = []; let z = cx(1, 0);
        for (let k = 0; k <= S.n; k++) { pts.push([z.re, z.im]); z = z.mul(a); }
        // espiral continua z1^s, s ∈ [0, n]
        const r = a.abs(), th = a.arg();
        q.param(function (s) { const m = Math.pow(r, s); return [m * Math.cos(th * s), m * Math.sin(th * s)]; }, 0, S.n, { color: 3, width: 1.2, dash: [4, 3], samples: 300 });
        pts.forEach(function (pt, k) { q.point(pt[0], pt[1], { r: 3.5, color: 3 }); if (S.n <= 12) q.text('z₁' + (k === 0 ? '⁰' : k === 1 ? '' : String(k).split('').map(function (c) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]; }).join('')), pt[0], pt[1], { dx: 8, dy: -9, align: 'left', size: 11, color: 3 }); });
      }
      if (S.op === 'raiz') {
        const l = raices(), rr = Math.pow(a.abs(), 1 / S.n);
        q.circle(0, 0, rr, { color: 2, width: 1, dash: [3, 3] });
        if (S.n > 1) q.polygon(l.map(function (z) { return [z.re, z.im]; }), { color: 2, width: 1.4, fill: 2, fillAlpha: 0.1 });
        l.forEach(function (z, k) { q.arrow(0, 0, z.re, z.im, { color: 2, width: k ? 1.6 : 2.6 }); q.text('w' + String(k).split('').map(function (c) { return '₀₁₂₃₄₅₆₇₈₉'[+c]; }).join(''), z.re, z.im, { dx: 10, dy: -10, size: 12, color: 2, bold: true }); });
      }
      q.arrow(0, 0, a.re, a.im, { color: 0, width: 2.4 });
      if (usaB) q.arrow(0, 0, b.re, b.im, { color: 1, width: 2.4 });
      if (S.op !== 'raiz') { q.arrow(0, 0, w.re, w.im, { color: 2, width: 2.8 }); q.text('resultado', w.re, w.im, { dx: 8, dy: 12, align: 'left', size: 11, color: 2, bold: true }); }
      if (S.op === 'conj') q.line(a.re, a.im, w.re, w.im, { color: 'tenue', width: 1, dash: true });
      if (h1 && h2) { h1.x = a.re; h1.y = a.im; h2.x = b.re; h2.y = b.im; h2.visible = usaB; }
    };
    let h1 = null, h2 = null;
    h1 = p.handle({ x: 1, y: 1, color: 0, label: 'z₁', onDrag: function (x, y) { S.z1 = cx(x, y); c1.input.value = cTxt(S.z1, 3).replace(/\s/g, ''); c1.input.classList.remove('invalido'); act(false); } });
    h2 = p.handle({ x: 3, y: -1, color: 1, label: 'z₂', onDrag: function (x, y) { S.z2 = cx(x, y); c2.input.value = cTxt(S.z2, 3).replace(/\s/g, ''); c2.input.classList.remove('invalido'); act(false); } });
    function cTxt(z, c) {
      c = c || 4;
      const esc = Math.max(Math.abs(z.re), Math.abs(z.im), 1e-300), re = limpio(z.re, esc * 1e3), im = limpio(z.im, esc * 1e3);
      if (im === 0) return fmt(re, c);
      const sIm = (Math.abs(im) === 1 ? '' : fmt(Math.abs(im), c)) + 'i';
      if (re === 0) return (im < 0 ? '−' : '') + sIm;
      return fmt(re, c) + (im < 0 ? ' − ' : ' + ') + sIm;
    }
    function formas(z) {
      const r = z.abs(), th = z.arg();
      return { cart: cTxt(z), polar: fmt(r, 4) + ' ∠ ' + fmt(limpio(th, 1e3), 4) + ' rad (' + fmt(limpio(th * 180 / Math.PI, 1e5), 4) + '°)', exp: '$' + texNum(r, 4) + '\\,\\mathrm{e}^{' + texNum(limpio(th, 1e3), 4) + '\\,\\mathrm{i}}$' };
    }
    const ui = Viz.panel('#cx-panel');
    ui.title('Números');
    function entradaC(k, label) {
      const ctl = ui.input({ label: label, value: k === 'z1' ? '1+i' : '3-i', validate: function (t) { try { S['_' + k] = complejo(t); return true; } catch (e) { return false; } }, onChange: function (t, ok) { if (ok) { S[k] = S['_' + k]; act(true); } } });
      return ctl;
    }
    const c1 = entradaC('z1', '$z_1=$'), c2 = entradaC('z2', '$z_2=$');
    const OPS = [['add', 'Suma z₁ + z₂'], ['sub', 'Resta z₁ − z₂'], ['mul', 'Producto z₁ · z₂'], ['div', 'Cociente z₁ / z₂'], ['pow', 'Potencia z₁ⁿ'], ['raiz', 'Raíces n-ésimas de z₁'], ['conj', 'Conjugado z₁*']];
    ui.select({ label: 'Operación', options: OPS, value: S.op, onChange: function (v) { S.op = v; act(true); } });
    ui.slider({ label: 'Exponente / índice $n$', min: 1, max: 12, step: 1, value: S.n, onInput: function (v) { S.n = Math.round(v); act(true); } });
    ui.checkbox({ label: 'Circunferencia unidad', value: S.unidad, onChange: function (v) { S.unidad = v; p.redraw(); } });
    ui.buttons([{ label: 'Encuadrar', onClick: function () { encuadrar(); } }]);
    const L = ui.readouts([['z1c', '$z_1$'], ['z1p', 'polar'], ['z1e', 'exponencial'], ['z2c', '$z_2$'], ['z2p', 'polar'], ['z2e', 'exponencial'], ['wc', 'Resultado'], ['wp', 'polar'], ['we', 'exponencial']]);
    const resEl = document.getElementById('cx-res');
    function encuadrar() {
      let m = Math.max(S.z1.abs(), S.op === 'raiz' || S.op === 'pow' || S.op === 'conj' ? 0 : S.z2.abs(), 1);
      const w = resultado(); if (w && isFinite(w.abs())) m = Math.max(m, w.abs());
      if (S.op === 'pow') { let z = cx(1, 0); for (let k = 0; k <= S.n; k++) { m = Math.max(m, z.abs()); z = z.mul(S.z1); } }
      m = Math.min(m, 1e6) * 1.25;
      p.setView(-m, m, -m, m);
    }
    function act(reencuadrar) {
      const w = resultado();
      const f1 = formas(S.z1), f2 = formas(S.z2), fw = formas(w);
      L.set('z1c', f1.cart); L.set('z1p', f1.polar); L.set('z1e', f1.exp);
      L.set('z2c', f2.cart); L.set('z2p', f2.polar); L.set('z2e', f2.exp);
      const etq = { add: 'z_1+z_2', sub: 'z_1-z_2', mul: 'z_1z_2', div: 'z_1/z_2', pow: 'z_1^{' + S.n + '}', raiz: 'w_0', conj: 'z_1^*' }[S.op];
      L.set('wc', '$' + etq + '=$ ' + fw.cart); L.set('wp', fw.polar); L.set('we', fw.exp);
      Curso.renderMath(L.el);
      let h = '';
      if (S.op === 'raiz') {
        h = '<p><strong>Las ' + S.n + ' raíces</strong> $w_k=|z_1|^{1/' + S.n + '}\\,\\mathrm{e}^{\\mathrm{i}(\\arg z_1+2\\pi k)/' + S.n + '}$:</p><p>' +
          raices().map(function (z, k) { return '$w_{' + k + '}=$ ' + cTxt(z); }).join(' · ') + '</p>';
      } else if (S.op === 'mul') h = '<p>$|z_1z_2|=|z_1||z_2|=' + texNum(S.z1.abs() * S.z2.abs(), 5) + '$ y $\\arg(z_1z_2)=\\arg z_1+\\arg z_2=' + texNum(S.z1.arg() + S.z2.arg(), 5) + '$ rad (módulo $2\\pi$).</p>';
      else if (S.op === 'div') h = '<p>$|z_1/z_2|=|z_1|/|z_2|=' + texNum(S.z1.abs() / S.z2.abs(), 5) + '$ y $\\arg(z_1/z_2)=\\arg z_1-\\arg z_2=' + texNum(S.z1.arg() - S.z2.arg(), 5) + '$ rad (módulo $2\\pi$).</p>';
      else if (S.op === 'pow') h = '<p>De Moivre: $z_1^{' + S.n + '}=|z_1|^{' + S.n + '}\\,\\mathrm{e}^{' + S.n + '\\mathrm{i}\\arg z_1}$, con $|z_1|^{' + S.n + '}=' + texNum(Math.pow(S.z1.abs(), S.n), 5) + '$.</p>';
      else if (S.op === 'conj') h = '<p>$z_1z_1^*=|z_1|^2=' + texNum(S.z1.abs2(), 5) + '$.</p>';
      else h = '<p>' + (S.op === 'add' ? 'La suma es la regla del paralelogramo.' : 'La resta $z_1-z_2=z_1+(-z_2)$.') + ' $|z_1-z_2|=' + texNum(S.z1.sub(S.z2).abs(), 5) + '$ es la distancia entre los dos puntos.</p>';
      html(resEl, h);
      if (reencuadrar) encuadrar(); else p.redraw();
    }
    act(true);
  });

  /* =====================================================================
     4. Matrices
     ===================================================================== */
  Curso.alCargar(function () {
    const r3 = Math.sqrt(3) / 2;
    const EJ = [
      ['sim2', 'Simétrica 2×2 [[2,1],[1,2]]', [['2', '1'], ['1', '2']]],
      ['rot', 'Rotación de 30°', [['cos(pi/6)', '-sin(pi/6)'], ['sin(pi/6)', 'cos(pi/6)']]],
      ['ciz', 'Cizalla', [['1', '1'], ['0', '1']]],
      ['refl', 'Reflexión respecto de y = x', [['0', '1'], ['1', '0']]],
      ['proy', 'Proyección sobre el eje x', [['1', '0'], ['0', '0']]],
      ['gen2', 'General 2×2 [[3,1],[2,2]]', [['3', '1'], ['2', '2']]],
      ['tri3', 'Tridiagonal 3×3', [['2', '1', '0'], ['1', '2', '1'], ['0', '1', '2']]],
      ['rot3', 'Rotación 3D de 90° en torno a z', [['0', '-1', '0'], ['1', '0', '0'], ['0', '0', '1']]],
      ['ine3', 'Tensor de inercia (simétrica 3×3)', [['5', '-1', '0'], ['-1', '4', '-1'], ['0', '-1', '3']]],
      ['gen3', 'General 3×3', [['1', '2', '0'], ['0', '1', '3'], ['1', '0', '1']]],
      ['tri4', 'Cadena de 4 osciladores (4×4)', [['2', '-1', '0', '0'], ['-1', '2', '-1', '0'], ['0', '-1', '2', '-1'], ['0', '0', '-1', '2']]],
      ['per4', 'Permutación cíclica 4×4', [['0', '0', '0', '1'], ['1', '0', '0', '0'], ['0', '1', '0', '0'], ['0', '0', '1', '0']]]
    ];
    void r3;
    const S = { n: 2, txt: EJ[0][2].map(function (r) { return r.slice(); }), A: [[2, 1], [1, 2]], t: 1, circ: true, eig: true };
    const cont2 = document.getElementById('mat-2d'), cont3 = document.getElementById('mat-3d'), contE = document.getElementById('mat-ev');
    const resEl = document.getElementById('mat-res');
    let R = { vals: [], vecs: [] };
    function Mt() { const n = S.n, t = S.t, M = Num.zeros(n); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) M[i][j] = (i === j ? 1 - t : 0) + t * S.A[i][j]; return M; }
    /* --- vista 2×2 --- */
    const p2 = registrar(new Viz.Plot2D(cont2, { xmin: -3.2, xmax: 3.2, ymin: -3.2, ymax: 3.2, height: 420, equal: true, axes: 'center', grid: false, zoom: true }));
    p2.draw = function (q) {
      if (S.n !== 2) return;
      const M = Mt(), ap = function (x, y) { return [M[0][0] * x + M[0][1] * y, M[1][0] * x + M[1][1] * y]; };
      const K = 4;
      for (let k = -K; k <= K; k++) {
        q.line(k, -K, k, K, { color: 'tenue', width: 0.6, alpha: 0.35 });
        q.line(-K, k, K, k, { color: 'tenue', width: 0.6, alpha: 0.35 });
      }
      for (let k = -K; k <= K; k++) {
        const a = ap(k, -K), b = ap(k, K), c = ap(-K, k), d = ap(K, k);
        q.line(a[0], a[1], b[0], b[1], { color: 0, width: k === 0 ? 1.4 : 0.9, alpha: 0.5 });
        q.line(c[0], c[1], d[0], d[1], { color: 1, width: k === 0 ? 1.4 : 0.9, alpha: 0.5 });
      }
      const det = Num.det(M);
      q.polygon([[0, 0], ap(1, 0), ap(1, 1), ap(0, 1)], { color: det >= 0 ? 2 : 3, width: 1.2, fill: det >= 0 ? 2 : 3, fillAlpha: 0.22 });
      if (S.circ) {
        q.circle(0, 0, 1, { color: 'tenue', width: 1, dash: [4, 4] });
        q.param(function (u) { return ap(Math.cos(u), Math.sin(u)); }, 0, 2 * Math.PI, { color: 5, width: 2, samples: 200 });
      }
      const e1 = ap(1, 0), e2 = ap(0, 1);
      q.arrow(0, 0, e1[0], e1[1], { color: 0, width: 2.6 }); q.text('Ax̂', e1[0], e1[1], { dx: 10, dy: -8, color: 0, bold: true, size: 12 });
      q.arrow(0, 0, e2[0], e2[1], { color: 1, width: 2.6 }); q.text('Aŷ', e2[0], e2[1], { dx: 10, dy: -8, color: 1, bold: true, size: 12 });
      if (S.eig && S.t === 1) {
        R.vecs.forEach(function (v, k) {
          if (!v) return;
          const lam = R.vals[k].re, L = 6;
          q.line(-L * v[0], -L * v[1], L * v[0], L * v[1], { color: 4, width: 1, dash: [6, 4], alpha: 0.8 });
          q.arrow(0, 0, v[0], v[1], { color: 4, width: 1.6 });
          if (Math.abs(lam) > 1e-9) q.arrow(0, 0, lam * v[0], lam * v[1], { color: 4, width: 3, alpha: 0.55 });
          q.text('λ=' + fmt(lam, 3), lam * v[0] || v[0], lam * v[1] || v[1], { dx: 6, dy: 14, align: 'left', size: 11, color: 4, bold: true });
        });
      }
    };
    /* --- vista 3×3 --- */
    const p3 = registrar(new Viz.Plot3D(cont3, { height: 420, rango: 2.5 }));
    p3.draw = function (q) {
      if (S.n !== 3) return;
      const M = Mt(), ap = function (v) { return Num.matvec(M, v); };
      const vs = []; for (let i = 0; i < 8; i++) vs.push(ap([i & 1, (i >> 1) & 1, (i >> 2) & 1]));
      for (let i = 0; i < 8; i++) for (let b = 0; b < 3; b++) { const j = i | (1 << b); if (j !== i) q.line(vs[i], vs[j], { color: 2, width: 1.6, alpha: 0.85 }); }
      [[0, 1, 3, 2], [0, 1, 5, 4], [0, 2, 6, 4]].forEach(function (c) { q.polygon(c.map(function (k) { return vs[k]; }), { color: 2, alpha: 0.12, shade: false }); });
      q.arrow([0, 0, 0], vs[1], { color: 0, label: 'Ax̂' }); q.arrow([0, 0, 0], vs[2], { color: 1, label: 'Aŷ' }); q.arrow([0, 0, 0], vs[4], { color: 5, label: 'Aẑ' });
      if (S.eig && S.t === 1) R.vecs.forEach(function (v, k) { if (!v) return; const lam = R.vals[k].re; q.line(Num.scale(v, -3), Num.scale(v, 3), { color: 4, width: 1, dash: true, alpha: 0.7 }); q.arrow([0, 0, 0], Num.scale(v, Math.abs(lam) > 1e-9 ? lam : 1), { color: 4, width: 2, label: 'λ=' + fmt(lam, 3) }); });
    };
    /* --- autovalores en el plano complejo (4×4) --- */
    const pe = registrar(new Viz.Plot2D(contE, { xmin: -3, xmax: 3, ymin: -3, ymax: 3, height: 380, equal: true, axes: 'center', grid: true, xlabel: 'Re λ', ylabel: 'Im λ' }));
    pe.draw = function (q) {
      q.circle(0, 0, 1, { color: 'tenue', width: 1, dash: [4, 4] });
      R.vals.forEach(function (z, k) { q.point(z.re, z.im, { r: 6, color: 4 }); q.text('λ' + '₁₂₃₄'[k], z.re, z.im, { dx: 9, dy: -10, align: 'left', size: 12, color: 4, bold: true }); });
    };
    /* --- panel --- */
    const ui = Viz.panel('#mat-panel');
    ui.select({ label: 'Ejemplo', options: EJ.map(function (e) { return [e[0], e[1]]; }), value: 'sim2', onChange: function (v) { const e = EJ.find(function (x) { return x[0] === v; }); S.n = e[2].length; S.txt = e[2].map(function (r) { return r.slice(); }); selN.set(String(S.n), true); construirRejilla(); calcular(); } });
    const selN = ui.select({ label: 'Tamaño', options: [['2', '2 × 2'], ['3', '3 × 3'], ['4', '4 × 4']], value: '2', onChange: function (v) {
      const n = +v, viejo = S.txt;
      S.txt = []; for (let i = 0; i < n; i++) { S.txt.push([]); for (let j = 0; j < n; j++) S.txt[i].push(viejo[i] && viejo[i][j] !== undefined ? viejo[i][j] : (i === j ? '1' : '0')); }
      S.n = n; construirRejilla(); calcular();
    } });
    ui.title('Elementos de la matriz');
    const rej = ui.html('');
    rej.className = 'herr-mat';
    function construirRejilla() {
      rej.style.gridTemplateColumns = 'repeat(' + S.n + ', minmax(0, 1fr))';
      rej.innerHTML = '';
      for (let i = 0; i < S.n; i++) for (let j = 0; j < S.n; j++) {
        const inp = document.createElement('input'); inp.type = 'text'; inp.value = S.txt[i][j]; inp.spellcheck = false; inp.autocomplete = 'off';
        inp.setAttribute('aria-label', 'A' + (i + 1) + (j + 1));
        inp.addEventListener('input', function () { S.txt[i][j] = inp.value; calcular(); });
        rej.appendChild(inp);
      }
    }
    const slT = ui.slider({ label: 'Transformación intermedia $t$', min: 0, max: 1, step: 0.01, value: 1, onInput: function (v) { S.t = v; redibujar(); } });
    ui.checkbox({ label: 'Circunferencia unidad (2×2)', value: S.circ, onChange: function (v) { S.circ = v; redibujar(); } });
    ui.checkbox({ label: 'Autovectores reales', value: S.eig, onChange: function (v) { S.eig = v; redibujar(); } });
    let anim = null;
    const bAnim = ui.buttons([{ label: '▶ Animar de I a A', primary: true, onClick: function () {
      if (anim && anim.isPlaying()) { anim.pause(); bAnim.textContent = '▶ Animar de I a A'; return; }
      anim = anim || Viz.anim(function (tt) { const t = Math.min(1, tt / 2); S.t = t; slT.set(t, true); redibujar(); if (t >= 1) { anim.pause(); bAnim.textContent = '▶ Animar de I a A'; } }, { el: '#lab-mat' });
      anim.t = 0; anim.play(); bAnim.textContent = '❚❚ Pausa';
    } }])[0];
    const L = ui.readouts([['det', '$\\det A$'], ['tr', '$\\operatorname{tr}A$'], ['rk', 'Simétrica']]);
    function redibujar() {
      cont2.style.display = S.n === 2 ? '' : 'none';
      cont3.style.display = S.n === 3 ? '' : 'none';
      contE.style.display = S.n === 4 ? '' : 'none';
      if (S.n === 2) p2.redraw(); else if (S.n === 3) p3.redraw(); else pe.redraw();
    }
    function texMat(M, c) {
      const esc = Math.max.apply(null, M.map(function (r) { return Math.max.apply(null, r.map(Math.abs)); })) || 1;
      return '\\begin{pmatrix}' + M.map(function (r) { return r.map(function (x) { return texNum(limpio(x, esc), c || 4); }).join(' & '); }).join(' \\\\ ') + '\\end{pmatrix}';
    }
    function texC(z, c) {
      const esc = Math.max(Math.abs(z.re), Math.abs(z.im), 1);
      const re = limpio(z.re, esc * 100), im = limpio(z.im, esc * 1e3);
      if (im === 0) return texNum(re, c);
      return (re !== 0 ? texNum(re, c) + (im < 0 ? '-' : '+') : (im < 0 ? '-' : '')) + texNum(Math.abs(im), c) + '\\,\\mathrm{i}';
    }
    function calcular() {
      const n = S.n, A = Num.zeros(n); let ok = true;
      const inps = rej.querySelectorAll('input');
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        const v = numero(S.txt[i][j]), inp = inps[i * n + j];
        if (inp) inp.classList.toggle('invalido', !isFinite(v));
        if (!isFinite(v)) ok = false; else A[i][j] = v;
      }
      if (!ok) return;
      S.A = A;
      const esc = Math.max.apply(null, A.map(function (r) { return Math.max.apply(null, r.map(Math.abs)); })) || 1;
      const det = limpio(Num.det(A), Math.pow(esc, n)), tr = Num.trace(A);
      let sim = true; for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) if (Math.abs(A[i][j] - A[j][i]) > 1e-12 * esc) sim = false;
      L.set('det', fmt(det, 6)); L.set('tr', fmt(limpio(tr, esc), 6)); L.set('rk', sim ? 'sí' : 'no');
      let vals, vecs;
      if (sim) { const e = Num.eigSym(A); vals = e.values.map(function (v) { return Num.cx(v, 0); }); vecs = e.vectors.map(function (v) { for (let i = 0; i < v.length; i++) if (Math.abs(v[i]) > 1e-9) { if (v[i] < 0) v = Num.scale(v, -1); break; } return v; }); }
      else {
        vals = Num.eigvals(A);
        vecs = vals.map(function (z) {
          if (Math.abs(z.im) > 1e-9 * Math.max(1, esc)) return null;
          try {
            const v = Num.eigvecFor(A, z.re), Av = Num.matvec(A, v);
            const res = Num.norm(Num.sub(Av, Num.scale(v, z.re)));
            return v.every(isFinite) && res < 1e-6 * Math.max(1, esc) ? v : null;
          } catch (e) { return null; }
        });
      }
      if (!sim) for (let i = 0; i < vecs.length; i++) for (let j = 0; j < i; j++) {
        if (vecs[i] && vecs[j] && Math.abs(Math.abs(Num.dot(vecs[i], vecs[j])) - 1) < 1e-6) vecs[i] = null;
      }
      R = { vals: vals, vecs: vecs };
      let h = '<p>$A=' + texMat(A) + '$</p>';
      h += '<p>$\\det A=' + texNum(det, 6) + '$, $\\quad\\operatorname{tr}A=' + texNum(limpio(tr, esc), 6) + '$.</p>';
      if (Math.abs(det) > 1e-12 * Math.pow(esc, n)) h += '<p>$A^{-1}=' + texMat(Num.inv(A)) + '$</p>';
      else h += '<p>$A$ es <strong>singular</strong> ($\\det A=0$): no tiene inversa.</p>';
      h += '<p><strong>Autovalores</strong> (' + (sim ? 'matriz simétrica: Jacobi, todos reales' : 'algoritmo QR') + '): ' + vals.map(function (z, k) { return '$\\lambda_{' + (k + 1) + '}=' + texC(z, 5) + '$'; }).join(', ') + '.</p>';
      const prod = vals.reduce(function (a, z) { return a.mul(z); }, Num.cx(1, 0)), suma = vals.reduce(function (a, z) { return a.add(z); }, Num.cx(0, 0));
      h += '<p class="herr-nota">Comprobación: $\\prod\\lambda_i=' + texC(prod, 6) + '$ y $\\sum\\lambda_i=' + texC(suma, 6) + '$.</p>';
      const conV = vecs.map(function (v, k) { return v ? '$\\mathbf{v}_{' + (k + 1) + '}=' + texMat(v.map(function (x) { return [x]; }), 4) + '$' : null; }).filter(Boolean);
      if (conV.length) h += '<p><strong>Autovectores</strong> (normalizados' + (sim ? ', ortogonales entre sí' : '; iteración inversa') + '): ' + conV.join(' ') + '</p>';
      if (vecs.some(function (v) { return !v; })) h += '<p class="herr-nota">' + (vals.some(function (z) { return Math.abs(z.im) > 1e-9 * Math.max(1, esc); }) ? 'Los autovalores complejos no tienen autovectores reales: la matriz gira los vectores (en el plano complejo existen, pero no se dibujan).' : 'Hay un autovalor repetido con un solo autovector independiente: la matriz es <strong>defectiva</strong> (no diagonalizable).') + '</p>';
      html(resEl, h);
      // encuadre
      if (n === 2) { const m = Math.max(1.6, 1.15 * Math.max(Math.hypot(A[0][0], A[1][0]) + Math.hypot(A[0][1], A[1][1]), 1.5)); p2.setView(-m, m, -m, m); }
      if (n === 3) { let m = 1; for (let i = 0; i < 8; i++) m = Math.max(m, Num.norm(Num.matvec(A, [i & 1, (i >> 1) & 1, (i >> 2) & 1]))); p3.o.rango = m * 0.9; }
      if (n === 4) { const m = Math.max(1.3, 1.25 * Math.max.apply(null, vals.map(function (z) { return z.abs(); }))); pe.setView(-m, m, -m, m); }
      redibujar();
    }
    construirRejilla();
    calcular();
  });

  /* =====================================================================
     5. Campos vectoriales 2D
     ===================================================================== */
  Curso.alCargar(function () {
    const EJ = [
      ['ciclo', 'Ciclo límite (bifurcación de Hopf)', '-y + x(1 - x^2 - y^2)', 'x + y(1 - x^2 - y^2)', 'div'],
      ['fuente', 'Fuente', 'x', 'y', 'div'],
      ['vortice', 'Rotación rígida', '-y', 'x', 'rot'],
      ['virrot', 'Vórtice irrotacional', '-y/(x^2 + y^2)', 'x/(x^2 + y^2)', 'rot'],
      ['dipolo', 'Dipolo eléctrico (±q en x = ±1)', '(x-1)/((x-1)^2+y^2)^(3/2) - (x+1)/((x+1)^2+y^2)^(3/2)', 'y/((x-1)^2+y^2)^(3/2) - y/((x+1)^2+y^2)^(3/2)', 'mod'],
      ['silla', 'Punto de silla', 'x', '-y', 'div'],
      ['cizalla', 'Flujo de cizalla', 'y', '0', 'rot'],
      ['espiral', 'Foco estable (espiral)', '-0.3x - y', 'x - 0.3y', 'div'],
      ['pendulo', 'Péndulo (espacio de fases)', 'y', '-sin(x)', 'ninguno']
    ];
    const S = { fx: null, fy: null, flechas: true, lineas: true, mapa: 'div', kvel: 1, M: 1 };
    const p = registrar(new Viz.Plot2D('#campo-lienzo', { xmin: -3, xmax: 3, ymin: -3, ymax: 3, height: 460, equal: true, zoom: true, coords: true, xlabel: 'x', ylabel: 'y' }));
    function F(x, y) { return [S.fx(x, y), S.fy(x, y)]; }
    function hDer() { return (p.xmax - p.xmin) * 5e-4; }
    /* derivadas parciales centradas de cuarto orden: (f(-2h) - 8f(-h) + 8f(h) - f(2h)) / 12h */
    function dx(f, x, y, h) { return (f(x - 2 * h, y) - 8 * f(x - h, y) + 8 * f(x + h, y) - f(x + 2 * h, y)) / (12 * h); }
    function dy(f, x, y, h) { return (f(x, y - 2 * h) - 8 * f(x, y - h) + 8 * f(x, y + h) - f(x, y + 2 * h)) / (12 * h); }
    function div(x, y) { const h = hDer(); return dx(S.fx, x, y, h) + dy(S.fy, x, y, h); }
    function rot(x, y) { const h = hDer(); return dx(S.fy, x, y, h) - dy(S.fx, x, y, h); }
    function modulo(x, y) { return Math.hypot(S.fx(x, y), S.fy(x, y)); }
    function muestra(f, n) {
      const v = [];
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const z = f(p.xmin + (i + 0.5) / n * (p.xmax - p.xmin), p.ymin + (j + 0.5) / n * (p.ymax - p.ymin)); if (isFinite(z)) v.push(Math.abs(z)); }
      v.sort(function (a, b) { return a - b; });
      return v;
    }
    /* capa superpuesta para las partículas trazadoras (no obliga a redibujar el fondo) */
    const ov = document.createElement('canvas');
    ov.style.cssText = 'position:absolute;left:0;top:0;width:100%;pointer-events:none;border-radius:8px;';
    p.wrap.appendChild(ov);
    const octx = ov.getContext('2d');
    function ajustarOv() {
      const d = Math.min(window.devicePixelRatio || 1, 2.5), w = Math.round(p.W * d), h = Math.round(p.H * d);
      if (ov.width !== w || ov.height !== h) { ov.width = w; ov.height = h; }
      ov.style.height = p.H + 'px';
      octx.setTransform(d, 0, 0, d, 0, 0);
    }
    function limpiarOv() { if (!p.W) return; ajustarOv(); octx.clearRect(0, 0, p.W, p.H); }
    p.draw = function (q) {
      limpiarOv();
      if (!S.fx || !S.fy) return;
      if (S.mapa !== 'ninguno') {
        const f = S.mapa === 'div' ? div : S.mapa === 'rot' ? rot : modulo;
        const v = muestra(f, 36);
        // escala de referencia |F|/L: por debajo de 1e-6 de ella, la derivada es ruido numérico (campo nulo)
        const ref = (cuantil(muestra(modulo, 15), 0.5) || 1) / (p.xmax - p.xmin);
        let M = cuantil(v, 0.95);
        if (!(M > 1e-6 * ref)) M = cuantil(v, 1);
        S.nulo = false;
        if (!(M > 1e-6 * ref)) { M = S.mapa === 'mod' ? 1 : ref; S.nulo = true; }
        S.M = M;
        const al = Curso.tema() === 'oscuro' ? 0.55 : 0.8;
        if (S.mapa === 'mod') q.heatmap(f, { colormap: 'viridis', min: 0, max: M, res: 5, alpha: al, transform: function (t) { return Math.sqrt(Math.max(0, t)); } });
        else q.heatmap(f, { colormap: 'coolwarm', min: -M, max: M, res: 5, alpha: al });
      }
      if (S.lineas) q.streamlines(F, { n: 16, color: S.mapa === 'ninguno' ? 0 : 'texto', width: 1.1, alpha: 0.7 });
      if (S.flechas) q.vectorField(F, { n: 19, normalize: 'log', color: S.mapa === 'ninguno' ? 'eje' : 'texto', width: 1.3, alpha: 0.9 });
      const vm = muestra(modulo, 15), ref = cuantil(vm, 0.5) || cuantil(vm, 0.9) || 1;
      S.kvel = 0.22 * (p.xmax - p.xmin) / ref;
      Lr.set('esc', S.mapa === 'ninguno' ? '—' : (S.nulo ? '≈ 0 en toda la vista' : S.mapa === 'mod' ? '0 … ' + fmtH(S.M, 3) : '±' + fmtH(S.M, 3)));
    };
    /* partículas */
    const NP = 260, rng = Num.rng(11);
    let parts = [];
    function nueva(pt) { pt = pt || {}; pt.x = p.xmin + rng() * (p.xmax - p.xmin); pt.y = p.ymin + rng() * (p.ymax - p.ymin); pt.edad = 0; pt.vida = 1.5 + 3 * rng(); return pt; }
    const anim = Viz.anim(function (t, dt) {
      if (!S.fx || !S.fy || !p.W) return;
      ajustarOv();
      if (parts.length !== NP) { parts = []; for (let i = 0; i < NP; i++) { const q = nueva(); q.edad = rng() * q.vida; parts.push(q); } }
      octx.save(); octx.globalCompositeOperation = 'destination-out'; octx.fillStyle = 'rgba(0,0,0,0.09)'; octx.fillRect(0, 0, p.W, p.H); octx.restore();
      octx.strokeStyle = Viz.color(3); octx.lineWidth = 1.8; octx.lineCap = 'round'; octx.beginPath();
      const k = S.kvel * dt, maxPaso = 0.04 * (p.xmax - p.xmin);
      parts.forEach(function (pt) {
        const x0 = pt.x, y0 = pt.y, v1 = F(x0, y0);
        if (!isFinite(v1[0]) || !isFinite(v1[1])) { nueva(pt); return; }
        const v2 = F(x0 + 0.5 * k * v1[0], y0 + 0.5 * k * v1[1]);
        if (!isFinite(v2[0]) || !isFinite(v2[1])) { nueva(pt); return; }
        let dx = k * v2[0], dy = k * v2[1]; const d = Math.hypot(dx, dy);
        if (d > maxPaso) { dx *= maxPaso / d; dy *= maxPaso / d; }
        pt.x += dx; pt.y += dy; pt.edad += dt;
        if (pt.edad > pt.vida || pt.x < p.xmin || pt.x > p.xmax || pt.y < p.ymin || pt.y > p.ymax) { nueva(pt); return; }
        octx.moveTo(p.X(x0), p.Y(y0)); octx.lineTo(p.X(pt.x), p.Y(pt.y));
      });
      octx.stroke();
    }, { el: '#lab-campo' });
    /* panel */
    const ui = Viz.panel('#campo-panel');
    ui.select({ label: 'Ejemplo', options: EJ.map(function (e) { return [e[0], e[1]]; }), value: 'ciclo', onChange: function (v) {
      const e = EJ.find(function (x) { return x[0] === v; });
      S.fx = cfx.poner(e[2]); S.fy = cfy.poner(e[3]); S.mapa = e[4]; selMapa.set(e[4], true); parts = []; p.redraw(); lectura(0.8, 0.6);
    } });
    const cfx = entradaExpr(ui, { label: '$F_x(x,y)=$', value: EJ[0][2], vars: ['x', 'y'], onValido: function (f) { S.fx = f; parts = []; p.redraw(); } });
    const cfy = entradaExpr(ui, { label: '$F_y(x,y)=$', value: EJ[0][3], vars: ['x', 'y'], onValido: function (f) { S.fy = f; parts = []; p.redraw(); } });
    S.fx = cfx.f(); S.fy = cfy.f();
    ui.checkbox({ label: 'Flechas (longitud logarítmica)', value: S.flechas, onChange: function (v) { S.flechas = v; p.redraw(); } });
    ui.checkbox({ label: 'Líneas de corriente', value: S.lineas, onChange: function (v) { S.lineas = v; p.redraw(); } });
    const selMapa = ui.select({ label: 'Mapa de color de fondo', options: [['ninguno', 'Ninguno'], ['div', 'Divergencia ∇·F'], ['rot', 'Rotacional (∇×F)·ẑ'], ['mod', 'Módulo |F|']], value: S.mapa, onChange: function (v) { S.mapa = v; p.redraw(); } });
    const bPart = ui.buttons([{ label: '▶ Partículas', primary: true, onClick: function () { anim.toggle(); bPart.textContent = anim.isPlaying() ? '❚❚ Pausa' : '▶ Partículas'; if (!anim.isPlaying()) limpiarOv(); } },
      { label: 'Vista inicial', onClick: function () { p.setView(-3, 3, -3, 3); parts = []; } }])[0];
    const Lr = ui.readouts([['pos', 'Punto $(x,y)$'], ['F', '$\\mathbf{F}$'], ['m', '$|\\mathbf{F}|$'], ['div', '$\\nabla\\cdot\\mathbf{F}$'], ['rot', '$(\\nabla\\times\\mathbf{F})_z$'], ['esc', 'Escala (azul −, rojo +)']]);
    ui.html('<p class="herr-nota">Mueve el cursor (o toca) sobre el gráfico para leer los valores en un punto.</p>');
    function lectura(x, y) {
      if (!S.fx || !S.fy) return;
      const v = F(x, y);
      Lr.set('pos', '(' + fmt(x, 3) + ', ' + fmt(y, 3) + ')');
      Lr.set('F', '(' + fmt(v[0], 4) + ', ' + fmt(v[1], 4) + ')');
      Lr.set('m', fmt(Math.hypot(v[0], v[1]), 4));
      const esc = 1e3 * (1 + Math.hypot(v[0], v[1]) / (p.xmax - p.xmin));
      Lr.set('div', fmt(limpio(div(x, y), esc), 4));
      Lr.set('rot', fmt(limpio(rot(x, y), esc), 4));
    }
    p.onMove(function (x, y) { lectura(x, y); });
    p.onClick(function (x, y) { lectura(x, y); });
    p.redraw();
    lectura(0.8, 0.6);
  });

  /* =====================================================================
     6. Solucionador de EDO
     ===================================================================== */
  Curso.alCargar(function () {
    const EJ = [
      { id: 'amort', nombre: 'Oscilador amortiguado', n: 2, f: ['y', '-a^2 x - 2 b y', ''], x0: ['1', '0', '0'], tf: 20, par: { a: [2, 0, 5], b: [0.2, 0, 3], c: [0, 0, 1] } },
      { id: 'pend', nombre: 'Péndulo (a = g/L, b = rozamiento)', n: 2, f: ['y', '-a sin(x) - b y', ''], x0: ['2.5', '0', '0'], tf: 25, par: { a: [1, 0, 10], b: [0, 0, 1], c: [0, 0, 1] } },
      { id: 'lv', nombre: 'Lotka-Volterra (presa-depredador)', n: 2, f: ['a x - b x y', 'b x y - c y', ''], x0: ['10', '5', '0'], tf: 30, par: { a: [1, 0, 3], b: [0.1, 0.01, 1], c: [1.5, 0, 3] } },
      { id: 'vdp', nombre: 'Van der Pol', n: 2, f: ['y', 'a (1 - x^2) y - x', ''], x0: ['0.5', '0', '0'], tf: 40, par: { a: [1, 0, 8], b: [0, 0, 1], c: [0, 0, 1] } },
      { id: 'lorenz', nombre: 'Lorenz', n: 3, f: ['a (y - x)', 'x (b - z) - y', 'x y - c z'], x0: ['1', '1', '1'], tf: 40, par: { a: [10, 0, 20], b: [28, 0, 50], c: [8 / 3, 0, 6] } },
      { id: 'logis', nombre: 'Logística (una ecuación)', n: 1, f: ['a x (1 - x/b)', '', ''], x0: ['0.5', '0', '0'], tf: 15, par: { a: [1, 0, 3], b: [10, 1, 20], c: [0, 0, 1] } },
      { id: 'forz', nombre: 'Oscilador forzado (resonancia)', n: 2, f: ['y', '-x - b y + cos(a t)', ''], x0: ['0', '0', '0'], tf: 60, par: { a: [1, 0, 3], b: [0.1, 0, 2], c: [0, 0, 1] } },
      { id: 'rossler', nombre: 'Rössler', n: 3, f: ['-y - z', 'x + a y', 'b + z (x - c)'], x0: ['1', '1', '0'], tf: 100, par: { a: [0.2, 0, 0.5], b: [0.2, 0, 2], c: [5.7, 0, 10] } }
    ];
    const VARS = ['x', 'y', 'z', 't', 'a', 'b', 'c'], NOM = ['x', 'y', 'z'];
    const S = { ej: EJ[0], n: 2, fs: [null, null, null], x0: [1, 0, 0], tf: 20, a: 2, b: 0.2, c: 0, campo: true, sol: null, tau: null, estado: '' };
    /* soluciones exactas de referencia */
    function exacta() {
      const e = S.ej;
      if (!e || e.f.some(function (t, i) { return i < e.n && ctlF[i].input.value.replace(/\s/g, '') !== t.replace(/\s/g, ''); }) || S.n !== e.n) return null;
      if (e.id === 'logis') { const a = S.a, b = S.b, x0 = S.x0[0]; if (!(x0 > 0)) return null; return function (t) { return [b / (1 + (b / x0 - 1) * Math.exp(-a * t))]; }; }
      if (e.id === 'amort') {
        const w0 = S.a, g = S.b, x0 = S.x0[0], v0 = S.x0[1];
        if (g < w0 - 1e-9) { const w = Math.sqrt(w0 * w0 - g * g), B = (v0 + g * x0) / w; return function (t) { const E = Math.exp(-g * t), c = Math.cos(w * t), s = Math.sin(w * t); return [E * (x0 * c + B * s), E * (-g * (x0 * c + B * s) + (-x0 * w * s + B * w * c))]; }; }
        if (g > w0 + 1e-9) { const q = Math.sqrt(g * g - w0 * w0), r1 = -g + q, r2 = -g - q, C2 = (v0 - r1 * x0) / (r2 - r1), C1 = x0 - C2; return function (t) { return [C1 * Math.exp(r1 * t) + C2 * Math.exp(r2 * t), C1 * r1 * Math.exp(r1 * t) + C2 * r2 * Math.exp(r2 * t)]; }; }
        const B = v0 + g * x0; return function (t) { const E = Math.exp(-g * t); return [E * (x0 + B * t), E * (B - g * (x0 + B * t))]; };
      }
      return null;
    }
    function integrar() {
      const n = S.n, fs = S.fs.slice(0, n);
      if (fs.some(function (f) { return !f; }) || !S.x0.slice(0, n).every(isFinite)) return;
      let tRoto = Infinity;
      const cero = new Array(n).fill(0);
      const rhs = function (t, u) {
        const x = u[0], y = n > 1 ? u[1] : 0, z = n > 2 ? u[2] : 0, r = new Array(n);
        for (let i = 0; i < n; i++) {
          const v = fs[i](x, y, z, t, S.a, S.b, S.c);
          if (!isFinite(v) || Math.abs(v) > 1e12 || Math.abs(u[i]) > 1e10) { if (t < tRoto) tRoto = t; return cero; }
          r[i] = v;
        }
        return r;
      };
      let sol;
      try { sol = Num.rk45(rhs, S.x0.slice(0, n), 0, S.tf, { tol: 1e-9, hmax: S.tf / 1500, maxPasos: 40000 }); }
      catch (e) { S.estado = 'error: ' + e.message; return; }
      let m = sol.t.length;
      if (isFinite(tRoto)) { while (m > 1 && sol.t[m - 1] > tRoto) m--; sol.t.length = m; sol.y.length = m; }
      S.sol = sol;
      const tfin = sol.t[sol.t.length - 1];
      S.estado = isFinite(tRoto) ? 'la solución diverge (o se indefine) cerca de t ≈ ' + fmt(tRoto, 3) : (tfin < S.tf - 1e-9 * S.tf ? 'se alcanzó el máximo de pasos en t = ' + fmt(tfin, 4) + ' (¿sistema rígido?)' : 'correcta');
      encuadrar();
      actLecturas();
    }
    function cajas() {
      const sol = S.sol, n = S.n, lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
      sol.y.forEach(function (u) { for (let i = 0; i < n; i++) { if (u[i] < lo[i]) lo[i] = u[i]; if (u[i] > hi[i]) hi[i] = u[i]; } });
      for (let i = 0; i < n; i++) { if (!(hi[i] - lo[i] > 1e-9 * (1 + Math.abs(hi[i])))) { lo[i] -= 1; hi[i] += 1; } }
      return { lo: lo, hi: hi };
    }
    function encuadrar() {
      if (!S.sol) return;
      const b = cajas(), n = S.n;
      let ylo = Math.min.apply(null, b.lo.slice(0, n)), yhi = Math.max.apply(null, b.hi.slice(0, n));
      const m = 0.08 * (yhi - ylo);
      pS.setView(0, S.tf, ylo - m, yhi + m);
      if (n === 1) { const mm = 0.12 * (b.hi[0] - b.lo[0]); pF.setView(0, S.tf, b.lo[0] - mm, b.hi[0] + mm); }
      if (n === 2) { const mx = 0.12 * (b.hi[0] - b.lo[0]), my = 0.12 * (b.hi[1] - b.lo[1]); pF.setView(b.lo[0] - mx, b.hi[0] + mx, b.lo[1] - my, b.hi[1] + my); }
      if (n === 3) {
        p3.o.centro = [0, 1, 2].map(function (i) { return (b.lo[i] + b.hi[i]) / 2; });
        p3.o.rango = 0.55 * Math.max(b.hi[0] - b.lo[0], b.hi[1] - b.lo[1], b.hi[2] - b.lo[2]);
      }
      pF.o.xlabel = n === 1 ? 't' : 'x'; pF.o.ylabel = n === 1 ? 'x' : 'y';
      contF.style.display = n <= 2 ? '' : 'none';
      cont3.style.display = n === 3 ? '' : 'none';
      pS.legend(NOM.slice(0, n).map(function (v, i) { return { label: '$' + v + '(t)$', color: i }; }).concat(exacta() ? [{ label: 'solución exacta', color: 'texto', dash: true }] : []));
      pS.redraw(); if (n <= 2) pF.redraw(); else p3.redraw();
    }
    function interp(tau) {
      const T = S.sol.t, Y = S.sol.y;
      if (tau <= T[0]) return Y[0];
      if (tau >= T[T.length - 1]) return Y[Y.length - 1];
      let lo = 0, hi = T.length - 1;
      while (hi - lo > 1) { const md = (lo + hi) >> 1; if (T[md] <= tau) lo = md; else hi = md; }
      const f = (tau - T[lo]) / (T[hi] - T[lo]);
      return Y[lo].map(function (v, i) { return v + (Y[hi][i] - v) * f; });
    }
    /* gráficos */
    const contF = document.getElementById('edo-fase'), cont3 = document.getElementById('edo-fase3');
    const pS = registrar(new Viz.Plot2D('#edo-serie', { xmin: 0, xmax: 20, ymin: -1, ymax: 1, height: 250, xlabel: 't', ylabel: 'solución', zoom: true }));
    pS.draw = function (q) {
      if (!S.sol) return;
      const T = S.sol.t, Y = S.sol.y;
      for (let i = 0; i < S.n; i++) q.path(T.map(function (t, k) { return [t, Y[k][i]]; }), { color: i, width: 2 });
      const ex = exacta();
      if (ex) for (let i = 0; i < S.n; i++) q.fn(function (t) { return t > S.tf ? NaN : ex(t)[i]; }, { color: 'texto', width: 1.2, dash: [5, 5], alpha: 0.8 });
      if (S.tau !== null) { const u = interp(S.tau); q.vline(S.tau, { color: 'tenue', width: 1 }); for (let i = 0; i < S.n; i++) q.point(S.tau, u[i], { r: 4.5, color: i }); }
    };
    const pF = registrar(new Viz.Plot2D(contF, { xmin: -2, xmax: 2, ymin: -2, ymax: 2, height: 340, xlabel: 'x', ylabel: 'y', zoom: true }));
    pF.draw = function (q) {
      if (!S.sol) return;
      const T = S.sol.t, Y = S.sol.y, fs = S.fs;
      if (S.n === 1 && fs[0]) {
        if (S.campo) {
          const nx = 22, ny = 14, dx = (q.xmax - q.xmin) / nx, dy = (q.ymax - q.ymin) / ny, Lpx = 0.38 * Math.min(dx * q.sx, dy * q.sy);
          for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
            const t = q.xmin + (i + 0.5) * dx, x = q.ymin + (j + 0.5) * dy, s = fs[0](x, 0, 0, t, S.a, S.b, S.c);
            if (!isFinite(s)) continue;
            const ux = q.sx, uy = s * q.sy, m = Math.hypot(ux, uy), ex = ux / m * Lpx / q.sx, ey = uy / m * Lpx / q.sy;
            q.line(t - ex, x - ey, t + ex, x + ey, { color: 'tenue', width: 1.2, alpha: 0.8 });
          }
        }
        q.path(T.map(function (t, k) { return [t, Y[k][0]]; }), { color: 0, width: 2.4 });
        q.point(0, Y[0][0], { r: 4.5, color: 0 });
        if (S.tau !== null) q.point(S.tau, interp(S.tau)[0], { r: 5.5, color: 1 });
      } else if (S.n === 2 && fs[0] && fs[1]) {
        if (S.campo) q.vectorField(function (x, y) { return [fs[0](x, y, 0, 0, S.a, S.b, S.c), fs[1](x, y, 0, 0, S.a, S.b, S.c)]; }, { n: 20, normalize: true, color: 'tenue', width: 1, alpha: 0.65 });
        q.path(Y.map(function (u) { return [u[0], u[1]]; }), { color: 0, width: 2 });
        q.point(Y[0][0], Y[0][1], { r: 5, color: 2, label: 'inicio' });
        if (S.tau !== null) { const u = interp(S.tau); q.point(u[0], u[1], { r: 5.5, color: 1 }); }
      }
    };
    pF.onClick(function (x, y) {
      if (S.n === 1) { S.x0[0] = y; ctlX0[0].poner(fmt(y, 4).replace('−', '-')); }
      else if (S.n === 2) { S.x0[0] = x; S.x0[1] = y; ctlX0[0].poner(String(+x.toPrecision(4))); ctlX0[1].poner(String(+y.toPrecision(4))); }
      else return;
      integrar();
    });
    const p3 = registrar(new Viz.Plot3D(cont3, { height: 400, rango: 25, ejes: false, caja: true, centro: [0, 0, 25] }));
    p3.draw = function (q) {
      if (!S.sol || S.n !== 3) return;
      const Y = S.sol.y, N = Y.length, paso = Math.max(1, Math.ceil(N / 2500));
      for (let k = 0; k + paso < N; k += paso) q.line(Y[k], Y[k + paso], { color: Viz.colormap('viridis', 0.1 + 0.85 * k / N), width: 1.3 });
      const c = q.o.centro, R = q.o.rango;
      q.text('x', [c[0] + R * 1.12, c[1] - R, c[2] - R], { italic: true, bold: true });
      q.text('y', [c[0] - R, c[1] + R * 1.12, c[2] - R], { italic: true, bold: true });
      q.text('z', [c[0] - R, c[1] - R, c[2] + R * 1.12], { italic: true, bold: true });
      q.point(Y[0], { r: 4.5, color: 2 });
      if (S.tau !== null) q.point(interp(S.tau), { r: 6, color: 1 });
    };
    /* panel */
    const ui = Viz.panel('#edo-panel');
    ui.select({ label: 'Ejemplo', options: EJ.map(function (e) { return [e.id, e.nombre]; }), value: 'amort', onChange: function (v) { cargar(EJ.find(function (e) { return e.id === v; })); } });
    const selN = ui.select({ label: 'Número de ecuaciones', options: [['1', '1: ẋ = f(x, t)'], ['2', '2: (x, y)'], ['3', '3: (x, y, z)']], value: '2', onChange: function (v) { S.n = +v; visibilidad(); integrar(); } });
    const ctlF = [0, 1, 2].map(function (i) {
      return entradaExpr(ui, { label: '$\\dot ' + NOM[i] + '=$', value: EJ[0].f[i] || '0', vars: VARS, onValido: function (f) { S.fs[i] = f; integrar(); } });
    });
    ctlF.forEach(function (c, i) { S.fs[i] = c.f(); });
    ui.title('Condiciones iniciales (t₀ = 0)');
    const ctlX0 = [0, 1, 2].map(function (i) { return entradaNum(ui, { label: '$' + NOM[i] + '_0=$', value: EJ[0].x0[i], onValido: function (v) { S.x0[i] = v; integrar(); } }); });
    ui.title('Parámetros');
    const slP = {};
    ['a', 'b', 'c'].forEach(function (k) { slP[k] = ui.slider({ label: '$' + k + '$', min: EJ[0].par[k][1], max: EJ[0].par[k][2], step: 0.01, value: EJ[0].par[k][0], onInput: function (v) { S[k] = v; integrar(); } }); });
    const slT = ui.slider({ label: 'Tiempo final $t_f$', min: 1, max: 200, step: 0.5, value: 20, onInput: function (v) { S.tf = v; integrar(); } });
    ui.checkbox({ label: 'Campo de direcciones (en $t=0$)', value: S.campo, onChange: function (v) { S.campo = v; pF.redraw(); } });
    const anim = Viz.anim(function (tt) { if (!S.sol) return; const T = S.sol.t[S.sol.t.length - 1]; S.tau = (tt * T / 10) % T; pS.redraw(); if (S.n <= 2) pF.redraw(); else p3.redraw(); }, { el: '#lab-edo' });
    const bAnim = ui.buttons([{ label: '▶ Animar', primary: true, onClick: function () { anim.toggle(); bAnim.textContent = anim.isPlaying() ? '❚❚ Pausa' : '▶ Animar'; if (!anim.isPlaying()) { S.tau = null; pS.redraw(); pF.redraw(); p3.redraw(); } } },
      { label: 'Encuadrar', onClick: function () { encuadrar(); } }])[0];
    const L = ui.readouts([['est', 'Estado'], ['pasos', 'Pasos aceptados'], ['x', '$x(t_f)$'], ['y', '$y(t_f)$'], ['z', '$z(t_f)$'], ['err', 'Error frente a la exacta']]);
    function actLecturas() {
      const sol = S.sol; if (!sol) return;
      const u = sol.y[sol.y.length - 1];
      L.set('est', S.estado); L.set('pasos', String(sol.t.length - 1));
      L.set('x', fmt(u[0], 6)); L.set('y', S.n > 1 ? fmt(u[1], 6) : '—'); L.set('z', S.n > 2 ? fmt(u[2], 6) : '—');
      const ex = exacta();
      if (ex) { let e = 0; sol.t.forEach(function (t, k) { const r = ex(t); for (let i = 0; i < S.n; i++) e = Math.max(e, Math.abs(r[i] - sol.y[k][i])); }); L.set('err', fmt(e, 2) + ' (máx.)'); }
      else L.set('err', '— (sin solución exacta)');
    }
    function visibilidad() {
      for (let i = 0; i < 3; i++) { const on = i < S.n; ctlF[i].el.style.display = on ? '' : 'none'; ctlX0[i].el.style.display = on ? '' : 'none'; }
    }
    function cargar(e) {
      S.ej = e; S.n = e.n; selN.set(String(e.n), true);
      for (let i = 0; i < 3; i++) { S.fs[i] = ctlF[i].poner(e.f[i] || '0'); S.x0[i] = ctlX0[i].poner(e.x0[i]); }
      ['a', 'b', 'c'].forEach(function (k) { const pr = e.par[k]; slP[k].setRange(pr[1], pr[2]); slP[k].set(pr[0], true); S[k] = pr[0]; });
      S.tf = e.tf; slT.set(e.tf, true);
      visibilidad(); integrar();
    }
    cargar(EJ[0]);
  });

  /* =====================================================================
     7. Series de Fourier
     ===================================================================== */
  Curso.alCargar(function () {
    const PI = Math.PI;
    const PRE = [
      ['cuadrada', 'Onda cuadrada', 'sign(x)', 0, function (n) { return [0, n % 2 ? 4 / (n * PI) : 0]; }],
      ['triangular', 'Onda triangular', 'abs(x)', PI, function (n) { return [n % 2 ? -4 / (PI * n * n) : 0, 0]; }],
      ['sierra', 'Diente de sierra', 'x', 0, function (n) { return [0, 2 * (n % 2 ? 1 : -1) / n]; }],
      ['rect', 'Rectificada de onda completa', 'abs(sin(x))', 4 / PI, function (n) { return [n % 2 ? 0 : -4 / (PI * (n * n - 1)), 0]; }],
      ['media', 'Rectificada de media onda', 'max(sin(x), 0)', 2 / PI, function (n) { return [n % 2 ? 0 : -2 / (PI * (n * n - 1)), n === 1 ? 0.5 : 0]; }],
      ['pulso', 'Pulso rectangular', '(sign(pi/2 - abs(x)) + 1)/2', 1, function (n) { return [2 * Math.sin(n * PI / 2) / (n * PI), 0]; }],
      ['parabola', 'Parábola', 'x^2', 2 * PI * PI / 3, function (n) { return [4 * (n % 2 ? -1 : 1) / (n * n), 0]; }]
    ];
    const NMAX = 100, M = 400;
    const S = { f: null, pre: PRE[0], N: 9, arm: false, log: false, a: [], b: [], E: 0, malos: 0 };
    function coeficientes() {
      const f = S.f, fv = [];
      let malos = 0;
      Num.gaussLegendre(function (x) { let v = f(x); if (!isFinite(v)) { v = 0; malos++; } fv.push(v); return 0; }, -PI, PI, M);
      let k = 0;
      const rep = function (g) { k = 0; return Num.gaussLegendre(function (x) { return g(x, fv[k++]); }, -PI, PI, M) / PI; };
      const a = [], b = [];
      for (let n = 0; n <= NMAX; n++) {
        a.push(rep(function (x, v) { return v * Math.cos(n * x); }));
        b.push(n ? rep(function (x, v) { return v * Math.sin(n * x); }) : 0);
      }
      const esc = Math.max.apply(null, a.concat(b).map(Math.abs)) || 1;
      S.a = a.map(function (v) { return limpio(v, esc * 100); }); S.b = b.map(function (v) { return limpio(v, esc * 100); });
      S.E = rep(function (x, v) { return v * v; });
      S.malos = malos;
      const fs = []; for (let i = 0; i <= 600; i++) { const v = f(-PI + 2 * PI * i / 600); if (isFinite(v)) fs.push(v); }
      S.fmin = Math.min.apply(null, fs); S.fmax = Math.max.apply(null, fs);
    }
    function suma(x, N) {
      let s = S.a[0] / 2;
      const c1 = Math.cos(x), s1 = Math.sin(x); let c = 1, sn = 0;
      for (let n = 1; n <= N; n++) { const cn = c * c1 - sn * s1; sn = sn * c1 + c * s1; c = cn; s += S.a[n] * c + S.b[n] * sn; }
      return s;
    }
    function envolver(x) { return x - 2 * PI * Math.floor((x + PI) / (2 * PI)); }
    function esPre() { return S.pre && cF.input.value.replace(/\s/g, '') === S.pre[2].replace(/\s/g, '') ? S.pre : null; }
    const pSen = registrar(new Viz.Plot2D('#fou-senal', { xmin: -3 * PI, xmax: 3 * PI, ymin: -1.5, ymax: 1.5, height: 300, xticks: 'pi', zoom: true, pan: true, xlabel: 'x', ylabel: 'f(x), S_N(x)' }));
    pSen.draw = function (q) {
      if (!S.f) return;
      q.vline(-PI, { color: 'tenue', width: 1, dash: [2, 4] }); q.vline(PI, { color: 'tenue', width: 1, dash: [2, 4] });
      if (S.arm) {
        const orden = []; for (let n = 1; n <= S.N; n++) if (Math.hypot(S.a[n], S.b[n]) > 1e-9) orden.push(n);
        orden.slice(0, 5).forEach(function (n, i) { q.fn(function (x) { return S.a[n] * Math.cos(n * x) + S.b[n] * Math.sin(n * x); }, { color: 3 + i, width: 1, alpha: 0.6 }); });
      }
      q.fn(function (x) { return S.f(envolver(x)); }, { color: 'texto', width: 1.4, dash: [5, 4], alpha: 0.75 });
      q.fn(function (x) { return suma(x, S.N); }, { color: 0, width: 2.2, samples: Math.max(800, Math.round(q.pw * 2)) });
    };
    const pEsp = registrar(new Viz.Plot2D('#fou-espectro', { xmin: -0.6, xmax: 20.6, ymin: 0, ymax: 1.4, height: 210, xlabel: 'n', ylabel: 'amplitud Aₙ' }));
    pEsp.draw = function (q) {
      if (!S.f) return;
      const Nv = Math.round(q.xmax), pre = esPre();
      const tr = S.log ? function (v) { return v > 0 ? Math.log10(v) : NaN; } : function (v) { return v; };
      const base = S.log ? q.ymin : 0;
      const xs = [], hs = [], xs2 = [], hs2 = [];
      for (let n = 0; n <= Math.min(NMAX, Nv); n++) {
        const A = n === 0 ? Math.abs(S.a[0]) / 2 : Math.hypot(S.a[n], S.b[n]), v = tr(A);
        if (!isFinite(v)) continue;
        (n <= S.N ? xs : xs2).push(n); (n <= S.N ? hs : hs2).push(v);
      }
      q.bars(xs, hs, 0.6, { color: 0, base: base });
      q.bars(xs2, hs2, 0.6, { color: 'tenue', base: base, alpha: 0.3 });
      if (pre) for (let n = 1; n <= Math.min(NMAX, Nv); n++) { const ab = pre[4](n), v = tr(Math.hypot(ab[0], ab[1])); if (isFinite(v)) q.point(n, v, { r: 3, color: 1, hueco: true }); }
    };
    const resEl = document.getElementById('fou-res');
    function vistaEspectro() {
      const Nv = Math.max(20, Math.min(NMAX, S.N + 5));
      const amps = []; for (let n = 0; n <= Nv; n++) amps.push(n === 0 ? Math.abs(S.a[0]) / 2 : Math.hypot(S.a[n], S.b[n]));
      const mx = Math.max.apply(null, amps) || 1;
      if (S.log) { const pos = amps.filter(function (v) { return v > 1e-12; }); const mn = pos.length ? Math.min.apply(null, pos) : mx / 1e3; pEsp.o.ylabel = 'log₁₀ Aₙ'; pEsp.setView(-0.6, Nv + 0.6, Math.log10(mn) - 0.3, Math.log10(mx) + 0.3); }
      else { pEsp.o.ylabel = 'amplitud Aₙ'; pEsp.setView(-0.6, Nv + 0.6, 0, mx * 1.15); }
    }
    function actualizar(nuevaF) {
      if (!S.f) return;
      if (nuevaF) {
        coeficientes();
        const r = S.fmax - S.fmin || 1;
        pSen.setView(-3 * PI, 3 * PI, S.fmin - 0.3 * r, S.fmax + 0.3 * r);
      }
      vistaEspectro();
      pSen.redraw();
      // lecturas
      let mxS = -Infinity, mnS = Infinity;
      for (let i = 0; i <= 3000; i++) { const v = suma(-PI + 2 * PI * i / 3000, S.N); if (v > mxS) mxS = v; if (v < mnS) mnS = v; }
      const rango = S.fmax - S.fmin;
      const sobre = rango > 0 ? Math.max(mxS - S.fmax, S.fmin - mnS, 0) / rango : 0;
      let cap = S.a[0] * S.a[0] / 2; for (let n = 1; n <= S.N; n++) cap += S.a[n] * S.a[n] + S.b[n] * S.b[n];
      const resid = Math.max(0, S.E - cap);
      L.set('a0', fmt(S.a[0] / 2, 6));
      L.set('gibbs', fmt(100 * sobre, 3) + ' %');
      L.set('rms', fmt(Math.sqrt(resid / 2), 3));
      L.set('pars', S.E > 0 ? fmt(Math.min(100, 100 * cap / S.E), 6) + ' %' : '—');
      const pre = esPre();
      let h = '<table><thead><tr><th class="num">$n$</th><th class="num">$a_n$</th><th class="num">$b_n$</th><th class="num">$A_n=\\sqrt{a_n^2+b_n^2}$</th>' + (pre ? '<th class="num">$a_n$ exacto</th><th class="num">$b_n$ exacto</th>' : '') + '</tr></thead><tbody>';
      for (let n = 0; n <= 12; n++) {
        const ex = pre ? (n === 0 ? [pre[3], 0] : pre[4](n)) : null;
        h += '<tr><td class="num">' + n + '</td><td class="num">' + fmt(S.a[n], 7) + '</td><td class="num">' + fmt(S.b[n], 7) + '</td><td class="num">' + fmt(n ? Math.hypot(S.a[n], S.b[n]) : Math.abs(S.a[0]) / 2, 7) + '</td>' +
          (pre ? '<td class="num">' + fmt(limpio(ex[0], 1e3), 7) + '</td><td class="num">' + fmt(limpio(ex[1], 1e3), 7) + '</td>' : '') + '</tr>';
      }
      h += '</tbody></table>';
      h += '<p class="herr-nota">Convenio: $f(x)\\sim\\frac{a_0}{2}+\\sum_n(a_n\\cos nx+b_n\\sin nx)$; en la fila $n=0$, $A_0=|a_0|/2$ es el valor medio. ' + (pre ? 'Los valores exactos son los de la fórmula analítica de «' + pre[1].toLowerCase() + '».' : '') + (S.malos ? ' Atención: la función no es finita en ' + S.malos + ' nodos de integración (se han tomado como 0).' : '') + '</p>';
      html(resEl, h);
    }
    const ui = Viz.panel('#fou-panel');
    ui.select({ label: 'Onda', options: PRE.map(function (p) { return [p[0], p[1]]; }).concat([['custom', 'Personalizada (escríbela abajo)']]), value: 'cuadrada', onChange: function (v) {
      const p = PRE.find(function (x) { return x[0] === v; });
      if (p) { S.pre = p; S.f = cF.poner(p[2]); actualizar(true); }
      else { cF.input.focus(); }
    } });
    const cF = entradaExpr(ui, { label: '$f(x)=$ en $[-\\pi,\\pi]$', value: PRE[0][2], vars: ['x'], prefijo: 'f(x)=', onValido: function (f) { S.f = f; actualizar(true); } });
    S.f = cF.f();
    ui.slider({ label: 'Número de armónicos $N$', min: 1, max: NMAX, step: 1, value: S.N, onInput: function (v) { S.N = Math.round(v); actualizar(false); } });
    ui.checkbox({ label: 'Ver los primeros armónicos por separado', value: S.arm, onChange: function (v) { S.arm = v; pSen.redraw(); } });
    ui.checkbox({ label: 'Espectro en escala logarítmica', value: S.log, onChange: function (v) { S.log = v; vistaEspectro(); } });
    ui.buttons([{ label: 'Ampliar el salto', onClick: function () {
      let mej = 0, xj = 0; const n = 800, d = 1e-4;
      for (let i = 0; i <= n; i++) { const x = -PI + 2 * PI * i / n, s = Math.abs(S.f(envolver(x + d)) - S.f(envolver(x - d))); if (s > mej) { mej = s; xj = x; } }
      const r = S.fmax - S.fmin || 1;
      pSen.setView(xj - 0.8, xj + 0.8, S.fmin - 0.25 * r, S.fmax + 0.25 * r, false);
    } }, { label: 'Vista completa', onClick: function () { const r = S.fmax - S.fmin || 1; pSen.setView(-3 * PI, 3 * PI, S.fmin - 0.3 * r, S.fmax + 0.3 * r); } }]);
    const L = ui.readouts([['a0', 'Valor medio $a_0/2$'], ['gibbs', 'Sobrepaso de Gibbs (sobre el rango de $f$)'], ['rms', 'Error cuadrático medio'], ['pars', 'Energía recogida (Parseval)']]);
    pSen.legend([{ label: '$f(x)$ (extensión periódica)', color: 'texto', dash: true }, { label: 'suma parcial $S_N(x)$', color: 0 }]);
    pEsp.legend([{ label: 'calculado ($n\\le N$)', color: 0 }, { label: 'exacto (ondas predefinidas)', color: 1, punto: true }]);
    actualizar(true);
  });

  /* =====================================================================
     8. Constantes físicas y conversor de unidades
     ===================================================================== */
  Curso.alCargar(function () {
    /* Datos generados a partir de la tabla oficial del NIST «allascii_2018.txt» (CODATA 2018).
       n: nombre, s: símbolo (LaTeX), c: categoría, v: valor (SI), t: valor con incertidumbre concisa, u: unidad,
       r: incertidumbre típica relativa, x: 1 exacta, 2 exacta (decimales truncados), 0 medida */
    const K = [{"n":"Velocidad de la luz en el vacío","s":"c","c":"u","v":299792458,"t":"299 792 458","u":"m·s⁻¹","r":0,"x":1},{"n":"Constante de Planck","s":"h","c":"u","v":6.62607015e-34,"t":"6.626 070 15 ×10⁻³⁴","u":"J·s","r":0,"x":1},{"n":"Constante de Planck reducida","s":"\\hbar","c":"u","v":1.054571817e-34,"t":"1.054 571 817… ×10⁻³⁴","u":"J·s","r":0,"x":2},{"n":"Constante de gravitación universal","s":"G","c":"u","v":6.6743e-11,"t":"6.674 30(15) ×10⁻¹¹","u":"m³·kg⁻¹·s⁻²","r":0.000022,"x":0},{"n":"Permitividad eléctrica del vacío","s":"\\varepsilon_0","c":"u","v":8.8541878128e-12,"t":"8.854 187 8128(13) ×10⁻¹²","u":"F·m⁻¹","r":1.5e-10,"x":0},{"n":"Permeabilidad magnética del vacío","s":"\\mu_0","c":"u","v":0.00000125663706212,"t":"1.256 637 062 12(19) ×10⁻⁶","u":"N·A⁻²","r":1.5e-10,"x":0},{"n":"Impedancia característica del vacío","s":"Z_0","c":"u","v":376.730313668,"t":"376.730 313 668(57)","u":"Ω","r":1.5e-10,"x":0},{"n":"Longitud de Planck","s":"\\ell_P","c":"u","v":1.616255e-35,"t":"1.616 255(18) ×10⁻³⁵","u":"m","r":0.000011,"x":0},{"n":"Masa de Planck","s":"m_P","c":"u","v":2.176434e-8,"t":"2.176 434(24) ×10⁻⁸","u":"kg","r":0.000011,"x":0},{"n":"Tiempo de Planck","s":"t_P","c":"u","v":5.391247e-44,"t":"5.391 247(60) ×10⁻⁴⁴","u":"s","r":0.000011,"x":0},{"n":"Temperatura de Planck","s":"T_P","c":"u","v":1.416784e+32,"t":"1.416 784(16) ×10³²","u":"K","r":0.000011,"x":0},{"n":"Carga elemental","s":"e","c":"em","v":1.602176634e-19,"t":"1.602 176 634 ×10⁻¹⁹","u":"C","r":0,"x":1},{"n":"Cuanto de flujo magnético","s":"\\Phi_0","c":"em","v":2.067833848e-15,"t":"2.067 833 848… ×10⁻¹⁵","u":"Wb","r":0,"x":2},{"n":"Cuanto de conductancia","s":"G_0","c":"em","v":0.00007748091729,"t":"7.748 091 729… ×10⁻⁵","u":"S","r":0,"x":2},{"n":"Constante de Josephson","s":"K_J","c":"em","v":483597848400000,"t":"483 597.848 4… ×10⁹","u":"Hz·V⁻¹","r":0,"x":2},{"n":"Constante de von Klitzing","s":"R_K","c":"em","v":25812.80745,"t":"25 812.807 45…","u":"Ω","r":0,"x":2},{"n":"Magnetón de Bohr","s":"\\mu_B","c":"em","v":9.2740100783e-24,"t":"9.274 010 0783(28) ×10⁻²⁴","u":"J·T⁻¹","r":3e-10,"x":0},{"n":"Magnetón nuclear","s":"\\mu_N","c":"em","v":5.0507837461e-27,"t":"5.050 783 7461(15) ×10⁻²⁷","u":"J·T⁻¹","r":3e-10,"x":0},{"n":"Constante de estructura fina","s":"\\alpha","c":"at","v":0.0072973525693,"t":"7.297 352 5693(11) ×10⁻³","u":"","r":1.5e-10,"x":0},{"n":"Inversa de la constante de estructura fina","s":"\\alpha^{-1}","c":"at","v":137.035999084,"t":"137.035 999 084(21)","u":"","r":1.5e-10,"x":0},{"n":"Constante de Rydberg","s":"R_\\infty","c":"at","v":10973731.56816,"t":"10 973 731.568 160(21)","u":"m⁻¹","r":1.9e-12,"x":0},{"n":"Energía de Rydberg","s":"hcR_\\infty","c":"at","v":13.605693122994,"t":"13.605 693 122 994(26)","u":"eV","r":1.9e-12,"x":0},{"n":"Radio de Bohr","s":"a_0","c":"at","v":5.29177210903e-11,"t":"5.291 772 109 03(80) ×10⁻¹¹","u":"m","r":1.5e-10,"x":0},{"n":"Energía de Hartree","s":"E_h","c":"at","v":4.3597447222071e-18,"t":"4.359 744 722 2071(85) ×10⁻¹⁸","u":"J","r":1.9e-12,"x":0},{"n":"Energía de Hartree (en eV)","s":"E_h","c":"at","v":27.211386245988,"t":"27.211 386 245 988(53)","u":"eV","r":1.9e-12,"x":0},{"n":"Unidad atómica de tiempo","s":"\\hbar/E_h","c":"at","v":2.4188843265857e-17,"t":"2.418 884 326 5857(47) ×10⁻¹⁷","u":"s","r":1.9e-12,"x":0},{"n":"Masa del electrón","s":"m_e","c":"at","v":9.1093837015e-31,"t":"9.109 383 7015(28) ×10⁻³¹","u":"kg","r":3.1e-10,"x":0},{"n":"Energía en reposo del electrón","s":"m_ec^2","c":"at","v":0.51099895,"t":"0.510 998 950 00(15)","u":"MeV","r":2.9e-10,"x":0},{"n":"Cociente carga/masa del electrón","s":"-e/m_e","c":"at","v":-175882001076,"t":"-1.758 820 010 76(53) ×10¹¹","u":"C·kg⁻¹","r":3e-10,"x":0},{"n":"Radio clásico del electrón","s":"r_e","c":"at","v":2.8179403262e-15,"t":"2.817 940 3262(13) ×10⁻¹⁵","u":"m","r":4.6e-10,"x":0},{"n":"Longitud de onda Compton del electrón","s":"\\lambda_C","c":"at","v":2.42631023867e-12,"t":"2.426 310 238 67(73) ×10⁻¹²","u":"m","r":3e-10,"x":0},{"n":"Sección eficaz de Thomson","s":"\\sigma_e","c":"at","v":6.6524587321e-29,"t":"6.652 458 7321(60) ×10⁻²⁹","u":"m²","r":9e-10,"x":0},{"n":"Momento magnético del electrón","s":"\\mu_e","c":"at","v":-9.2847647043e-24,"t":"-9.284 764 7043(28) ×10⁻²⁴","u":"J·T⁻¹","r":3e-10,"x":0},{"n":"Factor g del electrón","s":"g_e","c":"at","v":-2.00231930436256,"t":"-2.002 319 304 362 56(35)","u":"","r":1.7e-13,"x":0},{"n":"Masa del muon","s":"m_\\mu","c":"at","v":1.883531627e-28,"t":"1.883 531 627(42) ×10⁻²⁸","u":"kg","r":2.2e-8,"x":0},{"n":"Masa del protón","s":"m_p","c":"at","v":1.67262192369e-27,"t":"1.672 621 923 69(51) ×10⁻²⁷","u":"kg","r":3e-10,"x":0},{"n":"Energía en reposo del protón","s":"m_pc^2","c":"at","v":938.27208816,"t":"938.272 088 16(29)","u":"MeV","r":3.1e-10,"x":0},{"n":"Cociente de masas protón/electrón","s":"m_p/m_e","c":"at","v":1836.15267343,"t":"1836.152 673 43(11)","u":"","r":6e-11,"x":0},{"n":"Momento magnético del protón","s":"\\mu_p","c":"at","v":1.41060679736e-26,"t":"1.410 606 797 36(60) ×10⁻²⁶","u":"J·T⁻¹","r":4.3e-10,"x":0},{"n":"Masa del neutrón","s":"m_n","c":"at","v":1.67492749804e-27,"t":"1.674 927 498 04(95) ×10⁻²⁷","u":"kg","r":5.7e-10,"x":0},{"n":"Energía en reposo del neutrón","s":"m_nc^2","c":"at","v":939.56542052,"t":"939.565 420 52(54)","u":"MeV","r":5.7e-10,"x":0},{"n":"Masa del deuterón","s":"m_d","c":"at","v":3.3435837724e-27,"t":"3.343 583 7724(10) ×10⁻²⁷","u":"kg","r":3e-10,"x":0},{"n":"Masa de la partícula alfa","s":"m_\\alpha","c":"at","v":6.6446573357e-27,"t":"6.644 657 3357(20) ×10⁻²⁷","u":"kg","r":3e-10,"x":0},{"n":"Constante de acoplamiento de Fermi","s":"G_F/(\\hbar c)^3","c":"at","v":0.000011663787,"t":"1.166 3787(6) ×10⁻⁵","u":"GeV⁻²","r":5.1e-7,"x":0},{"n":"Ángulo de mezcla débil","s":"\\sin^2\\theta_W","c":"at","v":0.2229,"t":"0.222 90(30)","u":"","r":0.0013,"x":0},{"n":"Constante de Avogadro","s":"N_A","c":"fq","v":6.02214076e+23,"t":"6.022 140 76 ×10²³","u":"mol⁻¹","r":0,"x":1},{"n":"Constante de Boltzmann","s":"k_B","c":"fq","v":1.380649e-23,"t":"1.380 649 ×10⁻²³","u":"J·K⁻¹","r":0,"x":1},{"n":"Constante de Boltzmann (en eV/K)","s":"k_B","c":"fq","v":0.00008617333262,"t":"8.617 333 262… ×10⁻⁵","u":"eV·K⁻¹","r":0,"x":2},{"n":"Constante de los gases","s":"R","c":"fq","v":8.314462618,"t":"8.314 462 618…","u":"J·mol⁻¹·K⁻¹","r":0,"x":2},{"n":"Constante de Faraday","s":"F","c":"fq","v":96485.33212,"t":"96 485.332 12…","u":"C·mol⁻¹","r":0,"x":2},{"n":"Constante de masa atómica","s":"m_u","c":"fq","v":1.6605390666e-27,"t":"1.660 539 066 60(50) ×10⁻²⁷","u":"kg","r":3e-10,"x":0},{"n":"Energía equivalente de la constante de masa atómica","s":"m_uc^2","c":"fq","v":931.49410242,"t":"931.494 102 42(28)","u":"MeV","r":3e-10,"x":0},{"n":"Constante de Stefan-Boltzmann","s":"\\sigma","c":"fq","v":5.670374419e-8,"t":"5.670 374 419… ×10⁻⁸","u":"W·m⁻²·K⁻⁴","r":0,"x":2},{"n":"Primera constante de radiación","s":"c_1","c":"fq","v":3.741771852e-16,"t":"3.741 771 852… ×10⁻¹⁶","u":"W·m²","r":0,"x":2},{"n":"Segunda constante de radiación","s":"c_2","c":"fq","v":0.01438776877,"t":"1.438 776 877… ×10⁻²","u":"m·K","r":0,"x":2},{"n":"Constante de Wien (longitud de onda)","s":"b","c":"fq","v":0.002897771955,"t":"2.897 771 955… ×10⁻³","u":"m·K","r":0,"x":2},{"n":"Constante de Wien (frecuencia)","s":"b'","c":"fq","v":58789257570,"t":"5.878 925 757… ×10¹⁰","u":"Hz·K⁻¹","r":0,"x":2},{"n":"Constante de Loschmidt (273.15 K, 101.325 kPa)","s":"n_0","c":"fq","v":2.686780111e+25,"t":"2.686 780 111… ×10²⁵","u":"m⁻³","r":0,"x":2},{"n":"Volumen molar del gas ideal (273.15 K, 101.325 kPa)","s":"V_m","c":"fq","v":0.02241396954,"t":"22.413 969 54… ×10⁻³","u":"m³·mol⁻¹","r":0,"x":2},{"n":"Frecuencia hiperfina del cesio 133","s":"\\Delta\\nu_{\\mathrm{Cs}}","c":"ad","v":9192631770,"t":"9 192 631 770","u":"Hz","r":0,"x":1},{"n":"Electronvoltio","s":"\\mathrm{eV}","c":"ad","v":1.602176634e-19,"t":"1.602 176 634 ×10⁻¹⁹","u":"J","r":0,"x":1},{"n":"Aceleración estándar de la gravedad","s":"g_n","c":"ad","v":9.80665,"t":"9.806 65","u":"m·s⁻²","r":0,"x":1},{"n":"Atmósfera estándar","s":"\\mathrm{atm}","c":"ad","v":101325,"t":"101 325","u":"Pa","r":0,"x":1}];
    const DEFINITORIAS = ['Velocidad de la luz en el vacío', 'Constante de Planck', 'Carga elemental', 'Constante de Boltzmann', 'Constante de Avogadro', 'Frecuencia hiperfina del cesio 133'];
    const CONVENIO = ['Aceleración estándar de la gravedad', 'Atmósfera estándar'];
    const CAT = { u: 'universales', em: 'electromagnéticas', at: 'atómicas y nucleares', fq: 'fisicoquímicas', ad: 'adoptadas y unidades' };
    const norm = function (s) { return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\\/g, ''); };
    const tabla = document.getElementById('const-tabla');
    let h = '<table><thead><tr><th>Magnitud</th><th>Símbolo</th><th>Valor</th><th>Unidad</th><th>Incert. rel. o exacta (SI 2019)</th></tr></thead><tbody>';
    K.forEach(function (k, i) {
      const ex = DEFINITORIAS.indexOf(k.n) >= 0 ? 'exacta (definitoria)' : CONVENIO.indexOf(k.n) >= 0 ? 'exacta (por convenio)' : 'exacta (derivada)';
      h += '<tr data-i="' + i + '" class="' + (k.x ? 'ex-si' : '') + '"><td>' + Curso.esc(k.n) + '</td><td>$' + k.s + '$</td><td class="val">' + supHTML(k.t.replace(/^-/, '−')) + '</td><td>' + (k.u || '—') + '</td><td class="ex">' + (k.x ? ex : fmtH(k.r, 2)) + '</td></tr>';
    });
    h += '</tbody></table>';
    html(tabla, h);
    const filas = tabla.querySelectorAll('tbody tr');
    const busca = document.getElementById('const-busca'), cat = document.getElementById('const-cat'), cuenta = document.getElementById('const-cuenta');
    function filtrar() {
      const terms = norm(busca.value).split(/\s+/).filter(Boolean), c = cat.value;
      let n = 0;
      filas.forEach(function (tr) {
        const k = K[+tr.getAttribute('data-i')];
        const hay = norm(k.n + ' ' + k.s + ' ' + k.u + ' ' + CAT[k.c]);
        const ok = (!c || k.c === c) && terms.every(function (t) { return hay.indexOf(t) >= 0; });
        tr.style.display = ok ? '' : 'none'; if (ok) n++;
      });
      busca.classList.toggle('invalido', n === 0 && terms.length > 0);
      cuenta.textContent = n + ' de ' + K.length + ' constantes' + (n === 0 ? ' — ninguna coincide con la búsqueda.' : '.');
    }
    busca.addEventListener('input', filtrar); cat.addEventListener('change', filtrar);
    filtrar();

    /* conversor */
    const C = Num.CONST, h_ = 6.62607015e-34, c_ = 299792458, e_ = 1.602176634e-19, kB = 1.380649e-23, NA = 6.02214076e23;
    const MAG = {
      energia: { nombre: 'Energía', base: 'J', u: [['J', 'julio (J)', 1], ['eV', 'electronvoltio (eV)', e_], ['keV', 'keV', 1e3 * e_], ['MeV', 'MeV', 1e6 * e_], ['cal', 'caloría termoquímica', 4.184], ['kcal', 'kilocaloría', 4184], ['kWh', 'kilovatio hora', 3.6e6], ['erg', 'ergio', 1e-7], ['Eh', 'hartree (Eₕ)', 4.3597447222071e-18], ['Ry', 'rydberg (hcR∞)', 2.1798723611035e-18], ['kJmol', 'kJ/mol (por partícula)', 1e3 / NA], ['kcalmol', 'kcal/mol (por partícula)', 4184 / NA], ['cm-1', 'cm⁻¹ (equivalente E/hc)', h_ * c_ * 100], ['K', 'K (equivalente E/k_B)', kB], ['Hz', 'Hz (equivalente E/h)', h_], ['THz', 'THz (equivalente E/h)', 1e12 * h_]] },
      longitud: { nombre: 'Longitud', base: 'm', u: [['m', 'metro (m)', 1], ['km', 'kilómetro', 1e3], ['cm', 'centímetro', 1e-2], ['mm', 'milímetro', 1e-3], ['um', 'micrómetro (µm)', 1e-6], ['nm', 'nanómetro', 1e-9], ['A', 'ángstrom (Å)', 1e-10], ['fm', 'femtómetro (fermi)', 1e-15], ['a0', 'radio de Bohr (a₀)', 5.29177210903e-11], ['in', 'pulgada', 0.0254], ['ft', 'pie', 0.3048], ['mi', 'milla terrestre', 1609.344], ['nmi', 'milla náutica', 1852], ['au', 'unidad astronómica (au)', 1.495978707e11], ['ly', 'año luz', 9460730472580800], ['pc', 'pársec', 648000 / Math.PI * 1.495978707e11]] },
      masa: { nombre: 'Masa', base: 'kg', u: [['kg', 'kilogramo (kg)', 1], ['g', 'gramo', 1e-3], ['mg', 'miligramo', 1e-6], ['t', 'tonelada', 1e3], ['u', 'unidad de masa atómica (u)', 1.66053906660e-27], ['me', 'masa del electrón', 9.1093837015e-31], ['mp', 'masa del protón', 1.67262192369e-27], ['eV', 'eV/c²', e_ / (c_ * c_)], ['MeV', 'MeV/c²', 1e6 * e_ / (c_ * c_)], ['GeV', 'GeV/c²', 1e9 * e_ / (c_ * c_)], ['lb', 'libra', 0.45359237], ['oz', 'onza', 0.028349523125], ['Mt', 'masa de la Tierra (aprox.)', C.Mtierra], ['Ms', 'masa del Sol (aprox.)', C.Msol]] },
      presion: { nombre: 'Presión', base: 'Pa', u: [['Pa', 'pascal (Pa)', 1], ['hPa', 'hectopascal', 100], ['kPa', 'kilopascal', 1e3], ['MPa', 'megapascal', 1e6], ['bar', 'bar', 1e5], ['mbar', 'milibar', 100], ['atm', 'atmósfera estándar', 101325], ['Torr', 'torr', 101325 / 760], ['mmHg', 'mmHg (convencional)', 133.322387415], ['psi', 'psi (lbf/in²)', 0.45359237 * 9.80665 / (0.0254 * 0.0254)], ['dyn', 'dyn/cm²', 0.1], ['kgf', 'kgf/cm²', 98066.5]] }
    };
    const S = { mag: 'energia', u: 'eV', v: 1 };
    const ui = Viz.panel('#conv-panel');
    ui.title('Conversor de unidades');
    ui.select({ label: 'Magnitud', options: Object.keys(MAG).map(function (k) { return [k, MAG[k].nombre]; }), value: S.mag, onChange: function (v) { S.mag = v; S.u = MAG[v].u[0][0]; opciones(); convertir(); } });
    const selU = ui.select({ label: 'Unidad de partida', options: MAG.energia.u.map(function (u) { return [u[0], u[1]]; }), value: S.u, onChange: function (v) { S.u = v; convertir(); } });
    entradaNum(ui, { label: 'Valor', value: '1', onValido: function (v) { S.v = v; convertir(); } });
    const out = ui.html('');
    function opciones() { selU.input.innerHTML = MAG[S.mag].u.map(function (u) { return '<option value="' + u[0] + '">' + u[1] + '</option>'; }).join(''); selU.input.value = S.u; }
    function convertir() {
      const m = MAG[S.mag], uo = m.u.find(function (u) { return u[0] === S.u; }) || m.u[0], si = S.v * uo[2];
      let h = '<div class="herr-conv">';
      m.u.forEach(function (u) { h += '<span class="u' + (u === uo ? ' orig' : '') + '">' + u[1] + '</span><span class="v' +(u === uo ? ' orig' : '') + '">' + fmtH(si / u[2], 7) + '</span>'; });
      h += '</div>';
      if (S.mag === 'energia' && si > 0) h += '<p class="herr-nota">Longitud de onda de un fotón con esa energía: $\\lambda=hc/E=$ ' + fmtH(h_ * c_ / si * 1e9, 6) + ' nm.</p>';
      if (S.mag === 'masa') h += '<p class="herr-nota">Energía en reposo $mc^2=$ ' + fmtH(si * c_ * c_, 6) + ' J $=$ ' + fmtH(si * c_ * c_ / e_ / 1e6, 6) + ' MeV.</p>';
      html(out, h);
    }
    opciones(); convertir();
  });

  /* =====================================================================
     9. Propagación de incertidumbres
     ===================================================================== */
  Curso.alCargar(function () {
    const EJ = [
      ['prod', 'Producto x · y', 'x*y', [['x', '10', '0.1'], ['y', '20', '0.4']]],
      ['pend', 'Péndulo: g = 4π²L/T²', '4 pi^2 L/T^2', [['L', '1.000', '0.005'], ['T', '2.007', '0.010']]],
      ['ec', 'Energía cinética m v²/2', 'm v^2/2', [['m', '2.50', '0.02'], ['v', '3.0', '0.1']]],
      ['pot', 'Potencia eléctrica V²/R', 'V^2/R', [['V', '12.0', '0.2'], ['R', '47', '2.35']]],
      ['snell', 'Índice de refracción (Snell)', 'sin(a)/sin(b)', [['a', '0.785', '0.017'], ['b', '0.490', '0.017']]],
      ['gas', 'Gas ideal P = nRT/V', 'n 8.314462618 T/V', [['n', '1.00', '0.01'], ['T', '300', '1'], ['V', '0.0250', '0.0005']]],
      ['inv', 'Inverso 1/x (muy no lineal)', '1/x', [['x', '1', '0.3']]],
      ['ln', 'Logaritmo ln(x)', 'ln(x)', [['x', '2', '0.5']]]
    ];
    const RESERV = Object.keys(FN).concat(['pi', 'e', 'sec', 'csc', 'cosec', 'cot', 'cotg', 'sech', 'csch', 'coth', 'fact', 'arcsen', 'asen', 'arctg', 'tgh', 'arcsinh', 'arccosh', 'arctanh']);
    const NF = 4;
    const S = { f: null, filas: [], N: 20000, dist: 'normal', semilla: 7, res: null };
    const p = registrar(new Viz.Plot2D('#inc-lienzo', { xmin: 0, xmax: 1, ymin: 0, ymax: 1, height: 330, xlabel: 'f', ylabel: 'densidad de probabilidad' }));
    p.draw = function (q) {
      const R = S.res; if (!R) return;
      q.bars(R.hist.centers, R.dens, R.hist.width, { color: 0, alpha: 0.45 });
      if (R.sl > 0) q.fn(function (x) { const z = (x - R.f0) / R.sl; return Math.exp(-z * z / 2) / (R.sl * Math.sqrt(2 * Math.PI)); }, { color: 1, width: 2.2 });
      q.vline(R.f0, { color: 1, width: 1.4 });
      q.vline(R.media, { color: 0, width: 1.6, dash: false });
      q.vline(R.p16, { color: 2, width: 1.2 }); q.vline(R.p84, { color: 2, width: 1.2 });
    };
    p.legend([{ label: 'Monte Carlo (histograma)', color: 0 }, { label: 'gaussiana lineal $f(\\bar x)\\pm\\sigma_f$', color: 1 }, { label: 'media de Monte Carlo', color: 0 }, { label: 'intervalo central del 68 %', color: 2, dash: true }]);
    const resEl = document.getElementById('inc-res');
    const ui = Viz.panel('#inc-panel');
    ui.select({ label: 'Ejemplo', options: EJ.map(function (e) { return [e[0], e[1]]; }), value: 'prod', onChange: function (v) { cargar(EJ.find(function (e) { return e[0] === v; })); } });
    let fTxt = EJ[0][2], fErr = '', prevF = null, vars = [], vals = [], sigs = [];
    const cf = ui.input({ label: '$f=$', value: fTxt, validate: function (t) { fTxt = t; return compilarF(); }, onChange: function () { calcular(); } });
    prevF = document.createElement('div'); prevF.className = 'herr-prev'; cf.el.appendChild(prevF);
    ui.title('Variables');
    const rej = ui.html('<div class="herr-var"><span>nombre</span><span>valor</span><span>σ</span></div>');
    for (let i = 0; i < NF; i++) {
      const fila = document.createElement('div'); fila.className = 'herr-var';
      const ins = ['nombre', 'valor', 'sigma'].map(function (k) { const inp = document.createElement('input'); inp.type = 'text'; inp.spellcheck = false; inp.autocomplete = 'off'; inp.setAttribute('aria-label', k + ' ' + (i + 1)); inp.addEventListener('input', function () { leerFilas(); cf.input.classList.toggle('invalido', !compilarF()); calcular(); }); fila.appendChild(inp); return inp; });
      rej.appendChild(fila); S.filas.push(ins);
    }
    ui.select({ label: 'Distribución de las variables', options: [['normal', 'Normal (gaussiana)'], ['uniforme', 'Uniforme (misma σ)']], value: 'normal', onChange: function (v) { S.dist = v; calcular(); } });
    ui.slider({ label: 'Muestras de Monte Carlo', min: 1000, max: 200000, log: true, value: S.N, fmt: function (v) { return String(Math.round(v)); }, onChange: function (v) { S.N = Math.round(v); calcular(); } });
    ui.buttons([{ label: 'Repetir Monte Carlo', primary: true, onClick: function () { S.semilla = (S.semilla * 7919 + 13) % 100003; calcular(); } }]);
    const L = ui.readouts([['lin', 'Lineal $f(\\bar x)\\pm\\sigma_f$'], ['rel', 'Incert. relativa'], ['mc', 'Monte Carlo (media ± desv.)'], ['med', 'Mediana'], ['i68', 'Intervalo 68 %'], ['i95', 'Intervalo 95 %']]);
    function leerFilas() {
      vars = []; vals = []; sigs = [];
      S.filas.forEach(function (ins) {
        const nom = ins[0].value.trim(), v = numero(ins[1].value), s = numero(ins[2].value);
        const vacio = !nom && !ins[1].value.trim() && !ins[2].value.trim();
        const nomOk = vacio || (/^[A-Za-z][A-Za-z0-9_]*$/.test(nom) && RESERV.indexOf(nom) < 0 && vars.indexOf(nom) < 0);
        ins[0].classList.toggle('invalido', !nomOk); ins[1].classList.toggle('invalido', !vacio && !isFinite(v)); ins[2].classList.toggle('invalido', !vacio && !(s >= 0));
        if (!vacio && nomOk && isFinite(v) && s >= 0) { vars.push(nom); vals.push(v); sigs.push(s); }
      });
    }
    function compilarF() {
      try { S.f = compilar(fTxt, vars); fErr = ''; } catch (e) { S.f = null; fErr = e.message; }
      if (prevF) { prevF.classList.toggle('herr-err', !!fErr); if (fErr) prevF.textContent = '✗ ' + fErr; else Curso.texEn(prevF, 'f=' + S.f.tex); }
      return !fErr;
    }
    function conIncert(v, s) {
      const menos = function (t) { return t.replace(/-/g, '−'); };
      if (!isFinite(v)) return '—';
      if (!(s > 0)) return menos(fmt(v, 6));
      const ex = Math.floor(Math.log10(Math.max(Math.abs(v), s)));
      const dec = function (sc) { return Math.max(0, Math.min(12, 1 - Math.floor(Math.log10(sc)))); };
      if (ex >= 5 || ex < -3 || Math.floor(Math.log10(s)) - 1 > 0) { const k = Math.pow(10, ex), d = dec(s / k); return menos('(' + (v / k).toFixed(d) + ' ± ' + (s / k).toFixed(d) + ')×10' + String(ex).split('').map(function (c) { return { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' }[c]; }).join('')); }
      const d = dec(s); return menos(v.toFixed(d) + ' ± ' + s.toFixed(d));
    }
    function calcular() {
      if (!S.f || !vars.length) { S.res = null; p.redraw(); html(resEl, '<p class="herr-nota">Define al menos una variable y una expresión válida.</p>'); return; }
      const f = S.f, n = vars.length, mu = vals.slice(), f0 = f.apply(null, mu);
      if (!isFinite(f0)) { S.res = null; p.redraw(); html(resEl, '<p class="herr-nota">$f$ no es finita en los valores medios.</p>'); return; }
      const der = [], contr = [];
      for (let i = 0; i < n; i++) {
        const h = sigs[i] > 0 ? sigs[i] * 1e-3 : 1e-6 * Math.max(1, Math.abs(mu[i]));
        const g = function (x) { const a = mu.slice(); a[i] = x; return f.apply(null, a); };
        der.push(Num.deriv(g, mu[i], h)); contr.push(der[i] * sigs[i]);
      }
      const var_ = contr.reduce(function (s, c) { return s + c * c; }, 0), sl = Math.sqrt(var_);
      // Monte Carlo
      const r = Num.rng(S.semilla), N = S.N, out = new Float64Array(N), a = new Array(n), k3 = Math.sqrt(3);
      let m = 0;
      for (let k = 0; k < N; k++) {
        for (let i = 0; i < n; i++) a[i] = mu[i] + sigs[i] * (S.dist === 'normal' ? r.gauss() : (2 * r() - 1) * k3);
        const v = f.apply(null, a);
        if (isFinite(v)) out[m++] = v;
      }
      const datos = Array.prototype.slice.call(out.subarray(0, m)).sort(function (x, y) { return x - y; });
      let media = 0; for (let k = 0; k < m; k++) media += datos[k]; media /= m;
      let v2 = 0; for (let k = 0; k < m; k++) v2 += (datos[k] - media) * (datos[k] - media); const sd = Math.sqrt(v2 / (m - 1));
      const R = { f0: f0, sl: sl, media: media, sd: sd, med: cuantil(datos, 0.5), p16: cuantil(datos, 0.15866), p84: cuantil(datos, 0.84134), p025: cuantil(datos, 0.025), p975: cuantil(datos, 0.975) };
      let lo = cuantil(datos, 0.002), hi = cuantil(datos, 0.998);
      if (sl > 0) { lo = Math.min(lo, f0 - 3.5 * sl); hi = Math.max(hi, f0 + 3.5 * sl); }
      if (!(hi > lo)) { lo = f0 - 1; hi = f0 + 1; }
      R.hist = Num.histogram(datos, lo, hi, 60);
      R.dens = R.hist.counts.map(function (c) { return c / (m * R.hist.width); });
      S.res = R;
      let ymax = Math.max.apply(null, R.dens); if (sl > 0) ymax = Math.max(ymax, 1 / (sl * Math.sqrt(2 * Math.PI)));
      p.setView(lo, hi, 0, ymax * 1.12);
      L.set('lin', conIncert(f0, sl)); L.set('rel', f0 !== 0 ? fmt(100 * sl / Math.abs(f0), 3) + ' %' : '—');
      L.set('mc', conIncert(media, sd)); L.set('med', fmt(R.med, 5)); L.set('i68', '[' + fmt(R.p16, 5) + ', ' + fmt(R.p84, 5) + ']'); L.set('i95', '[' + fmt(R.p025, 5) + ', ' + fmt(R.p975, 5) + ']');
      let h = '<table><thead><tr><th>Variable</th><th class="num">$\\bar x_i\\pm\\sigma_i$</th><th class="num">$\\partial f/\\partial x_i$</th><th class="num">$|\\partial f/\\partial x_i|\\,\\sigma_i$</th><th class="num">% de $\\sigma_f^2$</th></tr></thead><tbody>';
      for (let i = 0; i < n; i++) h += '<tr><td>$' + Quiz.Expr.toTex({ t: 'var', n: vars[i] }) + '$</td><td class="num">' + conIncert(mu[i], sigs[i]) + '</td><td class="num">' + fmt(der[i], 5) + '</td><td class="num">' + fmt(Math.abs(contr[i]), 4) + '</td><td class="num">' + (var_ > 0 ? fmt(100 * contr[i] * contr[i] / var_, 3) : '—') + '</td></tr>';
      h += '</tbody></table>';
      const sesgo = media - f0;
      h += '<p>Lineal: $f=' + texNum(f0, 6) + '$, $\\sigma_f=' + texNum(sl, 4) + '$. Monte Carlo (' + m + ' muestras válidas' + (m < N ? ', ' + (N - m) + ' descartadas por no ser finitas' : '') + '): media $' + texNum(media, 6) + '$, desviación $' + texNum(sd, 4) + '$.</p>';
      h += '<p class="herr-nota">Cociente $\\sigma_{\\mathrm{MC}}/\\sigma_{\\mathrm{lineal}}=' + (sl > 0 ? texNum(sd / sl, 4) : '\\text{—}') + '$; desplazamiento de la media $\\langle f\\rangle-f(\\bar x)=' + texNum(limpio(sesgo, Math.abs(f0) * 1e3), 3) + '$' + (sl > 0 && Math.abs(sesgo) > 0.1 * sl ? ' (¡no despreciable frente a $\\sigma_f$: la aproximación lineal no basta!)' : '') + (sl > 0 && sd > 2 * sl ? ' La desviación de Monte Carlo es mucho mayor que la lineal: la distribución tiene colas largas (a veces sin media ni varianza finitas, como $1/x$ cerca de $x=0$); fíate más de la mediana y de los intervalos.' : '') + '. Con $N$ muestras, la desviación de Monte Carlo tiene un error relativo de $\\approx1/\\sqrt{2N}=' + texNum(1 / Math.sqrt(2 * m), 2) + '$.</p>';
      html(resEl, h);
      p.redraw();
    }
    function cargar(e) {
      S.filas.forEach(function (ins, i) { const d = e[3][i] || ['', '', '']; ins[0].value = d[0]; ins[1].value = d[1]; ins[2].value = d[2]; });
      leerFilas();
      cf.input.value = e[2]; fTxt = e[2];
      cf.input.classList.toggle('invalido', !compilarF());
      calcular();
    }
    cargar(EJ[0]);
  });
})();

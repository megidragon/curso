/* ==========================================================================
   quiz.js — Motor de evaluación del curso + analizador seguro de expresiones.
   API pública: window.Quiz
     Quiz.registrar(id, preguntas)              registra el banco de un submódulo (lo llaman assets/quiz/*.js)
     Quiz.montar(contenedor, preguntas, op)     dibuja un cuestionario interactivo
     Quiz.comprobarRespuesta(pregunta, texto)   → {ok, nota}
     Quiz.Expr.parse / evaluate / toTex / equivalentes / numero
   Montaje automático: <div class="quiz" data-quiz="1.1.1"></div> usa el banco registrado con ese id.
   Esquema de pregunta (claves en español):
     tipo: 'opcion' | 'multiple' | 'vf' | 'numerica' | 'expresion'
     enunciado (HTML con $LaTeX$), opciones [..], correcta (índice | true/false), correctas [índices],
     respuesta (número | expresión), tolerancia (relativa, por defecto 0.01), tolAbs, unidad,
     variables ['x'], dominio {x:[a,b]}, explicacion (HTML), pista (HTML), dificultad 1–3,
     mezclar (false para no barajar opciones),
     generar(rng) → {enunciado, respuesta, explicacion, opciones, correcta, ...} (parámetros aleatorios)
   ========================================================================== */
(function () {
  'use strict';

  /* ======================= Analizador de expresiones ======================= */
  const FUNCS = {
    sin: Math.sin, sen: Math.sin, cos: Math.cos, tan: Math.tan, tg: Math.tan,
    sec: function (x) { return 1 / Math.cos(x); }, csc: function (x) { return 1 / Math.sin(x); }, cosec: function (x) { return 1 / Math.sin(x); },
    cot: function (x) { return 1 / Math.tan(x); }, cotg: function (x) { return 1 / Math.tan(x); },
    asin: Math.asin, arcsin: Math.asin, arcsen: Math.asin, asen: Math.asin,
    acos: Math.acos, arccos: Math.acos, atan: Math.atan, arctan: Math.atan, arctg: Math.atan,
    sinh: Math.sinh, senh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh, tgh: Math.tanh,
    asinh: Math.asinh, arcsinh: Math.asinh, acosh: Math.acosh, arccosh: Math.acosh, atanh: Math.atanh, arctanh: Math.atanh,
    sech: function (x) { return 1 / Math.cosh(x); }, csch: function (x) { return 1 / Math.sinh(x); }, coth: function (x) { return 1 / Math.tanh(x); },
    exp: Math.exp, ln: Math.log, log: Math.log10, log10: Math.log10, log2: Math.log2,
    sqrt: Math.sqrt, raiz: Math.sqrt, cbrt: Math.cbrt, abs: Math.abs, sign: Math.sign, sgn: Math.sign,
    floor: Math.floor, ceil: Math.ceil, round: Math.round,
    atan2: Math.atan2, hypot: Math.hypot, max: Math.max, min: Math.min,
    fact: function (x) { return factorial(x); }
  };
  const MULTI = { atan2: 1, hypot: 1, max: 1, min: 1 };
  const CONSTS = { pi: Math.PI, 'π': Math.PI, e: Math.E };
  const GRIEGAS = ['alpha', 'beta', 'gamma', 'delta', 'epsilon', 'varepsilon', 'zeta', 'eta', 'theta', 'vartheta', 'iota', 'kappa', 'lambda', 'mu', 'nu', 'xi', 'rho', 'sigma', 'tau', 'upsilon', 'phi', 'varphi', 'chi', 'psi', 'omega', 'Gamma', 'Delta', 'Theta', 'Lambda', 'Xi', 'Pi', 'Sigma', 'Phi', 'Psi', 'Omega'];
  const UNI_GRIEGAS = { 'α': 'alpha', 'β': 'beta', 'γ': 'gamma', 'δ': 'delta', 'ε': 'epsilon', 'ζ': 'zeta', 'η': 'eta', 'θ': 'theta', 'κ': 'kappa', 'λ': 'lambda', 'μ': 'mu', 'ν': 'nu', 'ξ': 'xi', 'ρ': 'rho', 'σ': 'sigma', 'τ': 'tau', 'φ': 'phi', 'ϕ': 'phi', 'χ': 'chi', 'ψ': 'psi', 'ω': 'omega', 'Ω': 'Omega', 'Δ': 'Delta' };
  function factorial(x) {
    if (x < 0 || x !== Math.floor(x)) return window.Num ? window.Num.gamma(x + 1) : NaN;
    let r = 1; for (let i = 2; i <= x; i++) r *= i; return r;
  }

  function normalizarEntrada(s) {
    s = String(s);
    s = s.replace(/[−–—]/g, '-').replace(/[×·⋅∙]/g, '*').replace(/÷/g, '/').replace(/√/g, 'sqrt').replace(/²/g, '^2').replace(/³/g, '^3');
    s = s.replace(/\*\*/g, '^');
    s = s.replace(/[αβγδεζηθκλμνξρστφϕχψωΩΔ]/g, function (c) { return ' ' + UNI_GRIEGAS[c] + ' '; });
    return s;
  }

  function tokenizar(src, vars) {
    const s = normalizarEntrada(src), toks = [], pila = [];
    const conocido = function (w) { return FUNCS[w] || CONSTS[w] !== undefined || vars.indexOf(w) >= 0 || GRIEGAS.indexOf(w) >= 0; };
    let i = 0;
    while (i < s.length) {
      const ch = s[i];
      if (/\s/.test(ch)) { i++; continue; }
      if (/[0-9.]/.test(ch) || (ch === ',' && /[0-9]/.test(s[i + 1] || '') && /[0-9]/.test(s[i - 1] || '') && !(pila.length && MULTI[pila[pila.length - 1]]))) {
        let j = i, num = '';
        while (j < s.length) {
          const c = s[j];
          if (/[0-9.]/.test(c)) { num += c; j++; }
          else if (c === ',' && /[0-9]/.test(s[j + 1] || '') && !(pila.length && MULTI[pila[pila.length - 1]])) { num += '.'; j++; }
          else if ((c === 'e' || c === 'E') && /[0-9+-]/.test(s[j + 1] || '') && /^[0-9.]+$/.test(num) && (/[0-9]/.test(s[j + 1]) || /[0-9]/.test(s[j + 2] || ''))) {
            num += 'e'; j++; if (s[j] === '+' || s[j] === '-') { num += s[j]; j++; }
          }
          else break;
        }
        if ((num.match(/\./g) || []).length > 1) throw new Error('Número mal escrito: ' + num);
        toks.push({ t: 'num', v: parseFloat(num), s: num });
        i = j; continue;
      }
      if (/[A-Za-z_]/.test(ch)) {
        let j = i; while (j < s.length && /[A-Za-z0-9_]/.test(s[j])) j++;
        const w = s.slice(i, j); i = j;
        let k = i; while (k < s.length && /\s/.test(s[k])) k++;
        const sigueParen = s[k] === '(';
        if (conocido(w)) { toks.push({ t: FUNCS[w] ? 'fn' : 'id', v: w }); if (FUNCS[w] && sigueParen) { /* contexto en '(' */ } continue; }
        // dividir en identificadores conocidos (p. ej. "xy", "2pix", "omegat")
        const partes = []; let r = w;
        while (r.length) {
          let hallado = null;
          for (let L = r.length; L >= 1; L--) { const pre = r.slice(0, L); if (conocido(pre)) { hallado = pre; break; } }
          if (!hallado) {
            const m = r.match(/^[0-9]+/);
            if (m) { partes.push({ t: 'num', v: parseFloat(m[0]), s: m[0] }); r = r.slice(m[0].length); continue; }
            throw new Error('Símbolo desconocido: «' + w + '»' + (vars.length ? ' (variables permitidas: ' + vars.join(', ') + ')' : ''));
          }
          partes.push({ t: FUNCS[hallado] ? 'fn' : 'id', v: hallado }); r = r.slice(hallado.length);
        }
        Array.prototype.push.apply(toks, partes);
        continue;
      }
      if ('+-*/^()|!;,'.indexOf(ch) >= 0 || ch === '[' || ch === ']') {
        let c = ch === '[' ? '(' : ch === ']' ? ')' : ch;
        if (c === ';') c = ',';
        if (c === '(') { const prev = toks[toks.length - 1]; pila.push(prev && prev.t === 'fn' ? prev.v : null); }
        if (c === ')') pila.pop();
        toks.push({ t: 'op', v: c }); i++; continue;
      }
      if (ch === 'π') { toks.push({ t: 'id', v: 'pi' }); i++; continue; }
      throw new Error('Carácter no válido: «' + ch + '»');
    }
    return toks;
  }

  function parse(src, vars) {
    vars = vars || [];
    const toks = tokenizar(src, vars);
    let p = 0;
    const ver = function () { return toks[p]; };
    const es = function (v) { const t = toks[p]; return t && t.t === 'op' && t.v === v; };
    const tomar = function (v) { if (!es(v)) throw new Error('Se esperaba «' + v + '»'); p++; };
    if (!toks.length) throw new Error('Expresión vacía');
    function suma() {
      let a = producto();
      while (es('+') || es('-')) { const op = toks[p++].v; a = { t: 'op', op: op, a: a, b: producto() }; }
      return a;
    }
    function empiezaPrimario() {
      const t = ver(); if (!t) return false;
      if (t.t === 'num' || t.t === 'id' || t.t === 'fn') return true;
      return t.t === 'op' && (t.v === '(' || t.v === '|');
    }
    function producto() {
      let a = unario();
      for (;;) {
        if (es('*') || es('/')) { const op = toks[p++].v; a = { t: 'op', op: op, a: a, b: unario() }; }
        else if (empiezaPrimario() && !(es('|') && dentroAbs > 0)) { a = { t: 'op', op: '*', a: a, b: potencia(), impl: true }; }
        else break;
      }
      return a;
    }
    function unario() {
      if (es('-')) { p++; return { t: 'neg', a: unario() }; }
      if (es('+')) { p++; return unario(); }
      return potencia();
    }
    function potencia() {
      const b = postfijo();
      if (es('^')) { p++; return { t: 'pow', a: b, b: unario() }; }
      return b;
    }
    function postfijo() {
      let a = primario();
      while (es('!')) { p++; a = { t: 'call', f: 'fact', args: [a] }; }
      return a;
    }
    let dentroAbs = 0;
    function primario() {
      const t = ver();
      if (!t) throw new Error('Expresión incompleta');
      if (t.t === 'num') { p++; return { t: 'num', v: t.v }; }
      if (t.t === 'id') { p++; return CONSTS[t.v] !== undefined && vars.indexOf(t.v) < 0 ? { t: 'const', n: t.v } : { t: 'var', n: t.v }; }
      if (t.t === 'fn') {
        p++;
        if (es('(')) {
          p++; const args = [suma()];
          while (es(',')) { p++; args.push(suma()); }
          tomar(')');
          // potencia de función: sin(x)^2
          return { t: 'call', f: t.v, args: args };
        }
        if (es('^')) { // sin^2 x
          p++; const ex = unario(); const arg = potencia();
          return { t: 'pow', a: { t: 'call', f: t.v, args: [arg] }, b: ex };
        }
        return { t: 'call', f: t.v, args: [potencia()] };
      }
      if (t.t === 'op' && t.v === '(') { p++; const e = suma(); tomar(')'); return { t: 'par', a: e }; }
      if (t.t === 'op' && t.v === '|') { p++; dentroAbs++; const e = suma(); dentroAbs--; tomar('|'); return { t: 'call', f: 'abs', args: [e] }; }
      throw new Error('Símbolo inesperado: «' + t.v + '»');
    }
    const r = suma();
    if (p < toks.length) throw new Error('Sobra «' + toks[p].v + '» al final');
    return r;
  }

  function evaluar(n, scope) {
    switch (n.t) {
      case 'num': return n.v;
      case 'const': return CONSTS[n.n];
      case 'var': {
        if (scope && scope[n.n] !== undefined) return scope[n.n];
        if (CONSTS[n.n] !== undefined) return CONSTS[n.n];
        throw new Error('Variable sin valor: ' + n.n);
      }
      case 'par': return evaluar(n.a, scope);
      case 'neg': return -evaluar(n.a, scope);
      case 'pow': {
        const b = evaluar(n.a, scope), e = evaluar(n.b, scope);
        if (b < 0 && e !== Math.round(e)) { // raíz impar de negativo: (-8)^(1/3)
          const inv = 1 / e;
          if (Math.abs(inv - Math.round(inv)) < 1e-9 && Math.round(inv) % 2 !== 0) return -Math.pow(-b, e);
        }
        return Math.pow(b, e);
      }
      case 'op': {
        const a = evaluar(n.a, scope), b = evaluar(n.b, scope);
        return n.op === '+' ? a + b : n.op === '-' ? a - b : n.op === '*' ? a * b : a / b;
      }
      case 'call': {
        const f = FUNCS[n.f]; if (!f) throw new Error('Función desconocida: ' + n.f);
        return f.apply(null, n.args.map(function (x) { return evaluar(x, scope); }));
      }
    }
    throw new Error('Nodo desconocido');
  }

  const TEX_F = { sin: '\\sin', sen: '\\operatorname{sen}', cos: '\\cos', tan: '\\tan', tg: '\\operatorname{tg}', sec: '\\sec', csc: '\\csc', cosec: '\\csc', cot: '\\cot', cotg: '\\cot', asin: '\\arcsin', arcsin: '\\arcsin', arcsen: '\\operatorname{arcsen}', asen: '\\operatorname{arcsen}', acos: '\\arccos', arccos: '\\arccos', atan: '\\arctan', arctan: '\\arctan', arctg: '\\arctan', sinh: '\\sinh', senh: '\\operatorname{senh}', cosh: '\\cosh', tanh: '\\tanh', tgh: '\\tanh', coth: '\\coth', exp: '\\exp', ln: '\\ln', log: '\\log', log10: '\\log_{10}', log2: '\\log_2', max: '\\max', min: '\\min', sign: '\\operatorname{sgn}', sgn: '\\operatorname{sgn}' };
  function aTex(n) {
    switch (n.t) {
      case 'num': return String(n.v);
      case 'const': return n.n === 'pi' || n.n === 'π' ? '\\pi' : '\\mathrm{e}';
      case 'var': return GRIEGAS.indexOf(n.n) >= 0 ? '\\' + n.n : (n.n.length > 1 && n.n.indexOf('_') < 0 ? '\\mathit{' + n.n + '}' : n.n.replace(/_(\w+)/, '_{$1}'));
      case 'par': return '\\left(' + aTex(n.a) + '\\right)';
      case 'neg': return '-' + envolver(n.a, 2);
      case 'pow': return envolver(n.a, 4) + '^{' + aTex(n.b) + '}';
      case 'op':
        if (n.op === '/') return '\\frac{' + aTex(quitarPar(n.a)) + '}{' + aTex(quitarPar(n.b)) + '}';
        if (n.op === '*') return envolver(n.a, 2) + (n.impl && !(n.b.t === 'num') ? '\\,' : ' \\cdot ') + envolver(n.b, 2);
        return aTex(n.a) + ' ' + n.op + ' ' + envolver(n.b, n.op === '-' ? 2 : 1);
      case 'call':
        if (n.f === 'sqrt' || n.f === 'raiz') return '\\sqrt{' + aTex(n.args[0]) + '}';
        if (n.f === 'cbrt') return '\\sqrt[3]{' + aTex(n.args[0]) + '}';
        if (n.f === 'abs') return '\\left|' + aTex(n.args[0]) + '\\right|';
        if (n.f === 'fact') return envolver(n.args[0], 4) + '!';
        if (n.f === 'exp') return '\\mathrm{e}^{' + aTex(n.args[0]) + '}';
        return (TEX_F[n.f] || '\\operatorname{' + n.f + '}') + '\\left(' + n.args.map(aTex).join(', ') + '\\right)';
    }
    return '?';
  }
  function prec(n) { if (n.t === 'op') return n.op === '+' || n.op === '-' ? 1 : 2; if (n.t === 'neg') return 2; if (n.t === 'pow') return 3; return 5; }
  function envolver(n, minPrec) { const s = aTex(n); return prec(n) < minPrec && n.t !== 'par' ? '\\left(' + s + '\\right)' : s; }
  function quitarPar(n) { return n.t === 'par' ? n.a : n; }
  function variablesDe(n, acc) {
    acc = acc || {};
    if (!n) return acc;
    if (n.t === 'var') acc[n.n] = true;
    ['a', 'b'].forEach(function (k) { if (n[k]) variablesDe(n[k], acc); });
    if (n.args) n.args.forEach(function (x) { variablesDe(x, acc); });
    return acc;
  }

  /** Evalúa un texto numérico (admite expresiones sin variables: "sqrt(2)/2", "3,5e-3", "2π"). */
  function numero(texto) {
    const t = String(texto).trim();
    if (!t) return NaN;
    const ast = parse(t.replace(/\s*×\s*10\^/g, 'e').replace(/(\d)\s*[x*]\s*10\^\(?(-?\d+)\)?$/, '$1e$2'), []);
    const v = evaluar(ast, {});
    return v;
  }

  /** ¿Son equivalentes dos expresiones? Compara en puntos aleatorios del dominio. */
  function equivalentes(usuario, referencia, vars, dominio, tol) {
    vars = vars || ['x']; tol = tol || 1e-6;
    const A = parse(usuario, vars), B = parse(referencia, vars);
    const usadas = Object.keys(variablesDe(A));
    const ajenas = usadas.filter(function (v) { return vars.indexOf(v) < 0 && CONSTS[v] === undefined; });
    if (ajenas.length) return { ok: false, nota: 'Usa solo las variables: ' + vars.join(', ') + ' (aparece «' + ajenas[0] + '»).' };
    const rng = window.Num ? window.Num.rng(12345) : Math.random;
    let validos = 0, intentos = 0;
    while (validos < 8 && intentos < 80) {
      intentos++;
      const sc = {};
      vars.forEach(function (v, i) {
        const d = dominio ? (Array.isArray(dominio) ? (dominio[i] || dominio[0]) : (dominio[v] || [-2, 2])) : [-2, 2];
        sc[v] = d[0] + (d[1] - d[0]) * rng();
      });
      let a, b;
      try { a = evaluar(A, sc); b = evaluar(B, sc); } catch (e) { return { ok: false, nota: e.message }; }
      if (!isFinite(b)) continue;
      if (!isFinite(a)) return { ok: false };
      const esc = Math.max(1, Math.abs(b));
      if (Math.abs(a - b) > tol * esc) return { ok: false };
      validos++;
    }
    return { ok: validos >= 3 };
  }

  const Expr = {
    parse: function (s, vars) { return parse(s, vars || ['x', 'y', 'z', 't']); },
    evaluate: evaluar,
    toTex: aTex,
    equivalentes: equivalentes,
    numero: numero,
    variables: function (n) { return Object.keys(variablesDe(n)); },
    /** Compila una expresión a función JS: Quiz.Expr.compilar('sin(x)*y', ['x','y']) → f(x, y) */
    compilar: function (s, vars) {
      vars = vars || ['x'];
      const ast = parse(s, vars);
      return function () { const sc = {}; for (let i = 0; i < vars.length; i++) sc[vars[i]] = arguments[i]; try { return evaluar(ast, sc); } catch (e) { return NaN; } };
    }
  };

  /* ======================= Corrección ======================= */
  function comprobarRespuesta(q, texto) {
    const tipo = q.tipo;
    texto = texto === undefined || texto === null ? '' : String(texto);
    if (!texto.trim()) return { ok: false, nota: 'Escribe una respuesta.' };
    try {
      if (tipo === 'numerica') {
        const v = numero(texto);
        if (!isFinite(v)) return { ok: false, nota: 'No reconozco un número en «' + texto + '».' };
        const ref = typeof q.respuesta === 'string' ? numero(q.respuesta) : q.respuesta;
        const tol = q.tolerancia === undefined ? 0.01 : q.tolerancia;
        const lim = Math.max(q.tolAbs || 0, tol * Math.abs(ref));
        const ok = Math.abs(v - ref) <= lim || (ref === 0 && Math.abs(v) <= (q.tolAbs || 1e-9));
        let nota = '';
        if (!ok && ref !== 0 && Math.abs(v / ref - 1) < 0.1) nota = 'Estás cerca, pero fuera de la tolerancia (±' + (100 * tol).toFixed(tol < 0.01 ? 1 : 0) + ' %). Revisa el redondeo o los decimales.';
        else if (!ok && ref !== 0 && [10, 100, 1000, 0.1, 0.01, 0.001].some(function (k) { return Math.abs(v / (ref * k) - 1) < tol; })) nota = 'El valor es correcto salvo un factor de potencia de 10: revisa las unidades.';
        else if (!ok && Math.abs(v + ref) <= lim) nota = 'Revisa el signo.';
        return { ok: ok, nota: nota, valor: v };
      }
      if (tipo === 'expresion') {
        return equivalentes(texto, String(q.respuesta), q.variables || ['x'], q.dominio, q.tolerancia || 1e-6);
      }
      if (tipo === 'texto') {
        const n = function (s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim(); };
        const lista = (q.aceptar || [q.respuesta]).map(n);
        return { ok: lista.indexOf(n(texto)) >= 0 };
      }
    } catch (e) {
      return { ok: false, nota: 'No pude interpretar la respuesta: ' + e.message };
    }
    return { ok: false };
  }

  /* ======================= Bancos y montaje ======================= */
  const bancos = {};
  function registrar(id, preguntas, op) {
    bancos[id] = { preguntas: preguntas, op: op || {} };
    // montaje automático si la página ya está lista
    if (document.readyState !== 'loading') montarAuto();
  }

  function esc(s) { return window.Curso ? window.Curso.esc(s) : String(s); }
  const LETRAS = 'abcdefghij';

  /** Instancia preguntas: aplica generar(), baraja opciones. */
  function instanciar(qs, rng, mezclarPreguntas) {
    let lista = qs.map(function (q0) {
      let q = Object.assign({}, q0);
      if (typeof q0.generar === 'function') {
        try { Object.assign(q, q0.generar(rng)); } catch (e) { (window.__cursoErrores || []).push('Quiz.generar: ' + e.message); }
      }
      if ((q.tipo === 'opcion' || q.tipo === 'multiple') && q.opciones && q.mezclar !== false) {
        const idx = q.opciones.map(function (_, i) { return i; });
        const perm = rng.shuffle ? rng.shuffle(idx) : idx;
        q._perm = perm;
        q._opciones = perm.map(function (i) { return q.opciones[i]; });
        if (q.tipo === 'opcion') q._correcta = perm.indexOf(q.correcta);
        else q._correctas = (q.correctas || []).map(function (c) { return perm.indexOf(c); });
      } else if (q.opciones) {
        q._opciones = q.opciones.slice();
        q._correcta = q.correcta; q._correctas = (q.correctas || []).slice();
      }
      return q;
    });
    if (mezclarPreguntas && rng.shuffle) lista = rng.shuffle(lista);
    return lista;
  }

  /**
   * Monta un cuestionario.
   * op: {id (submódulo para guardar progreso), claveExamen, titulo, retroInmediata (true), mezclarPreguntas (false), semilla, alTerminar(frac)}
   */
  function montar(contenedor, preguntas, op) {
    op = op || {};
    const host = typeof contenedor === 'string' ? document.querySelector(contenedor) : contenedor;
    if (!host) return;
    const inmediata = op.retroInmediata !== false;
    let estado;
    function nuevoIntento() {
      const rng = window.Num ? window.Num.rng(op.semilla !== undefined ? op.semilla : undefined) : null;
      const rr = rng || { shuffle: function (a) { return a.slice(); } };
      estado = { qs: instanciar(preguntas, rr, op.mezclarPreguntas), resp: {}, puntos: {}, entregado: false, inicio: Date.now() };
      pintar();
    }
    function textoGuardado() {
      const S = window.Curso && window.Curso.servidor;
      if (!S || !S.activo) return 'Tus resultados se guardan en este navegador.';
      if (!S.comprobado) return '';
      if (S.usuario) return 'Tus intentos y resultados se guardan en tu cuenta (' + esc(S.usuario.usuario) + ').';
      return '<a href="' + window.Curso.url('cuenta.html') + '?volver=' + encodeURIComponent(location.pathname + location.search) + '">Inicia sesión</a> para guardar tus intentos en la base de datos.';
    }
    if (window.Curso) window.Curso.on('sesion', function () { const g = host.querySelector('.q-guardado'); if (g) g.innerHTML = textoGuardado(); });
    function cabecera() {
      let mejor = '';
      if (window.Curso) {
        if (op.id) { const s = window.Curso.progreso.get(op.id); if (s.quiz) mejor = 'Mejor resultado: <strong>' + Math.round(100 * s.quiz.mejor) + ' %</strong> · intentos: ' + s.quiz.intentos; }
        if (op.claveExamen) { const ex = window.Curso.progreso.todo().examenes[op.claveExamen]; if (ex) mejor = 'Mejor resultado: <strong>' + Math.round(100 * ex.mejor) + ' %</strong> · intentos: ' + ex.intentos; }
      }
      return '<div class="quiz-cabecera"><div class="q-info"><strong>' + (op.titulo || 'Evaluación') + '</strong> · ' + estado.qs.length + ' preguntas · ' +
        (inmediata ? 'corrección inmediata con explicación' : 'responde todo y pulsa «Entregar»') + ' · aprobado: 70 %<br><span class="q-guardado" style="color:var(--text-3);font-size:.85rem">' + textoGuardado() + '</span></div><div class="q-mejor">' + mejor + '</div></div>';
    }
    function pintar() {
      host.innerHTML = cabecera();
      estado.qs.forEach(function (q, i) { host.appendChild(tarjeta(q, i)); });
      const pie = document.createElement('div'); pie.className = 'quiz-pie';
      host.appendChild(pie);
      actualizarPie();
      if (window.Curso) window.Curso.renderMath(host);
    }
    function etiquetaTipo(q) {
      return { opcion: 'Opción única', multiple: 'Selección múltiple (marca todas las correctas)', vf: 'Verdadero o falso', numerica: 'Respuesta numérica', expresion: 'Expresión simbólica' }[q.tipo] || '';
    }
    function tarjeta(q, i) {
      const c = document.createElement('div'); c.className = 'pregunta'; c.setAttribute('data-i', i);
      let html = '<div class="p-num">Pregunta ' + (i + 1) + ' <span class="p-tipo">· ' + etiquetaTipo(q) + (q.dificultad ? ' · ' + '●'.repeat(q.dificultad) + '○'.repeat(3 - q.dificultad) : '') + '</span></div>' +
        '<div class="p-enunciado">' + (q.enunciado || '') + '</div>';
      const nombre = 'q' + Math.random().toString(36).slice(2, 8);
      if (q.tipo === 'opcion' || q.tipo === 'multiple') {
        html += '<div class="opciones">' + q._opciones.map(function (o, k) {
          return '<label class="opcion"><input type="' + (q.tipo === 'opcion' ? 'radio' : 'checkbox') + '" name="' + nombre + '" value="' + k + '"><span class="o-letra">' + LETRAS[k] + ')</span><span class="o-texto">' + o + '</span></label>';
        }).join('') + '</div>';
      } else if (q.tipo === 'vf') {
        html += '<div class="opciones"><label class="opcion"><input type="radio" name="' + nombre + '" value="v"><span class="o-texto">Verdadero</span></label>' +
          '<label class="opcion"><input type="radio" name="' + nombre + '" value="f"><span class="o-texto">Falso</span></label></div>';
      } else {
        html += '<div class="p-entrada"><input type="text" autocomplete="off" spellcheck="false" placeholder="' + (q.tipo === 'expresion' ? 'p. ej. 2*x*cos(x^2)' : 'número (admite 3.2e-5, 2/3, sqrt(2)…)') + '">' +
          (q.unidad ? '<span class="unidad">' + q.unidad + '</span>' : '') + '</div>' +
          (q.tipo === 'expresion' ? '<div class="vista-previa"></div>' : '');
      }
      html += '<div class="p-acciones">' + (inmediata ? '<button type="button" class="btn btn-primario btn-peq b-comprobar">Comprobar</button>' : '') +
        (q.pista ? '<button type="button" class="btn btn-sutil btn-peq b-pista">Pista</button>' : '') + '</div><div class="p-pista"></div><div class="p-retro"></div>';
      c.innerHTML = html;
      c.querySelectorAll('.opcion input').forEach(function (inp) {
        inp.addEventListener('change', function () {
          c.querySelectorAll('.opcion').forEach(function (l) { l.classList.toggle('elegida', l.querySelector('input').checked); });
          if (!inmediata) { estado.resp[i] = leer(c, q); actualizarPie(); }
        });
      });
      const txt = c.querySelector('.p-entrada input');
      if (txt) {
        txt.addEventListener('keydown', function (e) { if (e.key === 'Enter' && inmediata) corregir(c, q, i); });
        txt.addEventListener('input', function () {
          if (!inmediata) { estado.resp[i] = txt.value; actualizarPie(); }
          const pv = c.querySelector('.vista-previa');
          if (pv) {
            try { pv.innerHTML = txt.value.trim() ? 'Se interpreta como: ' + (window.Curso ? window.Curso.tex(aTex(parse(txt.value, q.variables || ['x']))) : '') : ''; }
            catch (e) { pv.textContent = txt.value.trim() ? '… ' + e.message : ''; }
          }
        });
      }
      const bc = c.querySelector('.b-comprobar'); if (bc) bc.addEventListener('click', function () { corregir(c, q, i); });
      const bp = c.querySelector('.b-pista'); if (bp) bp.addEventListener('click', function () {
        const pp = c.querySelector('.p-pista'); pp.innerHTML = '<div class="caja nota"><div class="caja-titulo">Pista</div>' + q.pista + '</div>'; bp.remove();
        if (window.Curso) window.Curso.renderMath(pp);
      });
      return c;
    }
    function leer(c, q) {
      if (q.tipo === 'opcion') { const s = c.querySelector('input:checked'); return s ? parseInt(s.value, 10) : null; }
      if (q.tipo === 'multiple') { return Array.prototype.map.call(c.querySelectorAll('input:checked'), function (x) { return parseInt(x.value, 10); }); }
      if (q.tipo === 'vf') { const s = c.querySelector('input:checked'); return s ? s.value === 'v' : null; }
      const t = c.querySelector('.p-entrada input'); return t ? t.value : '';
    }
    function textoRespuesta(q, r) {
      if (r === null || r === undefined || r === '' || (Array.isArray(r) && !r.length)) return '(sin responder)';
      if (q.tipo === 'opcion') return q._opciones[r] || '';
      if (q.tipo === 'multiple') return r.map(function (k) { return q._opciones[k]; }).join(' · ');
      if (q.tipo === 'vf') return r ? 'Verdadero' : 'Falso';
      return String(r);
    }
    function textoEsperada(q) {
      if (q.tipo === 'opcion') return q._opciones[q._correcta] || '';
      if (q.tipo === 'multiple') return q._correctas.map(function (k) { return q._opciones[k]; }).join(' · ');
      if (q.tipo === 'vf') return q.correcta ? 'Verdadero' : 'Falso';
      if (q.tipo === 'numerica') { let v = q.respuesta; try { if (typeof v === 'string') v = numero(v); } catch (e) { /* */ } return (window.Curso ? window.Curso.fmt(v, 4) : String(v)) + (q.unidad ? ' ' + q.unidad : ''); }
      return String(q.respuesta);
    }
    function evaluarQ(q, r) {
      if (q.tipo === 'opcion') return { ok: r === q._correcta, vacia: r === null };
      if (q.tipo === 'multiple') {
        const a = (r || []).slice().sort().join(','), b = q._correctas.slice().sort().join(',');
        return { ok: a === b, vacia: !r || !r.length };
      }
      if (q.tipo === 'vf') return { ok: r === q.correcta, vacia: r === null };
      if (!r || !String(r).trim()) return { ok: false, vacia: true };
      return comprobarRespuesta(q, r);
    }
    function mostrarRetro(c, q, i, res) {
      c.classList.add('respondida');
      c.querySelectorAll('input').forEach(function (x) { x.disabled = true; });
      const bc = c.querySelector('.b-comprobar'); if (bc) bc.remove();
      if (q.tipo === 'opcion' || q.tipo === 'multiple') {
        c.querySelectorAll('.opcion').forEach(function (l, k) {
          const correcta = q.tipo === 'opcion' ? k === q._correcta : q._correctas.indexOf(k) >= 0;
          const marcada = l.querySelector('input').checked;
          if (correcta) l.classList.add('correcta'); else if (marcada) l.classList.add('incorrecta');
        });
      } else if (q.tipo === 'vf') {
        c.querySelectorAll('.opcion').forEach(function (l, k) {
          const v = k === 0; const marcada = l.querySelector('input').checked;
          if (v === q.correcta) l.classList.add('correcta'); else if (marcada) l.classList.add('incorrecta');
        });
      }
      let solucion = '';
      if (q.tipo === 'numerica') solucion = '<p>Respuesta esperada: <strong>' + (window.Curso ? window.Curso.fmt(typeof q.respuesta === 'string' ? numero(q.respuesta) : q.respuesta, 4) : q.respuesta) + '</strong>' + (q.unidad ? ' ' + q.unidad : '') + '.</p>';
      if (q.tipo === 'expresion') { let t = String(q.respuesta); try { t = window.Curso.tex(aTex(parse(q.respuesta, q.variables || ['x']))); } catch (e) { /* texto */ } solucion = '<p>Una respuesta correcta: ' + t + '</p>'; }
      const retro = c.querySelector('.p-retro');
      retro.innerHTML = '<div class="retro ' + (res.ok ? 'bien' : 'mal') + '"><div class="r-titulo">' + (res.ok ? '✓ Correcto' : (res.vacia ? '— Sin responder' : '✗ Incorrecto')) + '</div>' +
        (res.nota && !res.ok ? '<p>' + esc(res.nota) + '</p>' : '') + (!res.ok ? solucion : '') + (q.explicacion ? '<div class="r-expl">' + q.explicacion + '</div>' : '') + '</div>';
      if (window.Curso) window.Curso.renderMath(retro);
    }
    function corregir(c, q, i) {
      const r = leer(c, q);
      const res = evaluarQ(q, r);
      if (res.vacia) { const retro = c.querySelector('.p-retro'); retro.innerHTML = '<div class="retro mal"><div class="r-titulo">Elige o escribe una respuesta antes de comprobar.</div></div>'; return; }
      if (q.tipo === 'numerica' || q.tipo === 'expresion') {
        if (res.nota && !res.ok && /interpretar|reconozco|variables|Símbolo|Escribe/.test(res.nota)) {
          const retro = c.querySelector('.p-retro'); retro.innerHTML = '<div class="retro mal"><div class="r-titulo">' + esc(res.nota) + '</div></div>'; return;
        }
      }
      estado.resp[i] = r; estado.puntos[i] = res.ok ? 1 : 0;
      mostrarRetro(c, q, i, res);
      actualizarPie();
    }
    function actualizarPie() {
      const pie = host.querySelector('.quiz-pie'); if (!pie) return;
      const n = estado.qs.length, hechas = Object.keys(estado.puntos).length;
      if (inmediata) {
        if (hechas < n) { pie.innerHTML = '<p class="q-info" style="color:var(--text-3)">Respondidas: ' + hechas + ' de ' + n + '.</p>'; return; }
        terminar();
      } else {
        if (estado.entregado) return;
        const contestadas = Object.keys(estado.resp).filter(function (k) { const r = estado.resp[k]; return r !== null && r !== undefined && !(Array.isArray(r) && !r.length) && String(r).trim() !== ''; }).length;
        pie.innerHTML = '<div class="p-acciones"><button type="button" class="btn btn-primario b-entregar">Entregar (' + contestadas + '/' + n + ' respondidas)</button></div>';
        pie.querySelector('.b-entregar').addEventListener('click', function () {
          if (contestadas < n && !confirm('Quedan preguntas sin responder. ¿Entregar de todos modos?')) return;
          estado.entregado = true;
          host.querySelectorAll('.pregunta').forEach(function (c) {
            const i = parseInt(c.getAttribute('data-i'), 10), q = estado.qs[i];
            estado.resp[i] = leer(c, q);
            const res = evaluarQ(q, estado.resp[i]);
            estado.puntos[i] = res.ok ? 1 : 0;
            mostrarRetro(c, q, i, res);
          });
          terminar();
        });
      }
    }
    function terminar() {
      const pie = host.querySelector('.quiz-pie');
      const n = estado.qs.length; let s = 0;
      Object.keys(estado.puntos).forEach(function (k) { s += estado.puntos[k]; });
      const frac = n ? s / n : 0, pct = Math.round(100 * frac);
      if (!estado.guardado) {
        estado.guardado = true;
        const info = {
          correctas: s, total: n, duracion: (Date.now() - estado.inicio) / 1000,
          detalle: estado.qs.map(function (q, i) {
            return { n: i + 1, tipo: q.tipo, sub: q._sub || op.id || '', enunciado: q.enunciado || '', respuesta: textoRespuesta(q, estado.resp[i]), esperada: textoEsperada(q), ok: estado.puntos[i] === 1 };
          })
        };
        if (window.Curso) {
          if (op.id) window.Curso.progreso.registrarQuiz(op.id, frac, info);
          if (op.claveExamen) window.Curso.progreso.registrarExamen(op.claveExamen, frac, info);
        }
        if (op.alTerminar) op.alTerminar(frac, info);
      }
      const msj = frac >= 0.9 ? '¡Excelente! Dominas los conceptos de esta parte.' : frac >= 0.7 ? 'Aprobado. Repasa las explicaciones de los fallos para afianzar.' : frac >= 0.4 ? 'Vas por buen camino, pero conviene repasar la teoría y los ejemplos antes de seguir.' : 'Te recomendamos volver al desarrollo y a los ejemplos resueltos, y reintentar.';
      pie.innerHTML = '<div class="quiz-resultado"><div class="q-nota" style="color:' + (frac >= 0.7 ? 'var(--ok)' : 'var(--err)') + '">' + pct + ' %</div>' +
        '<div class="q-msj">' + s + ' de ' + n + ' correctas. ' + msj + '</div>' +
        '<div class="barra' + (frac >= 0.7 ? ' ok' : '') + '" style="max-width:360px;margin:0 auto 1rem"><i style="width:' + pct + '%"></i></div>' +
        '<button type="button" class="btn btn-primario b-reintentar">Reintentar con preguntas nuevas</button></div>';
      pie.querySelector('.b-reintentar').addEventListener('click', function () { nuevoIntento(); host.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    }
    nuevoIntento();
    return { reiniciar: nuevoIntento };
  }

  function montarAuto() {
    document.querySelectorAll('[data-quiz]').forEach(function (el) {
      if (el.getAttribute('data-montado')) return;
      const id = el.getAttribute('data-quiz'), b = bancos[id];
      if (!b) return;
      el.setAttribute('data-montado', '1');
      montar(el, b.preguntas, Object.assign({ id: id, titulo: 'Evaluación del submódulo ' + id }, b.op));
    });
  }
  function revisarFaltantes() {
    document.querySelectorAll('[data-quiz]').forEach(function (el) {
      if (!el.getAttribute('data-montado')) {
        el.innerHTML = '<div class="caja cuidado"><div class="caja-titulo">Evaluación no disponible</div><p>No se encontró el banco de preguntas «' + esc(el.getAttribute('data-quiz')) + '».</p></div>';
        (window.__cursoErrores || []).push('Quiz: banco no encontrado ' + el.getAttribute('data-quiz'));
      }
    });
  }
  if (window.Curso) window.Curso.alCargar(function () { montarAuto(); setTimeout(revisarFaltantes, 1500); });
  else document.addEventListener('DOMContentLoaded', montarAuto);

  window.Quiz = {
    registrar: registrar,
    bancos: bancos,
    montar: montar,
    montarAuto: montarAuto,
    comprobarRespuesta: comprobarRespuesta,
    Expr: Expr
  };
})();

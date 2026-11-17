/* ==========================================================================
   num.js — Cálculo numérico para las simulaciones del curso.
   API pública: window.Num
   Contenido:
     · utilidades: linspace, range, clamp, lerp, sum, approx
     · Complex (números complejos) y Num.cx(re, im)
     · vectores 3D: dot, cross, norm, add, sub, scale, normalize
     · matrices: mul, transpose, det, inv, solve, identity, eigSym (Jacobi), eig (QR general), mulVec
     · cálculo: deriv, deriv2, integrate (Simpson), integrateAdaptive, gaussLegendre
     · raíces: bisect, newton, brent
     · EDO: rk4Step, rk4, rk45 (adaptativo Dormand-Prince), verlet, leapfrog, eulerStep
     · FFT / DFT
     · funciones especiales: factorial, gamma, lgamma, binom, erf, legendreP, assocLegendreP,
       hermiteH, laguerreL, besselJ, besselY, sphBesselJ, sphericalY, zeta
     · azar reproducible: rng(semilla), gauss
     · estadística: mean, variance, std, histogram, linearFit
     · CONST: constantes físicas (CODATA 2018, SI exacto desde 2019)
   ========================================================================== */
(function () {
  'use strict';
  const N = {};

  /* ---------- Utilidades ---------- */
  N.linspace = function (a, b, n) { const r = new Array(n); if (n === 1) { r[0] = a; return r; } for (let i = 0; i < n; i++) r[i] = a + (b - a) * i / (n - 1); return r; };
  N.range = function (n) { const r = new Array(n); for (let i = 0; i < n; i++) r[i] = i; return r; };
  N.clamp = function (x, a, b) { return x < a ? a : (x > b ? b : x); };
  N.lerp = function (a, b, t) { return a + (b - a) * t; };
  N.sum = function (arr) { let s = 0; for (let i = 0; i < arr.length; i++) s += arr[i]; return s; };
  N.approx = function (a, b, rel, abs) { rel = rel === undefined ? 1e-9 : rel; abs = abs === undefined ? 1e-12 : abs; return Math.abs(a - b) <= Math.max(abs, rel * Math.max(Math.abs(a), Math.abs(b))); };
  N.sign = function (x) { return x > 0 ? 1 : (x < 0 ? -1 : 0); };
  N.mod = function (a, n) { return ((a % n) + n) % n; };
  N.deg = function (rad) { return rad * 180 / Math.PI; };
  N.rad = function (deg) { return deg * Math.PI / 180; };

  /* ---------- Números complejos ---------- */
  function Complex(re, im) { this.re = re || 0; this.im = im || 0; }
  Complex.prototype = {
    add: function (z) { z = C(z); return new Complex(this.re + z.re, this.im + z.im); },
    sub: function (z) { z = C(z); return new Complex(this.re - z.re, this.im - z.im); },
    mul: function (z) { z = C(z); return new Complex(this.re * z.re - this.im * z.im, this.re * z.im + this.im * z.re); },
    div: function (z) { z = C(z); const d = z.re * z.re + z.im * z.im; return new Complex((this.re * z.re + this.im * z.im) / d, (this.im * z.re - this.re * z.im) / d); },
    scale: function (k) { return new Complex(this.re * k, this.im * k); },
    conj: function () { return new Complex(this.re, -this.im); },
    neg: function () { return new Complex(-this.re, -this.im); },
    abs: function () { return Math.hypot(this.re, this.im); },
    abs2: function () { return this.re * this.re + this.im * this.im; },
    arg: function () { return Math.atan2(this.im, this.re); },
    exp: function () { const e = Math.exp(this.re); return new Complex(e * Math.cos(this.im), e * Math.sin(this.im)); },
    log: function () { return new Complex(Math.log(this.abs()), this.arg()); },
    pow: function (w) {
      w = C(w);
      if (this.re === 0 && this.im === 0) return (w.re === 0 && w.im === 0) ? new Complex(1, 0) : new Complex(0, 0);
      return w.mul(this.log()).exp();
    },
    sqrt: function () { const r = Math.sqrt(this.abs()), t = this.arg() / 2; return new Complex(r * Math.cos(t), r * Math.sin(t)); },
    sin: function () { return new Complex(Math.sin(this.re) * Math.cosh(this.im), Math.cos(this.re) * Math.sinh(this.im)); },
    cos: function () { return new Complex(Math.cos(this.re) * Math.cosh(this.im), -Math.sin(this.re) * Math.sinh(this.im)); },
    inv: function () { return new Complex(1, 0).div(this); },
    equals: function (z, tol) { z = C(z); tol = tol || 1e-12; return Math.abs(this.re - z.re) < tol && Math.abs(this.im - z.im) < tol; },
    toString: function (d) {
      d = d === undefined ? 3 : d;
      const r = +this.re.toFixed(d), i = +this.im.toFixed(d);
      if (i === 0) return String(r);
      if (r === 0) return (i === 1 ? '' : i === -1 ? '−' : String(i).replace('-', '−')) + 'i';
      return r + (i < 0 ? ' − ' : ' + ') + (Math.abs(i) === 1 ? '' : Math.abs(i)) + 'i';
    }
  };
  function C(z) { return z instanceof Complex ? z : (typeof z === 'number' ? new Complex(z, 0) : new Complex(z.re, z.im)); }
  Complex.polar = function (r, t) { return new Complex(r * Math.cos(t), r * Math.sin(t)); };
  N.Complex = Complex;
  N.cx = function (re, im) { return new Complex(re, im); };
  N.I = new Complex(0, 1);

  /* ---------- Vectores ---------- */
  N.dot = function (a, b) { let s = 0; for (let i = 0; i < a.length; i++) s += a[i] * b[i]; return s; };
  N.cross = function (a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; };
  N.norm = function (a) { return Math.sqrt(N.dot(a, a)); };
  N.add = function (a, b) { return a.map(function (x, i) { return x + b[i]; }); };
  N.sub = function (a, b) { return a.map(function (x, i) { return x - b[i]; }); };
  N.scale = function (a, k) { return a.map(function (x) { return x * k; }); };
  N.normalize = function (a) { const n = N.norm(a); return n === 0 ? a.slice() : N.scale(a, 1 / n); };
  N.angle = function (a, b) { return Math.acos(N.clamp(N.dot(a, b) / (N.norm(a) * N.norm(b)), -1, 1)); };

  /* ---------- Matrices (arrays de filas) ---------- */
  N.zeros = function (n, m) { m = m || n; const A = []; for (let i = 0; i < n; i++) { A.push(new Array(m).fill(0)); } return A; };
  N.identity = function (n) { const A = N.zeros(n); for (let i = 0; i < n; i++) A[i][i] = 1; return A; };
  N.transpose = function (A) { return A[0].map(function (_, j) { return A.map(function (r) { return r[j]; }); }); };
  N.matmul = function (A, B) {
    const n = A.length, m = B[0].length, p = B.length, R = N.zeros(n, m);
    for (let i = 0; i < n; i++) for (let k = 0; k < p; k++) { const a = A[i][k]; if (a === 0) continue; for (let j = 0; j < m; j++) R[i][j] += a * B[k][j]; }
    return R;
  };
  N.matvec = function (A, v) { return A.map(function (r) { return N.dot(r, v); }); };
  N.matadd = function (A, B) { return A.map(function (r, i) { return r.map(function (x, j) { return x + B[i][j]; }); }); };
  N.matscale = function (A, k) { return A.map(function (r) { return r.map(function (x) { return x * k; }); }); };
  N.copy = function (A) { return A.map(function (r) { return r.slice(); }); };
  /** Descomposición LU con pivoteo parcial. */
  function lu(A) {
    const n = A.length, M = N.copy(A), P = N.range(n);
    let signo = 1;
    for (let k = 0; k < n; k++) {
      let p = k, mx = Math.abs(M[k][k]);
      for (let i = k + 1; i < n; i++) if (Math.abs(M[i][k]) > mx) { mx = Math.abs(M[i][k]); p = i; }
      if (mx < 1e-300) continue;
      if (p !== k) { const t = M[p]; M[p] = M[k]; M[k] = t; const tp = P[p]; P[p] = P[k]; P[k] = tp; signo = -signo; }
      for (let i = k + 1; i < n; i++) {
        M[i][k] /= M[k][k];
        for (let j = k + 1; j < n; j++) M[i][j] -= M[i][k] * M[k][j];
      }
    }
    return { M: M, P: P, signo: signo };
  }
  N.det = function (A) {
    const n = A.length;
    if (n === 1) return A[0][0];
    if (n === 2) return A[0][0] * A[1][1] - A[0][1] * A[1][0];
    if (n === 3) return A[0][0] * (A[1][1] * A[2][2] - A[1][2] * A[2][1]) - A[0][1] * (A[1][0] * A[2][2] - A[1][2] * A[2][0]) + A[0][2] * (A[1][0] * A[2][1] - A[1][1] * A[2][0]);
    const f = lu(A); let d = f.signo;
    for (let i = 0; i < n; i++) d *= f.M[i][i];
    return d;
  };
  N.solve = function (A, b) {
    const n = A.length, f = lu(A), x = new Array(n), y = new Array(n);
    for (let i = 0; i < n; i++) { let s = b[f.P[i]]; for (let j = 0; j < i; j++) s -= f.M[i][j] * y[j]; y[i] = s; }
    for (let i = n - 1; i >= 0; i--) { let s = y[i]; for (let j = i + 1; j < n; j++) s -= f.M[i][j] * x[j]; x[i] = s / f.M[i][i]; }
    return x;
  };
  N.inv = function (A) {
    const n = A.length, I = N.identity(n), cols = [];
    for (let j = 0; j < n; j++) cols.push(N.solve(A, I.map(function (r) { return r[j]; })));
    return N.transpose(cols);
  };
  N.trace = function (A) { let s = 0; for (let i = 0; i < A.length; i++) s += A[i][i]; return s; };
  /** Autovalores/vectores de matriz simétrica real (método de Jacobi). Devuelve {values, vectors} con vectors[k] = k-ésimo autovector, ordenados ascendentemente. */
  N.eigSym = function (A0) {
    const n = A0.length, A = N.copy(A0), V = N.identity(n);
    for (let barrido = 0; barrido < 100; barrido++) {
      let off = 0;
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) off += A[i][j] * A[i][j];
      if (off < 1e-22) break;
      for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) {
        if (Math.abs(A[p][q]) < 1e-300) continue;
        const th = (A[q][q] - A[p][p]) / (2 * A[p][q]);
        const t = N.sign(th || 1) / (Math.abs(th) + Math.sqrt(th * th + 1));
        const c = 1 / Math.sqrt(t * t + 1), s = t * c;
        for (let k = 0; k < n; k++) {
          const akp = A[k][p], akq = A[k][q];
          A[k][p] = c * akp - s * akq; A[k][q] = s * akp + c * akq;
        }
        for (let k = 0; k < n; k++) {
          const apk = A[p][k], aqk = A[q][k];
          A[p][k] = c * apk - s * aqk; A[q][k] = s * apk + c * aqk;
        }
        for (let k = 0; k < n; k++) {
          const vkp = V[k][p], vkq = V[k][q];
          V[k][p] = c * vkp - s * vkq; V[k][q] = s * vkp + c * vkq;
        }
      }
    }
    const pares = N.range(n).map(function (i) { return { v: A[i][i], vec: V.map(function (r) { return r[i]; }) }; });
    pares.sort(function (a, b) { return a.v - b.v; });
    return { values: pares.map(function (p) { return p.v; }), vectors: pares.map(function (p) { return p.vec; }) };
  };
  /** Autovalores de una matriz real general (QR con desplazamiento sobre Hessenberg). Devuelve array de Complex. */
  N.eigvals = function (A0) {
    const n = A0.length;
    if (n === 1) return [new Complex(A0[0][0], 0)];
    if (n === 2) {
      const a = A0[0][0], b = A0[0][1], c = A0[1][0], d = A0[1][1];
      const tr = a + d, de = a * d - b * c, disc = tr * tr / 4 - de;
      if (disc >= 0) { const s = Math.sqrt(disc); return [new Complex(tr / 2 - s, 0), new Complex(tr / 2 + s, 0)]; }
      const s = Math.sqrt(-disc); return [new Complex(tr / 2, -s), new Complex(tr / 2, s)];
    }
    // reducción a Hessenberg
    const H = N.copy(A0);
    for (let k = 1; k < n - 1; k++) {
      let p = k, mx = Math.abs(H[k][k - 1]);
      for (let i = k + 1; i < n; i++) if (Math.abs(H[i][k - 1]) > mx) { mx = Math.abs(H[i][k - 1]); p = i; }
      if (mx === 0) continue;
      if (p !== k) { let t = H[p]; H[p] = H[k]; H[k] = t; for (let i = 0; i < n; i++) { t = H[i][p]; H[i][p] = H[i][k]; H[i][k] = t; } }
      for (let i = k + 1; i < n; i++) {
        const f = H[i][k - 1] / H[k][k - 1];
        if (f === 0) continue;
        for (let j = 0; j < n; j++) H[i][j] -= f * H[k][j];
        for (let j = 0; j < n; j++) H[j][k] += f * H[j][i];
      }
    }
    // QR de Francis simplificado (doble desplazamiento) — algoritmo hqr (Numerical Recipes)
    const wr = new Array(n).fill(0), wi = new Array(n).fill(0);
    let nn = n - 1, t = 0, anorm = 0;
    for (let i = 0; i < n; i++) for (let j = Math.max(i - 1, 0); j < n; j++) anorm += Math.abs(H[i][j]);
    while (nn >= 0) {
      let its = 0, l;
      do {
        for (l = nn; l >= 1; l--) {
          const s = Math.abs(H[l - 1][l - 1]) + Math.abs(H[l][l]);
          if (Math.abs(H[l][l - 1]) + (s === 0 ? anorm : s) === (s === 0 ? anorm : s)) { H[l][l - 1] = 0; break; }
        }
        const x = H[nn][nn];
        if (l === nn) { wr[nn] = x + t; wi[nn--] = 0; }
        else {
          const y = H[nn - 1][nn - 1], w = H[nn][nn - 1] * H[nn - 1][nn];
          if (l === nn - 1) {
            const p = 0.5 * (y - x), q = p * p + w, z = Math.sqrt(Math.abs(q));
            let xx = x + t;
            if (q >= 0) {
              const zz = p + (p >= 0 ? Math.abs(z) : -Math.abs(z));
              wr[nn - 1] = wr[nn] = xx + zz;
              if (zz) wr[nn] = xx - w / zz;
              wi[nn - 1] = wi[nn] = 0;
            } else {
              wr[nn - 1] = wr[nn] = xx + p;
              wi[nn - 1] = -(wi[nn] = z);
            }
            nn -= 2;
          } else {
            if (its === 60) { nn = -1; break; }
            let xs = x, ys = y, ws = w;
            if (its === 10 || its === 20) {
              t += xs;
              for (let i = 0; i <= nn; i++) H[i][i] -= xs;
              const s = Math.abs(H[nn][nn - 1]) + Math.abs(H[nn - 1][nn - 2]);
              ys = xs = 0.75 * s; ws = -0.4375 * s * s;
            }
            ++its;
            let m, p, q, r, z;
            for (m = nn - 2; m >= l; m--) {
              z = H[m][m];
              r = xs - z; const s2 = ys - z;
              p = (r * s2 - ws) / H[m + 1][m] + H[m][m + 1];
              q = H[m + 1][m + 1] - z - r - s2;
              r = H[m + 2][m + 1];
              const s = Math.abs(p) + Math.abs(q) + Math.abs(r);
              p /= s; q /= s; r /= s;
              if (m === l) break;
              const u = Math.abs(H[m][m - 1]) * (Math.abs(q) + Math.abs(r));
              const v = Math.abs(p) * (Math.abs(H[m - 1][m - 1]) + Math.abs(z) + Math.abs(H[m + 1][m + 1]));
              if (u + v === v) break;
            }
            for (let i = m + 2; i <= nn; i++) { H[i][i - 2] = 0; if (i !== m + 2) H[i][i - 3] = 0; }
            for (let k = m; k <= nn - 1; k++) {
              if (k !== m) {
                p = H[k][k - 1]; q = H[k + 1][k - 1]; r = 0;
                if (k !== nn - 1) r = H[k + 2][k - 1];
                xs = Math.abs(p) + Math.abs(q) + Math.abs(r);
                if (xs !== 0) { p /= xs; q /= xs; r /= xs; }
              }
              const s = (p >= 0 ? 1 : -1) * Math.sqrt(p * p + q * q + r * r);
              if (s !== 0) {
                if (k === m) { if (l !== m) H[k][k - 1] = -H[k][k - 1]; }
                else H[k][k - 1] = -s * xs;
                p += s; xs = p / s; ys = q / s; z = r / s; q /= p; r /= p;
                for (let j = k; j <= nn; j++) {
                  p = H[k][j] + q * H[k + 1][j];
                  if (k !== nn - 1) { p += r * H[k + 2][j]; H[k + 2][j] -= p * z; }
                  H[k + 1][j] -= p * ys; H[k][j] -= p * xs;
                }
                const mmin = nn < k + 3 ? nn : k + 3;
                for (let i = l; i <= mmin; i++) {
                  p = xs * H[i][k] + ys * H[i][k + 1];
                  if (k !== nn - 1) { p += z * H[i][k + 2]; H[i][k + 2] -= p * r; }
                  H[i][k + 1] -= p * q; H[i][k] -= p;
                }
              }
            }
          }
        }
      } while (l < nn - 1);
    }
    const res = wr.map(function (re, i) { return new Complex(re, wi[i]); });
    res.sort(function (a, b) { return a.re - b.re || a.im - b.im; });
    return res;
  };
  /** Autovector (real) para un autovalor real lambda por iteración inversa. */
  N.eigvecFor = function (A, lambda) {
    const n = A.length, M = N.copy(A);
    for (let i = 0; i < n; i++) M[i][i] -= lambda + 1e-10 * (1 + Math.abs(lambda));
    let v = N.range(n).map(function (i) { return 1 / Math.sqrt(n) + 0.01 * i; });
    for (let it = 0; it < 30; it++) { v = N.normalize(N.solve(M, v)); }
    // signo canónico: primera componente no nula positiva
    for (let i = 0; i < n; i++) if (Math.abs(v[i]) > 1e-9) { if (v[i] < 0) v = N.scale(v, -1); break; }
    return v;
  };

  /* ---------- Cálculo ---------- */
  N.deriv = function (f, x, h) { h = h || 1e-5 * Math.max(1, Math.abs(x)); return (f(x - 2 * h) - 8 * f(x - h) + 8 * f(x + h) - f(x + 2 * h)) / (12 * h); };
  N.deriv2 = function (f, x, h) { h = h || 1e-4 * Math.max(1, Math.abs(x)); return (f(x + h) - 2 * f(x) + f(x - h)) / (h * h); };
  /** Integral de Simpson compuesta con n subintervalos (par). */
  N.integrate = function (f, a, b, n) {
    n = n || 1000; if (n % 2) n++;
    const h = (b - a) / n; let s = f(a) + f(b);
    for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h);
    return s * h / 3;
  };
  /** Simpson adaptativo con tolerancia. */
  N.integrateAdaptive = function (f, a, b, tol, prof) {
    tol = tol || 1e-10; prof = prof === undefined ? 50 : prof;
    function simp(a, b, fa, fm, fb) { return (b - a) / 6 * (fa + 4 * fm + fb); }
    function rec(a, b, fa, fm, fb, S, tol, d) {
      const m = (a + b) / 2, lm = (a + m) / 2, rm = (m + b) / 2;
      const flm = f(lm), frm = f(rm);
      const Sl = simp(a, m, fa, flm, fm), Sr = simp(m, b, fm, frm, fb);
      if (d <= 0 || Math.abs(Sl + Sr - S) <= 15 * tol) return Sl + Sr + (Sl + Sr - S) / 15;
      return rec(a, m, fa, flm, fm, Sl, tol / 2, d - 1) + rec(m, b, fm, frm, fb, Sr, tol / 2, d - 1);
    }
    const fa = f(a), fb = f(b), fm = f((a + b) / 2);
    return rec(a, b, fa, fm, fb, simp(a, b, fa, fm, fb), tol, prof);
  };
  /** Cuadratura de Gauss-Legendre de 20 puntos en [a,b] (subdividida en m trozos). */
  const GL_X = [0.0765265211334973, 0.2277858511416451, 0.3737060887154195, 0.5108670019508271, 0.6360536807265150, 0.7463319064601508, 0.8391169718222188, 0.9122344282513259, 0.9639719272779138, 0.9931285991850949];
  const GL_W = [0.1527533871307258, 0.1491729864726037, 0.1420961093183820, 0.1316886384491766, 0.1181945319615184, 0.1019301198172404, 0.0832767415767048, 0.0626720483341091, 0.0406014298003869, 0.0176140071391521];
  N.gaussLegendre = function (f, a, b, m) {
    m = m || 1; let s = 0; const h = (b - a) / m;
    for (let k = 0; k < m; k++) {
      const c = a + (k + 0.5) * h, r = h / 2;
      for (let i = 0; i < 10; i++) s += GL_W[i] * (f(c + r * GL_X[i]) + f(c - r * GL_X[i])) * r;
    }
    return s;
  };

  /* ---------- Raíces ---------- */
  N.bisect = function (f, a, b, tol, maxIt) {
    tol = tol || 1e-12; maxIt = maxIt || 200;
    let fa = f(a), fb = f(b);
    if (fa === 0) return a; if (fb === 0) return b;
    if (fa * fb > 0) return NaN;
    for (let i = 0; i < maxIt; i++) {
      const m = (a + b) / 2, fm = f(m);
      if (fm === 0 || (b - a) / 2 < tol) return m;
      if (fa * fm < 0) { b = m; fb = fm; } else { a = m; fa = fm; }
    }
    return (a + b) / 2;
  };
  N.newton = function (f, x0, df, tol, maxIt) {
    tol = tol || 1e-12; maxIt = maxIt || 100;
    let x = x0;
    for (let i = 0; i < maxIt; i++) {
      const fx = f(x), d = df ? df(x) : N.deriv(f, x);
      if (d === 0) break;
      const dx = fx / d; x -= dx;
      if (Math.abs(dx) < tol * (1 + Math.abs(x))) return x;
    }
    return x;
  };
  /** Todas las raíces de f en [a,b] buscando cambios de signo en n subintervalos. */
  N.roots = function (f, a, b, n) {
    n = n || 1000; const r = []; let x0 = a, f0 = f(a);
    for (let i = 1; i <= n; i++) {
      const x1 = a + (b - a) * i / n, f1 = f(x1);
      if (f0 === 0) r.push(x0);
      else if (f0 * f1 < 0) r.push(N.bisect(f, x0, x1));
      x0 = x1; f0 = f1;
    }
    return r;
  };

  /* ---------- EDO ---------- */
  /** Un paso de RK4 para y' = f(t, y), y array. */
  N.rk4Step = function (f, t, y, h) {
    const n = y.length, k1 = f(t, y), y2 = new Array(n), y3 = new Array(n), y4 = new Array(n), r = new Array(n);
    for (let i = 0; i < n; i++) y2[i] = y[i] + h / 2 * k1[i];
    const k2 = f(t + h / 2, y2);
    for (let i = 0; i < n; i++) y3[i] = y[i] + h / 2 * k2[i];
    const k3 = f(t + h / 2, y3);
    for (let i = 0; i < n; i++) y4[i] = y[i] + h * k3[i];
    const k4 = f(t + h, y4);
    for (let i = 0; i < n; i++) r[i] = y[i] + h / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]);
    return r;
  };
  N.eulerStep = function (f, t, y, h) { const k = f(t, y); return y.map(function (v, i) { return v + h * k[i]; }); };
  /** Integra con RK4 de t0 a t1 en n pasos. Devuelve {t:[], y:[[...]]}. */
  N.rk4 = function (f, y0, t0, t1, n) {
    const h = (t1 - t0) / n, T = [t0], Y = [y0.slice()];
    let y = y0.slice();
    for (let i = 0; i < n; i++) { y = N.rk4Step(f, t0 + i * h, y, h); T.push(t0 + (i + 1) * h); Y.push(y); }
    return { t: T, y: Y };
  };
  /** Dormand-Prince 5(4) adaptativo. opts: {tol, hmax, hmin, maxPasos}. Devuelve {t, y}. */
  N.rk45 = function (f, y0, t0, t1, opts) {
    opts = opts || {};
    const tol = opts.tol || 1e-8, hmax = opts.hmax || Math.abs(t1 - t0) / 10, maxPasos = opts.maxPasos || 100000;
    const a = [[], [1 / 5], [3 / 40, 9 / 40], [44 / 45, -56 / 15, 32 / 9], [19372 / 6561, -25360 / 2187, 64448 / 6561, -212 / 729], [9017 / 3168, -355 / 33, 46732 / 5247, 49 / 176, -5103 / 18656], [35 / 384, 0, 500 / 1113, 125 / 192, -2187 / 6784, 11 / 84]];
    const c = [0, 1 / 5, 3 / 10, 4 / 5, 8 / 9, 1, 1];
    const b5 = [35 / 384, 0, 500 / 1113, 125 / 192, -2187 / 6784, 11 / 84, 0];
    const b4 = [5179 / 57600, 0, 7571 / 16695, 393 / 640, -92097 / 339200, 187 / 2100, 1 / 40];
    const dir = t1 >= t0 ? 1 : -1, n = y0.length;
    let t = t0, y = y0.slice(), h = opts.h0 || dir * Math.min(hmax, Math.abs(t1 - t0) / 100);
    const T = [t], Y = [y.slice()];
    for (let paso = 0; paso < maxPasos && dir * (t1 - t) > 1e-15; paso++) {
      if (dir * (t + h - t1) > 0) h = t1 - t;
      const k = [];
      for (let s = 0; s < 7; s++) {
        const ys = y.slice();
        for (let j = 0; j < s; j++) for (let i = 0; i < n; i++) ys[i] += h * a[s][j] * k[j][i];
        k.push(f(t + c[s] * h, ys));
      }
      let err = 0; const y5 = new Array(n);
      for (let i = 0; i < n; i++) {
        let s5 = 0, s4 = 0;
        for (let s = 0; s < 7; s++) { s5 += b5[s] * k[s][i]; s4 += b4[s] * k[s][i]; }
        y5[i] = y[i] + h * s5;
        const e = Math.abs(h * (s5 - s4)) / (tol * (1 + Math.max(Math.abs(y[i]), Math.abs(y5[i]))));
        if (e > err) err = e;
      }
      if (err <= 1) { t += h; y = y5; T.push(t); Y.push(y.slice()); }
      const fac = err === 0 ? 5 : Math.min(5, Math.max(0.2, 0.9 * Math.pow(err, -0.2)));
      h = dir * Math.min(hmax, Math.abs(h * fac));
      if (opts.hmin && Math.abs(h) < opts.hmin) h = dir * opts.hmin;
    }
    return { t: T, y: Y };
  };
  /** Velocity Verlet para x'' = a(x, t). x, v arrays. Devuelve {x, v}. */
  N.verletStep = function (acc, x, v, t, h) {
    const a0 = acc(x, t), n = x.length, xn = new Array(n), vn = new Array(n);
    for (let i = 0; i < n; i++) xn[i] = x[i] + h * v[i] + 0.5 * h * h * a0[i];
    const a1 = acc(xn, t + h);
    for (let i = 0; i < n; i++) vn[i] = v[i] + 0.5 * h * (a0[i] + a1[i]);
    return { x: xn, v: vn };
  };
  /** Euler simpléctico (semi-implícito): primero p, luego q, para H separable. dVdq(q) y dTdp(p) devuelven arrays. */
  N.symplecticEulerStep = function (dVdq, dTdp, q, p, h) {
    const g = dVdq(q), pn = p.map(function (pi, i) { return pi - h * g[i]; });
    const d = dTdp(pn), qn = q.map(function (qi, i) { return qi + h * d[i]; });
    return { q: qn, p: pn };
  };

  /* ---------- FFT (radix-2, in situ sobre copias) ---------- */
  /** FFT de arrays re, im (longitud potencia de 2). inversa=true para la inversa (normalizada 1/N). */
  N.fft = function (re, im, inversa) {
    const n = re.length; re = re.slice(); im = im ? im.slice() : new Array(n).fill(0);
    if (n & (n - 1)) throw new Error('fft: la longitud debe ser potencia de 2');
    for (let i = 1, j = 0; i < n; i++) {
      let bit = n >> 1;
      for (; j & bit; bit >>= 1) j ^= bit;
      j ^= bit;
      if (i < j) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; }
    }
    for (let len = 2; len <= n; len <<= 1) {
      const ang = 2 * Math.PI / len * (inversa ? 1 : -1), wr = Math.cos(ang), wi = Math.sin(ang);
      for (let i = 0; i < n; i += len) {
        let cr = 1, ci = 0;
        for (let j = 0; j < len / 2; j++) {
          const ur = re[i + j], ui = im[i + j];
          const vr = re[i + j + len / 2] * cr - im[i + j + len / 2] * ci;
          const vi = re[i + j + len / 2] * ci + im[i + j + len / 2] * cr;
          re[i + j] = ur + vr; im[i + j] = ui + vi;
          re[i + j + len / 2] = ur - vr; im[i + j + len / 2] = ui - vi;
          const t = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = t;
        }
      }
    }
    if (inversa) for (let i = 0; i < n; i++) { re[i] /= n; im[i] /= n; }
    return { re: re, im: im };
  };
  /** DFT directa (cualquier longitud). */
  N.dft = function (re, im, inversa) {
    const n = re.length, R = new Array(n).fill(0), I = new Array(n).fill(0), s = inversa ? 1 : -1;
    im = im || new Array(n).fill(0);
    for (let k = 0; k < n; k++) for (let j = 0; j < n; j++) {
      const a = s * 2 * Math.PI * k * j / n, c = Math.cos(a), si = Math.sin(a);
      R[k] += re[j] * c - im[j] * si; I[k] += re[j] * si + im[j] * c;
    }
    if (inversa) for (let k = 0; k < n; k++) { R[k] /= n; I[k] /= n; }
    return { re: R, im: I };
  };

  /* ---------- Funciones especiales ---------- */
  const FACT = [1];
  N.factorial = function (n) {
    if (n < 0 || n !== Math.floor(n)) return N.gamma(n + 1);
    if (n > 170) return Infinity;
    for (let i = FACT.length; i <= n; i++) FACT[i] = FACT[i - 1] * i;
    return FACT[n];
  };
  const LANCZOS = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
  N.gamma = function (z) {
    if (z < 0.5) return Math.PI / (Math.sin(Math.PI * z) * N.gamma(1 - z));
    z -= 1; let x = LANCZOS[0];
    for (let i = 1; i < 9; i++) x += LANCZOS[i] / (z + i);
    const t = z + 7.5;
    return Math.sqrt(2 * Math.PI) * Math.pow(t, z + 0.5) * Math.exp(-t) * x;
  };
  N.lgamma = function (z) {
    if (z < 0.5) return Math.log(Math.PI / Math.abs(Math.sin(Math.PI * z))) - N.lgamma(1 - z);
    z -= 1; let x = LANCZOS[0];
    for (let i = 1; i < 9; i++) x += LANCZOS[i] / (z + i);
    const t = z + 7.5;
    return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
  };
  N.binom = function (n, k) {
    if (k < 0 || k > n) return 0;
    if (n <= 170) return Math.round(N.factorial(n) / (N.factorial(k) * N.factorial(n - k)));
    return Math.exp(N.lgamma(n + 1) - N.lgamma(k + 1) - N.lgamma(n - k + 1));
  };
  /** Función error (precisión ~1e-15 vía serie/fracción continua). */
  N.erf = function (x) {
    const s = x < 0 ? -1 : 1; x = Math.abs(x);
    if (x < 2.5) {
      let sum = x, term = x, n = 0;
      while (Math.abs(term) > 1e-17 * Math.abs(sum) && n < 200) { n++; term *= -x * x / n; sum += term / (2 * n + 1); }
      return s * 2 / Math.sqrt(Math.PI) * sum;
    }
    return s * (1 - N.erfc(x));
  };
  N.erfc = function (x) {
    if (x < 2.5) return 1 - N.erf(x);
    // fracción continua de Lentz
    let f = 0;
    for (let k = 60; k >= 1; k--) f = k / 2 / (x + f);
    return Math.exp(-x * x) / Math.sqrt(Math.PI) / (x + f);
  };
  /** Polinomio de Legendre P_n(x) por recurrencia. */
  N.legendreP = function (n, x) {
    if (n === 0) return 1; if (n === 1) return x;
    let p0 = 1, p1 = x;
    for (let k = 2; k <= n; k++) { const p2 = ((2 * k - 1) * x * p1 - (k - 1) * p0) / k; p0 = p1; p1 = p2; }
    return p1;
  };
  /** Función asociada de Legendre P_l^m(x) con fase de Condon-Shortley (-1)^m. m ≥ 0. */
  N.assocLegendreP = function (l, m, x) {
    if (m < 0) { const mm = -m; return Math.pow(-1, mm) * N.factorial(l - mm) / N.factorial(l + mm) * N.assocLegendreP(l, mm, x); }
    if (m > l) return 0;
    let pmm = 1;
    if (m > 0) { const s = Math.sqrt((1 - x) * (1 + x)); let f = 1; for (let i = 1; i <= m; i++) { pmm *= -f * s; f += 2; } }
    if (l === m) return pmm;
    let pmm1 = x * (2 * m + 1) * pmm;
    if (l === m + 1) return pmm1;
    let pll = 0;
    for (let ll = m + 2; ll <= l; ll++) { pll = (x * (2 * ll - 1) * pmm1 - (ll + m - 1) * pmm) / (ll - m); pmm = pmm1; pmm1 = pll; }
    return pll;
  };
  /** Armónico esférico Y_l^m(θ, φ) (convención de Condon-Shortley). Devuelve Complex. */
  N.sphericalY = function (l, m, theta, phi) {
    const am = Math.abs(m);
    const norm = Math.sqrt((2 * l + 1) / (4 * Math.PI) * N.factorial(l - am) / N.factorial(l + am));
    let val = norm * N.assocLegendreP(l, am, Math.cos(theta));
    if (m < 0) val *= Math.pow(-1, am);
    return Complex.polar(val, m * phi);
  };
  /** Armónico esférico real (combinación estándar). */
  N.realSphericalY = function (l, m, theta, phi) {
    const am = Math.abs(m);
    const norm = Math.sqrt((2 * l + 1) / (4 * Math.PI) * N.factorial(l - am) / N.factorial(l + am));
    const P = N.assocLegendreP(l, am, Math.cos(theta)) * Math.pow(-1, am); // quita fase C-S
    if (m === 0) return norm * N.assocLegendreP(l, 0, Math.cos(theta));
    if (m > 0) return Math.SQRT2 * norm * P * Math.cos(am * phi);
    return Math.SQRT2 * norm * P * Math.sin(am * phi);
  };
  /** Polinomio de Hermite físico H_n(x). */
  N.hermiteH = function (n, x) {
    if (n === 0) return 1; if (n === 1) return 2 * x;
    let h0 = 1, h1 = 2 * x;
    for (let k = 2; k <= n; k++) { const h2 = 2 * x * h1 - 2 * (k - 1) * h0; h0 = h1; h1 = h2; }
    return h1;
  };
  /** Función de onda normalizada del oscilador armónico ψ_n(ξ) con ξ = x/√(ħ/mω). Estable para n grande. */
  N.hoPsi = function (n, xi) {
    let p0 = Math.pow(Math.PI, -0.25) * Math.exp(-xi * xi / 2);
    if (n === 0) return p0;
    let p1 = Math.SQRT2 * xi * p0;
    for (let k = 2; k <= n; k++) { const p2 = Math.sqrt(2 / k) * xi * p1 - Math.sqrt((k - 1) / k) * p0; p0 = p1; p1 = p2; }
    return p1;
  };
  /** Polinomio generalizado de Laguerre L_n^α(x). */
  N.laguerreL = function (n, alpha, x) {
    alpha = alpha || 0;
    if (n === 0) return 1; if (n === 1) return 1 + alpha - x;
    let l0 = 1, l1 = 1 + alpha - x;
    for (let k = 1; k < n; k++) { const l2 = ((2 * k + 1 + alpha - x) * l1 - (k + alpha) * l0) / (k + 1); l0 = l1; l1 = l2; }
    return l1;
  };
  /** Función de Bessel J_n(x) para n entero (integral de Bessel con Gauss-Legendre: precisión ~1e-12 para |x| < 60). */
  N.besselJ = function (n, x) {
    if (n < 0) return (n % 2 ? -1 : 1) * N.besselJ(-n, x);
    const m = Math.max(4, Math.ceil(Math.abs(x) / 3) + 2);
    return N.gaussLegendre(function (t) { return Math.cos(n * t - x * Math.sin(t)); }, 0, Math.PI, m) / Math.PI;
  };
  /** Función de Bessel de segunda especie Y_n(x), x > 0, n entero (fórmula integral). */
  N.besselY = function (n, x) {
    if (x <= 0) return -Infinity;
    const m = Math.max(4, Math.ceil(Math.abs(x) / 3) + 2);
    const a = N.gaussLegendre(function (t) { return Math.sin(x * Math.sin(t) - n * t); }, 0, Math.PI, m) / Math.PI;
    const b = N.gaussLegendre(function (t) { return (Math.exp(n * t) + (n % 2 ? -1 : 1) * Math.exp(-n * t)) * Math.exp(-x * Math.sinh(t)); }, 0, 8, 40) / Math.PI;
    return a - b;
  };
  /** Bessel esférica j_l(x). */
  N.sphBesselJ = function (l, x) {
    if (Math.abs(x) < 1e-6) return l === 0 ? 1 - x * x / 6 : Math.pow(x, l) / N.doubleFactorial(2 * l + 1);
    let j0 = Math.sin(x) / x; if (l === 0) return j0;
    let j1 = Math.sin(x) / (x * x) - Math.cos(x) / x; if (l === 1) return j1;
    if (l < x) { for (let k = 1; k < l; k++) { const j2 = (2 * k + 1) / x * j1 - j0; j0 = j1; j1 = j2; } return j1; }
    // recurrencia descendente (Miller) para l > x: j_{k-1} = (2k+1)/x · j_k − j_{k+1}, normalizada con j_0 = sen x / x
    const L = l + 25 + Math.ceil(x); let jp = 0, jc = 1e-30, res = l === L ? jc : 0;
    for (let k = L; k >= 1; k--) {
      const jm = (2 * k + 1) / x * jc - jp; jp = jc; jc = jm; // ahora jc = j_{k-1}
      if (k - 1 === l) res = jc;
      if (Math.abs(jc) > 1e200) { jc *= 1e-200; jp *= 1e-200; res *= 1e-200; }
    }
    return res * (Math.sin(x) / x) / jc;
  };
  N.doubleFactorial = function (n) { let r = 1; for (let k = n; k > 1; k -= 2) r *= k; return r; };
  /** Ceros de J_n (aproximación + Newton) — primeros k ceros. */
  N.besselJZeros = function (n, k) {
    const z = []; let x = 0.5, f0 = N.besselJ(n, 0.5);
    while (z.length < k) {
      const x1 = x + 0.1, f1 = N.besselJ(n, x1);
      if (f0 * f1 < 0) z.push(N.bisect(function (t) { return N.besselJ(n, t); }, x, x1, 1e-13));
      x = x1; f0 = f1;
      if (x > 500) break;
    }
    return z;
  };
  /** Función zeta de Riemann para s > 1 (suma acelerada). */
  N.zeta = function (s) {
    if (s === 1) return Infinity;
    // Algoritmo de Borwein (n = 30), válido para Re(s) > 0, s ≠ 1
    const n = 30, d = []; let sum = 0;
    for (let k = 0; k <= n; k++) {
      let t = 0;
      for (let j = 0; j <= k; j++) t += N.factorial(n + j - 1) * Math.pow(4, j) / (N.factorial(n - j) * N.factorial(2 * j));
      d.push(n * t);
    }
    for (let k = 0; k < n; k++) sum += Math.pow(-1, k) * (d[k] - d[n]) / Math.pow(k + 1, s);
    return -sum / (d[n] * (1 - Math.pow(2, 1 - s)));
  };

  /* ---------- Azar reproducible ---------- */
  /** Generador mulberry32: N.rng(semilla) devuelve función () → [0,1). */
  N.rng = function (semilla) {
    let a = (semilla === undefined ? (Math.random() * 4294967296) : semilla) >>> 0;
    const f = function () {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    f.gauss = function () { let u = 0, v = 0; while (u === 0) u = f(); v = f(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
    f.int = function (a, b) { return a + Math.floor(f() * (b - a + 1)); };
    f.uniform = function (a, b) { return a + (b - a) * f(); };
    f.pick = function (arr) { return arr[Math.floor(f() * arr.length)]; };
    f.shuffle = function (arr) { const r = arr.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); const t = r[i]; r[i] = r[j]; r[j] = t; } return r; };
    return f;
  };
  N.random = N.rng();
  N.gauss = function () { return N.random.gauss(); };

  /* ---------- Estadística ---------- */
  N.mean = function (a) { return N.sum(a) / a.length; };
  N.variance = function (a, muestral) { const m = N.mean(a); let s = 0; for (let i = 0; i < a.length; i++) s += (a[i] - m) * (a[i] - m); return s / (a.length - (muestral ? 1 : 0)); };
  N.std = function (a, muestral) { return Math.sqrt(N.variance(a, muestral)); };
  /** Histograma: devuelve {edges, counts, centers, width}. */
  N.histogram = function (datos, min, max, bins) {
    const w = (max - min) / bins, counts = new Array(bins).fill(0);
    for (let i = 0; i < datos.length; i++) { const k = Math.floor((datos[i] - min) / w); if (k >= 0 && k < bins) counts[k]++; else if (datos[i] === max) counts[bins - 1]++; }
    return { edges: N.linspace(min, max, bins + 1), counts: counts, centers: N.range(bins).map(function (k) { return min + (k + 0.5) * w; }), width: w };
  };
  /** Ajuste lineal por mínimos cuadrados y = a + b x (con pesos opcionales sigma). */
  N.linearFit = function (x, y, sigma) {
    const n = x.length; let S = 0, Sx = 0, Sy = 0, Sxx = 0, Sxy = 0;
    for (let i = 0; i < n; i++) {
      const w = sigma ? 1 / (sigma[i] * sigma[i]) : 1;
      S += w; Sx += w * x[i]; Sy += w * y[i]; Sxx += w * x[i] * x[i]; Sxy += w * x[i] * y[i];
    }
    const D = S * Sxx - Sx * Sx, a = (Sxx * Sy - Sx * Sxy) / D, b = (S * Sxy - Sx * Sy) / D;
    let chi2 = 0;
    for (let i = 0; i < n; i++) { const r = y[i] - a - b * x[i]; chi2 += sigma ? r * r / (sigma[i] * sigma[i]) : r * r; }
    let sa, sb;
    if (sigma) { sa = Math.sqrt(Sxx / D); sb = Math.sqrt(S / D); }
    else { const s2 = chi2 / (n - 2); sa = Math.sqrt(s2 * Sxx / D); sb = Math.sqrt(s2 * S / D); }
    const my = Sy / S; let sst = 0;
    for (let i = 0; i < n; i++) sst += (y[i] - my) * (y[i] - my);
    return { a: a, b: b, sa: sa, sb: sb, chi2: chi2, r2: sigma ? NaN : 1 - chi2 / sst };
  };

  /* ---------- Constantes físicas (CODATA 2018; SI 2019: h, e, k_B, N_A y c exactos) ---------- */
  N.CONST = {
    c: 299792458,                 // m/s (exacta)
    h: 6.62607015e-34,            // J·s (exacta)
    hbar: 1.054571817e-34,        // J·s
    e: 1.602176634e-19,           // C (exacta)
    kB: 1.380649e-23,             // J/K (exacta)
    NA: 6.02214076e23,            // 1/mol (exacta)
    R: 8.314462618,               // J/(mol·K)
    G: 6.67430e-11,               // m³/(kg·s²)
    g: 9.80665,                   // m/s² (gravedad estándar, exacta por definición)
    me: 9.1093837015e-31,         // kg
    mp: 1.67262192369e-27,        // kg
    mn: 1.67492749804e-27,        // kg
    u: 1.66053906660e-27,         // kg (unidad de masa atómica)
    eps0: 8.8541878128e-12,       // F/m
    mu0: 1.25663706212e-6,        // N/A²
    ke: 8.9875517923e9,           // N·m²/C² = 1/(4π ε0)
    alpha: 7.2973525693e-3,       // constante de estructura fina
    a0: 5.29177210903e-11,        // m (radio de Bohr)
    Ry: 13.605693122994,          // eV (energía de Rydberg)
    sigmaSB: 5.670374419e-8,      // W/(m²·K⁴) (Stefan-Boltzmann)
    bWien: 2.897771955e-3,        // m·K (desplazamiento de Wien)
    eV: 1.602176634e-19,          // J
    muB: 9.2740100783e-24,        // J/T (magnetón de Bohr)
    Msol: 1.98847e30,             // kg (masa solar nominal)
    Rtierra: 6.371e6,             // m (radio medio de la Tierra)
    Mtierra: 5.9722e24,           // kg
    UA: 1.495978707e11            // m (unidad astronómica, exacta)
  };

  window.Num = N;
})();

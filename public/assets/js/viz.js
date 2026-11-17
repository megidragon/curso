/* ==========================================================================
   viz.js — Gráficos interactivos 2D/3D en canvas, animación y controles.
   API pública: window.Viz
     new Viz.Plot2D(contenedor, opciones)   gráfico 2D (funciones, curvas, vectores, campos, mapas de calor, contornos)
     new Viz.Plot3D(contenedor, opciones)   escena 3D rotable (curvas, vectores, superficies)
     Viz.anim(fn, opciones)                 bucle de animación con play/pausa (se pausa fuera de pantalla)
     Viz.panel(contenedor)                  constructor de controles (deslizadores, selectores, botones, lecturas)
     Viz.color(i), Viz.css(var), Viz.alpha(color, a), Viz.colormap(nombre, t)
   Todas las coordenadas de dibujo son "del mundo" (unidades físicas), salvo tamaños en píxeles (grosor, radio de puntos, fuente).
   ========================================================================== */
(function () {
  'use strict';
  const V = {};
  const DPR = function () { return Math.min(window.devicePixelRatio || 1, 2.5); };
  const instancias = new Set();

  /* ---------- Colores ---------- */
  let cacheColores = null;
  function leerColores() {
    const cs = getComputedStyle(document.documentElement);
    const g = function (n, d) { const v = cs.getPropertyValue(n).trim(); return v || d; };
    cacheColores = {
      bg: g('--plot-bg', '#fff'), grid: g('--plot-grid', '#eee'), grid2: g('--plot-grid-2', '#f6f6f6'),
      axis: g('--plot-axis', '#555'), text: g('--plot-text', '#333'), primary: g('--primary', '#4338ca'),
      ok: g('--ok', '#15803d'), err: g('--err', '#b91c1c'), muted: g('--text-3', '#777'),
      s: [g('--s1', '#2563eb'), g('--s2', '#dc2626'), g('--s3', '#16a34a'), g('--s4', '#d97706'), g('--s5', '#7c3aed'), g('--s6', '#0891b2'), g('--s7', '#db2777'), g('--s8', '#475569')],
      font: (getComputedStyle(document.body || document.documentElement).fontFamily || 'system-ui, sans-serif'),
      oscuro: document.documentElement.getAttribute('data-tema') === 'oscuro'
    };
    return cacheColores;
  }
  function col() { return cacheColores || leerColores(); }
  V.colores = function () { return col(); };
  V.css = function (nombre) { return getComputedStyle(document.documentElement).getPropertyValue(nombre).trim(); };
  /** i-ésimo color de serie (cíclico). También acepta nombres: 'azul','rojo','verde','naranja','violeta','cian','rosa','gris','texto','eje','tenue'. */
  V.color = function (i) {
    const c = col();
    if (typeof i === 'string') {
      const m = { azul: 0, rojo: 1, verde: 2, naranja: 3, violeta: 4, cian: 5, rosa: 6, gris: 7 };
      if (i in m) return c.s[m[i]];
      if (i === 'texto') return c.text; if (i === 'eje') return c.axis; if (i === 'tenue') return c.muted; if (i === 'fondo') return c.bg; if (i === 'primario') return c.primary;
      return i;
    }
    return c.s[((i % 8) + 8) % 8];
  };
  function resolverColor(x, def) { if (x === undefined || x === null) return def; if (typeof x === 'number') return V.color(x); return V.color(x); }
  function hexARgb(h) {
    h = h.trim();
    if (h.startsWith('rgb')) { const m = h.match(/[\d.]+/g); return [+m[0], +m[1], +m[2]]; }
    h = h.replace('#', '');
    if (h.length === 3) h = h.split('').map(function (c) { return c + c; }).join('');
    const n = parseInt(h.slice(0, 6), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  V.alpha = function (c, a) { const r = hexARgb(V.color(c)); return 'rgba(' + r[0] + ',' + r[1] + ',' + r[2] + ',' + a + ')'; };
  V.mezclar = function (c1, c2, t) { const a = hexARgb(V.color(c1)), b = hexARgb(V.color(c2)); return 'rgb(' + Math.round(a[0] + (b[0] - a[0]) * t) + ',' + Math.round(a[1] + (b[1] - a[1]) * t) + ',' + Math.round(a[2] + (b[2] - a[2]) * t) + ')'; };

  const MAPAS = {
    viridis: ['#440154', '#482878', '#3e4989', '#31688e', '#26828e', '#1f9e89', '#35b779', '#6ece58', '#b5de2b', '#fde725'],
    magma: ['#000004', '#180f3d', '#440f76', '#721f81', '#9e2f7f', '#cd4071', '#f1605d', '#fd9668', '#feca8d', '#fcfdbf'],
    inferno: ['#000004', '#1b0c41', '#4a0c6b', '#781c6d', '#a52c60', '#cf4446', '#ed6925', '#fb9b06', '#f7d13d', '#fcffa4'],
    coolwarm: ['#3b4cc0', '#6282ea', '#8db0fe', '#b8d0f9', '#dddddd', '#f5c4ad', '#f49a7b', '#de604d', '#b40426'],
    azulrojo: ['#2166ac', '#4393c3', '#92c5de', '#d1e5f0', '#f7f7f7', '#fddbc7', '#f4a582', '#d6604d', '#b2182b'],
    gris: ['#111111', '#eeeeee']
  };
  const MAPAS_RGB = {};
  Object.keys(MAPAS).forEach(function (k) { MAPAS_RGB[k] = MAPAS[k].map(hexARgb); });
  /** Devuelve [r,g,b] (0–255) para t ∈ [0,1]. nombre: viridis, magma, inferno, coolwarm, azulrojo, gris, fase (cíclico). */
  V.colormapRGB = function (nombre, t) {
    if (!isFinite(t)) t = 0;
    if (nombre === 'fase') { return hslARgb(((t % 1) + 1) % 1, 0.75, 0.55); }
    const m = MAPAS_RGB[nombre] || MAPAS_RGB.viridis;
    t = t < 0 ? 0 : (t > 1 ? 1 : t);
    const x = t * (m.length - 1), i = Math.min(m.length - 2, Math.floor(x)), f = x - i;
    const a = m[i], b = m[i + 1];
    return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
  };
  V.colormap = function (nombre, t) { const c = V.colormapRGB(nombre, t); return 'rgb(' + (c[0] | 0) + ',' + (c[1] | 0) + ',' + (c[2] | 0) + ')'; };
  function hslARgb(h, s, l) {
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
    const f = function (t) { t = ((t % 1) + 1) % 1; if (t < 1 / 6) return p + (q - p) * 6 * t; if (t < 1 / 2) return q; if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6; return p; };
    return [255 * f(h + 1 / 3), 255 * f(h), 255 * f(h - 1 / 3)];
  }

  if (window.Curso) window.Curso.on('tema', function () {
    cacheColores = null;
    setTimeout(function () { leerColores(); instancias.forEach(function (p) { try { p.redraw(); } catch (e) { /* ignore */ } }); }, 30);
  });

  function $(t) {
    const e = typeof t === 'string' ? document.querySelector(t) : t;
    if (!e) throw new Error('Viz: no se encontró el contenedor ' + t);
    return e;
  }
  function fmtTick(v, paso) {
    if (Math.abs(v) < paso * 1e-6) return '0';
    const av = Math.abs(v);
    if (av >= 1e5 || av < 1e-3) {
      const s = v.toExponential(1).replace('e+', 'e');
      return s.replace('-', '−');
    }
    const dec = Math.max(0, Math.min(6, -Math.floor(Math.log10(paso) + 1e-9)));
    return v.toFixed(dec).replace('-', '−');
  }
  function pasoBonito(rango, n) {
    const bruto = rango / Math.max(1, n), e = Math.pow(10, Math.floor(Math.log10(bruto))), f = bruto / e;
    return (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * e;
  }
  function fraccionPi(v) {
    const k = Math.round(v / (Math.PI / 12));
    if (k === 0) return '0';
    const g = function (a, b) { return b ? g(b, a % b) : a; };
    let num = k, den = 12; const d = g(Math.abs(num), den); num /= d; den /= d;
    const s = num < 0 ? '−' : ''; num = Math.abs(num);
    return s + (num === 1 ? '' : num) + 'π' + (den === 1 ? '' : '/' + den);
  }

  /** Contenido de una etiqueta superpuesta: HTML o LaTeX (con o sin delimitadores $…$; admite texto mixto). */
  function ponerContenido(e, contenido, esTex) {
    const listo = !!(window.Curso && window.Curso.katexListo());
    const clave = (esTex ? 'T:' : 'H:') + contenido;
    if (e._clave === clave && (!esTex || e._katex === listo)) return;
    e._clave = clave; e._katex = listo;
    if (!esTex || !window.Curso) { e.innerHTML = contenido; return; }
    if (/\$|\\\(/.test(contenido)) { e.textContent = contenido; window.Curso.renderMath(e); }
    else e.innerHTML = window.Curso.tex(contenido);
  }

  /** Propiedad `draw` que redibuja sola al asignarla (tras el código síncrono en curso). */
  function accesorDraw(obj, inicial) {
    let f = inicial || null, pendiente = false;
    Object.defineProperty(obj, 'draw', {
      get: function () { return f; },
      set: function (g) {
        f = g;
        if (pendiente) return;
        pendiente = true;
        Promise.resolve().then(function () { pendiente = false; try { obj.redraw(); } catch (e) { (window.__cursoErrores || []).push('draw: ' + e.message); console.error(e); } });
      },
      configurable: true
    });
  }

  /* ========================================================================
     Plot2D
     ======================================================================== */
  function Plot2D(target, opciones) {
    const o = this.o = Object.assign({
      xmin: -5, xmax: 5, ymin: -5, ymax: 5, height: 340, aspect: null, maxHeight: 640,
      equal: false, axes: 'box', grid: true, minor: false, ticks: true,
      xlabel: '', ylabel: '', title: '', xticks: null, yticks: null, xfmt: null, yfmt: null,
      zoom: false, pan: false, coords: false, help: null, fondo: true, clip: true
    }, opciones || {});
    this.host = $(target);
    this.wrap = document.createElement('div');
    this.wrap.className = 'viz viz-2d';
    this.canvas = document.createElement('canvas');
    this.wrap.appendChild(this.canvas);
    this.host.appendChild(this.wrap);
    this.ctx = this.canvas.getContext('2d');
    this.view = { xmin: o.xmin, xmax: o.xmax, ymin: o.ymin, ymax: o.ymax };
    this.view0 = Object.assign({}, this.view);
    accesorDraw(this, o.draw);
    this.handles = [];
    this._labels = [];
    this._nLabel = 0;
    this._clicks = [];
    this._moves = [];
    this.W = 0; this.H = 0;
    if (o.coords) { this._coordEl = document.createElement('div'); this._coordEl.className = 'viz-coord'; this.wrap.appendChild(this._coordEl); }
    const ayuda = o.help || (o.zoom ? 'rueda: zoom · arrastrar: mover · doble clic: restablecer' : null);
    if (ayuda) { const a = document.createElement('div'); a.className = 'viz-ayuda'; a.textContent = ayuda; this.wrap.appendChild(a); }
    this._eventos();
    const self = this;
    if (window.ResizeObserver) { this._ro = new ResizeObserver(function () { self._resize(); }); this._ro.observe(this.wrap); }
    else window.addEventListener('resize', function () { self._resize(); });
    instancias.add(this);
    this._resize();
  }
  Plot2D.prototype = {
    _resize: function () {
      const w = Math.round(this.wrap.clientWidth || this.host.clientWidth || 600);
      if (!w) return;
      let h = this.o.aspect ? Math.round(w * this.o.aspect) : this.o.height;
      if (this.o.maxHeight) h = Math.min(h, this.o.maxHeight);
      if (w === this.W && h === this.H) return;
      const d = DPR();
      this.W = w; this.H = h;
      this.canvas.width = Math.round(w * d); this.canvas.height = Math.round(h * d);
      this.canvas.style.height = h + 'px';
      this.ctx.setTransform(d, 0, 0, d, 0, 0);
      this.redraw();
    },
    _layout: function () {
      const o = this.o, box = o.axes === 'box';
      const m = box ? { l: 48 + (o.ylabel ? 16 : 0), r: 14, t: 12 + (o.title ? 20 : 0), b: 30 + (o.xlabel ? 16 : 0) } : { l: 2, r: 2, t: 2 + (o.title ? 20 : 0), b: 2 };
      if (o.margin) Object.assign(m, o.margin);
      this.px0 = m.l; this.py0 = m.t; this.pw = Math.max(10, this.W - m.l - m.r); this.ph = Math.max(10, this.H - m.t - m.b);
      const v = this.view;
      if (o.equal) {
        const cx = (v.xmin + v.xmax) / 2, cy = (v.ymin + v.ymax) / 2;
        const s = Math.min(this.pw / (v.xmax - v.xmin), this.ph / (v.ymax - v.ymin));
        const hx = this.pw / s / 2, hy = this.ph / s / 2;
        this.xmin = cx - hx; this.xmax = cx + hx; this.ymin = cy - hy; this.ymax = cy + hy;
      } else { this.xmin = v.xmin; this.xmax = v.xmax; this.ymin = v.ymin; this.ymax = v.ymax; }
      this.sx = this.pw / (this.xmax - this.xmin); this.sy = this.ph / (this.ymax - this.ymin);
    },
    X: function (x) { return this.px0 + (x - this.xmin) * this.sx; },
    Y: function (y) { return this.py0 + (this.ymax - y) * this.sy; },
    invX: function (px) { return this.xmin + (px - this.px0) / this.sx; },
    invY: function (py) { return this.ymax - (py - this.py0) / this.sy; },
    /** Cambia los límites de la vista (y los de "restablecer"). */
    setView: function (xmin, xmax, ymin, ymax, comoInicial) {
      this.view = { xmin: xmin, xmax: xmax, ymin: ymin, ymax: ymax };
      if (comoInicial !== false) this.view0 = Object.assign({}, this.view);
      this.redraw();
    },
    redraw: function () {
      if (!this.W) return;
      const ctx = this.ctx, c = col(), o = this.o;
      this._layout();
      ctx.save();
      ctx.clearRect(0, 0, this.W, this.H);
      if (o.fondo) { ctx.fillStyle = c.bg; ctx.fillRect(0, 0, this.W, this.H); }
      this._nLabel = 0;
      if (o.grid || o.axes) this._grid(c);
      ctx.save();
      if (o.clip) { ctx.beginPath(); ctx.rect(this.px0, this.py0, this.pw, this.ph); ctx.clip(); }
      if (o.axes === 'center') this._ejesCentro(c, false);
      try { if (this.draw) this.draw(this); }
      catch (e) { (window.__cursoErrores || []).push('Plot2D.draw: ' + e.message); console.error(e); }
      this._dibujarHandles();
      ctx.restore();
      if (o.axes === 'box') this._ejesCaja(c);
      if (o.axes === 'center') this._ejesCentro(c, true);
      if (o.title) { ctx.fillStyle = c.text; ctx.font = '600 13px ' + c.font; ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.fillText(o.title, this.px0 + this.pw / 2, 4); }
      ctx.restore();
      for (let i = this._nLabel; i < this._labels.length; i++) this._labels[i].style.display = 'none';
    },
    _ticks: function (eje) {
      const o = this.o, a = eje === 'x' ? this.xmin : this.ymin, b = eje === 'x' ? this.xmax : this.ymax;
      const len = eje === 'x' ? this.pw : this.ph;
      const esp = eje === 'x' ? o.xticks : o.yticks;
      let paso, etiqueta;
      if (esp === 'pi') {
        const opciones = [Math.PI / 6, Math.PI / 4, Math.PI / 2, Math.PI, 2 * Math.PI, 4 * Math.PI];
        paso = opciones.find(function (p) { return len / ((b - a) / p) > 48; }) || 8 * Math.PI;
        etiqueta = fraccionPi;
      } else if (typeof esp === 'number') { paso = esp; }
      else { paso = pasoBonito(b - a, Math.max(2, Math.floor(len / (eje === 'x' ? 80 : 55)))); }
      const fmt = (eje === 'x' ? o.xfmt : o.yfmt) || etiqueta || function (v) { return fmtTick(v, paso); };
      const lista = [];
      const ini = Math.ceil(a / paso - 1e-9) * paso;
      for (let v = ini; v <= b + paso * 1e-9 && lista.length < 200; v += paso) lista.push({ v: Math.abs(v) < paso * 1e-9 ? 0 : v, t: fmt(Math.abs(v) < paso * 1e-9 ? 0 : v) });
      return { paso: paso, lista: lista };
    },
    _grid: function (c) {
      const ctx = this.ctx, o = this.o;
      this._tx = this._ticks('x'); this._ty = this._ticks('y');
      if (!o.grid) return;
      ctx.save();
      ctx.beginPath(); ctx.rect(this.px0, this.py0, this.pw, this.ph); ctx.clip();
      if (o.minor) {
        ctx.strokeStyle = c.grid2; ctx.lineWidth = 1; ctx.beginPath();
        const mx = this._tx.paso / 5, my = this._ty.paso / 5;
        for (let v = Math.ceil(this.xmin / mx) * mx; v <= this.xmax; v += mx) { const X = Math.round(this.X(v)) + 0.5; ctx.moveTo(X, this.py0); ctx.lineTo(X, this.py0 + this.ph); }
        for (let v = Math.ceil(this.ymin / my) * my; v <= this.ymax; v += my) { const Y = Math.round(this.Y(v)) + 0.5; ctx.moveTo(this.px0, Y); ctx.lineTo(this.px0 + this.pw, Y); }
        ctx.stroke();
      }
      ctx.strokeStyle = c.grid; ctx.lineWidth = 1; ctx.beginPath();
      const self = this;
      this._tx.lista.forEach(function (t) { const X = Math.round(self.X(t.v)) + 0.5; ctx.moveTo(X, self.py0); ctx.lineTo(X, self.py0 + self.ph); });
      this._ty.lista.forEach(function (t) { const Y = Math.round(self.Y(t.v)) + 0.5; ctx.moveTo(self.px0, Y); ctx.lineTo(self.px0 + self.pw, Y); });
      ctx.stroke();
      ctx.restore();
    },
    _ejesCaja: function (c) {
      const ctx = this.ctx, o = this.o, self = this;
      ctx.strokeStyle = c.axis; ctx.lineWidth = 1;
      ctx.strokeRect(this.px0 + 0.5, this.py0 + 0.5, this.pw - 1, this.ph - 1);
      // ejes de cero dentro de la caja
      ctx.save(); ctx.globalAlpha = 0.55; ctx.beginPath();
      if (this.ymin < 0 && this.ymax > 0) { const Y = Math.round(this.Y(0)) + 0.5; ctx.moveTo(this.px0, Y); ctx.lineTo(this.px0 + this.pw, Y); }
      if (this.xmin < 0 && this.xmax > 0) { const X = Math.round(this.X(0)) + 0.5; ctx.moveTo(X, this.py0); ctx.lineTo(X, this.py0 + this.ph); }
      ctx.stroke(); ctx.restore();
      if (!o.ticks) return;
      ctx.fillStyle = c.text; ctx.font = '11.5px ' + c.font;
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      this._tx.lista.forEach(function (t) { const X = self.X(t.v); if (X < self.px0 - 1 || X > self.px0 + self.pw + 1) return; ctx.fillText(t.t, X, self.py0 + self.ph + 5); });
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      this._ty.lista.forEach(function (t) { const Y = self.Y(t.v); if (Y < self.py0 - 1 || Y > self.py0 + self.ph + 1) return; ctx.fillText(t.t, self.px0 - 6, Y); });
      ctx.font = '600 12.5px ' + c.font;
      if (o.xlabel) { ctx.textAlign = 'center'; ctx.textBaseline = 'bottom'; ctx.fillText(o.xlabel, this.px0 + this.pw / 2, this.H - 2); }
      if (o.ylabel) { ctx.save(); ctx.translate(12, this.py0 + this.ph / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(o.ylabel, 0, 0); ctx.restore(); }
    },
    _ejesCentro: function (c, etiquetas) {
      const ctx = this.ctx, o = this.o, self = this;
      const y0 = Math.min(Math.max(0, this.ymin), this.ymax), x0 = Math.min(Math.max(0, this.xmin), this.xmax);
      const Y0 = Math.round(this.Y(y0)) + 0.5, X0 = Math.round(this.X(x0)) + 0.5;
      if (!etiquetas) {
        ctx.strokeStyle = c.axis; ctx.fillStyle = c.axis; ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.moveTo(this.px0, Y0); ctx.lineTo(this.px0 + this.pw - 2, Y0); ctx.moveTo(X0, this.py0 + this.ph); ctx.lineTo(X0, this.py0 + 2); ctx.stroke();
        flecha(ctx, this.px0 + this.pw - 10, Y0, this.px0 + this.pw - 1, Y0, 8);
        flecha(ctx, X0, this.py0 + 10, X0, this.py0 + 1, 8);
        if (o.ticks) {
          ctx.beginPath();
          this._tx.lista.forEach(function (t) { if (t.v === 0) return; const X = self.X(t.v); ctx.moveTo(X, Y0 - 3); ctx.lineTo(X, Y0 + 3); });
          this._ty.lista.forEach(function (t) { if (t.v === 0) return; const Y = self.Y(t.v); ctx.moveTo(X0 - 3, Y); ctx.lineTo(X0 + 3, Y); });
          ctx.stroke();
        }
        return;
      }
      ctx.fillStyle = c.text; ctx.font = '11px ' + c.font;
      if (o.ticks) {
        ctx.textAlign = 'center'; ctx.textBaseline = 'top';
        this._tx.lista.forEach(function (t) { if (t.v === 0) return; const X = self.X(t.v); if (X > self.px0 + self.pw - 16) return; ctx.fillText(t.t, X, Y0 + 5); });
        ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
        this._ty.lista.forEach(function (t) { if (t.v === 0) return; const Y = self.Y(t.v); if (Y < self.py0 + 14) return; ctx.fillText(t.t, X0 - 6, Y); });
      }
      ctx.font = 'italic 600 13px ' + c.font;
      ctx.textAlign = 'right'; ctx.textBaseline = 'bottom';
      ctx.fillText(o.xlabel || 'x', this.px0 + this.pw - 4, Y0 - 5);
      ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      ctx.fillText(o.ylabel || 'y', X0 + 7, this.py0 + 2);
    },
    _estilo: function (op, defColor) {
      const ctx = this.ctx;
      op = op || {};
      ctx.strokeStyle = resolverColor(op.color, defColor || V.color(0));
      ctx.lineWidth = op.width || 2;
      ctx.setLineDash(op.dash ? (op.dash === true ? [6, 5] : op.dash) : []);
      ctx.globalAlpha = op.alpha === undefined ? 1 : op.alpha;
      ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      return op;
    },
    _fin: function () { this.ctx.setLineDash([]); this.ctx.globalAlpha = 1; },
    _cl: function (v) { return v > 1e5 ? 1e5 : (v < -1e5 ? -1e5 : v); },
    /** Gráfica de y = f(x). op: {color, width, dash, alpha, from, to, samples} */
    fn: function (f, op) {
      op = this._estilo(op);
      const ctx = this.ctx, a = op.from !== undefined ? Math.max(op.from, this.xmin) : this.xmin, b = op.to !== undefined ? Math.min(op.to, this.xmax) : this.xmax;
      if (b <= a) { this._fin(); return this; }
      const n = op.samples || Math.max(60, Math.ceil(this.pw * (b - a) / (this.xmax - this.xmin)));
      ctx.beginPath();
      let pen = false, prevY = null;
      const alto = this.ph, top = this.py0, bot = this.py0 + this.ph;
      for (let i = 0; i <= n; i++) {
        const x = a + (b - a) * i / n;
        let y; try { y = f(x); } catch (e) { y = NaN; }
        if (typeof y !== 'number' || !isFinite(y)) { pen = false; prevY = null; continue; }
        const Y = this.Y(y);
        if (pen && prevY !== null && Math.abs(Y - prevY) > 3 * alto && ((prevY < top && Y > bot) || (prevY > bot && Y < top))) pen = false;
        if (!pen) { ctx.moveTo(this.X(x), this._cl(Y)); pen = true; } else ctx.lineTo(this.X(x), this._cl(Y));
        prevY = Y;
      }
      ctx.stroke();
      this._fin();
      return this;
    },
    /** Curva paramétrica: fp(t) → [x, y]. */
    param: function (fp, t0, t1, op) {
      op = this._estilo(op);
      const n = op.samples || 400, ctx = this.ctx;
      ctx.beginPath(); let pen = false;
      for (let i = 0; i <= n; i++) {
        const p = fp(t0 + (t1 - t0) * i / n);
        if (!p || !isFinite(p[0]) || !isFinite(p[1])) { pen = false; continue; }
        const X = this._cl(this.X(p[0])), Y = this._cl(this.Y(p[1]));
        if (!pen) { ctx.moveTo(X, Y); pen = true; } else ctx.lineTo(X, Y);
      }
      if (op.cerrar) ctx.closePath();
      if (op.fill !== undefined && op.fill !== null && op.fill !== false) { this.ctx.fillStyle = resolverColor(op.fill); const ga = ctx.globalAlpha; ctx.globalAlpha = op.fillAlpha === undefined ? 0.2 : op.fillAlpha; ctx.fill(); ctx.globalAlpha = ga; }
      ctx.stroke(); this._fin();
      return this;
    },
    /** Polilínea: pts = [[x,y], ...] o dos arrays xs, ys. */
    path: function (pts, op, ys) {
      if (ys) { const xs = pts; pts = xs.map(function (x, i) { return [x, ys[i]]; }); op = op || {}; }
      op = this._estilo(op);
      const ctx = this.ctx; ctx.beginPath(); let pen = false;
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        if (!p || !isFinite(p[0]) || !isFinite(p[1])) { pen = false; continue; }
        const X = this._cl(this.X(p[0])), Y = this._cl(this.Y(p[1]));
        if (!pen) { ctx.moveTo(X, Y); pen = true; } else ctx.lineTo(X, Y);
      }
      if (op.cerrar) ctx.closePath();
      if (op.fill !== undefined && op.fill !== null && op.fill !== false) { ctx.fillStyle = resolverColor(op.fill); const ga = ctx.globalAlpha; ctx.globalAlpha = op.fillAlpha === undefined ? 0.2 : op.fillAlpha; ctx.fill(); ctx.globalAlpha = ga; }
      if (op.width !== 0) ctx.stroke();
      this._fin();
      return this;
    },
    line: function (x1, y1, x2, y2, op) {
      op = this._estilo(op, col().axis);
      const ctx = this.ctx; ctx.beginPath(); ctx.moveTo(this.X(x1), this.Y(y1)); ctx.lineTo(this.X(x2), this.Y(y2)); ctx.stroke(); this._fin();
      return this;
    },
    hline: function (y, op) { return this.line(this.xmin, y, this.xmax, y, Object.assign({ width: 1.2, dash: true }, op)); },
    vline: function (x, op) { return this.line(x, this.ymin, x, this.ymax, Object.assign({ width: 1.2, dash: true }, op)); },
    /** Flecha de (x1,y1) a (x2,y2). op: {color, width, head (px), dash} */
    arrow: function (x1, y1, x2, y2, op) {
      op = this._estilo(op);
      const ctx = this.ctx, X1 = this.X(x1), Y1 = this.Y(y1), X2 = this.X(x2), Y2 = this.Y(y2);
      const L = Math.hypot(X2 - X1, Y2 - Y1);
      if (L < 0.5) { this._fin(); return this; }
      const head = Math.min(op.head || (7 + 2 * (op.width || 2)), L * 0.6);
      const ux = (X2 - X1) / L, uy = (Y2 - Y1) / L;
      ctx.beginPath(); ctx.moveTo(X1, Y1); ctx.lineTo(X2 - ux * head * 0.7, Y2 - uy * head * 0.7); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = ctx.strokeStyle;
      flecha(ctx, X1, Y1, X2, Y2, head);
      this._fin();
      return this;
    },
    /** Vector con origen (x,y) y componentes (vx,vy). */
    vector: function (x, y, vx, vy, op) { return this.arrow(x, y, x + vx, y + vy, op); },
    point: function (x, y, op) {
      op = op || {};
      const ctx = this.ctx, r = op.r || op.radius || 4.5, c = resolverColor(op.color, V.color(0));
      ctx.globalAlpha = op.alpha === undefined ? 1 : op.alpha;
      ctx.beginPath(); ctx.arc(this.X(x), this.Y(y), r, 0, 2 * Math.PI);
      if (op.hueco) { ctx.fillStyle = col().bg; ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = 2; ctx.stroke(); }
      else { ctx.fillStyle = c; ctx.fill(); if (op.borde !== false) { ctx.strokeStyle = col().bg; ctx.lineWidth = 1.5; ctx.stroke(); } }
      ctx.globalAlpha = 1;
      if (op.label) this.text(op.label, x, y, { dx: op.ldx === undefined ? 8 : op.ldx, dy: op.ldy === undefined ? -10 : op.ldy, align: 'left', color: op.labelColor || c, size: op.labelSize || 12.5, bold: true });
      return this;
    },
    points: function (pts, op) { const self = this; pts.forEach(function (p) { self.point(p[0], p[1], op); }); return this; },
    /** Círculo de radio r (mundo). op: {color, fill, fillAlpha, width} */
    circle: function (cx, cy, r, op) {
      op = this._estilo(op);
      const ctx = this.ctx; ctx.beginPath();
      ctx.ellipse(this.X(cx), this.Y(cy), Math.abs(r * this.sx), Math.abs(r * this.sy), 0, 0, 2 * Math.PI);
      if (op.fill !== undefined && op.fill !== null && op.fill !== false) { ctx.fillStyle = resolverColor(op.fill); const ga = ctx.globalAlpha; ctx.globalAlpha = op.fillAlpha === undefined ? 0.2 : op.fillAlpha; ctx.fill(); ctx.globalAlpha = ga; }
      if (op.width !== 0) ctx.stroke();
      this._fin(); return this;
    },
    rect: function (x, y, w, h, op) { return this.path([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], Object.assign({ cerrar: true }, op)); },
    polygon: function (pts, op) { return this.path(pts, Object.assign({ cerrar: true }, op)); },
    /** Texto en el lienzo. op: {color, size, bold, italic, align, baseline, dx, dy, bg} */
    text: function (str, x, y, op) {
      op = op || {};
      const ctx = this.ctx, c = col();
      ctx.font = (op.italic ? 'italic ' : '') + (op.bold ? '600 ' : '') + (op.size || 13) + 'px ' + c.font;
      ctx.textAlign = op.align || 'center'; ctx.textBaseline = op.baseline || 'middle';
      const X = this.X(x) + (op.dx || 0), Y = this.Y(y) + (op.dy || 0);
      if (op.bg) {
        const w = ctx.measureText(str).width, h = (op.size || 13) + 4;
        let bx = X - (ctx.textAlign === 'center' ? w / 2 : ctx.textAlign === 'right' ? w : 0) - 3;
        ctx.fillStyle = op.bg === true ? V.alpha(c.bg, 0.85) : op.bg; ctx.fillRect(bx, Y - h / 2, w + 6, h);
      }
      ctx.fillStyle = resolverColor(op.color, c.text);
      ctx.globalAlpha = op.alpha === undefined ? 1 : op.alpha;
      ctx.fillText(str, X, Y);
      ctx.globalAlpha = 1;
      return this;
    },
    /** Etiqueta HTML superpuesta (admite LaTeX con op.tex = true). Se reutiliza en cada redibujado. */
    label: function (contenido, x, y, op) {
      op = op || {};
      let e = this._labels[this._nLabel];
      if (!e) { e = document.createElement('div'); e.className = 'viz-etiqueta'; this.wrap.appendChild(e); this._labels.push(e); }
      this._nLabel++;
      ponerContenido(e, contenido, op.tex);
      const ax = op.align === 'left' ? '0%' : op.align === 'right' ? '-100%' : '-50%';
      const ay = op.valign === 'top' ? '0%' : op.valign === 'bottom' ? '-100%' : '-50%';
      e.style.transform = 'translate(' + ax + ',' + ay + ')';
      e.style.left = (this.X(x) + (op.dx || 0)) + 'px';
      e.style.top = (this.Y(y) + (op.dy || 0)) + 'px';
      e.style.color = op.color ? resolverColor(op.color) : '';
      e.style.fontSize = op.size ? op.size + 'px' : '';
      e.style.display = '';
      return this;
    },
    /** Relleno entre f y g en [a, b]. */
    fillBetween: function (f, g, a, b, op) {
      op = op || {};
      a = Math.max(a, this.xmin); b = Math.min(b, this.xmax);
      if (b <= a) return this;
      const n = op.samples || Math.max(40, Math.ceil(this.pw * (b - a) / (this.xmax - this.xmin) / 2));
      const ctx = this.ctx; ctx.beginPath();
      for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; const y = f(x); ctx[i ? 'lineTo' : 'moveTo'](this.X(x), this._cl(this.Y(isFinite(y) ? y : 0))); }
      for (let i = n; i >= 0; i--) { const x = a + (b - a) * i / n; const y = g(x); ctx.lineTo(this.X(x), this._cl(this.Y(isFinite(y) ? y : 0))); }
      ctx.closePath();
      ctx.fillStyle = resolverColor(op.color, V.color(0));
      ctx.globalAlpha = op.alpha === undefined ? 0.22 : op.alpha;
      ctx.fill(); ctx.globalAlpha = 1;
      return this;
    },
    area: function (f, a, b, op) { return this.fillBetween(f, function () { return 0; }, a, b, op); },
    /** Barras (histogramas): centros xs, alturas hs, anchura w. */
    bars: function (xs, hs, w, op) {
      op = op || {};
      const ctx = this.ctx, c = resolverColor(op.color, V.color(0));
      for (let i = 0; i < xs.length; i++) {
        const X1 = this.X(xs[i] - w / 2), X2 = this.X(xs[i] + w / 2), Y0 = this.Y(op.base || 0), Y1 = this.Y(hs[i]);
        ctx.fillStyle = V.alpha(c, op.alpha === undefined ? 0.55 : op.alpha);
        ctx.fillRect(X1 + 0.5, Math.min(Y0, Y1), Math.max(1, X2 - X1 - 1), Math.abs(Y1 - Y0));
        if (op.borde !== false) { ctx.strokeStyle = c; ctx.lineWidth = 1; ctx.strokeRect(X1 + 0.5, Math.min(Y0, Y1), Math.max(1, X2 - X1 - 1), Math.abs(Y1 - Y0)); }
      }
      return this;
    },
    /** Campo vectorial F(x,y) → [vx, vy]. op: {n (flechas a lo ancho), normalize, color, colormap, scale, width} */
    vectorField: function (F, op) {
      op = op || {};
      const n = op.n || 18, dx = (this.xmax - this.xmin) / n, ny = Math.max(2, Math.round((this.ymax - this.ymin) / dx));
      const dy = (this.ymax - this.ymin) / ny, datos = [];
      let maxM = 0;
      for (let i = 0; i < n; i++) for (let j = 0; j < ny; j++) {
        const x = this.xmin + (i + 0.5) * dx, y = this.ymin + (j + 0.5) * dy;
        let v; try { v = F(x, y); } catch (e) { v = null; }
        if (!v || !isFinite(v[0]) || !isFinite(v[1])) continue;
        const m = Math.hypot(v[0], v[1]);
        if (m > maxM) maxM = m;
        datos.push([x, y, v[0], v[1], m]);
      }
      if (!maxM) return this;
      const lmax = 0.85 * Math.min(dx, dy), self = this;
      const mref = op.maxRef || maxM;
      datos.forEach(function (d) {
        const m = d[4]; if (m < 1e-12) return;
        let L = op.normalize ? lmax : lmax * Math.min(1, m / mref) * (op.scale || 1);
        if (op.normalize === 'log') L = lmax * (0.35 + 0.65 * Math.log(1 + 9 * Math.min(1, m / mref)) / Math.log(10));
        if (L < lmax * 0.12) L = lmax * 0.12;
        const ux = d[2] / m, uy = d[3] / m;
        const colr = op.colormap ? V.colormap(op.colormap, Math.min(1, m / mref)) : resolverColor(op.color, col().axis);
        self.arrow(d[0] - ux * L / 2, d[1] - uy * L / 2, d[0] + ux * L / 2, d[1] + uy * L / 2, { color: colr, width: op.width || 1.4, head: op.head || 6, alpha: op.alpha });
      });
      return this;
    },
    /** Líneas de corriente de F. op: {n (semillas por eje), color, width, alpha, pasos, flechas} */
    streamlines: function (F, op) {
      op = op || {};
      const n = op.n || 12, self = this, ctx = this.ctx;
      const lx = this.xmax - this.xmin, ly = this.ymax - this.ymin, ds = Math.min(lx, ly) / 120, pasos = op.pasos || 300;
      const G = 40, ocupado = new Uint8Array(G * G);
      const celda = function (x, y) { const i = Math.floor((x - self.xmin) / lx * G), j = Math.floor((y - self.ymin) / ly * G); return (i < 0 || j < 0 || i >= G || j >= G) ? -1 : j * G + i; };
      const dentro = function (x, y) { return x >= self.xmin && x <= self.xmax && y >= self.ymin && y <= self.ymax; };
      const dir = function (x, y) { let v; try { v = F(x, y); } catch (e) { return null; } if (!v) return null; const m = Math.hypot(v[0], v[1]); if (!isFinite(m) || m < 1e-12) return null; return [v[0] / m, v[1] / m]; };
      this._estilo({ color: op.color === undefined ? col().axis : op.color, width: op.width || 1.3, alpha: op.alpha === undefined ? 0.8 : op.alpha });
      const sx = lx / n, sy = ly / n;
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        const x0 = this.xmin + (i + 0.5) * sx, y0 = this.ymin + (j + 0.5) * sy;
        const c0 = celda(x0, y0); if (c0 < 0 || ocupado[c0]) continue;
        const linea = [];
        [1, -1].forEach(function (sgn) {
          let x = x0, y = y0; const tramo = [];
          const propias = new Set();
          for (let k = 0; k < pasos; k++) {
            const d1 = dir(x, y); if (!d1) break;
            const xm = x + sgn * d1[0] * ds / 2, ym = y + sgn * d1[1] * ds / 2;
            const d2 = dir(xm, ym); if (!d2) break;
            x += sgn * d2[0] * ds; y += sgn * d2[1] * ds;
            if (!dentro(x, y)) break;
            const cc = celda(x, y);
            if (ocupado[cc] && !propias.has(cc)) break;
            propias.add(cc);
            tramo.push([x, y]);
          }
          propias.forEach(function (cc) { ocupado[cc] = 1; });
          if (sgn === 1) linea.push.apply(linea, tramo); else linea.unshift.apply(linea, tramo.reverse());
          if (sgn === 1) linea.unshift([x0, y0]);
        });
        if (linea.length < 4) continue;
        ctx.beginPath();
        linea.forEach(function (p, k) { ctx[k ? 'lineTo' : 'moveTo'](self.X(p[0]), self.Y(p[1])); });
        ctx.stroke();
        if (op.flechas !== false && linea.length > 10) {
          const k = Math.floor(linea.length / 2), a = linea[k - 1], b = linea[k + 1];
          ctx.fillStyle = ctx.strokeStyle;
          flecha(ctx, this.X(a[0]), this.Y(a[1]), this.X(b[0]), this.Y(b[1]), 7);
        }
      }
      this._fin();
      return this;
    },
    /** Mapa de calor de f(x,y). op: {colormap, min, max, res (px por celda), alpha, simetrico} → devuelve {min, max} */
    heatmap: function (f, op) {
      op = op || {};
      const res = op.res || 4, nx = Math.max(2, Math.ceil(this.pw / res)), ny = Math.max(2, Math.ceil(this.ph / res));
      const vals = new Float64Array(nx * ny);
      let mn = Infinity, mx = -Infinity;
      for (let j = 0; j < ny; j++) {
        const y = this.ymax - (j + 0.5) / ny * (this.ymax - this.ymin);
        for (let i = 0; i < nx; i++) {
          const x = this.xmin + (i + 0.5) / nx * (this.xmax - this.xmin);
          let v; try { v = f(x, y); } catch (e) { v = NaN; }
          vals[j * nx + i] = v;
          if (isFinite(v)) { if (v < mn) mn = v; if (v > mx) mx = v; }
        }
      }
      let lo = op.min !== undefined ? op.min : mn, hi = op.max !== undefined ? op.max : mx;
      if (op.simetrico) { const m = Math.max(Math.abs(lo), Math.abs(hi)); lo = -m; hi = m; }
      if (!(hi > lo)) hi = lo + 1;
      if (!this._off) { this._off = document.createElement('canvas'); }
      const off = this._off; off.width = nx; off.height = ny;
      const octx = off.getContext('2d'), img = octx.createImageData(nx, ny), mapa = op.colormap || 'viridis';
      for (let k = 0; k < nx * ny; k++) {
        const v = vals[k];
        if (!isFinite(v)) { img.data[4 * k + 3] = 0; continue; }
        const t = op.transform ? op.transform((v - lo) / (hi - lo)) : (v - lo) / (hi - lo);
        const c = V.colormapRGB(mapa, t);
        img.data[4 * k] = c[0]; img.data[4 * k + 1] = c[1]; img.data[4 * k + 2] = c[2]; img.data[4 * k + 3] = 255;
      }
      octx.putImageData(img, 0, 0);
      const ctx = this.ctx;
      ctx.imageSmoothingEnabled = op.suave !== false;
      ctx.globalAlpha = op.alpha === undefined ? 1 : op.alpha;
      ctx.drawImage(off, this.px0, this.py0, this.pw, this.ph);
      ctx.globalAlpha = 1;
      return { min: lo, max: hi };
    },
    /** Curvas de nivel de f(x,y). levels: array o número de niveles. op: {color, width, n (resolución), colormap} */
    contour: function (f, levels, op) {
      op = op || {};
      const n = op.n || 70, nx = n, ny = Math.max(10, Math.round(n * this.ph / this.pw));
      const xs = [], ys = [], v = [];
      for (let i = 0; i <= nx; i++) xs.push(this.xmin + (this.xmax - this.xmin) * i / nx);
      for (let j = 0; j <= ny; j++) ys.push(this.ymin + (this.ymax - this.ymin) * j / ny);
      let mn = Infinity, mx = -Infinity;
      for (let j = 0; j <= ny; j++) { v.push([]); for (let i = 0; i <= nx; i++) { let z; try { z = f(xs[i], ys[j]); } catch (e) { z = NaN; } v[j].push(z); if (isFinite(z)) { mn = Math.min(mn, z); mx = Math.max(mx, z); } } }
      if (typeof levels === 'number' || !levels) { const k = levels || 10; levels = []; for (let i = 1; i <= k; i++) levels.push(mn + (mx - mn) * i / (k + 1)); }
      const ctx = this.ctx, self = this;
      levels.forEach(function (L, li) {
        const c = op.colormap ? V.colormap(op.colormap, levels.length > 1 ? li / (levels.length - 1) : 0.5) : resolverColor(op.color, col().axis);
        self._estilo({ color: c, width: op.width || 1.4, alpha: op.alpha, dash: op.dash });
        ctx.beginPath();
        for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
          const a = v[j][i], b = v[j][i + 1], cc = v[j + 1][i + 1], d = v[j + 1][i];
          if (!(isFinite(a) && isFinite(b) && isFinite(cc) && isFinite(d))) continue;
          let idx = 0; if (a > L) idx |= 1; if (b > L) idx |= 2; if (cc > L) idx |= 4; if (d > L) idx |= 8;
          if (idx === 0 || idx === 15) continue;
          const x0 = xs[i], x1 = xs[i + 1], y0 = ys[j], y1 = ys[j + 1];
          const pB = [x0 + (x1 - x0) * (L - a) / (b - a), y0], pR = [x1, y0 + (y1 - y0) * (L - b) / (cc - b)];
          const pT = [x0 + (x1 - x0) * (L - d) / (cc - d), y1], pL = [x0, y0 + (y1 - y0) * (L - a) / (d - a)];
          const seg = function (p, q) { ctx.moveTo(self.X(p[0]), self.Y(p[1])); ctx.lineTo(self.X(q[0]), self.Y(q[1])); };
          switch (idx) {
            case 1: case 14: seg(pL, pB); break;
            case 2: case 13: seg(pB, pR); break;
            case 3: case 12: seg(pL, pR); break;
            case 4: case 11: seg(pR, pT); break;
            case 6: case 9: seg(pB, pT); break;
            case 7: case 8: seg(pL, pT); break;
            case 5: seg(pL, pT); seg(pB, pR); break;
            case 10: seg(pL, pB); seg(pR, pT); break;
          }
        }
        ctx.stroke();
      });
      this._fin();
      return { min: mn, max: mx, levels: levels };
    },
    /** Leyenda HTML bajo el gráfico. items: [{label, color, dash, punto}] (label admite LaTeX con $...$). */
    legend: function (items) {
      if (!this._leg) { this._leg = document.createElement('div'); this._leg.className = 'leyenda'; this.host.appendChild(this._leg); }
      this._legItems = items;
      const pintar = function (self) {
        self._leg.innerHTML = items.map(function (it) {
          const c = resolverColor(it.color, V.color(0));
          const estilo = it.dash ? 'background: repeating-linear-gradient(90deg,' + c + ' 0 5px, transparent 5px 9px)' : 'background:' + c;
          return '<span><i class="' + (it.punto ? 'punto' : '') + '" style="' + estilo + '"></i>' + it.label + '</span>';
        }).join('');
        if (window.Curso) window.Curso.renderMath(self._leg);
      };
      pintar(this);
      const self = this;
      if (!this._legTema && window.Curso) { this._legTema = true; window.Curso.on('tema', function () { setTimeout(function () { pintar(self); }, 40); }); }
      return this;
    },
    /** Punto arrastrable. h: {x, y, r, color, onDrag(x,y,h), constrain(x,y) → [x,y], label, snap} */
    handle: function (h) {
      h = Object.assign({ r: 7, color: 1 }, h);
      this.handles.push(h);
      this.wrap.style.touchAction = 'none';
      this.redraw();
      return h;
    },
    _dibujarHandles: function () {
      const ctx = this.ctx, self = this;
      this.handles.forEach(function (h) {
        if (h.visible === false) return;
        const X = self.X(h.x), Y = self.Y(h.y), c = resolverColor(h.color);
        ctx.beginPath(); ctx.arc(X, Y, h.r + 5, 0, 2 * Math.PI); ctx.fillStyle = V.alpha(c, h._activo ? 0.3 : 0.15); ctx.fill();
        ctx.beginPath(); ctx.arc(X, Y, h.r, 0, 2 * Math.PI); ctx.fillStyle = c; ctx.fill();
        ctx.strokeStyle = col().bg; ctx.lineWidth = 2; ctx.stroke();
        if (h.label) self.text(h.label, h.x, h.y, { dx: h.r + 6, dy: -h.r - 6, align: 'left', bold: true, color: c, size: 13 });
      });
    },
    onClick: function (fn) { this._clicks.push(fn); return this; },
    onMove: function (fn) { this._moves.push(fn); return this; },
    _eventos: function () {
      const self = this, cv = this.canvas;
      let arrastre = null, pan = null;
      const pos = function (e) { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
      const buscar = function (p) {
        let mejor = null, dmin = Infinity;
        self.handles.forEach(function (h) { if (h.visible === false || h.fijo) return; const d = Math.hypot(self.X(h.x) - p[0], self.Y(h.y) - p[1]); if (d < h.r + 10 && d < dmin) { dmin = d; mejor = h; } });
        return mejor;
      };
      cv.addEventListener('pointerdown', function (e) {
        const p = pos(e), h = buscar(p);
        if (h) { arrastre = h; h._activo = true; cv.setPointerCapture(e.pointerId); e.preventDefault(); self.redraw(); return; }
        if (self.o.pan || self.o.zoom) { pan = { p: p, v: Object.assign({}, self.view) }; cv.setPointerCapture(e.pointerId); cv.style.cursor = 'grabbing'; }
        self._clicks.forEach(function (fn) { fn(self.invX(p[0]), self.invY(p[1]), e); });
      });
      cv.addEventListener('pointermove', function (e) {
        const p = pos(e), x = self.invX(p[0]), y = self.invY(p[1]);
        if (self._coordEl) self._coordEl.textContent = '(' + fmtTick(x, (self.xmax - self.xmin) / 1000) + ', ' + fmtTick(y, (self.ymax - self.ymin) / 1000) + ')';
        if (arrastre) {
          let nx = x, ny = y;
          if (arrastre.snap) { nx = Math.round(nx / arrastre.snap) * arrastre.snap; ny = Math.round(ny / arrastre.snap) * arrastre.snap; }
          if (arrastre.constrain) { const c = arrastre.constrain(nx, ny); nx = c[0]; ny = c[1]; }
          arrastre.x = nx; arrastre.y = ny;
          if (arrastre.onDrag) arrastre.onDrag(nx, ny, arrastre);
          self.redraw();
          return;
        }
        if (pan) {
          const dx = (p[0] - pan.p[0]) / self.sx, dy = (p[1] - pan.p[1]) / self.sy;
          self.view = { xmin: pan.v.xmin - dx, xmax: pan.v.xmax - dx, ymin: pan.v.ymin + dy, ymax: pan.v.ymax + dy };
          self.redraw();
          return;
        }
        cv.style.cursor = buscar(p) ? 'grab' : (self.o.pan || self.o.zoom ? 'move' : 'crosshair');
        self._moves.forEach(function (fn) { fn(x, y, e); });
      });
      const soltar = function () { if (arrastre) { arrastre._activo = false; if (arrastre.onEnd) arrastre.onEnd(arrastre); arrastre = null; self.redraw(); } pan = null; cv.style.cursor = ''; };
      cv.addEventListener('pointerup', soltar);
      cv.addEventListener('pointercancel', soltar);
      cv.addEventListener('pointerleave', function () { if (self._coordEl) self._coordEl.textContent = ''; });
      if (this.o.zoom) {
        this.wrap.style.touchAction = 'none';
        cv.addEventListener('wheel', function (e) {
          e.preventDefault();
          const p = pos(e), x = self.invX(p[0]), y = self.invY(p[1]), k = Math.exp(e.deltaY * 0.0015);
          const v = self.view;
          self.view = { xmin: x + (v.xmin - x) * k, xmax: x + (v.xmax - x) * k, ymin: y + (v.ymin - y) * k, ymax: y + (v.ymax - y) * k };
          self.redraw();
        }, { passive: false });
        cv.addEventListener('dblclick', function () { self.view = Object.assign({}, self.view0); self.redraw(); });
      }
    },
    destroy: function () { instancias.delete(this); if (this._ro) this._ro.disconnect(); this.wrap.remove(); }
  };
  function flecha(ctx, x1, y1, x2, y2, head) {
    const a = Math.atan2(y2 - y1, x2 - x1), w = 0.42;
    ctx.beginPath(); ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - head * Math.cos(a - w), y2 - head * Math.sin(a - w));
    ctx.lineTo(x2 - head * 0.72 * Math.cos(a), y2 - head * 0.72 * Math.sin(a));
    ctx.lineTo(x2 - head * Math.cos(a + w), y2 - head * Math.sin(a + w));
    ctx.closePath(); ctx.fill();
  }
  V.Plot2D = Plot2D;

  /* ========================================================================
     Plot3D — escena 3D con proyección y ordenación por profundidad
     ======================================================================== */
  function Plot3D(target, opciones) {
    const o = this.o = Object.assign({
      height: 400, aspect: null, maxHeight: 640, rango: 2, az: -2.25, el: 0.42, perspectiva: 6,
      ejes: true, caja: false, etiquetas: ['x', 'y', 'z'], zoom: true, centro: [0, 0, 0], autoRotar: 0,
      luz: [0.35, -0.45, 0.82], ayuda: true, fondo: true
    }, opciones || {});
    this.host = $(target);
    this.wrap = document.createElement('div'); this.wrap.className = 'viz viz-3d';
    this.canvas = document.createElement('canvas');
    this.wrap.appendChild(this.canvas); this.host.appendChild(this.wrap);
    this.ctx = this.canvas.getContext('2d');
    this.az = o.az; this.el = o.el; this.escala = 1;
    accesorDraw(this, o.draw);
    this._lista = [];
    this._labels = []; this._nLabel = 0;
    this.W = 0; this.H = 0;
    if (o.ayuda) { const a = document.createElement('div'); a.className = 'viz-ayuda'; a.textContent = 'arrastrar: girar · rueda: zoom'; this.wrap.appendChild(a); }
    this._eventos();
    const self = this;
    if (window.ResizeObserver) { this._ro = new ResizeObserver(function () { self._resize(); }); this._ro.observe(this.wrap); }
    instancias.add(this);
    this._resize();
    if (o.autoRotar) {
      this._rot = V.anim(function (t, dt) { if (!self._arrastrando) { self.az += o.autoRotar * dt; self.redraw(); } }, { el: this.wrap, autoplay: true });
    }
  }
  Plot3D.prototype = {
    _resize: function () {
      const w = Math.round(this.wrap.clientWidth || this.host.clientWidth || 600);
      if (!w) return;
      let h = this.o.aspect ? Math.round(w * this.o.aspect) : this.o.height;
      if (this.o.maxHeight) h = Math.min(h, this.o.maxHeight);
      if (w === this.W && h === this.H) return;
      const d = DPR(); this.W = w; this.H = h;
      this.canvas.width = Math.round(w * d); this.canvas.height = Math.round(h * d); this.canvas.style.height = h + 'px';
      this.ctx.setTransform(d, 0, 0, d, 0, 0);
      this.redraw();
    },
    /** Proyecta [x,y,z] → {x, y (px), z (profundidad; mayor = más lejos), s (factor de perspectiva)} */
    proj: function (p) {
      const c = this.o.centro, x = p[0] - c[0], y = p[1] - c[1], z = p[2] - c[2];
      const ca = Math.cos(this.az), sa = Math.sin(this.az), ce = Math.cos(this.el), se = Math.sin(this.el);
      const xr = x * ca - y * sa, yr = x * sa + y * ca;
      const sxp = xr, depth = yr * ce - z * se, syp = yr * se + z * ce;
      const R = this.o.rango, D = this.o.perspectiva ? this.o.perspectiva * R : 0;
      const f = D ? D / (D + depth) : 1;
      const k = Math.min(this.W, this.H) / (2.35 * R) * this.escala;
      return { x: this.W / 2 + sxp * k * f, y: this.H / 2 - syp * k * f, z: depth, s: f };
    },
    redraw: function () {
      if (!this.W) return;
      const ctx = this.ctx, c = col();
      ctx.clearRect(0, 0, this.W, this.H);
      if (this.o.fondo) { ctx.fillStyle = c.bg; ctx.fillRect(0, 0, this.W, this.H); }
      this._lista = []; this._nLabel = 0;
      if (this.o.caja) this.box();
      if (this.o.ejes) this.axes();
      try { if (this.draw) this.draw(this); } catch (e) { (window.__cursoErrores || []).push('Plot3D.draw: ' + e.message); console.error(e); }
      this._render();
      for (let i = this._nLabel; i < this._labels.length; i++) this._labels[i].style.display = 'none';
    },
    _render: function () {
      const ctx = this.ctx, self = this;
      this._lista.sort(function (a, b) { return b.z - a.z; });
      this._lista.forEach(function (it) {
        ctx.globalAlpha = it.alpha === undefined ? 1 : it.alpha;
        if (it.t === 'seg') {
          ctx.strokeStyle = it.color; ctx.lineWidth = it.width; ctx.setLineDash(it.dash || []); ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(it.a.x, it.a.y); ctx.lineTo(it.b.x, it.b.y); ctx.stroke();
          ctx.setLineDash([]);
        } else if (it.t === 'poly') {
          ctx.beginPath(); it.p.forEach(function (q, i) { ctx[i ? 'lineTo' : 'moveTo'](q.x, q.y); }); ctx.closePath();
          if (it.fill) { ctx.fillStyle = it.fill; ctx.fill(); }
          if (it.stroke) { ctx.strokeStyle = it.stroke; ctx.lineWidth = it.width || 0.6; ctx.stroke(); }
          else if (it.fill) { ctx.strokeStyle = it.fill; ctx.lineWidth = 0.6; ctx.stroke(); }
        } else if (it.t === 'pt') {
          ctx.beginPath(); ctx.arc(it.a.x, it.a.y, it.r, 0, 2 * Math.PI); ctx.fillStyle = it.color; ctx.fill();
          ctx.strokeStyle = col().bg; ctx.lineWidth = 1.2; ctx.stroke();
        } else if (it.t === 'head') {
          ctx.fillStyle = it.color; flecha(ctx, it.a.x, it.a.y, it.b.x, it.b.y, it.size);
        } else if (it.t === 'txt') {
          ctx.fillStyle = it.color; ctx.font = (it.bold ? '600 ' : '') + (it.italic ? 'italic ' : '') + it.size + 'px ' + col().font;
          ctx.textAlign = it.align || 'center'; ctx.textBaseline = 'middle'; ctx.fillText(it.s, it.a.x + (it.dx || 0), it.a.y + (it.dy || 0));
        }
      });
      ctx.globalAlpha = 1;
    },
    line: function (a, b, op) {
      op = op || {};
      const A = this.proj(a), B = this.proj(b);
      this._lista.push({ t: 'seg', a: A, b: B, z: (A.z + B.z) / 2 + (op.zbias || 0), color: resolverColor(op.color, col().axis), width: op.width || 1.6, dash: op.dash ? (op.dash === true ? [5, 4] : op.dash) : null, alpha: op.alpha });
      return this;
    },
    polyline: function (pts, op) { for (let i = 0; i + 1 < pts.length; i++) this.line(pts[i], pts[i + 1], op); return this; },
    curve: function (fp, t0, t1, op) {
      op = op || {}; const n = op.samples || 200, pts = [];
      for (let i = 0; i <= n; i++) pts.push(fp(t0 + (t1 - t0) * i / n));
      return this.polyline(pts, Object.assign({ color: 0, width: 2 }, op));
    },
    arrow: function (a, b, op) {
      op = op || {};
      const A = this.proj(a), B = this.proj(b), L = Math.hypot(B.x - A.x, B.y - A.y);
      const colr = resolverColor(op.color, V.color(0)), w = op.width || 2.4;
      const head = Math.min(op.head || (8 + 2 * w), L * 0.5);
      if (L < 1) return this;
      const ux = (B.x - A.x) / L, uy = (B.y - A.y) / L;
      const Bc = { x: B.x - ux * head * 0.7, y: B.y - uy * head * 0.7, z: B.z };
      const zb = op.zbias || 0;
      this._lista.push({ t: 'seg', a: A, b: Bc, z: (A.z + B.z) / 2 + zb, color: colr, width: w, alpha: op.alpha });
      this._lista.push({ t: 'head', a: A, b: B, z: B.z - 0.001 + zb, color: colr, size: head, alpha: op.alpha });
      if (op.label) this.text(op.label, b, { color: colr, dx: op.ldx || 10, dy: op.ldy || -8, bold: true, size: 14, italic: op.italic });
      return this;
    },
    vector: function (origen, v, op) { return this.arrow(origen, [origen[0] + v[0], origen[1] + v[1], origen[2] + v[2]], op); },
    point: function (p, op) {
      op = op || {};
      const P = this.proj(p);
      this._lista.push({ t: 'pt', a: P, z: P.z - 0.002 + (op.zbias || 0), r: op.r || 5, color: resolverColor(op.color, V.color(0)), alpha: op.alpha });
      if (op.label) this.text(op.label, p, { color: resolverColor(op.color, V.color(0)), dx: 9, dy: -9, bold: true });
      return this;
    },
    text: function (s, p, op) {
      op = op || {};
      const P = this.proj(p);
      this._lista.push({ t: 'txt', a: P, z: P.z - 0.01 + (op.zbias || -1000), s: s, color: resolverColor(op.color, col().text), size: op.size || 13, bold: op.bold, italic: op.italic, dx: op.dx, dy: op.dy, align: op.align, alpha: op.alpha });
      return this;
    },
    /** Etiqueta HTML (admite LaTeX con op.tex). */
    label: function (contenido, p, op) {
      op = op || {};
      let e = this._labels[this._nLabel];
      if (!e) { e = document.createElement('div'); e.className = 'viz-etiqueta'; this.wrap.appendChild(e); this._labels.push(e); }
      this._nLabel++;
      ponerContenido(e, contenido, op.tex);
      const P = this.proj(p);
      e.style.left = (P.x + (op.dx || 0)) + 'px'; e.style.top = (P.y + (op.dy || 0)) + 'px';
      e.style.color = op.color ? resolverColor(op.color) : '';
      e.style.display = '';
      return this;
    },
    /** Polígono relleno (cara). pts: [[x,y,z],...]. op: {color, alpha, stroke, shade} */
    polygon: function (pts, op) {
      op = op || {};
      const P = pts.map(this.proj, this);
      let z = 0; P.forEach(function (q) { z += q.z; }); z /= P.length;
      let fill = resolverColor(op.color, V.color(0));
      if (op.shade !== false && pts.length >= 3) {
        const n = N3(pts), L = this.o.luz, Ln = Math.hypot(L[0], L[1], L[2]);
        const b = 0.55 + 0.45 * Math.abs((n[0] * L[0] + n[1] * L[1] + n[2] * L[2]) / Ln);
        fill = sombrear(fill, b);
      }
      this._lista.push({ t: 'poly', p: P, z: z + (op.zbias || 0), fill: op.relleno === false ? null : fill, stroke: op.stroke ? resolverColor(op.stroke) : null, width: op.width, alpha: op.alpha === undefined ? 1 : op.alpha });
      return this;
    },
    /** Superficie z = f(x,y). op: {x:[a,b], y:[c,d], n, colormap, color, alpha, malla, zmin, zmax} */
    surface: function (f, op) {
      op = op || {};
      const R = this.o.rango, xr = op.x || [-R, R], yr = op.y || [-R, R];
      return this.paramSurface(function (u, v) { return [u, v, f(u, v)]; }, xr, yr, op);
    },
    /** Superficie paramétrica F(u,v) → [x,y,z]. op: {n | nu,nv, colormap, color, alpha, malla, colorPor: 'z'|'u'|'v'|fn} */
    paramSurface: function (F, ur, vr, op) {
      op = op || {};
      const nu = op.nu || op.n || 28, nv = op.nv || op.n || 28, G = [];
      let zmin = Infinity, zmax = -Infinity;
      for (let i = 0; i <= nu; i++) { G.push([]); for (let j = 0; j <= nv; j++) { const u = ur[0] + (ur[1] - ur[0]) * i / nu, v = vr[0] + (vr[1] - vr[0]) * j / nv; const p = F(u, v); G[i].push(p); if (p && isFinite(p[2])) { zmin = Math.min(zmin, p[2]); zmax = Math.max(zmax, p[2]); } } }
      if (op.zmin !== undefined) zmin = op.zmin; if (op.zmax !== undefined) zmax = op.zmax;
      const malla = op.malla === undefined ? true : op.malla;
      const cMalla = op.colorMalla ? resolverColor(op.colorMalla) : V.alpha(col().oscuro ? '#000000' : '#ffffff', 0.35);
      for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
        const q = [G[i][j], G[i + 1][j], G[i + 1][j + 1], G[i][j + 1]];
        if (q.some(function (p) { return !p || !isFinite(p[0]) || !isFinite(p[1]) || !isFinite(p[2]); })) continue;
        let colr;
        if (op.colormap) {
          let t;
          if (typeof op.colorPor === 'function') t = op.colorPor(ur[0] + (ur[1] - ur[0]) * (i + 0.5) / nu, vr[0] + (vr[1] - vr[0]) * (j + 0.5) / nv);
          else if (op.colorPor === 'u') t = (i + 0.5) / nu; else if (op.colorPor === 'v') t = (j + 0.5) / nv;
          else t = ((q[0][2] + q[1][2] + q[2][2] + q[3][2]) / 4 - zmin) / ((zmax - zmin) || 1);
          colr = V.colormap(op.colormap, t);
        } else colr = resolverColor(op.color, V.color(0));
        this.polygon(q, { color: colr, alpha: op.alpha, stroke: malla ? cMalla : null, width: 0.6, shade: op.shade });
      }
      return this;
    },
    sphere: function (c, r, op) {
      return this.paramSurface(function (th, ph) { return [c[0] + r * Math.sin(th) * Math.cos(ph), c[1] + r * Math.sin(th) * Math.sin(ph), c[2] + r * Math.cos(th)]; }, [0, Math.PI], [0, 2 * Math.PI], Object.assign({ n: 18, malla: false }, op));
    },
    axes: function (op) {
      op = op || {};
      const L = op.largo || this.o.rango * 1.1, et = this.o.etiquetas, ce = col().axis;
      const neg = op.negativos === undefined ? true : op.negativos;
      const ejes = [[L, 0, 0], [0, L, 0], [0, 0, L]];
      const self = this;
      ejes.forEach(function (e, i) {
        const ini = neg ? [-e[0], -e[1], -e[2]] : [0, 0, 0];
        self.line(ini, [e[0] * 0.97, e[1] * 0.97, e[2] * 0.97], { color: ce, width: 1.2, alpha: 0.85 });
        self.arrow([e[0] * 0.9, e[1] * 0.9, e[2] * 0.9], e, { color: ce, width: 1.2, head: 8 });
        if (et && et[i]) self.text(et[i], [e[0] * 1.08, e[1] * 1.08, e[2] * 1.08], { color: col().text, italic: true, bold: true, size: 14 });
      });
      return this;
    },
    box: function () {
      const R = this.o.rango, c = this.o.centro, self = this, s = [-1, 1];
      const v = function (i, j, k) { return [c[0] + s[i] * R, c[1] + s[j] * R, c[2] + s[k] * R]; };
      const aristas = [];
      for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) { aristas.push([v(0, a, b), v(1, a, b)]); aristas.push([v(a, 0, b), v(a, 1, b)]); aristas.push([v(a, b, 0), v(a, b, 1)]); }
      aristas.forEach(function (e) { self.line(e[0], e[1], { color: col().grid, width: 1 }); });
      return this;
    },
    /** Cuadrícula en el plano z = z0. */
    gridPlane: function (z0, op) {
      op = op || {};
      const R = op.rango || this.o.rango, n = op.n || 8, self = this;
      for (let i = 0; i <= n; i++) {
        const t = -R + 2 * R * i / n;
        self.line([t, -R, z0], [t, R, z0], { color: col().grid, width: 1, zbias: 0.01 });
        self.line([-R, t, z0], [R, t, z0], { color: col().grid, width: 1, zbias: 0.01 });
      }
      return this;
    },
    _eventos: function () {
      const self = this, cv = this.canvas;
      let ult = null;
      this.wrap.style.touchAction = 'none';
      cv.style.cursor = 'grab';
      cv.addEventListener('pointerdown', function (e) { ult = [e.clientX, e.clientY]; self._arrastrando = true; cv.setPointerCapture(e.pointerId); cv.style.cursor = 'grabbing'; });
      cv.addEventListener('pointermove', function (e) {
        if (!ult) return;
        const dx = e.clientX - ult[0], dy = e.clientY - ult[1]; ult = [e.clientX, e.clientY];
        self.az -= dx * 0.01; self.el = Math.max(-1.55, Math.min(1.55, self.el + dy * 0.01));
        self.redraw();
      });
      const fin = function () { ult = null; self._arrastrando = false; cv.style.cursor = 'grab'; };
      cv.addEventListener('pointerup', fin); cv.addEventListener('pointercancel', fin);
      if (this.o.zoom) cv.addEventListener('wheel', function (e) { e.preventDefault(); self.escala = Math.max(0.3, Math.min(5, self.escala * Math.exp(-e.deltaY * 0.0015))); self.redraw(); }, { passive: false });
      cv.addEventListener('dblclick', function () { self.az = self.o.az; self.el = self.o.el; self.escala = 1; self.redraw(); });
    },
    destroy: function () { instancias.delete(this); if (this._ro) this._ro.disconnect(); if (this._rot) this._rot.pause(); this.wrap.remove(); }
  };
  function N3(p) {
    const a = [p[1][0] - p[0][0], p[1][1] - p[0][1], p[1][2] - p[0][2]];
    const b = [p[2][0] - p[0][0], p[2][1] - p[0][1], p[2][2] - p[0][2]];
    const n = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const m = Math.hypot(n[0], n[1], n[2]) || 1;
    return [n[0] / m, n[1] / m, n[2] / m];
  }
  function sombrear(c, b) { const r = hexARgb(c); return 'rgb(' + Math.round(r[0] * b) + ',' + Math.round(r[1] * b) + ',' + Math.round(r[2] * b) + ')'; }
  V.Plot3D = Plot3D;

  /* ========================================================================
     Animación
     ======================================================================== */
  /** Viz.anim(fn(t, dt), {el, autoplay, velocidad, boton}) → {play, pause, toggle, reset, running, t}
   *  - Se pausa automáticamente si `el` sale de pantalla o la pestaña se oculta.
   *  - boton: true añade un botón ▶/❚❚ sobre `el` (o pasa un elemento donde insertarlo). */
  V.anim = function (fn, op) {
    op = op || {};
    const ctl = { t: 0, running: false, velocidad: op.velocidad || 1 };
    let ultimo = null, raf = null, visible = true, quiere = !!op.autoplay;
    function frame(ts) {
      raf = null;
      if (!ctl.running) return;
      if (ultimo === null) ultimo = ts;
      let dt = (ts - ultimo) / 1000; ultimo = ts;
      if (dt > 0.05) dt = 0.05;
      dt *= ctl.velocidad;
      ctl.t += dt;
      try { fn(ctl.t, dt); } catch (e) { (window.__cursoErrores || []).push('anim: ' + e.message); console.error(e); ctl.pause(); return; }
      raf = requestAnimationFrame(frame);
    }
    function arrancar() { if (ctl.running || !visible || document.hidden) return; ctl.running = true; ultimo = null; raf = requestAnimationFrame(frame); pintarBoton(); }
    function parar() { ctl.running = false; if (raf) cancelAnimationFrame(raf); raf = null; pintarBoton(); }
    ctl.play = function () { quiere = true; arrancar(); return ctl; };
    ctl.pause = function () { quiere = false; parar(); return ctl; };
    ctl.toggle = function () { return quiere ? ctl.pause() : ctl.play(); };
    ctl.reset = function () { ctl.t = 0; try { fn(0, 0); } catch (e) { console.error(e); } return ctl; };
    ctl.isPlaying = function () { return quiere; };
    let boton = null;
    function pintarBoton() { if (boton) boton.innerHTML = quiere ? '❚❚ Pausa' : '▶ Animar'; }
    if (op.boton) {
      boton = document.createElement('button');
      boton.className = 'btn btn-peq viz-boton-anim'; boton.type = 'button';
      boton.addEventListener('click', function () { ctl.toggle(); });
      const destino = op.boton === true ? (op.el && (op.el.querySelector ? (op.el.querySelector('.viz') || op.el) : op.el)) : op.boton;
      if (destino) destino.appendChild(boton);
      pintarBoton();
    }
    ctl.boton = boton;
    const elem = op.el ? $(op.el) : null;
    if (elem && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        visible = es[0].isIntersecting;
        if (visible && quiere) arrancar(); else if (!visible) { const q = quiere; parar(); quiere = q; pintarBoton(); }
      }, { threshold: 0.02 }).observe(elem);
    }
    document.addEventListener('visibilitychange', function () { if (document.hidden) { const q = quiere; parar(); quiere = q; pintarBoton(); } else if (quiere) arrancar(); });
    if (quiere) arrancar();
    return ctl;
  };

  /* ========================================================================
     Panel de controles
     ======================================================================== */
  function Panel(target) { this.el = $(target); }
  function decimales(step) { if (!step || step >= 1) return 0; return Math.min(6, Math.ceil(-Math.log10(step) - 1e-9)); }
  Panel.prototype = {
    _add: function (e) { this.el.appendChild(e); if (window.Curso) window.Curso.renderMath(e); return e; },
    title: function (txt) { const e = document.createElement('div'); e.className = 'ctl-titulo'; e.innerHTML = txt; this._add(e); return this; },
    sep: function () { const e = document.createElement('div'); e.className = 'ctl-sep'; this._add(e); return this; },
    html: function (h) { const e = document.createElement('div'); e.className = 'ctl-html'; e.innerHTML = h; this._add(e); return e; },
    /** Deslizador. o: {label, min, max, step, value, unit, fmt (fn|decimales), log (escala logarítmica), onInput(v), onChange(v)} */
    slider: function (o) {
      const caja = document.createElement('div'); caja.className = 'ctl';
      const fila = document.createElement('div'); fila.className = 'ctl-fila';
      const etq = document.createElement('span'); etq.className = 'ctl-etq'; etq.innerHTML = o.label || '';
      const val = document.createElement('span'); val.className = 'ctl-val';
      fila.appendChild(etq); fila.appendChild(val); caja.appendChild(fila);
      const inp = document.createElement('input'); inp.type = 'range';
      const log = !!o.log;
      const min = o.min === undefined ? 0 : o.min, max = o.max === undefined ? 1 : o.max, step = o.step || (max - min) / 100;
      if (log) { inp.min = 0; inp.max = 1000; inp.step = 1; } else { inp.min = min; inp.max = max; inp.step = step; }
      caja.appendChild(inp);
      const dec = typeof o.fmt === 'number' ? o.fmt : decimales(step);
      const fmt = typeof o.fmt === 'function' ? o.fmt : function (v) { return log ? (window.Curso ? window.Curso.fmt(v, 3) : v.toPrecision(3)) : Number(v).toFixed(dec).replace('-', '−'); };
      const aValor = function (r) { return log ? min * Math.pow(max / min, r / 1000) : parseFloat(r); };
      const aRango = function (v) { return log ? 1000 * Math.log(v / min) / Math.log(max / min) : v; };
      const ctl = { el: caja, input: inp, value: o.value === undefined ? min : o.value };
      const pintar = function () { val.innerHTML = fmt(ctl.value) + (o.unit ? ' ' + o.unit : ''); };
      inp.value = aRango(ctl.value);
      pintar();
      inp.addEventListener('input', function () { ctl.value = aValor(inp.value); pintar(); if (o.onInput) o.onInput(ctl.value, ctl); });
      inp.addEventListener('change', function () { if (o.onChange) o.onChange(ctl.value, ctl); });
      ctl.set = function (v, silencioso) { ctl.value = v; inp.value = aRango(v); pintar(); if (!silencioso && o.onInput) o.onInput(v, ctl); return ctl; };
      ctl.setRange = function (a, b) { inp.min = a; inp.max = b; return ctl; };
      this._add(caja);
      return ctl;
    },
    /** Selector. o: {label, options: [[valor, texto], ...] o {valor: texto}, value, onChange(v)} */
    select: function (o) {
      const caja = document.createElement('label'); caja.className = 'ctl';
      caja.innerHTML = '<div class="ctl-fila"><span class="ctl-etq">' + (o.label || '') + '</span></div>';
      const s = document.createElement('select');
      const ops = Array.isArray(o.options) ? o.options : Object.keys(o.options).map(function (k) { return [k, o.options[k]]; });
      ops.forEach(function (p) { const op = document.createElement('option'); op.value = p[0]; op.textContent = p[1]; s.appendChild(op); });
      if (o.value !== undefined) s.value = o.value;
      caja.appendChild(s);
      const ctl = { el: caja, input: s, value: s.value };
      s.addEventListener('change', function () { ctl.value = s.value; if (o.onChange) o.onChange(s.value, ctl); });
      ctl.set = function (v, silencioso) { s.value = v; ctl.value = v; if (!silencioso && o.onChange) o.onChange(v, ctl); return ctl; };
      this._add(caja);
      return ctl;
    },
    /** Casilla. o: {label, value, onChange(v)} */
    checkbox: function (o) {
      const caja = document.createElement('label'); caja.className = 'ctl-check';
      const c = document.createElement('input'); c.type = 'checkbox'; c.checked = !!o.value;
      const t = document.createElement('span'); t.innerHTML = o.label || '';
      caja.appendChild(c); caja.appendChild(t);
      const ctl = { el: caja, input: c, value: !!o.value };
      c.addEventListener('change', function () { ctl.value = c.checked; if (o.onChange) o.onChange(c.checked, ctl); });
      ctl.set = function (v, silencioso) { c.checked = !!v; ctl.value = !!v; if (!silencioso && o.onChange) o.onChange(!!v, ctl); return ctl; };
      this._add(caja);
      return ctl;
    },
    /** Botones. lista: [{label, onClick, primary}] o (label, onClick). Devuelve array de <button>. */
    buttons: function (lista, onClick) {
      if (typeof lista === 'string') lista = [{ label: lista, onClick: onClick }];
      const caja = document.createElement('div'); caja.className = 'ctl-botones';
      const bs = lista.map(function (b) {
        const e = document.createElement('button'); e.type = 'button';
        e.className = 'btn btn-peq' + (b.primary ? ' btn-primario' : '');
        e.innerHTML = b.label; e.addEventListener('click', function (ev) { if (b.onClick) b.onClick(ev, e); });
        caja.appendChild(e); return e;
      });
      this._add(caja);
      return bs;
    },
    button: function (label, fn, primary) { return this.buttons([{ label: label, onClick: fn, primary: primary }])[0]; },
    /** Entrada de texto (p. ej. una expresión). o: {label, value, placeholder, validate(texto) → bool, onChange(texto, valido)} */
    input: function (o) {
      const caja = document.createElement('label'); caja.className = 'ctl-entrada';
      caja.innerHTML = '<span class="ctl-etq">' + (o.label || '') + '</span>';
      const i = document.createElement('input'); i.type = 'text'; i.value = o.value || ''; i.placeholder = o.placeholder || ''; i.spellcheck = false; i.autocomplete = 'off';
      caja.appendChild(i);
      const ctl = { el: caja, input: i, value: i.value, valido: true };
      const cambio = function () {
        ctl.value = i.value;
        ctl.valido = o.validate ? !!o.validate(i.value) : true;
        i.classList.toggle('invalido', !ctl.valido);
        if (o.onChange) o.onChange(i.value, ctl.valido, ctl);
      };
      i.addEventListener(o.enVivo === false ? 'change' : 'input', cambio);
      ctl.set = function (v) { i.value = v; cambio(); return ctl; };
      this._add(caja);
      if (o.validate) { ctl.valido = !!o.validate(i.value); i.classList.toggle('invalido', !ctl.valido); }
      return ctl;
    },
    /** Lecturas (valores calculados). defs: [[id, etiqueta], ...]. Devuelve {set(id, html)}. */
    readouts: function (defs) {
      const caja = document.createElement('div'); caja.className = 'lecturas';
      const celdas = {}, etiquetas = {};
      defs.forEach(function (d) {
        const e = document.createElement('span'); e.className = 'l-etq'; e.innerHTML = d[1];
        const v = document.createElement('span'); v.className = 'l-val'; v.textContent = '—';
        caja.appendChild(e); caja.appendChild(v); celdas[d[0]] = v; etiquetas[d[0]] = e;
      });
      this._add(caja);
      return {
        el: caja,
        /** Cambia el valor mostrado (HTML). */
        set: function (id, html) { if (celdas[id] && celdas[id]._h !== html) { celdas[id]._h = html; celdas[id].innerHTML = html; if (/\$/.test(html) && window.Curso) window.Curso.renderMath(celdas[id]); } },
        /** Cambia la etiqueta de una lectura (admite $…$). */
        setEtiqueta: function (id, html) { const e = etiquetas[id]; if (e && e._h !== html) { e._h = html; e.innerHTML = html; if (window.Curso) window.Curso.renderMath(e); } },
        /** Muestra u oculta una lectura. */
        mostrar: function (id, visible) { if (celdas[id]) { celdas[id].style.display = visible ? '' : 'none'; etiquetas[id].style.display = visible ? '' : 'none'; } }
      };
    },
    /** Grupo de botones excluyentes. o: {label, options: [[valor, texto]], value, onChange} */
    radio: function (o) {
      if (o.label) this.title(o.label);
      const caja = document.createElement('div'); caja.className = 'ctl-botones';
      const ctl = { el: caja, value: o.value };
      const bs = o.options.map(function (p) {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'btn btn-peq'; b.innerHTML = p[1];
        b.addEventListener('click', function () { ctl.set(p[0]); });
        caja.appendChild(b); return [p[0], b];
      });
      ctl.set = function (v, silencioso) {
        ctl.value = v;
        bs.forEach(function (q) { q[1].classList.toggle('btn-primario', q[0] === v); });
        if (!silencioso && o.onChange) o.onChange(v, ctl);
        return ctl;
      };
      ctl.set(o.value, true);
      this._add(caja);
      return ctl;
    }
  };
  V.panel = function (target) { return new Panel(target); };

  window.Viz = V;
})();

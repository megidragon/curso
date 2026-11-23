/* panel-progreso.js — componentes de las páginas «Mi progreso» y «Administración».
 * Requiere core.js y viz.js. API: window.PanelProgreso */
(function () {
  'use strict';
  const esc = Curso.esc;
  const APROBADO = 0.7;

  function fecha(ms) {
    if (!ms) return '—';
    const d = new Date(ms);
    return d.toLocaleDateString('es', { day: '2-digit', month: '2-digit', year: 'numeric' }) + ' ' + d.toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' });
  }
  function duracion(s) {
    if (s === null || s === undefined || !isFinite(s)) return '—';
    s = Math.round(s);
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), ss = s % 60;
    if (h) return h + ' h ' + m + ' min';
    if (m) return m + ' min ' + (ss ? ss + ' s' : '');
    return ss + ' s';
  }
  function nombreClave(tipo, clave) {
    if (tipo === 'quiz') { const i = Curso.porId[clave]; return 'Clase ' + clave + (i ? ' · ' + i.obj.titulo : ''); }
    if (clave.charAt(0) === 'M') { const i = Curso.porId[clave.slice(1)]; return 'Examen del módulo ' + clave.slice(1) + (i ? ' · ' + i.obj.titulo : ''); }
    return 'Examen final de la fase ' + Curso.sinPrefijo(clave.slice(1));
  }
  function urlClave(tipo, clave) {
    if (tipo === 'quiz') return Curso.listos.has(clave) ? Curso.url(Curso.rutaSub(clave)) + '#evaluacion' : null;
    if (clave.charAt(0) === 'M') return Curso.url(Curso.rutaExamen('modulo=' + clave.slice(1)));
    return Curso.url(Curso.rutaExamen('fase=' + Curso.sinPrefijo(clave.slice(1))));
  }
  function faseDe(clave) { const m = String(clave).match(/(\d)/); return m ? m[1] : ''; }
  function pill(p) { return '<span class="nota-pill ' + (p >= APROBADO ? 'ok' : 'mal') + '">' + Math.round(100 * p) + ' %</span>'; }

  /** Tarjetas de resumen. datos: {progreso, intentos, tiempo} */
  function tarjetas(el, d) {
    const P = d.progreso, its = d.intentos || [];
    let completadas = 0, visitadas = 0, tiempo = 0;
    Object.keys(P.subs || {}).forEach(function (k) { const s = P.subs[k]; if (s.completado) completadas++; if (s.visitado) visitadas++; tiempo += s.tiempo || 0; });
    if (d.tiempo !== undefined) tiempo = d.tiempo;
    const media = its.length ? its.reduce(function (a, b) { return a + b.puntuacion; }, 0) / its.length : null;
    const exAprob = Object.keys(P.examenes || {}).filter(function (k) { return P.examenes[k].mejor >= APROBADO; }).length;
    const total = Curso.subs.length;
    el.innerHTML = '<div class="cifras">' +
      '<div class="cifra"><div class="v">' + completadas + '<span style="font-size:1rem;color:var(--text-3)"> / ' + total + '</span></div><div class="e">clases aprobadas</div></div>' +
      '<div class="cifra"><div class="v">' + visitadas + '</div><div class="e">clases visitadas</div></div>' +
      '<div class="cifra"><div class="v">' + its.length + '</div><div class="e">intentos (cuestionarios y exámenes)</div></div>' +
      '<div class="cifra"><div class="v">' + (media === null ? '—' : Math.round(100 * media) + ' %') + '</div><div class="e">nota media de los intentos</div></div>' +
      '<div class="cifra"><div class="v">' + exAprob + '</div><div class="e">exámenes aprobados</div></div>' +
      '<div class="cifra"><div class="v" style="font-size:1.3rem">' + duracion(tiempo) + '</div><div class="e">tiempo de estudio en las clases</div></div>' +
      '</div>';
  }

  /** Gráfica de la evolución de las notas (orden cronológico). */
  function grafica(el, intentos) {
    el.innerHTML = '';
    const its = (intentos || []).slice().sort(function (a, b) { return a.fecha - b.fecha; });
    if (!its.length) { el.innerHTML = '<p style="color:var(--text-3)">Aún no hay intentos. Completa el cuestionario de alguna clase para ver aquí tu evolución.</p>'; return; }
    const n = its.length;
    const p = new Viz.Plot2D(el, { xmin: 0.5, xmax: Math.max(n, 5) + 0.5, ymin: 0, ymax: 105, height: 240, xlabel: 'intento (orden cronológico)', ylabel: 'nota (%)', xfmt: function (v) { return Number.isInteger(v) ? String(v) : ''; } });
    p.draw = function (q) {
      q.hline(70, { color: 2, width: 1.2 });
      q.text('aprobado', Math.max(n, 5) + 0.4, 73, { align: 'right', size: 11, color: 2 });
      const qz = [], ex = [];
      its.forEach(function (it, i) { (it.tipo === 'examen' ? ex : qz).push([i + 1, 100 * it.puntuacion]); });
      if (n > 1) q.path(its.map(function (it, i) { return [i + 1, 100 * it.puntuacion]; }), { color: 'tenue', width: 1, alpha: 0.5 });
      qz.forEach(function (pt) { q.point(pt[0], pt[1], { r: 4.5, color: 0 }); });
      ex.forEach(function (pt) { q.point(pt[0], pt[1], { r: 6, color: 4 }); });
    };
    p.redraw();
    p.legend([{ label: 'Cuestionario de clase', color: 0, punto: true }, { label: 'Examen', color: 4, punto: true }, { label: 'Umbral de aprobado (70 %)', color: 2, dash: true }]);
  }

  /** Avance por fase y módulo. */
  function modulos(el, P) {
    let h = '';
    Curso.data.fases.forEach(function (f) {
      let filas = '', tot = 0, ok = 0;
      f.modulos.forEach(function (m) {
        const n = m.submodulos.length;
        const c = m.submodulos.filter(function (s) { return P.subs[s.id] && P.subs[s.id].completado; }).length;
        const v = m.submodulos.filter(function (s) { return P.subs[s.id] && P.subs[s.id].visitado; }).length;
        tot += n; ok += c;
        const ex = (P.examenes || {})['M' + m.id];
        const disp = m.submodulos.some(function (s) { return Curso.listos.has(s.id); });
        filas += '<tr><td><span class="sid" style="font-family:var(--font-mono);color:var(--text-3)">' + m.id + '</span> ' + esc(m.titulo) + (disp ? '' : ' <span class="etq-prep">en preparación</span>') + '</td>' +
          '<td style="min-width:140px"><div class="barra' + (c === n ? ' ok' : '') + '"><i style="width:' + Math.round(100 * c / n) + '%"></i></div><span style="font-size:.78rem;color:var(--text-3)">' + c + ' / ' + n + ' aprobadas · ' + v + ' visitadas</span></td>' +
          '<td class="num">' + (ex ? pill(ex.mejor) + '<br><span style="font-size:.75rem;color:var(--text-3)">' + ex.intentos + ' intento' + (ex.intentos === 1 ? '' : 's') + '</span>' : (disp ? '<a href="' + Curso.url(Curso.rutaExamen('modulo=' + m.id)) + '">hacer examen</a>' : '—')) + '</td></tr>';
      });
      const exF = (P.examenes || {})[Curso.claveFase(f.n)];
      h += '<section class="fase-card" style="--fase-color:' + f.color + '"><div class="fc-cab"><div class="fc-num">' + f.n + '</div><div><h3 class="fc-tit">' + esc(f.titulo) + '</h3>' +
        '<p class="fc-desc">' + ok + ' de ' + tot + ' clases aprobadas' + (exF ? ' · examen final: ' + pill(exF.mejor) : '') + '</p></div></div>' +
        '<div class="tabla-scroll" style="padding:0 1rem"><table class="tabla-datos"><thead><tr><th>Módulo</th><th>Clases</th><th class="num">Mejor examen</th></tr></thead><tbody>' + filas + '</tbody></table></div></section>';
    });
    el.innerHTML = h;
  }

  /** Lista de preguntas de un intento (texto seguro + fórmulas). */
  function detalle(contenedor, it) {
    contenedor.innerHTML = '';
    if (!it || !it.detalle || !it.detalle.length) { contenedor.innerHTML = '<p style="color:var(--text-3)">Este intento no tiene detalle de preguntas guardado.</p>'; return; }
    const ul = document.createElement('ol'); ul.className = 'detalle-intento';
    it.detalle.forEach(function (q) {
      const li = document.createElement('li'); li.className = q.ok ? 'ok' : 'mal';
      const cab = document.createElement('div');
      const marca = document.createElement('strong'); marca.textContent = (q.ok ? '✓ ' : '✗ ') + 'Pregunta ' + q.n + (q.sub ? ' (' + q.sub + ')' : '') + ': ';
      const enun = document.createElement('span'); enun.textContent = q.enunciado || '';
      cab.appendChild(marca); cab.appendChild(enun);
      const r = document.createElement('div'); r.className = 'di-resp';
      r.textContent = 'Respuesta: ' + (q.respuesta || '—') + (q.ok ? '' : '  ·  Correcta: ' + (q.esperada || '—'));
      li.appendChild(cab); li.appendChild(r);
      ul.appendChild(li);
    });
    contenedor.appendChild(ul);
    Curso.renderMath(contenedor);
  }

  /** Tabla de intentos con filtros, detalle desplegable y exportación CSV.
   *  cargar(id) → Promise<intento con detalle> */
  function historial(el, intentos, cargar, opciones) {
    opciones = opciones || {};
    const lista = (intentos || []).slice().sort(function (a, b) { return b.fecha - a.fecha; });
    el.innerHTML = '<div class="filtros"><label>Tipo <select class="f-tipo"><option value="">Todos</option><option value="quiz">Cuestionarios de clase</option><option value="examen">Exámenes</option></select></label>' +
      '<label>Fase <select class="f-fase"><option value="">Todas</option>' + Curso.data.fases.map(function (f) { return '<option value="' + f.n + '">Fase ' + f.n + '</option>'; }).join('') + '</select></label>' +
      '<label>Resultado <select class="f-res"><option value="">Todos</option><option value="ok">Aprobados</option><option value="mal">Suspensos</option></select></label>' +
      '<span class="espacio" style="flex:1"></span><button class="btn btn-peq b-csv" type="button">⬇ Exportar CSV</button></div><div class="tabla-scroll"><table class="tabla-datos"><thead><tr><th>Fecha</th><th>Actividad</th><th class="num">Aciertos</th><th class="num">Nota</th><th class="num">Duración</th></tr></thead><tbody></tbody></table></div><p class="h-vacio" style="color:var(--text-3)"></p>';
    const tb = el.querySelector('tbody'), vacio = el.querySelector('.h-vacio');
    const fT = el.querySelector('.f-tipo'), fF = el.querySelector('.f-fase'), fR = el.querySelector('.f-res');
    function filtrada() {
      return lista.filter(function (it) {
        return (!fT.value || it.tipo === fT.value) && (!fF.value || faseDe(it.clave) === fF.value) && (!fR.value || (fR.value === 'ok') === (it.puntuacion >= APROBADO));
      });
    }
    function pintar() {
      const l = filtrada();
      tb.innerHTML = '';
      vacio.textContent = l.length ? '' : (lista.length ? 'Ningún intento coincide con el filtro.' : 'Aún no hay intentos registrados.');
      l.forEach(function (it) {
        const tr = document.createElement('tr'); tr.className = 'clicable';
        const u = urlClave(it.tipo, it.clave);
        tr.innerHTML = '<td>' + fecha(it.fecha) + '</td><td>' + (it.tipo === 'examen' ? '✎ ' : '') + (u ? '<a href="' + u + '">' + esc(nombreClave(it.tipo, it.clave)) + '</a>' : esc(nombreClave(it.tipo, it.clave))) + '</td>' +
          '<td class="num">' + it.correctas + ' / ' + it.total + '</td><td class="num">' + pill(it.puntuacion) + '</td><td class="num">' + duracion(it.duracion_seg !== undefined ? it.duracion_seg : it.duracion) + '</td>';
        tr.title = 'Ver las preguntas de este intento';
        tr.addEventListener('click', function (e) {
          if (e.target.closest('a')) return;
          const sig = tr.nextElementSibling;
          if (sig && sig.classList.contains('fila-detalle')) { sig.remove(); return; }
          const fd = document.createElement('tr'); fd.className = 'fila-detalle';
          const td = document.createElement('td'); td.colSpan = 5; td.innerHTML = '<p style="color:var(--text-3)">Cargando…</p>';
          fd.appendChild(td); tr.after(fd);
          (it.detalle ? Promise.resolve(it) : cargar(it.id)).then(function (full) { detalle(td, full); }).catch(function (er) { td.textContent = 'No se pudo cargar el detalle: ' + er.message; });
        });
        tb.appendChild(tr);
      });
    }
    [fT, fF, fR].forEach(function (s) { s.addEventListener('change', pintar); });
    el.querySelector('.b-csv').addEventListener('click', function () {
      const filas = [['fecha', 'tipo', 'clave', 'actividad', 'correctas', 'total', 'nota_%', 'duracion_s']].concat(filtrada().map(function (it) {
        return [new Date(it.fecha).toISOString(), it.tipo, it.clave, nombreClave(it.tipo, it.clave), it.correctas, it.total, Math.round(100 * it.puntuacion), (it.duracion_seg !== undefined ? it.duracion_seg : it.duracion) || ''];
      }));
      const csv = '﻿' + filas.map(function (f) { return f.map(function (c) { const s = String(c); return /[";\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }).join(';'); }).join('\r\n');
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
      a.download = (opciones.nombreArchivo || 'intentos-curso-fisica') + '.csv';
      document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    });
    pintar();
  }

  window.PanelProgreso = { tarjetas: tarjetas, grafica: grafica, modulos: modulos, historial: historial, detalle: detalle, fecha: fecha, duracion: duracion, pill: pill, nombreClave: nombreClave };
})();

/* portada.js — piezas comunes de la portada de un curso (fisica.html, ia.html…).
 * Requiere core.js y el temario del curso (window.CURSO_DATA). API: window.Portada */
(function () {
  'use strict';
  const esc = Curso.esc;
  function nodo(x) { return typeof x === 'string' ? document.querySelector(x) : x; }

  /** Cuatro cifras: fases, módulos, clases y clases aprobadas. */
  function cifras(el) {
    const D = Curso.data, r = Curso.progreso.resumen();
    const mods = D.fases.reduce(function (a, f) { return a + f.modulos.length; }, 0);
    const disp = Curso.subs.filter(function (s) { return Curso.listos.has(s.obj.id); }).length;
    nodo(el).innerHTML =
      '<div class="cifra"><div class="v">' + D.fases.length + '</div><div class="e">fases</div></div>' +
      '<div class="cifra"><div class="v">' + mods + '</div><div class="e">módulos</div></div>' +
      '<div class="cifra"><div class="v">' + Curso.subs.length + '</div><div class="e">clases interactivas' + (disp < Curso.subs.length ? ' (' + disp + ' ya disponibles)' : '') + '</div></div>' +
      '<div class="cifra"><div class="v">' + r.completados + '</div><div class="e">clases aprobadas por ti</div></div>';
  }

  /** Botón de empezar o continuar, más los enlaces extra que se pasen como HTML. */
  function acciones(el, extra) {
    const ultimo = Curso.progreso.ultimoDelCurso();
    const primera = Curso.subs.find(function (s) { return Curso.listos.has(s.obj.id); });
    let html = '';
    if (ultimo && Curso.listos.has(ultimo)) {
      const s = Curso.porId[ultimo].obj;
      html += '<a class="btn btn-primario" href="' + Curso.rutaSub(s.id) + '">Continuar: ' + esc(s.id) + ' ' + esc(s.titulo) + ' →</a>';
    } else if (primera) {
      html += '<a class="btn btn-primario" href="' + Curso.rutaSub(primera.obj.id) + '">Empezar el curso →</a>';
    }
    nodo(el).innerHTML = html + (extra || '');
  }

  /** Mapa del curso: una tarjeta por fase con sus módulos y clases. */
  function mapa(el) {
    const P = Curso.progreso, cont = nodo(el);
    cont.innerHTML = '';
    Curso.data.fases.forEach(function (f) {
      const rf = P.resumen(function (i) { return i.fase.n === f.n; });
      const pct = rf.total ? Math.round(100 * rf.completados / rf.total) : 0;
      const nListos = f.modulos.reduce(function (a, m) { return a + m.submodulos.filter(function (s) { return Curso.listos.has(s.id); }).length; }, 0);
      let h = '<section class="fase-card" id="fase-' + f.n + '" style="--fase-color:' + f.color + '"><div class="fc-cab"><div class="fc-num">' + f.n + '</div>' +
        '<div><h3 class="fc-tit">' + esc(f.titulo) + (f.nuevo ? '<span class="etq-nuevo">nueva</span>' : '') + '</h3><p class="fc-desc">' + esc(f.descripcion) + '</p></div>' +
        '<div class="fc-prog">' + rf.completados + ' / ' + rf.total + ' aprobadas' + (nListos < rf.total ? '<br>' + nListos + ' disponibles' : '') + '<div class="barra' + (pct >= 100 ? ' ok' : '') + '"><i style="width:' + pct + '%"></i></div></div></div><div class="modulos-grid">';
      f.modulos.forEach(function (m) {
        h += '<div class="modulo-card"><h4><span class="mid">' + esc(m.id) + '</span><span>' + esc(m.titulo) + (m.nuevo ? '<span class="etq-nuevo">nuevo</span>' : '') + '</span></h4><ul>';
        let alguno = false;
        m.submodulos.forEach(function (s) {
          const listo = Curso.listos.has(s.id);
          if (listo) alguno = true;
          h += '<li><span class="sid">' + esc(s.id) + '</span>' + (listo ? '<a href="' + Curso.rutaSub(s.id) + '" title="' + esc(s.descripcion) + '">' + esc(s.titulo) + '</a>' + Curso.iconoEstado(s.id) :
            '<span class="pend" title="' + esc(s.descripcion) + '">' + esc(s.titulo) + ' <span class="etq-prep">en preparación</span></span>') + '</li>';
        });
        h += '</ul>' + (alguno ? '<div class="mc-pie"><a href="' + Curso.rutaExamen('modulo=' + m.id) + '">✎ Examen del módulo</a></div>' : '') + '</div>';
      });
      h += '</div></section>';
      cont.insertAdjacentHTML('beforeend', h);
    });
  }

  /** Frase de progreso y botón para borrarlo (solo borra el de este navegador o cuenta). */
  function progreso(elTexto, elBoton) {
    const rr = Curso.progreso.resumen();
    nodo(elTexto).innerHTML = 'Has visitado <strong>' + rr.vistos + '</strong> de ' + rr.total + ' clases y aprobado la evaluación de <strong>' + rr.completados + '</strong> (una clase se considera aprobada con al menos un 70 % en su cuestionario).';
    const b = elBoton && nodo(elBoton);
    if (b) b.addEventListener('click', function () {
      if (confirm('¿Seguro que quieres borrar todo tu progreso guardado en este navegador?')) { Curso.progreso.reiniciar(); location.reload(); }
    });
  }

  window.Portada = { cifras: cifras, acciones: acciones, mapa: mapa, progreso: progreso };
})();

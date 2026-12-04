#!/usr/bin/env python
"""Ejecuta el código Python de una clase del curso de IA y vuelca en su página el código y la salida REAL.

El código de cada clase vive en un solo archivo, public/ia/codigo/<clase>.py, dividido en bloques:

    # %% 1 · Crear un array
    import numpy as np
    ...
    # %% 2 · Un error a propósito [error]
    print(1 / 0)

La página (public/ia/fase<N>/<clase>.html) tiene un hueco por bloque:

    <div class="bloque-py" data-bloque="1" data-titulo="Crear un array">
      <p>Qué va a hacer el bloque…</p>
      <!-- py:inicio --><!-- py:fin -->
      <p><strong>Lectura:</strong> …</p>
    </div>

Esta herramienta ejecuta los bloques en orden (comparten variables, como las celdas de un cuaderno),
captura lo que imprimen y las figuras de Matplotlib, y rellena cada hueco. Así el código que se ve es
el que se ejecutó y la salida es la que de verdad produjo: nada se escribe a mano.

Uso (desde la carpeta del proyecto):
    python _dev/cursos/ia/sincronizar.py 0-1-3            una clase
    python _dev/cursos/ia/sincronizar.py 0-1-3 0-1-4      varias
    python _dev/cursos/ia/sincronizar.py --todas          todas las que tengan .py
    python _dev/cursos/ia/sincronizar.py --comprobar …    no escribe: falla si la página no coincide

Etiquetas al final del título de un bloque:
    [error]     se espera que el bloque lance una excepción; se muestra el mensaje real de Python
    [variable]  la salida cambia en cada ejecución (tiempos); --comprobar no la compara
    [oculto]    se ejecuta pero no se muestra (preparar un archivo de datos, por ejemplo)
    [sin-ejecutar]  no se ejecuta aquí porque necesita descargar un modelo de Hugging Face, que el alumno
                descarga en su ordenador al ejecutarlo; la página muestra el código y un aviso, sin salida.
                Ningún bloque ejecutado puede usar lo que define un bloque [sin-ejecutar].

Los bloques se ejecutan con la carpeta public/ia/datos como directorio de trabajo.
"""
import builtins
import contextlib
import glob
import html
import io
import linecache
import os
import re
import sys
import time
import traceback
import warnings

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import markdown  # noqa: E402 — versión Markdown de la clase (markdown.py, en esta carpeta)

# Anaconda y PyTorch traen cada uno su copia de OpenMP en Windows; sin esto, «import torch» aborta.
os.environ.setdefault('KMP_DUPLICATE_LIB_OK', 'TRUE')
# pygame (lo usa Gymnasium para dibujar) saluda por la salida estándar al importarse; eso no es salida de la clase.
os.environ.setdefault('PYGAME_HIDE_SUPPORT_PROMPT', '1')
# Fase 7: aquí no se descarga ni se usa ningún modelo de Hugging Face (los bloques que los necesitan van
# marcados [sin-ejecutar]); sin red y con una caché vacía, un bloque sin marcar falla en vez de usar uno.
os.environ['HF_HUB_OFFLINE'] = '1'
os.environ['HF_HUB_CACHE'] = os.path.join(__import__('tempfile').gettempdir(), 'curso-ia-cache-hf-vacia')
os.environ.setdefault('HF_HUB_DISABLE_PROGRESS_BARS', '1')
os.environ.setdefault('TRANSFORMERS_VERBOSITY', 'error')
os.environ.setdefault('TOKENIZERS_PARALLELISM', 'false')

RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
IA = os.path.join(RAIZ, 'public', 'ia')
MARCA = re.compile(r'^# %% (\d+) · (.+?)\s*$')
ETIQUETA = re.compile(r'\s*\[(error|variable|oculto|sin-ejecutar)\]')
MODELO_HF = re.compile(r'''['"]([A-Za-z0-9][\w.-]*/[\w.-]+)['"]''')
HUECO = re.compile(r'(<div class="bloque-py"[^>]*\bdata-bloque="(\d+)"[^>]*>)(.*?)<!-- py:inicio -->(.*?)<!-- py:fin -->', re.S)


def leer_bloques(ruta):
    with open(ruta, encoding='utf-8') as f:
        lineas = f.read().split('\n')
    bloques, actual = [], None
    for i, linea in enumerate(lineas):
        m = MARCA.match(linea)
        if m:
            titulo = m.group(2)
            etiquetas = set(ETIQUETA.findall(titulo))
            actual = {'n': int(m.group(1)), 'titulo': ETIQUETA.sub('', titulo).strip(), 'etiquetas': etiquetas, 'inicio': i + 1, 'lineas': []}
            bloques.append(actual)
        elif actual is None:
            if linea.strip() and not linea.lstrip().startswith('#'):
                raise SystemExit(f'{os.path.basename(ruta)}: hay código antes del primer bloque «# %% 1 · …» (línea {i + 1})')
        else:
            actual['lineas'].append(linea)
    numeros = [b['n'] for b in bloques]
    if numeros != list(range(1, len(numeros) + 1)):
        raise SystemExit(f'{os.path.basename(ruta)}: los bloques deben numerarse 1, 2, 3… (encontrado: {numeros})')
    for b in bloques:
        while b['lineas'] and not b['lineas'][-1].strip():
            b['lineas'].pop()
        b['codigo'] = '\n'.join(b['lineas'])
    return bloques, lineas


def ejecutar(clase, ruta_py, bloques, lineas, guardar_figuras=True):
    nombre = os.path.basename(ruta_py)
    linecache.cache[nombre] = (len('\n'.join(lineas)), None, [l + '\n' for l in lineas], nombre)
    dir_img, dir_datos = os.path.join(IA, 'img'), os.path.join(IA, 'datos')
    os.makedirs(dir_img, exist_ok=True)
    os.makedirs(dir_datos, exist_ok=True)
    if guardar_figuras:
        for viejo in glob.glob(os.path.join(dir_img, clase + '-b*.png')):
            os.remove(viejo)
    figuras_bloque = []
    plt = None
    if any('matplotlib' in b['codigo'] for b in bloques):
        os.environ['MPLBACKEND'] = 'Agg'
        import matplotlib
        matplotlib.use('Agg')
        import matplotlib.pyplot as plt
        plt.close('all')
        plt.rcdefaults()

        def volcar_figuras(*args, **kwargs):
            for num in plt.get_fignums():
                fig = plt.figure(num)
                archivo = f'{clase}-b{estado["n"]}-{len(figuras_bloque) + 1}.png'
                if guardar_figuras:
                    fig.savefig(os.path.join(dir_img, archivo), dpi=110, bbox_inches='tight', facecolor='white')
                ancho, alto = (round(v * 110) for v in fig.get_size_inches())
                figuras_bloque.append((archivo, ancho, alto))
                plt.close(fig)
        plt.show = volcar_figuras

    def sin_input(*args, **kwargs):
        raise RuntimeError('input() no se puede usar en un bloque ejecutable: asigna el valor a una variable')

    estado = {'n': 0}
    espacio = {'__name__': '__main__', '__file__': nombre}
    cwd, entrada = os.getcwd(), builtins.input
    os.chdir(dir_datos)
    builtins.input = sin_input
    try:
        for b in bloques:
            estado['n'] = b['n']
            figuras_bloque.clear()
            if 'sin-ejecutar' in b['etiquetas']:
                b['salida'], b['fallo'], b['figuras'] = '', False, []
                continue
            salida, fallo = io.StringIO(), None
            with contextlib.redirect_stdout(salida), warnings.catch_warnings():
                warnings.simplefilter('ignore')
                try:
                    exec(compile('\n' * b['inicio'] + b['codigo'], nombre, 'exec'), espacio)
                except BaseException as e:  # noqa: BLE001 — se muestra tal cual lo mostraría Python
                    if isinstance(e, KeyboardInterrupt):
                        raise
                    tb = e.__traceback__.tb_next  # sin el marco de esta herramienta (None si el error es de sintaxis)
                    fallo = ''.join(traceback.format_exception(type(e), e, tb))
                if plt is not None:
                    plt.show()
            if fallo and 'error' not in b['etiquetas']:
                raise SystemExit(f'{nombre}, bloque {b["n"]} («{b["titulo"]}») ha fallado sin estar marcado con [error]:\n{fallo}')
            if not fallo and 'error' in b['etiquetas']:
                raise SystemExit(f'{nombre}, bloque {b["n"]}: está marcado con [error] pero no ha fallado')
            texto = salida.getvalue()
            b['salida'] = (texto + (fallo or '')).rstrip()
            b['fallo'] = bool(fallo)
            b['figuras'] = list(figuras_bloque)
    finally:
        os.chdir(cwd)
        builtins.input = entrada
        if plt is not None:
            plt.close('all')


def html_bloque(b):
    partes = ['<!-- py:inicio -->', '<pre class="codigo"><code>' + html.escape(b['codigo'], quote=False) + '</code></pre>']
    if 'sin-ejecutar' in b['etiquetas']:
        modelos = sorted(set(m for m in MODELO_HF.findall(b['codigo']) if not m.startswith(('http', '.'))))
        cuales = ('el modelo ' if len(modelos) == 1 else 'los modelos ') + ', '.join(f'<code>{html.escape(m)}</code>' for m in modelos) if modelos else 'un modelo'
        partes.append(f'<p class="sin-ejecutar"><strong>Este bloque no se ha ejecutado al preparar la página:</strong> descarga {cuales} de Hugging Face. Ejecútalo en tu ordenador para ver su salida; la primera vez tardará mientras se descarga.</p>')
    if b['salida']:
        partes.append('<pre class="salida' + (' error' if b['fallo'] else '') + '">' + html.escape(b['salida'], quote=False) + '</pre>')
    for archivo, ancho, alto in b['figuras']:
        partes.append(f'<figure class="salida-fig"><img src="../img/{archivo}" alt="Gráfica que produce el bloque {b["n"]}: {html.escape(b["titulo"])}" width="{ancho}" height="{alto}" loading="lazy"></figure>')
    partes.append('<!-- py:fin -->')
    return '\n'.join(partes)


def sincronizar(clase, comprobar=False):
    fase = clase.split('-')[0]
    ruta_py = os.path.join(IA, 'codigo', clase + '.py')
    ruta_html = os.path.join(IA, 'fase' + fase, clase + '.html')
    for r in (ruta_py, ruta_html):
        if not os.path.exists(r):
            raise SystemExit('No existe ' + os.path.relpath(r, RAIZ))
    bloques, lineas = leer_bloques(ruta_py)
    t0 = time.time()
    ejecutar(clase, ruta_py, bloques, lineas, guardar_figuras=not comprobar)
    dt = time.time() - t0
    with open(ruta_html, encoding='utf-8', newline='') as f:
        pagina = f.read()
    por_n = {b['n']: b for b in bloques}
    vistos, problemas = [], []

    def reemplazo(m):
        n = int(m.group(2))
        if 'class="bloque-py"' in m.group(3):
            problemas.append(f'al bloque anterior al {n} le falta el hueco <!-- py:inicio --><!-- py:fin -->')
        if n not in por_n:
            problemas.append(f'la página muestra el bloque {n}, que no existe en el .py')
            return m.group(0)
        b = por_n[n]
        if 'oculto' in b['etiquetas']:
            problemas.append(f'el bloque {n} está marcado [oculto] pero la página lo muestra')
        vistos.append(n)
        if comprobar and 'variable' in b['etiquetas']:
            return m.group(0)
        return m.group(1) + m.group(3) + html_bloque(b)

    nueva = HUECO.sub(reemplazo, pagina)
    visibles = [b['n'] for b in bloques if 'oculto' not in b['etiquetas']]
    if sorted(vistos) != visibles:
        problemas.append(f'bloques del .py: {visibles}; bloques con hueco en la página: {sorted(vistos)}')
    if pagina.count('class="bloque-py"') != len(vistos):
        problemas.append('hay un <div class="bloque-py"> sin data-bloque o sin hueco <!-- py:inicio --><!-- py:fin -->')
    if problemas:
        raise SystemExit(clase + ': ' + '; '.join(problemas))
    lento = '  ⚠ tarda más de 4 minutos' if dt > 240 else ''
    if comprobar:
        # Los finales de línea (CRLF o LF) no cuentan: dependen del editor, no de la ejecución.
        if nueva.replace('\r\n', '\n') != pagina.replace('\r\n', '\n'):
            import difflib
            dif = list(difflib.unified_diff(pagina.splitlines(), nueva.splitlines(), 'página', 'ejecución', lineterm='', n=0))[:24]
            raise SystemExit(f'✘ {clase}: la página no coincide con la ejecución real del código. Vuelve a sincronizar.' + chr(10) + chr(10).join(dif))
        print(f'✔ {clase}: {len(vistos)} bloques, la página coincide con la ejecución ({dt:.1f} s){lento}')
        if markdown.procesar([clase], comprobar=True):
            raise SystemExit(f'✘ {clase}: la versión Markdown (public/ia/md/{clase}.md) no está al día. Ejecuta: python _dev/cursos/ia/markdown.py {clase}')
    else:
        with open(ruta_html, 'w', encoding='utf-8', newline='') as f:
            f.write(nueva)
        figs = sum(len(b['figuras']) for b in bloques)
        markdown.procesar([clase])
        print(f'✔ {clase}: {len(vistos)} bloques y {figs} figuras volcados en la página, y su versión Markdown ({dt:.1f} s){lento}')


def main():
    sys.stdout.reconfigure(encoding='utf-8')
    sys.stderr.reconfigure(encoding='utf-8')
    args = sys.argv[1:]
    comprobar = '--comprobar' in args
    clases = [a for a in args if not a.startswith('--')]
    if '--todas' in args:
        clases = sorted(os.path.basename(p)[:-3] for p in glob.glob(os.path.join(IA, 'codigo', '*.py')))
    if not clases:
        raise SystemExit(__doc__)
    if len(clases) == 1:
        sincronizar(clases[0], comprobar)
        return
    # Cada clase en su propio proceso: empiezan limpias, sin módulos ni figuras de la anterior.
    import subprocess
    fallos = 0
    for c in clases:
        r = subprocess.run([sys.executable, os.path.abspath(__file__), c] + (['--comprobar'] if comprobar else []))
        fallos += r.returncode != 0
    if fallos:
        raise SystemExit(f'{fallos} clase(s) con problemas')


if __name__ == '__main__':
    main()

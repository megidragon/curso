#!/usr/bin/env python
"""Genera la versión Markdown de cada clase del curso de IA, para descargarla desde la propia página.

La página HTML es la fuente única: este conversor la lee y escribe public/ia/md/<clase>.md con el mismo
contenido (texto, fórmulas en LaTeX, fichas, código con su salida real, figuras, ejemplos, ejercicios con
solución, cuestionario con sus respuestas y fuentes). Los laboratorios interactivos y las gráficas que dibuja
JavaScript no caben en un archivo de texto: se describen y se enlaza la página.

Uso (desde la carpeta del proyecto):
    python _dev/cursos/ia/markdown.py 1-2-1 1-2-2     unas clases
    python _dev/cursos/ia/markdown.py --todas          todas las clases escritas
    python _dev/cursos/ia/markdown.py --comprobar …    no escribe: falla si algún .md no está al día

sincronizar.py lo llama solo al volcar el código de una clase, y publicar.mjs antes de publicar un módulo.
"""
import html
import json
import os
import re
import subprocess
import sys
from html.parser import HTMLParser
from urllib.parse import urljoin

RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
IA = os.path.join(RAIZ, 'public', 'ia')
SITIO = 'https://cursos.morkuler.cloud/'
VACIOS = {'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr'}
OMITIR = {'script', 'style', 'button', 'canvas', 'textarea', 'input', 'select', 'noscript', 'template'}


# ---------------------------------------------------------------- árbol HTML

class Nodo:
    __slots__ = ('tag', 'attrs', 'hijos', 'padre')

    def __init__(self, tag, attrs=None, padre=None):
        self.tag, self.attrs, self.hijos, self.padre = tag, dict(attrs or {}), [], padre

    def clases(self):
        return (self.attrs.get('class') or '').split()

    def tiene(self, clase):
        return clase in self.clases()

    def elementos(self):
        return [h for h in self.hijos if isinstance(h, Nodo)]

    def buscar(self, pred):
        for h in self.elementos():
            if pred(h):
                return h
            r = h.buscar(pred)
            if r is not None:
                return r
        return None

    def texto(self):
        return ''.join(h if isinstance(h, str) else h.texto() for h in self.hijos)


class Lector(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.raiz = Nodo('#doc')
        self.actual = self.raiz

    def handle_starttag(self, tag, attrs):
        n = Nodo(tag, attrs, self.actual)
        self.actual.hijos.append(n)
        if tag not in VACIOS:
            self.actual = n

    def handle_startendtag(self, tag, attrs):
        self.actual.hijos.append(Nodo(tag, attrs, self.actual))

    def handle_endtag(self, tag):
        n = self.actual
        while n is not self.raiz and n.tag != tag:
            n = n.padre
        if n is not self.raiz:
            self.actual = n.padre

    def handle_data(self, data):
        self.actual.hijos.append(data)


def leer_html(texto):
    p = Lector()
    p.feed(texto)
    p.close()
    return p.raiz


# ---------------------------------------------------------------- macros de LaTeX

def expandir_macros(texto, macros):
    """Sustituye las macros propias del curso (\\vb, \\pdv…) por LaTeX estándar, para que el .md se vea en cualquier visor."""
    nombres = sorted(macros, key=len, reverse=True)
    patron = re.compile('(' + '|'.join(re.escape(m) for m in nombres) + r')(?![A-Za-z])')

    def argumento(s, i):
        while i < len(s) and s[i] == ' ':
            i += 1
        if i < len(s) and s[i] == '{':
            nivel, j = 0, i
            while j < len(s):
                if s[j] == '{':
                    nivel += 1
                elif s[j] == '}':
                    nivel -= 1
                    if nivel == 0:
                        return s[i + 1:j], j + 1
                j += 1
        if i < len(s):
            return s[i], i + 1
        return '', i

    for _ in range(4):  # macros dentro de macros
        salida, i, cambio = [], 0, False
        for m in patron.finditer(texto):
            if m.start() < i:
                continue
            definicion = macros[m.group(1)]
            n_args = max([int(x) for x in re.findall(r'#(\d)', definicion)] or [0])
            j, args = m.end(), []
            for _a in range(n_args):
                a, j = argumento(texto, j)
                args.append(a)
            cuerpo = definicion
            for k, a in enumerate(args, 1):
                cuerpo = cuerpo.replace('#' + str(k), a)
            salida.append(texto[i:m.start()])
            salida.append(cuerpo)
            i, cambio = j, True
        salida.append(texto[i:])
        texto = ''.join(salida)
        if not cambio:
            break
    return texto


# ---------------------------------------------------------------- conversión

def colapsar(s):
    return re.sub(r'\s+', ' ', s)


def cita(lineas):
    return ['>' + (' ' + l if l else '') for l in lineas]


class Conversor:
    def __init__(self, url_pagina, macros):
        self.url = url_pagina
        self.macros = macros

    def mac(self, s):
        """Macros de LaTeX solo en el texto (las fórmulas), nunca dentro del código."""
        return expandir_macros(s, self.macros) if '\\' in s else s

    def enlace(self, href):
        if not href:
            return ''
        if href.startswith('#'):
            return self.url + href
        return urljoin(self.url, href)

    # ---- en línea
    def linea(self, nodo):
        partes = []
        for h in nodo.hijos:
            if isinstance(h, str):
                partes.append(self.mac(colapsar(h)))
                continue
            t = h.tag
            if t in OMITIR or t == 'svg':
                continue
            if t in ('strong', 'b'):
                partes.append(self.envolver('**', self.linea(h)))
            elif t in ('em', 'i'):
                partes.append(self.envolver('*', self.linea(h)))
            elif t in ('code', 'kbd', 'samp'):
                c = colapsar(h.texto())
                marca = '``' if '`' in c else '`'
                partes.append(marca + (' ' + c + ' ' if marca == '``' else c) + marca)
            elif t == 'a':
                txt = self.linea(h).strip()
                href = self.enlace(h.attrs.get('href'))
                partes.append('[' + txt + '](' + href + ')' if href and txt else txt)
            elif t == 'br':
                partes.append('<br>')
            elif t == 'img':
                partes.append('![' + (h.attrs.get('alt') or '') + '](' + self.enlace(h.attrs.get('src')) + ')')
            elif t in ('sub', 'sup'):
                partes.append('<' + t + '>' + self.linea(h) + '</' + t + '>')
            elif t == 'span' and h.tiene('resultado'):
                previo = ''.join(partes)
                partes.append(('' if previo.endswith(' ') or not previo else ' ') + '**Resultado: ' + self.linea(h).strip() + '**')
            else:
                partes.append(self.linea(h))
        return ''.join(partes)

    @staticmethod
    def envolver(marca, s):
        if not s.strip():
            return s
        ini = s[:len(s) - len(s.lstrip())]
        fin = s[len(s.rstrip()):]
        return ini + marca + s.strip() + marca + fin

    def parrafo(self, nodo):
        return self.linea(nodo).strip()

    # ---- bloques
    def bloques(self, nodo):
        """Lista de bloques (cada uno, una lista de líneas) separados por una línea en blanco."""
        res, en_linea = [], []

        def soltar():
            if en_linea:
                t = ''.join(en_linea).strip()
                if t:
                    res.append([t])
                en_linea.clear()

        for h in nodo.hijos:
            if isinstance(h, str):
                if h.strip():
                    en_linea.append(self.mac(colapsar(h)))
                continue
            if h.tag in ('strong', 'b', 'em', 'i', 'code', 'a', 'span', 'sub', 'sup', 'br', 'img', 'kbd') and not h.tiene('chip'):
                tmp = Nodo('#x')
                tmp.hijos = [h]
                en_linea.append(self.linea(tmp))
                continue
            soltar()
            res.extend(self.bloque(h))
        soltar()
        return res

    def bloque(self, h):
        t, cl = h.tag, h.clases()
        if t in OMITIR:
            return []
        if t in ('h1', 'h2', 'h3', 'h4', 'h5', 'h6'):
            nivel = int(t[1])
            return [['#' * nivel + ' ' + self.parrafo(h)]]
        if t == 'p':
            p = self.parrafo(h)
            return [[p]] if p else []
        if t in ('ul', 'ol'):
            return [self.lista(h)]
        if t == 'pre':
            return [self.pre(h)]
        if t == 'table':
            return [self.tabla(h)]
        if t == 'dl':
            return [self.definiciones(h)]
        if t == 'svg':
            etq = h.attrs.get('aria-label')
            return [['*Esquema (en la versión web): ' + etq + '.*']] if etq else []
        if t == 'figure':
            return self.figura(h)
        if t == 'details':
            return self.desplegable(h)
        if t == 'hr':
            return [['---']]
        if t == 'blockquote':
            return [cita(self.unir(self.bloques(h)))]
        if t == 'div':
            if 'bloque-py' in cl:
                return self.bloque_py(h)
            if 'ficha-formula' in cl:
                return self.ficha(h)
            if 'caja' in cl:
                return self.caja(h)
            if cl == ['lab']:
                return self.lab(h)
            if 'ejemplo' in cl:
                return self.ejemplo(h)
            if 'ejercicio' in cl:
                return self.ejercicio(h)
            if 'comprobar' in cl:
                return self.comprobar(h)
            if 'quiz' in cl:
                return [['{{CUESTIONARIO}}']]
            if 'chips' in cl:
                chips = [colapsar(self.linea(c)).strip() for c in h.elementos() if c.tiene('chip')]
                return [[' · '.join(c for c in chips if c)]] if chips else []
            if 'paso' in cl:
                return self.bloques(h)
            if 'ff-formula' in cl or 'ec-clave' in cl:
                return [self.formula(h)]
        if t == 'section' and h.attrs.get('id') == 'laboratorio':
            aviso = ['> **Los laboratorios son interactivos** y solo funcionan en la página web: [abrir la clase](' + self.url + '#laboratorio). Aquí tienes qué hace cada uno y qué observar en él.']
            out = self.bloques(h)
            return out[:1] + [aviso] + out[1:]
        return self.bloques(h)

    @staticmethod
    def unir(bloques):
        lineas = []
        for i, b in enumerate(bloques):
            if i:
                lineas.append('')
            lineas.extend(b)
        return lineas

    def lista(self, nodo):
        ordenada = nodo.tag == 'ol'
        lineas, k = [], 0
        for li in nodo.elementos():
            if li.tag != 'li':
                continue
            k += 1
            marca = f'{k}. ' if ordenada else '- '
            interior = self.unir(self.bloques(li)) or ['']
            lineas.append(marca + interior[0])
            sangria = ' ' * len(marca)
            lineas.extend((sangria + l) if l else '' for l in interior[1:])
        return lineas

    def pre(self, nodo):
        texto = nodo.texto().strip('\n')
        if nodo.tiene('salida'):
            return ['**Salida' + (' (error)' if nodo.tiene('error') else '') + ':**', '', '```text', texto, '```']
        lenguaje = 'text' if nodo.attrs.get('data-lenguaje') == 'texto' else 'python'
        return ['```' + lenguaje, texto, '```']

    def tabla(self, nodo):
        filas = []

        def recorrer(n):
            for e in n.elementos():
                if e.tag == 'tr':
                    filas.append([(c.tag, self.parrafo(c).replace('|', '\\|')) for c in e.elementos() if c.tag in ('td', 'th')])
                elif e.tag in ('thead', 'tbody', 'tfoot'):
                    recorrer(e)
        recorrer(nodo)
        if not filas:
            return []
        ancho = max(len(f) for f in filas)
        lineas = []
        cab = filas[0]
        cuerpo = filas[1:]
        lineas.append('| ' + ' | '.join([c for _t, c in cab] + [''] * (ancho - len(cab))) + ' |')
        lineas.append('|' + '---|' * ancho)
        for f in cuerpo:
            lineas.append('| ' + ' | '.join([c for _t, c in f] + [''] * (ancho - len(f))) + ' |')
        cap = nodo.buscar(lambda n: n.tag == 'caption')
        if cap is not None:
            lineas = ['*' + self.parrafo(cap) + '*', ''] + lineas
        return lineas

    def definiciones(self, nodo):
        lineas, dt = [], None
        for e in nodo.elementos():
            if e.tag == 'dt':
                dt = self.parrafo(e)
            elif e.tag == 'dd':
                cuerpo = self.unir(self.bloques(e)) or ['']
                lineas.append('- **' + (dt or '') + ':** ' + cuerpo[0])
                lineas.extend(('  ' + l) if l else '' for l in cuerpo[1:])
        return lineas

    def formula(self, nodo):
        t = nodo.texto().strip()
        if t.startswith('$$') and t.endswith('$$'):
            return ['$$', self.mac(t[2:-2].strip()), '$$']
        return [self.mac(colapsar(t))]

    def figura(self, nodo):
        cap = nodo.buscar(lambda n: n.tag == 'figcaption')
        texto_cap = self.parrafo(cap) if cap is not None else ''
        imgs = []

        def juntar(n):
            for e in n.elementos():
                if e.tag == 'img':
                    imgs.append(e)
                elif e.tag != 'figcaption':
                    juntar(e)
        juntar(nodo)
        if imgs:
            lineas = ['![' + (i.attrs.get('alt') or texto_cap) + '](' + self.enlace(i.attrs.get('src')) + ')' for i in imgs]
            return [lineas + ([''] + ['*' + texto_cap + '*'] if texto_cap else [])]
        svg = nodo.buscar(lambda n: n.tag == 'svg')
        if svg is not None:
            etq = svg.attrs.get('aria-label') or ''
            return [['*Esquema (en la versión web): ' + (etq or texto_cap) + '.*'] + (['', '*' + texto_cap + '*'] if etq and texto_cap else [])]
        if texto_cap:
            return [['*Gráfica interactiva (en la versión web):* ' + texto_cap]]
        return []

    def desplegable(self, nodo):
        resumen = nodo.buscar(lambda n: n.tag == 'summary')
        titulo = self.parrafo(resumen) if resumen is not None else ''
        cuerpo = Nodo('#x')
        cuerpo.hijos = [h for h in nodo.hijos if not (isinstance(h, Nodo) and h.tag == 'summary')]
        contenido = self.unir(self.bloques(cuerpo))
        if nodo.tiene('solucion'):
            titulo = titulo or 'Solución'
        elif nodo.tiene('pista') and titulo and not re.match(r'(Pista|Soluci|Una respuesta|Respuesta)', titulo):
            # «Comprueba que lo has entendido: …»: la pregunta va a la vista y la respuesta debajo.
            return [cita(['**' + titulo + '**', '', '*Respuesta:*', ''] + contenido)]
        return [cita(['**' + (titulo or 'Pista') + ':**', ''] + contenido)]

    def bloque_py(self, nodo):
        n = nodo.attrs.get('data-bloque', '')
        titulo = nodo.attrs.get('data-titulo', '')
        return [['#### Bloque ' + n + (' · ' + titulo if titulo else '')]] + self.bloques(nodo)

    def ficha(self, nodo):
        tit = nodo.buscar(lambda n: n.tiene('ff-titulo'))
        nombre = tit.buscar(lambda n: n.tiene('nombre')) if tit is not None else None
        titulo = 'Ficha de fórmula: ' + (self.parrafo(nombre) if nombre is not None else '')
        lineas = ['**' + titulo.strip() + '**']
        for e in nodo.elementos():
            if e.tiene('ff-titulo'):
                continue
            lineas.append('')
            lineas.extend(self.unir(self.bloque(e)))
        return [cita(lineas)]

    def caja(self, nodo):
        tit = nodo.buscar(lambda n: n.tiene('caja-titulo'))
        titulo = self.parrafo(tit) if tit is not None else ''
        nombre = tit.buscar(lambda n: n.tiene('nombre')) if tit is not None else None
        if nombre is not None:
            base = colapsar(''.join(h for h in tit.hijos if isinstance(h, str))).strip()
            titulo = (base + ': ' if base else '') + self.parrafo(nombre)
        cuerpo = Nodo('#x')
        cuerpo.hijos = [h for h in nodo.hijos if h is not tit]
        return [cita((['**' + titulo + '**', ''] if titulo else []) + self.unir(self.bloques(cuerpo)))]

    def lab(self, nodo):
        etq = nodo.buscar(lambda n: n.tiene('lab-etq'))
        tit = nodo.buscar(lambda n: n.tiene('lab-titulo'))
        titulo = ' · '.join(x for x in (self.parrafo(etq) if etq is not None else '', self.parrafo(tit) if tit is not None else '') if x)
        out = [['### ' + titulo], ['*Interactivo: [ábrelo en la web](' + self.url + '#' + nodo.attrs.get('id', 'laboratorio') + ').*']]
        guia = nodo.buscar(lambda n: n.tiene('lab-guia'))
        if guia is not None:
            out.extend(self.bloques(guia))
        return out

    def ejemplo(self, nodo):
        tit = nodo.buscar(lambda n: n.tiene('ej-titulo'))
        out = [['### ' + self.titulo_con_nombre(tit)]] if tit is not None else []
        for e in nodo.elementos():
            if e.tiene('ej-cabecera'):
                continue
            if e.tiene('solucion'):
                out.append(['**Solución:**'])
                for paso in e.elementos():
                    out.extend(self.bloques(paso) if paso.tiene('paso') else self.bloque(paso))
            else:
                out.extend(self.bloques(e) if e.tiene('enunciado') else self.bloque(e))
        return out

    def titulo_con_nombre(self, tit):
        nombre = tit.buscar(lambda n: n.tiene('nombre'))
        base = colapsar(''.join(h for h in tit.hijos if isinstance(h, str))).strip()
        return base + (' · ' + self.parrafo(nombre) if nombre is not None else '')

    def ejercicio(self, nodo):
        tit = nodo.buscar(lambda n: n.tiene('ex-titulo'))
        nivel = nodo.buscar(lambda n: n.tiene('nivel'))
        cab = (self.parrafo(tit) if tit is not None else 'Ejercicio') + (' (' + self.parrafo(nivel) + ')' if nivel is not None else '')
        out = [['### ' + cab]]
        respuesta = None
        for e in nodo.elementos():
            if e.tiene('ex-cabecera'):
                continue
            if e.tiene('comprobar'):
                respuesta = e
                continue
            out.extend(self.bloque(e))
        if respuesta is not None:
            out.extend(self.comprobar(respuesta))
        return out

    def comprobar(self, nodo):
        r = nodo.attrs.get('data-respuesta')
        if r is None:
            return []
        etq = colapsar(nodo.attrs.get('data-etiqueta') or '').strip().rstrip(':').strip()
        return [['*Respuesta para comprobar' + (' (' + etq + ')' if etq else '') + ':* `' + r + '`']]


# ---------------------------------------------------------------- cuestionario

def numero(x):
    if isinstance(x, bool):
        return 'verdadero' if x else 'falso'
    if isinstance(x, (int, float)):
        if float(x).is_integer() and abs(x) < 1e15:
            return str(int(x))
        if abs(x) >= 1e4 or abs(x) < 1e-3:
            return f'{x:.4g}'
        return f'{x:.4g}' if abs(x) < 1 else f'{x:.5g}'
    return str(x)


def cuestionario(preguntas, conv):
    def en_linea(fragmento):
        raiz = leer_html('<p>' + (fragmento or '') + '</p>')
        bloques = conv.bloques(raiz)
        return '\n\n'.join('\n'.join(b) for b in bloques)

    preg, sol = ['*Las respuestas están al final del documento. Las preguntas con valores generados al azar en la web aparecen aquí con un ejemplo de valores.*'], []
    letras = 'abcdefghij'
    for i, q in enumerate(preguntas, 1):
        tipo = q.get('tipo', 'opcion')
        lineas = [f'**{i}.** ' + en_linea(q.get('enunciado'))]
        if tipo in ('opcion', 'multiple'):
            lineas.append('')
            for k, o in enumerate(q.get('opciones') or []):
                lineas.append(f'- {letras[k]}) ' + en_linea(str(o)))
            if tipo == 'multiple':
                lineas.append('')
                lineas.append('*Puede haber varias correctas.*')
        elif tipo == 'vf':
            lineas.append('')
            lineas.append('*Verdadero o falso.*')
        elif tipo == 'numerica':
            u = q.get('unidad')
            lineas.append('')
            lineas.append('*Respuesta numérica' + (' (en ' + u + ')' if u else '') + '.*')
        elif tipo == 'expresion':
            lineas.append('')
            lineas.append('*Respuesta: una expresión.*')
        preg.append('\n'.join(lineas))

        if tipo == 'opcion':
            c = q.get('correcta', 0)
            r = f'{letras[c]}) ' + en_linea(str((q.get('opciones') or [''])[c]))
        elif tipo == 'multiple':
            r = ', '.join(f'{letras[c]})' for c in q.get('correctas') or [])
        elif tipo == 'vf':
            r = 'Verdadero' if q.get('correcta') else 'Falso'
        elif tipo == 'numerica':
            r = numero(q.get('respuesta')) + (' ' + q['unidad'] if q.get('unidad') else '')
        else:
            r = '$' + str(q.get('respuesta')) + '$'
        expl = en_linea(q.get('explicacion')) if q.get('explicacion') else ''
        sol.append(f'**{i}.** {r}' + ('. ' + expl if expl else ''))
    return '\n\n'.join(preg), '\n\n'.join(sol)


# ---------------------------------------------------------------- documento

def generar(clase, datos, macros):
    fase = clase.split('-')[0]
    ruta = os.path.join(IA, 'fase' + fase, clase + '.html')
    with open(ruta, encoding='utf-8') as f:
        raiz = leer_html(f.read())
    articulo = raiz.buscar(lambda n: n.tag == 'article') or raiz.buscar(lambda n: n.tag == 'main')
    url = SITIO + 'ia/fase' + fase + '/' + clase + '.html'
    conv = Conversor(url, macros)
    info = datos['clases'][clase]

    cuerpo = conv.unir(conv.bloques(articulo))
    texto = '\n'.join(cuerpo)
    preguntas, soluciones = cuestionario(info['quiz'], conv)
    texto = texto.replace('{{CUESTIONARIO}}', preguntas if info['quiz'] else '*Esta clase no tiene cuestionario.*')

    cabecera = [
        f"*Redes neuronales e IA · Fase {info['fase']['n']}: {info['fase']['titulo']} · Módulo {info['modulo']['id']}: {info['modulo']['titulo']} · Clase {info['id']}*",
        '',
        f'> Versión Markdown de la clase. La original, con los laboratorios interactivos y las gráficas, está en {url}. '
        'El código Python y su salida son los mismos que en la web: salen de ejecutar el código real de la clase.',
        '',
    ]
    if texto.startswith('# '):
        titulo, _, resto = texto.partition('\n')
        texto = titulo + '\n\n' + '\n'.join(cabecera) + '\n' + resto
    else:
        texto = '\n'.join(cabecera) + '\n' + texto
    if info['quiz']:
        texto += '\n\n---\n\n## Respuestas del cuestionario\n\n' + soluciones
    texto = re.sub(r'\n{3,}', '\n\n', texto).strip() + '\n'
    return texto


def clases_escritas():
    salida = []
    for d in sorted(os.listdir(IA)):
        if re.fullmatch(r'fase\d+', d):
            salida += sorted(f[:-5] for f in os.listdir(os.path.join(IA, d)) if re.fullmatch(r'\d+-\d+-\d+\.html', f))
    return salida


def datos_js(clases):
    r = subprocess.run(['node', os.path.join(RAIZ, '_dev', 'cursos', 'ia', 'md_datos.mjs')] + clases,
                       capture_output=True, cwd=RAIZ)
    if r.returncode:
        raise SystemExit(r.stderr.decode('utf-8', 'replace'))
    return json.loads(r.stdout.decode('utf-8'))


def procesar(clases, comprobar=False):
    datos = datos_js(clases)
    destino = os.path.join(IA, 'md')
    os.makedirs(destino, exist_ok=True)
    mal = []
    for c in clases:
        md = generar(c, datos, datos['macros'])
        ruta = os.path.join(destino, c + '.md')
        if comprobar:
            actual = open(ruta, encoding='utf-8').read() if os.path.exists(ruta) else None
            if actual is None or actual.replace('\r\n', '\n') != md:
                mal.append(c)
        else:
            with open(ruta, 'w', encoding='utf-8', newline='\n') as f:
                f.write(md)
    return mal


def main():
    sys.stdout.reconfigure(encoding='utf-8')
    sys.stderr.reconfigure(encoding='utf-8')
    args = sys.argv[1:]
    comprobar = '--comprobar' in args
    clases = clases_escritas() if '--todas' in args else [a for a in args if not a.startswith('--')]
    if not clases:
        raise SystemExit(__doc__)
    mal = procesar(clases, comprobar)
    if comprobar:
        if mal:
            raise SystemExit('✘ Markdown desactualizado o ausente: ' + ', '.join(mal) + '. Genéralo con: python _dev/cursos/ia/markdown.py ' + ' '.join(mal))
        print(f'✔ Markdown al día en {len(clases)} clase(s)')
    else:
        print(f'✔ Markdown generado: {len(clases)} clase(s) en public/ia/md/')


if __name__ == '__main__':
    main()

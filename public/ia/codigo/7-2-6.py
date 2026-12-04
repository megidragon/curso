# Clase ia-7.2.6 · Proyecto: un asistente para este curso
# Programa de línea de comandos que responde dudas sobre las clases de las Fases 0 a 6 citando la clase,
# y que propone ejercicios del propio curso. Lleva copias compactas del RAG de ia-7.2.4 y del bucle de
# herramientas de ia-7.2.5, y un arnés de evaluación propio que sigue la idea del de ia-7.1.5.
# Uso en tu ordenador (ver la clase):
#   python 7-2-6.py --preguntar "¿Qué es la entropía cruzada?"
#   python 7-2-6.py --evaluar
#   python 7-2-6.py --interactivo

# %% 1 · Primero, el conjunto de evaluación
# Escrito ANTES que la aplicación, a mano, para esta clase. Cada caso dice qué debe pasar.
CASOS = [
    # dudas: la respuesta debe citar una de estas clases entre las tres primeras
    {'tipo': 'duda', 'texto': '¿Qué es la función de activación ReLU?', 'clases': {'ia-2.1.3'}},
    {'tipo': 'duda', 'texto': '¿Qué es una época de entrenamiento?', 'clases': {'ia-1.1.2'}},
    {'tipo': 'duda', 'texto': '¿Cómo funciona el algoritmo de k vecinos más cercanos?', 'clases': {'ia-0.3.3'}},
    {'tipo': 'duda', 'texto': '¿Qué hace una capa de agrupamiento (pooling) en una red convolucional?', 'clases': {'ia-3.1.2'}},
    {'tipo': 'duda', 'texto': '¿Qué es una LSTM y para qué sirven sus puertas?', 'clases': {'ia-3.2.3'}},
    {'tipo': 'duda', 'texto': '¿Cómo funciona la búsqueda en árbol de Monte Carlo?', 'clases': {'ia-5.1.3'}},
    {'tipo': 'duda', 'texto': '¿Qué es el análisis de componentes principales?', 'clases': {'ia-1.3.2'}},
    {'tipo': 'duda', 'texto': '¿Qué es la autoatención?', 'clases': {'ia-6.2.4'}},
    {'tipo': 'duda', 'texto': '¿En qué consiste el algoritmo PPO?', 'clases': {'ia-5.3.3'}},
    {'tipo': 'duda', 'texto': '¿Cómo se guarda un modelo de PyTorch en un archivo?', 'clases': {'ia-2.4.3'}},
    {'tipo': 'duda', 'texto': '¿Para qué sirve la normalización por lotes?', 'clases': {'ia-2.3.4'}},
    {'tipo': 'duda', 'texto': '¿Cómo cruza dos padres el algoritmo genético?', 'clases': {'ia-4.1.2'}},
    {'tipo': 'duda', 'texto': '¿Cómo aprende una máquina a ganar al Go jugando contra sí misma?', 'clases': {'ia-5.4.1', 'ia-5.4.2'}},
    {'tipo': 'duda', 'texto': '¿Por qué hay que separar los datos en entrenamiento y prueba?', 'clases': {'ia-0.3.4', 'ia-1.1.4'}},
    # ejercicios: debe proponer al menos un ejercicio de una de estas clases
    {'tipo': 'ejercicio', 'texto': 'Ponme un ejercicio sobre la regresión logística', 'clases': {'ia-1.2.1'}},
    {'tipo': 'ejercicio', 'texto': 'Quiero practicar la retropropagación', 'clases': {'ia-2.2.2'}},
    {'tipo': 'ejercicio', 'texto': 'Dame un ejercicio de convolución', 'clases': {'ia-3.1.1'}},
    {'tipo': 'ejercicio', 'texto': 'Un ejercicio básico de softmax, por favor', 'clases': {'ia-1.2.3'}},
    {'tipo': 'ejercicio', 'texto': 'Quiero practicar Q-learning', 'clases': {'ia-5.2.3'}},
    {'tipo': 'ejercicio', 'texto': 'Ponme ejercicios de tokenización', 'clases': {'ia-6.1.3'}},
    {'tipo': 'ejercicio', 'texto': 'Un ejercicio avanzado sobre minimax', 'clases': {'ia-5.1.1'}},
    {'tipo': 'ejercicio', 'texto': 'Ejercicios de NumPy para empezar', 'clases': {'ia-0.1.3'}},
    # fuera del curso: debe responder que no lo encuentra
    {'tipo': 'fuera', 'texto': '¿Cuál es la capital de Australia?'},
    {'tipo': 'fuera', 'texto': '¿Quién ganó el mundial de fútbol de 2010?'},
    {'tipo': 'fuera', 'texto': 'Dame una receta de paella'},
    {'tipo': 'fuera', 'texto': '¿Cómo se cambia la rueda de una bicicleta?'},
    {'tipo': 'fuera', 'texto': '¿Qué tiempo hará mañana en Lima?'},
    {'tipo': 'fuera', 'texto': '¿Quién escribió Cien años de soledad?'},
    {'tipo': 'fuera', 'texto': 'Recomiéndame una serie de televisión'},
    {'tipo': 'fuera', 'texto': '¿Cuánto cuesta un billete de tren a Madrid?'},
]
from collections import Counter
print(Counter(c['tipo'] for c in CASOS))

# %% 2 · La recuperación: copia compacta de ia-7.2.4
import glob, os, re, sys
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer

documentos = {}
for ruta in sorted(glob.glob('../md/[0-6]-[0-9]-[0-9].md')):          # lista fija: Fases 0 a 6
    with open(ruta, encoding='utf-8') as f:
        texto = f.read()
    documentos['ia-' + os.path.basename(ruta)[:-3].replace('-', '.')] = (texto.split('\n', 1)[0].lstrip('# ').strip(), texto)

def trocear(clase, titulo, texto, max_pal=150, solape=30):
    trozos, seccion, lineas = [], titulo, []
    def cerrar():
        pal = ' '.join(lineas).split()
        for i in range(0, max(len(pal) - solape, 1), max_pal - solape):
            if len(pal[i:i + max_pal]) >= 20:
                trozos.append({'clase': clase, 'titulo': titulo, 'seccion': seccion, 'texto': ' '.join(pal[i:i + max_pal])})
    for linea in texto.split('\n'):
        m = re.match(r'^#{2,4} (.+)', linea)
        if m:
            cerrar(); lineas, seccion = [], m.group(1).strip()
        elif not linea.startswith(('# ', '> Versión Markdown', '*Redes neuronales e IA')):
            lineas.append(linea)
    cerrar()
    return trozos

trozos = [t for c, (ti, tx) in documentos.items() for t in trocear(c, ti, tx)]
vectorizador = TfidfVectorizer()
X = vectorizador.fit_transform([t['titulo'] + '. ' + t['seccion'] + '. ' + t['texto'] for t in trozos])

def buscar(pregunta, k=5, filas=None):
    """Los k trozos más parecidos; «filas» limita la búsqueda a unos trozos concretos."""
    puntos = (X @ vectorizador.transform([pregunta]).T).toarray().ravel()
    if filas is not None:
        mascara = np.full(len(puntos), -1.0); mascara[filas] = puntos[filas]; puntos = mascara
    return [(int(i), float(puntos[i])) for i in np.argsort(-puntos)[:k]]

print(len(documentos), 'clases,', len(trozos), 'trozos, índice', X.shape)

# %% 3 · La herramienta: proponer ejercicios del curso
def leer_ejercicios(clase, texto):
    """Enunciados de la sección «## Ejercicios» de una clase (hasta la primera pista)."""
    seccion = re.search(r'\n## Ejercicios\n(.*?)\n## ', texto, re.S)
    if not seccion:
        return []
    salida = []
    for m in re.finditer(r'### Ejercicio (\d+) \(([^)]*)\)\n(.*?)(?=\n### |\Z)', seccion.group(1), re.S):
        enunciado = m.group(3).split('> **Pista')[0].split('> **Solución')[0].strip()
        salida.append({'clase': clase, 'n': int(m.group(1)), 'nivel': m.group(2), 'enunciado': enunciado})
    return salida

EJERCICIOS = [e for c, (ti, tx) in documentos.items() for e in leer_ejercicios(c, tx)]

def proponer_ejercicios(tema: str, nivel: str = '') -> str:
    """
    Propone hasta dos ejercicios del curso sobre un tema, con la clase de la que salen.

    Args:
        tema: El tema, por ejemplo "regresión logística"
        nivel: "básico", "intermedio", "avanzado" o vacío para cualquiera
    """
    clase = trozos[buscar(tema, k=1)[0][0]]['clase']          # la clase que mejor trata el tema
    candidatos = [e for e in EJERCICIOS if e['clase'] == clase and nivel in e['nivel']] or \
                 [e for e in EJERCICIOS if e['clase'] == clase]
    return '\n\n'.join(f'[{e["clase"]} · Ejercicio {e["n"]} ({e["nivel"]})] {e["enunciado"]}' for e in candidatos[:2])

print(len(EJERCICIOS), 'ejercicios en', len({e['clase'] for e in EJERCICIOS}), 'clases;', Counter(
    'básico' if 'básico' in e['nivel'] else 'intermedio' if 'intermedio' in e['nivel'] else 'avanzado' if 'avanzado' in e['nivel'] else 'otro'
    for e in EJERCICIOS))
print(proponer_ejercicios('regresión logística', 'básico')[:300])

# %% 4 · El asistente, versión 1
SISTEMA = ('Eres el asistente del curso «Redes neuronales e IA». Responde en español usando SOLO los fragmentos '
           'numerados y cita cada dato con su número entre corchetes, por ejemplo [2]. Si no está en los '
           'fragmentos, responde: «No lo encuentro en el curso».')
PIDE_EJERCICIO = re.compile(r'\b(ejercicios?|practicar|pr[aá]ctica)\b', re.I)
NIVELES = ('básico', 'intermedio', 'avanzado')

def asistente(mensaje, k=3):
    """Versión 1: decide qué hacer y devuelve el tipo, las clases citadas y lo que se mandaría al LLM."""
    resultados = buscar(mensaje, k)
    mejor = resultados[0][1]
    if PIDE_EJERCICIO.search(mensaje):
        nivel = next((n for n in NIVELES if n in mensaje.lower()), '')
        texto = proponer_ejercicios(PIDE_EJERCICIO.sub('', mensaje), nivel)
        return {'tipo': 'ejercicio', 'clases': re.findall(r'\[(ia-[\d.]+) ·', texto), 'puntuacion': mejor, 'texto': texto}
    partes = [f'[{n}] {trozos[i]["clase"]} · {trozos[i]["titulo"]} › {trozos[i]["seccion"]}\n{trozos[i]["texto"]}'
              for n, (i, s) in enumerate(resultados, start=1)]
    mensajes = [{'role': 'system', 'content': SISTEMA},
                {'role': 'user', 'content': 'Fragmentos:\n\n' + '\n\n'.join(partes) + '\n\nPregunta: ' + mensaje}]
    return {'tipo': 'duda', 'clases': [trozos[i]['clase'] for i, _ in resultados], 'puntuacion': mejor, 'mensajes': mensajes}

r = asistente('¿Qué es la entropía cruzada?')
print(r['tipo'], r['clases'], round(r['puntuacion'], 3))
print(r['mensajes'][1]['content'][:200], '…')

# %% 5 · El arnés de evaluación (la idea de ia-7.1.5, en compacto)
def corregir(caso, salida):
    if caso['tipo'] == 'fuera':
        return salida['tipo'] == 'fuera'
    if salida['tipo'] != caso['tipo']:
        return False
    return any(c in caso['clases'] for c in salida['clases'][:3])

def evaluar(sistema, casos, mostrar=True):
    filas = [(c, sistema(c['texto'])) for c in casos]
    cuenta = {}
    for tipo in ('duda', 'ejercicio', 'fuera', 'total'):
        notas = [corregir(c, s) for c, s in filas if tipo in (c['tipo'], 'total')]
        cuenta[tipo] = f'{sum(notas)}/{len(notas)}'
    if mostrar:
        print('aciertos ·', '  '.join(f'{t}: {v}' for t, v in cuenta.items()))
        for c, s in filas:
            if not corregir(c, s):
                print(f'  FALLO [{c["tipo"]}→{s["tipo"]}] {c["texto"][:50]:50s} {s["clases"][:3]} {s["puntuacion"]:.3f}')
    return cuenta

v1 = evaluar(asistente, CASOS)

# %% 6 · Mirar las puntuaciones antes de elegir un umbral
for tipo in ('duda', 'ejercicio', 'fuera'):
    p = sorted(round(asistente(c['texto'])['puntuacion'], 3) for c in CASOS if c['tipo'] == tipo)
    print(f'{tipo:10s}', p)

# %% 7 · Versión 2: tres cambios, cada uno por un fallo concreto
# (a) El caso de entrenamiento y prueba estaba mal escrito: la sección «3.2 Entrenamiento, validación y prueba»
#     de ia-0.3.2 también lo explica (lo comprobamos leyendo la clase, no mirando el resultado).
CASOS[13]['clases'].add('ia-0.3.2')
print('versión 1, con el caso corregido:', evaluar(asistente, CASOS, mostrar=False))
# (b) En las peticiones de ejercicios, se busca solo el tema, sin las palabras de la petición.
RELLENO = re.compile(r'\b(quiero|ponme|dame|un|una|unos|sobre|de|la|el|por|favor|para|empezar|'
                     r'ejercicios?|practicar|básicos?|intermedios?|avanzados?)\b', re.I)
# (c) La herramienta suma los votos de la búsqueda general y de la búsqueda solo entre ejercicios.
FILAS_EJERCICIO = [i for i, t in enumerate(trozos) if t['seccion'].startswith('Ejercicio ')]

def proponer_ejercicios(tema: str, nivel: str = '') -> str:      # misma firma, búsqueda distinta
    """
    Propone hasta dos ejercicios del curso sobre un tema, con la clase de la que salen.

    Args:
        tema: El tema, por ejemplo "regresión logística"
        nivel: "básico", "intermedio", "avanzado" o vacío para cualquiera
    """
    votos = Counter()
    for i, s in buscar(tema, k=5) + buscar(tema, k=5, filas=FILAS_EJERCICIO):
        votos[trozos[i]['clase']] += s
    clase = votos.most_common(1)[0][0]
    candidatos = [e for e in EJERCICIOS if e['clase'] == clase and nivel in e['nivel']] or \
                 [e for e in EJERCICIOS if e['clase'] == clase]
    return '\n\n'.join(f'[{e["clase"]} · Ejercicio {e["n"]} ({e["nivel"]})] {e["enunciado"]}' for e in candidatos[:2])

def asistente2(mensaje, umbral=0.0, k=3):
    """Versión 2: limpia las peticiones de ejercicios y se abstiene por debajo del umbral."""
    if PIDE_EJERCICIO.search(mensaje):
        tema = RELLENO.sub(' ', mensaje)
        mejor = buscar(tema, k=1)[0][1]
        if mejor >= umbral:
            nivel = next((n for n in NIVELES if n in mensaje.lower()), '')
            texto = proponer_ejercicios(tema, nivel)
            return {'tipo': 'ejercicio', 'clases': re.findall(r'\[(ia-[\d.]+) ·', texto), 'puntuacion': mejor, 'texto': texto}
    else:
        r = asistente(mensaje, k)
        if r['puntuacion'] >= umbral:
            return r
        mejor = r['puntuacion']
    return {'tipo': 'fuera', 'clases': [], 'puntuacion': mejor, 'texto': 'No lo encuentro en el curso.'}

print('versión 2, todavía sin umbral:   ', evaluar(asistente2, CASOS, mostrar=False))

# %% 8 · Elegir el umbral midiendo
for u in (0.15, 0.20, 0.25, 0.30, 0.35):
    print(f'umbral {u:.2f} →', evaluar(lambda m: asistente2(m, umbral=u), CASOS, mostrar=False))
UMBRAL = 0.25
print(f'\nElegido: {UMBRAL}')
v2 = evaluar(lambda m: asistente2(m, umbral=UMBRAL), CASOS)
print('ejercicios (puntuación, ¿clase buena?):', sorted((round(asistente2(c['texto'])['puntuacion'], 3),
      corregir(c, asistente2(c['texto']))) for c in CASOS if c['tipo'] == 'ejercicio'))

# %% 9 · Casos nuevos, escritos después de elegir el umbral
NUEVOS = [
    {'tipo': 'duda', 'texto': '¿Qué es el descenso de gradiente estocástico con momento?', 'clases': {'ia-2.3.1'}},
    {'tipo': 'duda', 'texto': '¿Cómo se construye un autocodificador?', 'clases': {'ia-3.3.1'}},
    {'tipo': 'duda', 'texto': '¿Qué es un mapa autoorganizado?', 'clases': {'ia-3.5.2'}},
    {'tipo': 'ejercicio', 'texto': 'Ponme un ejercicio sobre redes generativas antagónicas', 'clases': {'ia-3.4.1'}},
    {'tipo': 'ejercicio', 'texto': 'Quiero practicar la ecuación de Bellman', 'clases': {'ia-5.2.2'}},
    {'tipo': 'fuera', 'texto': '¿A qué hora abre la biblioteca?'},
    {'tipo': 'fuera', 'texto': '¿Cuál es el río más largo de Europa?'},
    {'tipo': 'fuera', 'texto': 'Escríbeme un poema de amor'},
]
evaluar(lambda m: asistente2(m, umbral=UMBRAL), NUEVOS)

# %% 10 · Comprobar las citas de una respuesta
def comprobar_citas(respuesta, mensajes):
    """¿Cita algo? ¿Existen los números citados? ¿O dice que no lo encuentra?"""
    n_frag = len(re.findall(r'^\[(\d+)\] ia-', mensajes[1]['content'], re.M))
    citas = {int(x) for x in re.findall(r'\[(\d+)\]', respuesta)}
    if 'No lo encuentro en el curso' in respuesta:
        return 'se abstiene'
    if not citas:
        return 'MAL: no cita nada'
    if not citas <= set(range(1, n_frag + 1)):
        return f'MAL: cita fragmentos que no existen {sorted(citas - set(range(1, n_frag + 1)))}'
    return f'bien: cita {sorted(citas)} de {n_frag}'

m = asistente2('¿Qué es la entropía cruzada?', umbral=UMBRAL)['mensajes']
# Tres respuestas ESCRITAS A MANO para probar el comprobador (no son salidas de ningún modelo):
for ejemplo in ['La entropía cruzada mide lo lejos que está la probabilidad predicha de la etiqueta real [1].',
                'Es una pérdida para clasificar, muy usada en redes [7].',
                'Es una medida de desorden en termodinámica.']:
    print(f'{comprobar_citas(ejemplo, m):34s} ← «{ejemplo[:50]}…»')

# %% 11 · El programa de línea de comandos
import argparse

def main(argv):
    p = argparse.ArgumentParser(prog='7-2-6.py', description='Asistente del curso «Redes neuronales e IA».')
    p.add_argument('--preguntar', metavar='TEXTO', help='una duda o una petición de ejercicios')
    p.add_argument('--evaluar', action='store_true', help='pasa el conjunto de evaluación')
    p.add_argument('--interactivo', action='store_true', help='conversación en la terminal')
    p.add_argument('--llm', action='store_true', help='redacta las dudas con Qwen2.5-0.5B-Instruct')
    a = p.parse_args(argv)
    if a.evaluar:
        print(evaluar(lambda m: asistente2(m, umbral=UMBRAL), CASOS + NUEVOS, mostrar=False))
    preguntas = [a.preguntar] if a.preguntar else []
    while a.interactivo:                                    # solo en tu terminal: aquí nunca se activa
        texto = input('\nTú (vacío para salir): ').strip()
        if not texto:
            break
        preguntas = [texto]
        responder_y_mostrar(texto, a.llm)
    for texto in preguntas:
        responder_y_mostrar(texto, a.llm)

def responder_y_mostrar(texto, con_llm=False):
    r = asistente2(texto, umbral=UMBRAL)
    print(f'> {texto}\n[{r["tipo"]} · puntuación {r["puntuacion"]:.3f}]')
    if r['tipo'] != 'duda':
        print(r['texto'][:400])
    elif con_llm:
        respuesta = redactar(r['mensajes'])                 # definida en el bloque 12 (necesita el modelo)
        print(respuesta, '\n', comprobar_citas(respuesta, r['mensajes']))
    else:
        print('Fragmentos que leería el modelo:', ', '.join(dict.fromkeys(r['clases'])))

main(['--preguntar', '¿Qué es la entropía cruzada?'])
main(['--preguntar', 'Quiero practicar Q-learning'])
main(['--preguntar', '¿Quién escribió Cien años de soledad?'])

# %% 12 · La respuesta final, redactada por Qwen2.5-0.5B-Instruct [sin-ejecutar]
from transformers import AutoModelForCausalLM, AutoTokenizer

MODO_PROGRAMA = __name__ == '__main__' and len(sys.argv) > 1 and sys.argv[1].startswith('--')
if not MODO_PROGRAMA or '--llm' in sys.argv:              # el modelo solo se carga si hace falta
    tok_q = AutoTokenizer.from_pretrained('Qwen/Qwen2.5-0.5B-Instruct')
    qwen = AutoModelForCausalLM.from_pretrained('Qwen/Qwen2.5-0.5B-Instruct', dtype='auto')

def redactar(mensajes, max_nuevos=250):
    entrada = tok_q.apply_chat_template(mensajes, add_generation_prompt=True, return_dict=True, return_tensors='pt')
    salida = qwen.generate(**entrada, max_new_tokens=max_nuevos, do_sample=False)
    return tok_q.decode(salida[0][entrada['input_ids'].shape[1]:], skip_special_tokens=True)

if MODO_PROGRAMA:                                         # python 7-2-6.py --preguntar "…" [--llm]
    main(sys.argv[1:])
    sys.exit()
print(redactar(asistente2('¿Qué es la entropía cruzada?', umbral=UMBRAL)['mensajes']))

# %% 13 · Informe de las citas en todas las dudas [sin-ejecutar]
informe = Counter()
for caso in [c for c in CASOS + NUEVOS if c['tipo'] == 'duda']:
    r = asistente2(caso['texto'], umbral=UMBRAL)
    if r['tipo'] != 'duda':
        informe['el buscador se abstuvo'] += 1
        continue
    respuesta = redactar(r['mensajes'])
    veredicto = comprobar_citas(respuesta, r['mensajes'])
    informe[veredicto.split(':')[0]] += 1
    print(f'
> {caso["texto"]}
{respuesta}
→ {veredicto}')
print('
Informe de las citas:', dict(informe))

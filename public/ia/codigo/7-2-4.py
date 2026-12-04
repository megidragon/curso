# Clase ia-7.2.4 · Generación aumentada por recuperación (RAG)
# Los documentos son las versiones Markdown de las clases de las Fases 0 a 6 del curso (carpeta ../md/).
# Lista fija: aunque se añadan clases nuevas a la carpeta, este programa busca siempre en las mismas.

# %% 1 · Los documentos: las clases de las Fases 0 a 6
import glob, os, re
import numpy as np

rutas = sorted(glob.glob('../md/[0-6]-[0-9]-[0-9].md'))   # solo «0-1-1.md» … «6-3-5.md»
documentos = {}                                           # 'ia-6.1.2' -> (título, texto)
for ruta in rutas:
    with open(ruta, encoding='utf-8') as f:
        texto = f.read()
    clase = 'ia-' + os.path.basename(ruta)[:-3].replace('-', '.')
    titulo = texto.split('\n', 1)[0].lstrip('# ').strip()
    documentos[clase] = (titulo, texto)

print('clases:', len(documentos))
print('caracteres en total:', sum(len(t) for _, t in documentos.values()))
print('ejemplo:', 'ia-6.1.2', '·', documentos['ia-6.1.2'][0])

# %% 2 · Trocear: por secciones y, dentro de cada una, por palabras
def trocear(clase, titulo, texto, max_pal=150, solape=30):
    """Parte una clase en trozos de hasta max_pal palabras que se solapan en «solape» palabras."""
    trozos, seccion, lineas = [], titulo, []
    def cerrar():
        palabras = ' '.join(lineas).split()
        for i in range(0, max(len(palabras) - solape, 1), max_pal - solape):
            pedazo = palabras[i:i + max_pal]
            if len(pedazo) >= 20:                       # descartamos restos diminutos
                trozos.append({'clase': clase, 'titulo': titulo, 'seccion': seccion, 'texto': ' '.join(pedazo)})
    for linea in texto.split('\n'):
        m = re.match(r'^#{2,4} (.+)', linea)            # un título de sección abre un trozo nuevo
        if m:
            cerrar()
            lineas, seccion = [], m.group(1).strip()
        elif not linea.startswith(('# ', '> Versión Markdown', '*Redes neuronales e IA')):
            lineas.append(linea)                        # (el título y dos líneas de cabecera ya van aparte)
    cerrar()
    return trozos

trozos = [t for c, (ti, tx) in documentos.items() for t in trocear(c, ti, tx)]
largos = np.array([len(t['texto'].split()) for t in trozos])   # forma: (número de trozos,)
print('trozos:', len(trozos), '· palabras por trozo: mínimo', largos.min(), 'media', round(largos.mean(), 1), 'máximo', largos.max())
t = trozos[1000]
print(t['clase'], '·', t['seccion'], '·', t['texto'][:90], '…')

# %% 3 · TF-IDF a mano con cuatro frases, y lo mismo con scikit-learn
from sklearn.feature_extraction.text import TfidfVectorizer

mini = ['El descenso de gradiente resta el gradiente a los pesos para bajar la pérdida.',
        'La atención mezcla los valores con pesos que salen de comparar consultas y claves.',
        'La perplejidad mide lo sorprendido que está un modelo de lenguaje con un texto.',
        'Un modelo de lenguaje predice la siguiente palabra a partir de las anteriores.']
fichas = [re.findall(r'\b\w\w+\b', f.lower()) for f in mini]      # las mismas piezas que usa scikit-learn
vocab = sorted(set(p for f in fichas for p in f))
tf = np.array([[f.count(p) for p in vocab] for f in fichas], float)  # forma: (4, tamaño del vocabulario)
df = (tf > 0).sum(axis=0)                                # en cuántas frases aparece cada palabra
idf = np.log((1 + len(mini)) / (1 + df)) + 1
pesos = tf * idf
pesos = pesos / np.linalg.norm(pesos, axis=1, keepdims=True)   # cada fila con longitud 1
for p in ['de', 'modelo', 'perplejidad']:
    j = vocab.index(p)
    print(f'{p:12s} df={df[j]}  idf={idf[j]:.3f}  peso en la frase 3: {pesos[2, j]:.3f}')

sk = TfidfVectorizer().fit(mini)
print('¿igual que scikit-learn?', np.allclose(pesos, sk.transform(mini).toarray()))

# %% 4 · El índice TF-IDF de todo el curso
def texto_indexado(t):
    return t['titulo'] + '. ' + t['seccion'] + '. ' + t['texto']   # el título y la sección también cuentan

vectorizador = TfidfVectorizer()
X = vectorizador.fit_transform([texto_indexado(t) for t in trozos])  # forma: (trozos, palabras distintas)
print('matriz:', X.shape, '· casillas distintas de cero:', X.nnz)
print('ocupación:', round(100 * X.nnz / (X.shape[0] * X.shape[1]), 2), '%')
print('longitud de las tres primeras filas:', np.round(np.asarray(np.sqrt(X[:3].multiply(X[:3]).sum(axis=1))).ravel(), 3))

# %% 5 · Buscar con NumPy: los k trozos más parecidos a la pregunta
def buscar(pregunta, k=5):
    q = vectorizador.transform([pregunta])                # forma: (1, palabras distintas)
    puntos = (X @ q.T).toarray().ravel()                  # coseno: las filas ya tienen longitud 1
    mejores = np.argsort(-puntos)[:k]
    return [(int(i), float(puntos[i])) for i in mejores]

pregunta = '¿Qué mide la perplejidad de un modelo de lenguaje?'
for i, s in buscar(pregunta):
    t = trozos[i]
    print(f'{s:.3f}  [{t["clase"]} · {t["seccion"][:45]}]')

# %% 6 · Las preguntas de evaluación (escritas para esta clase) [oculto]
# Cada pregunta lleva la clase (o clases) donde está la respuesta. Las «directas» usan palabras del temario;
# las «parafraseadas» dicen lo mismo con otras palabras, como lo preguntaría alguien que aún no conoce los términos.
DIRECTAS = [
    ('¿Qué hace el optimizador Adam y en qué se diferencia del descenso de gradiente estocástico?', {'ia-2.3.1'}),
    ('¿Por qué un perceptrón de una sola capa no puede resolver el XOR?', {'ia-2.1.2'}),
    ('¿Qué es la perplejidad de un modelo de lenguaje?', {'ia-6.1.2'}),
    ('¿Cómo funciona la tokenización BPE que une los pares más frecuentes?', {'ia-6.1.3'}),
    ('¿Qué son las consultas, claves y valores en la autoatención?', {'ia-6.2.4'}),
    ('¿Para qué sirve la máscara causal?', {'ia-6.3.1'}),
    ('¿Qué es el dropout y por qué reduce el sobreajuste?', {'ia-2.3.3'}),
    ('¿Cómo elijo el número de grupos en k-medias?', {'ia-1.3.1'}),
    ('¿Qué dice la ecuación de Bellman?', {'ia-5.2.2'}),
    ('¿Cómo se podan ramas del árbol con alfa-beta?', {'ia-5.1.2'}),
    ('¿Qué son las especies en NEAT y para qué sirven?', {'ia-4.2.3'}),
    ('¿Cómo se añade ruido poco a poco en un modelo de difusión?', {'ia-3.4.2'}),
    ('¿Qué es una conexión residual?', {'ia-3.1.3'}),
    ('¿Cómo se miden la precisión y la sensibilidad de un clasificador?', {'ia-0.3.4'}),
    ('¿Qué es la entropía cruzada?', {'ia-1.2.2'}),
    ('¿Cómo instalo Python y creo un entorno virtual?', {'ia-0.1.1'}),
    ('¿Por qué se desvanecen los gradientes en una red muy profunda?', {'ia-2.3.2'}),
    ('¿Cómo aprende Q-learning sin conocer las reglas del entorno?', {'ia-5.2.3'}),
    ('¿En qué se diferencia un autocodificador variacional de uno normal?', {'ia-3.3.3'}),
    ('¿Cómo sabe el modelo en qué orden van las palabras de la frase?', {'ia-6.3.2'})]
PARAFRASEADAS = [
    ('¿Cómo evito que mi red se aprenda de memoria los ejemplos de entrenamiento?', {'ia-1.1.4', 'ia-2.3.3'}),
    ('¿Qué método permite a un programa jugar al tres en raya revisando todas las jugadas posibles?', {'ia-5.1.1'}),
    ('¿Cómo puede una máquina inventar caras de personas que no existen?', {'ia-3.4.1'}),
    ('¿Cómo convierte el ordenador una palabra en una lista de números que capture su significado?', {'ia-6.1.4'}),
    ('¿Qué pasa si la tasa de aprendizaje es demasiado grande?', {'ia-1.1.2', 'ia-2.3.5'}),
    ('¿Cómo reutilizo una red que ya entrenó otra persona para mi problema?', {'ia-3.1.4'}),
    ('¿Por qué conviene a veces probar una acción al azar en vez de la mejor conocida?', {'ia-5.2.4'}),
    ('¿Cómo encuentra un personaje del videojuego el camino más corto?', {'ia-5.1.4'})]
print(len(DIRECTAS), 'directas y', len(PARAFRASEADAS), 'parafraseadas')   # (oculto: la lista está en el .py)

# %% 7 · Evaluar la recuperación: ¿sale la clase correcta entre las primeras?
def clases_en_orden(pregunta, n=10):
    """Las n primeras clases distintas, en el orden en que aparecen sus trozos."""
    vistas = []
    for i, _ in buscar(pregunta, k=60):
        if trozos[i]['clase'] not in vistas:
            vistas.append(trozos[i]['clase'])
    return vistas[:n]

def evaluar(preguntas):
    puestos = []
    for p, buenas in preguntas:
        orden = clases_en_orden(p)
        puestos.append(next((k + 1 for k, c in enumerate(orden) if c in buenas), None))
    return puestos

print(len(DIRECTAS), 'directas, por ejemplo:', DIRECTAS[2][0])
print(len(PARAFRASEADAS), 'parafraseadas, por ejemplo:', PARAFRASEADAS[0][0])
for nombre, grupo in [('directas', DIRECTAS), ('parafraseadas', PARAFRASEADAS)]:
    puestos = evaluar(grupo)
    acierto = {k: np.mean([p is not None and p <= k for p in puestos]) for k in (1, 3, 5)}
    print(f'{nombre:14s} acierto@1={acierto[1]:.2f}  acierto@3={acierto[3]:.2f}  acierto@5={acierto[5]:.2f}')
    for (p, buenas), puesto in zip(grupo, puestos):
        if puesto != 1:
            print(f'   puesto {puesto}: {p[:58]}…  primeras: {clases_en_orden(p, 3)}')

# %% 8 · El tamaño del trozo cambia la recuperación
def acierto_con(max_pal, solape, k=3):
    global trozos, vectorizador, X
    trozos = [t for c, (ti, tx) in documentos.items() for t in trocear(c, ti, tx, max_pal, solape)]
    vectorizador = TfidfVectorizer()
    X = vectorizador.fit_transform([texto_indexado(t) for t in trozos])
    puestos = evaluar(DIRECTAS + PARAFRASEADAS)
    return len(trozos), np.mean([p is not None and p <= k for p in puestos])

for max_pal, solape in [(40, 10), (150, 30), (600, 60)]:
    n, a = acierto_con(max_pal, solape)
    print(f'trozos de {max_pal:3d} palabras: {n:5d} trozos  acierto@3 = {a:.2f} (las 28 preguntas)')
acierto_con(150, 30)                                       # volvemos al tamaño de la clase
print('índice restaurado:', X.shape)

# %% 9 · Una pregunta que no está en el curso
for p in ['¿Qué es la perplejidad de un modelo de lenguaje?', '¿Cuál es la capital de Australia?',
          '¿Cuántos goles marcó la selección en el último mundial?']:
    i, s = buscar(p, k=1)[0]
    print(f'mejor puntuación {s:.3f} → {trozos[i]["clase"]} · {trozos[i]["seccion"][:40]}  ({p})')

# %% 10 · Montar la instrucción con los fragmentos y sus citas
SISTEMA = ('Eres el asistente del curso «Redes neuronales e IA». Responde en español usando SOLO los '
           'fragmentos numerados. Cita cada dato con el número de su fragmento entre corchetes, por ejemplo [2]. '
           'Si la respuesta no está en los fragmentos, responde: «No lo encuentro en el curso».')

def montar(pregunta, k=3, max_car=None):
    partes = []
    for n, (i, s) in enumerate(buscar(pregunta, k), start=1):
        t = trozos[i]
        texto = t['texto'] if max_car is None else t['texto'][:max_car] + ' […]'
        partes.append(f'[{n}] {t["clase"]} · {t["titulo"]} › {t["seccion"]}\n{texto}')
    usuario = 'Fragmentos:\n\n' + '\n\n'.join(partes) + '\n\nPregunta: ' + pregunta
    return [{'role': 'system', 'content': SISTEMA}, {'role': 'user', 'content': usuario}]

mensajes = montar('¿Para qué sirve la máscara causal?', k=3, max_car=110)
for m in mensajes:
    print(f'--- {m["role"]} ---\n{m["content"]}')
PREGUNTA_GPT = '¿Cuántos parámetros tiene el GPT que se entrena en el curso sobre el Quijote?'
print('\nFragmentos para la pregunta del bloque 13:')
for i, s in buscar(PREGUNTA_GPT, k=4):
    dato = '825' in trozos[i]['texto']                    # «825 180», «825,180» o «825\,180»
    print(f'  {s:.3f}  {trozos[i]["clase"]} · {trozos[i]["seccion"][:40]:40s} ¿trae la cifra 825 180? {"sí" if dato else "no"}')

# %% 11 · Un error frecuente: volver a ajustar el vectorizador con la pregunta [error]
otro = TfidfVectorizer()
q = otro.fit_transform(['¿Para qué sirve la máscara causal?'])   # ¡vocabulario nuevo, de 6 palabras!
print(q.shape)
puntos = X @ q.T

# %% 12 · Los mismos trozos con un modelo de embeddings de frases [sin-ejecutar]
import torch
import torch.nn.functional as F
from transformers import AutoTokenizer, AutoModel

tok_e5 = AutoTokenizer.from_pretrained('intfloat/multilingual-e5-small')
e5 = AutoModel.from_pretrained('intfloat/multilingual-e5-small').eval()

def incrustar(textos, prefijo, lote=64):
    """Vectores de 384 números, con el agrupado por la media que indica la ficha del modelo."""
    salida = []
    for i in range(0, len(textos), lote):
        b = tok_e5([prefijo + t for t in textos[i:i + lote]], max_length=512, padding=True, truncation=True, return_tensors='pt')
        with torch.no_grad():
            h = e5(**b).last_hidden_state                       # forma: (lote, tokens, 384)
        m = b['attention_mask'][..., None].bool()
        v = h.masked_fill(~m, 0.0).sum(dim=1) / m.sum(dim=1)   # media de los tokens reales
        salida.append(F.normalize(v, p=2, dim=1))
    return torch.cat(salida).numpy()                           # forma: (textos, 384)

E = incrustar([texto_indexado(t) for t in trozos], 'passage: ')  # tarda unos minutos en CPU
def buscar(pregunta, k=5):                                       # misma interfaz que la de TF-IDF
    puntos = E @ incrustar([pregunta], 'query: ')[0]
    return [(int(i), float(puntos[i])) for i in np.argsort(-puntos)[:k]]

for nombre, grupo in [('directas', DIRECTAS), ('parafraseadas', PARAFRASEADAS)]:
    puestos = evaluar(grupo)
    print(nombre, {k: np.mean([p is not None and p <= k for p in puestos]) for k in (1, 3, 5)})

# %% 13 · La respuesta de Qwen2.5-0.5B-Instruct con y sin recuperación [sin-ejecutar]
from transformers import AutoModelForCausalLM

tok_q = AutoTokenizer.from_pretrained('Qwen/Qwen2.5-0.5B-Instruct')
qwen = AutoModelForCausalLM.from_pretrained('Qwen/Qwen2.5-0.5B-Instruct', dtype='auto')

def responder(mensajes, max_nuevos=200):
    entrada = tok_q.apply_chat_template(mensajes, add_generation_prompt=True, return_dict=True, return_tensors='pt')
    salida = qwen.generate(**entrada, max_new_tokens=max_nuevos, do_sample=False)   # voraz: repetible
    return tok_q.decode(salida[0][entrada['input_ids'].shape[1]:], skip_special_tokens=True)

print('SIN recuperación:\n', responder([{'role': 'user', 'content': PREGUNTA_GPT}]))
print('CON recuperación:\n', responder(montar(PREGUNTA_GPT, k=4)))

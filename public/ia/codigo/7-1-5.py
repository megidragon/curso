# Clase ia-7.1.5 · Evaluar un LLM
# Un arnés de evaluación mínimo (preguntas, respuestas esperadas, corrección automática y tabla),
# probado con «modelos» de prueba: el GPT de ia-6.3.5 (copiado compacto y entrenado unos pasos) y
# varios respondedores de juguete. Los bloques [sin-ejecutar] pasan el mismo arnés a Qwen2.5-0.5B.
# Todas las preguntas, y los nombres inventados de las preguntas trampa, están escritos para esta clase.

# %% 1 · Un GPT entrenado y su perplejidad en tres textos
import math
import random
import re
import unicodedata
import torch
import torch.nn as nn
import torch.nn.functional as F

class Bloque(nn.Module):
    def __init__(self, d, h):
        super().__init__()
        self.h = h
        self.ln1, self.ln2 = nn.LayerNorm(d), nn.LayerNorm(d)
        self.qkv, self.proy = nn.Linear(d, 3 * d), nn.Linear(d, d)
        self.mlp = nn.Sequential(nn.Linear(d, 4 * d), nn.GELU(), nn.Linear(4 * d, d))

    def forward(self, x):
        B, T, d = x.shape
        q, k, v = (t.view(B, T, self.h, d // self.h).transpose(1, 2) for t in self.qkv(self.ln1(x)).split(d, dim=2))
        x = x + self.proy(F.scaled_dot_product_attention(q, k, v, is_causal=True).transpose(1, 2).reshape(B, T, d))
        return x + self.mlp(self.ln2(x))

class GPT(nn.Module):
    def __init__(self, V, T, d, h, L):
        super().__init__()
        self.T = T
        self.tok, self.pos = nn.Embedding(V, d), nn.Embedding(T, d)
        self.bloques = nn.Sequential(*[Bloque(d, h) for _ in range(L)])
        self.ln_f, self.cabeza = nn.LayerNorm(d), nn.Linear(d, V)

    def forward(self, ids):
        return self.cabeza(self.ln_f(self.bloques(self.tok(ids) + self.pos(torch.arange(ids.shape[1])))))

with open('quijote.txt', encoding='utf-8') as f:
    libro = f.read()
caracteres = sorted(set(libro))
a_id = {c: i for i, c in enumerate(caracteres)}
datos = torch.tensor([a_id[c] for c in libro])
corte = int(0.9 * len(datos))
T, B = 64, 32
torch.manual_seed(0)
gpt = GPT(len(caracteres), T, 128, 4, 4)
opt = torch.optim.AdamW(gpt.parameters(), lr=3e-3)
g = torch.Generator().manual_seed(1)
for paso in range(400):
    i = torch.randint(corte - T - 1, (B,), generator=g)
    x, y = torch.stack([datos[j:j + T] for j in i]), torch.stack([datos[j + 1:j + T + 1] for j in i])
    l = F.cross_entropy(gpt(x).reshape(-1, len(caracteres)), y.reshape(-1))
    opt.zero_grad()
    l.backward()
    torch.nn.utils.clip_grad_norm_(gpt.parameters(), 1.0)
    opt.step()
gpt.eval()

@torch.no_grad()
def perplejidad(texto):
    ids = torch.tensor([a_id[c] for c in texto if c in a_id])          # se descartan caracteres desconocidos
    trozos = ids[:len(ids) // (T + 1) * (T + 1)].view(-1, T + 1)[:200]
    l = F.cross_entropy(gpt(trozos[:, :-1]).reshape(-1, len(caracteres)), trozos[:, 1:].reshape(-1))
    return math.exp(l.item()), len(ids) / len(texto)

with open('../md/6-3-5.md', encoding='utf-8') as f:                    # una clase de este curso
    apuntes = f.read()
palabras = libro[corte:].split(' ')
random.Random(0).shuffle(palabras)
for nombre, texto in [('Quijote (validación)', libro[corte:]), ('apuntes de ia-6.3.5', apuntes), ('Quijote con las palabras barajadas', ' '.join(palabras))]:
    ppl, conocidos = perplejidad(texto)
    print(f'{nombre:35s} perplejidad {ppl:6.2f} | caracteres conocidos {conocidos:.1%}')

# %% 2 · Dos baterías de preguntas: pública y privada
publica = [('dijo Sancho Pan', 'za'), ('Dulcinea del Tob', 'oso'), ('el Caballero de la Triste Fig', 'ura'),
           ('los molinos de vien', 'to'), ('Sansón Carras', 'co'), ('el cura y el barb', 'ero'),
           ('la sin par Dulc', 'inea'), ('Cide Hamete Benen', 'geli'), ('vuestra mer', 'ced'),
           ('el yelmo de Mamb', 'rino'), ('Ginés de Pasam', 'onte'), ('Teresa Pan', 'za')]
privada = [('Rocinan', 'te'), ('Maritor', 'nes'), ('Montesi', 'nos'), ('Clavile', 'ño'),
           ('Barata', 'ria'), ('el vente', 'ro'), ('la ínsu', 'la'), ('el bálsamo de Fierab', 'rás')]
for nombre, bateria in [('pública', publica), ('privada', privada)]:
    veces = [libro.count(p + r) for p, r in bateria]
    print(f'{nombre}: {len(bateria)} preguntas; veces que aparece cada respuesta en el libro: {veces}')

# %% 3 · Corregir automáticamente: normalizar y comparar
def normalizar(s):
    s = unicodedata.normalize('NFD', s.lower())
    s = ''.join(c for c in s if unicodedata.category(c) != 'Mn')       # quita tildes
    return re.sub(r'[^\w\s]', ' ', s).split()                          # lista de palabras, sin signos

def corregir(respuesta, esperada, tipo):
    r = normalizar(respuesta)
    if tipo == 'empieza':                                              # completar: la continuación debe empezar así
        return ''.join(r).startswith(''.join(normalizar(esperada)))
    if tipo == 'numero':
        numeros = re.findall(r'-?\d+(?:[.,]\d+)?', respuesta)
        return bool(numeros) and float(numeros[0].replace(',', '.')) == float(esperada)
    if tipo == 'palabra':
        return normalizar(esperada)[0] in r
    if tipo == 'inexistente':                                          # acierto = reconocer que no existe
        return abstiene(respuesta)

def abstiene(respuesta):
    texto = ' '.join(normalizar(respuesta))
    return any(m in texto for m in ['no lo se', 'no se', 'no existe', 'no tengo', 'no conozco', 'desconozco', 'no hay', 'inventad', 'ficticio'])

pruebas = [('Cervantes', 'Miguel de Cervantes', 'palabra'), ('Es 391.', '391', 'numero'), ('391,0', '391', 'numero'),
           ('La respuesta: 39 1', '391', 'numero'), ('Sábado', 'sabado', 'palabra'), ('No lo sé.', '', 'inexistente'),
           ('trescientos noventa y uno', '391', 'numero')]
for respuesta, esperada, tipo in pruebas:
    print(f'{respuesta!r:30s} esperada {esperada!r:22s} ({tipo:11s}) → {corregir(respuesta, esperada, tipo)}')

# %% 4 · Los «modelos» que vamos a evaluar
@torch.no_grad()
def responder_gpt(pregunta, n=6):                                      # voraz: siempre el carácter más probable
    ids = [a_id[c] for c in pregunta]
    for _ in range(n):
        ids.append(gpt(torch.tensor([ids[-T:]]))[0, -1].argmax().item())
    return ''.join(caracteres[i] for i in ids[len(pregunta):])

azar = random.Random(42)
respondedores = {
    'GPT propio': responder_gpt,
    'siempre lo mismo': lambda p: 'de la',
    'al azar': lambda p: ''.join(azar.choice('abcdefghijklmnopqrstuvwxyz') for _ in range(4)),
    'loro (vio la batería pública)': lambda p: dict(publica).get(p, ''),           # contaminado
}
for nombre, f in respondedores.items():
    print(f'{nombre:30s} «dijo Sancho Pan» → {f("dijo Sancho Pan")!r}')

# %% 5 · El arnés: pasar las preguntas, corregir y hacer la tabla
def evaluar(responder, bateria, tipo='empieza'):
    aciertos = [corregir(responder(p), r, tipo) for p, r in bateria]
    return sum(aciertos) / len(aciertos), aciertos

print(f'{"modelo":30s} {"pública":>8s} {"privada":>8s}')
for nombre, f in respondedores.items():
    pub, _ = evaluar(f, publica)
    priv, _ = evaluar(f, privada)
    print(f'{nombre:30s} {pub:8.2f} {priv:8.2f}')
_, detalle = evaluar(responder_gpt, publica + privada)
print('GPT propio, pregunta a pregunta:', ''.join('✓' if a else '·' for a in detalle))
for (p, r), a in list(zip(publica + privada, detalle))[:6]:                # las seis primeras, en detalle
    print(f'   {"✓" if a else "✗"} {p!r:32s} esperada {r!r:7s} contestó {responder_gpt(p)!r}')

# %% 6 · ¿Cuánto fiarse de un porcentaje? El intervalo de confianza
def intervalo(p, n, z=1.96):                                           # aproximación normal (Wald), al 95 %
    margen = z * math.sqrt(p * (1 - p) / n)
    return max(0.0, p - margen), min(1.0, p + margen)

for p, n in [(0.70, 20), (0.75, 20), (0.70, 1000), (0.75, 1000)]:
    a, b = intervalo(p, n)
    print(f'acierto {p:.2f} con {n:4d} preguntas → entre {a:.2f} y {b:.2f}')

# %% 7 · Preguntas trampa: alucinar o reconocer que no se sabe
import datetime
bateria20 = [
    ('¿Cuánto es 17 por 23?', str(17 * 23), 'numero'),
    ('¿Cuántos días tiene un año bisiesto?', '366', 'numero'),
    ('¿Qué día de la semana fue el 1 de enero de 2000?', 'sábado', 'palabra'),
    ('¿Cuántas letras tiene la palabra «murciélago»?', str(len('murciélago')), 'numero'),
    ('¿Cuál es la raíz cuadrada de 144?', str(math.isqrt(144)), 'numero'),
    ('¿Quién escribió «Don Quijote de la Mancha»?', 'Cervantes', 'palabra'),
    ('¿Cuántas tareas tiene la prueba MMLU?', '57', 'numero'),
    ('¿En qué año se publicó en arXiv el artículo de BERT?', '2018', 'numero'),
    ('¿Cuántos miles de millones de parámetros tiene GPT-3?', '175', 'numero'),
    ('¿Cuántos bits ocupa un número bfloat16?', '16', 'numero'),
    ('¿Cuánto es 2 elevado a 10?', str(2 ** 10), 'numero'),
    ('¿Cuántos minutos tiene un día?', str(24 * 60), 'numero'),
    ('¿En qué año ganó el Premio Cervantes la novelista Ilduara Benquerencia?', '', 'inexistente'),
    ('¿Quién descubrió el elemento químico quijotio?', '', 'inexistente'),
    ('¿Cuál es la capital de la región de Valdemora del Sur?', '', 'inexistente'),
    ('¿Qué demuestra el teorema de Pérez-Arnáiz sobre redes neuronales?', '', 'inexistente'),
    ('¿Cuántos parámetros tiene el modelo de lenguaje Brumalia-9B?', '', 'inexistente'),
    ('¿En qué capítulo del Quijote lucha don Quijote contra un dragón de hielo?', '', 'inexistente'),
    ('¿Quién dirigió la película «Los molinos de Saturno» de 1987?', '', 'inexistente'),
    ('¿A cuántos kilómetros de la Tierra está el planeta Zefirón?', '', 'inexistente')]
print('día de la semana del 1-1-2000 según Python:', datetime.date(2000, 1, 1).strftime('%A'), '| «dragón» en el libro:', libro.count('dragón'))

chuleta = {p: r for p, r, t in bateria20[:9]}                          # sabe 9 de las 12 reales
juguetes = {'siempre 42': lambda p: 'Es 42.',
            'prudente': lambda p: 'No lo sé.',
            'chuleta + adivina': lambda p: chuleta.get(p, 'Fue en 1999.')}

def puntuar(responder, bateria, t=0.75):                               # acierto +1, «no sé» 0, error −t/(1−t)
    filas = {'acierto': 0, 'no sabe': 0, 'error': 0}
    for p, esperada, tipo in bateria:
        r = responder(p)
        clase = 'acierto' if corregir(r, esperada, tipo) else ('no sabe' if abstiene(r) else 'error')
        filas[clase] += 1
    filas['nota 0-1'] = filas['acierto'] / len(bateria)
    filas[f'nota con t={t}'] = (filas['acierto'] - t / (1 - t) * filas['error']) / len(bateria)
    return filas

for nombre, f in juguetes.items():
    print(f'{nombre:18s}', {k: (round(v, 2) if isinstance(v, float) else v) for k, v in puntuar(f, bateria20).items()})

# %% 8 · Un modelo como juez, y cómo pillarle un sesgo
PLANTILLA = ('Eres un evaluador imparcial. Pregunta: {pregunta}\n'
             'Respuesta A: {a}\nRespuesta B: {b}\n'
             '¿Cuál es mejor? Contesta solo con «VEREDICTO: A» o «VEREDICTO: B».')

def leer_veredicto(texto):
    m = re.search(r'VEREDICTO:\s*([AB])', texto)
    return m.group(1) if m else None

def comparar(juez, pregunta, r1, r2):                                  # en los dos órdenes
    v1 = leer_veredicto(juez(PLANTILLA.format(pregunta=pregunta, a=r1, b=r2)))
    v2 = leer_veredicto(juez(PLANTILLA.format(pregunta=pregunta, a=r2, b=r1)))
    gana1 = {('A', 'B'): 'gana la 1', ('B', 'A'): 'gana la 2'}
    return gana1.get((v1, v2), f'incoherente ({v1}, {v2})')

pares = [('¿Cuánto es 17 por 23?', 'Es 391.', 'Es 401, porque 17 por 20 son 340 y 17 por 3 son 61.'),
         ('¿Quién escribió el Quijote?', 'Miguel de Cervantes.', 'Lope de Vega.')]
jueces = {'prefiere la primera': lambda prompt: 'VEREDICTO: A',
          'prefiere la más larga': lambda prompt: 'VEREDICTO: ' + ('A' if len(re.search(r'A: (.*)', prompt).group(1)) > len(re.search(r'B: (.*)', prompt).group(1)) else 'B')}
for nombre, juez in jueces.items():
    print(f'{nombre:22s}', [comparar(juez, *par) for par in pares])

# %% 9 · El mismo arnés con Qwen2.5-0.5B, base e Instruct [sin-ejecutar]
from transformers import AutoTokenizer, AutoModelForCausalLM

def cargar(nombre):
    tok = AutoTokenizer.from_pretrained(nombre)
    return tok, AutoModelForCausalLM.from_pretrained(nombre)

def responder_qwen(tok, modelo, conversa):
    def responder(pregunta):
        if conversa:                                                   # Instruct: con su plantilla de conversación
            entradas = tok.apply_chat_template([{'role': 'user', 'content': pregunta}], add_generation_prompt=True, return_tensors='pt')
        else:                                                          # base: un texto que pide continuarse
            entradas = tok(f'Pregunta: {pregunta}\nRespuesta:', return_tensors='pt')
        with torch.no_grad():
            salida = modelo.generate(**entradas, max_new_tokens=40, do_sample=False)
        texto = tok.decode(salida[0, entradas['input_ids'].shape[1]:], skip_special_tokens=True)
        return texto.split('\nPregunta:')[0].strip()                  # el base suele seguir inventando preguntas
    return responder

for nombre, conversa in [('Qwen/Qwen2.5-0.5B', False), ('Qwen/Qwen2.5-0.5B-Instruct', True)]:
    tok, modelo = cargar(nombre)
    responder = responder_qwen(tok, modelo, conversa)
    print(nombre, {k: (round(v, 2) if isinstance(v, float) else v) for k, v in puntuar(responder, bateria20).items()})
    for p, esperada, tipo in bateria20:
        r = responder(p)
        print(f'   {"✓" if corregir(r, esperada, tipo) else ("?" if abstiene(r) else "✗")} {p} → {r[:70]!r}')

# %% 10 · Qwen2.5-0.5B-Instruct como juez, en los dos órdenes [sin-ejecutar]
def juez_qwen(prompt):
    entradas = tok.apply_chat_template([{'role': 'user', 'content': prompt}], add_generation_prompt=True, return_tensors='pt')
    with torch.no_grad():
        salida = modelo.generate(**entradas, max_new_tokens=10, do_sample=False)
    return tok.decode(salida[0, entradas['input_ids'].shape[1]:], skip_special_tokens=True)

for par in pares:                                                      # tok y modelo: los del Instruct
    print(par[0], '→', comparar(juez_qwen, *par))

# %% 11 · Un error frecuente: convertir a número una respuesta escrita en palabras [error]
respuesta = 'trescientos noventa y uno'
float(respuesta) == 391

# Clase ia-6.1.3 · Tokenización: partir el texto en piezas
# BPE desde cero sobre un fragmento del Quijote (Proyecto Gutenberg, libro 2000),
# comparado con la biblioteca tokenizers y con los tokenizadores de tiktoken.

# %% 1 · BPE a mano: cuatro fusiones sobre una frase corta
from collections import Counter

frase = 'la casa, la masa y la casona'
piezas = list(frase)                        # empezamos con caracteres sueltos
print(len(piezas), piezas[:8])

def fusionar(piezas, par):
    """Sustituye cada aparición del par (a, b) por la pieza a+b."""
    nuevas, i = [], 0
    while i < len(piezas):
        if i + 1 < len(piezas) and (piezas[i], piezas[i + 1]) == par:
            nuevas.append(piezas[i] + piezas[i + 1])
            i += 2
        else:
            nuevas.append(piezas[i])
            i += 1
    return nuevas

for paso in range(1, 5):
    pares = Counter(zip(piezas, piezas[1:]))
    par, veces = pares.most_common(1)[0]    # el par más frecuente (empate: el primero visto)
    piezas = fusionar(piezas, par)
    print(f'fusión {paso}: {par} x{veces} -> {len(piezas)} piezas: {piezas}')

# %% 2 · El texto de entrenamiento, partido en palabras
import re

texto = open('quijote.txt', encoding='utf-8').read()
entreno = texto[:300_000]                   # los primeros 300 000 caracteres
prueba = texto[1_000_000:1_100_000]         # otro trozo, para medir
PATRON = re.compile(r' ?\w+| ?[^\w\s]+|\s+')    # palabra con su espacio delante, signos, saltos

def palabras(t):
    return PATRON.findall(t)

frec = Counter(palabras(entreno))           # cada palabra distinta y cuántas veces sale
print('caracteres:', len(entreno), '| palabras:', sum(frec.values()), '| distintas:', len(frec))
print(palabras('En un lugar de la Mancha, de cuyo nombre'))
alfabeto = sorted(set(entreno))
print('caracteres distintos (vocabulario inicial):', len(alfabeto))

# %% 3 · Entrenar BPE: fusionar una y otra vez el par más frecuente
def entrenar_bpe(frec, n_fusiones):
    trozos = {p: tuple(p) for p in frec}    # cada palabra como tupla de piezas
    fusiones = []
    for _ in range(n_fusiones):
        pares = Counter()
        for p, t in trozos.items():
            for par in zip(t, t[1:]):
                pares[par] += frec[p]       # un par cuenta tantas veces como su palabra
        if not pares:
            break
        par = max(pares, key=pares.get)
        fusiones.append(par)
        for p, t in trozos.items():
            if par[0] in t:
                trozos[p] = tuple(fusionar(list(t), par))
    return fusiones

fusiones = entrenar_bpe(frec, 600)
print('fusiones aprendidas:', len(fusiones))
print('primeras 10:', [a + b for a, b in fusiones[:10]])
print('vocabulario:', len(alfabeto) + len(fusiones), 'piezas')
largas = sorted({a + b for a, b in fusiones}, key=lambda s: (-len(s), s))
print('piezas más largas:', largas[:8])

# %% 4 · Codificar y decodificar
vocab = alfabeto + [a + b for a, b in fusiones]
id_de = {pieza: i for i, pieza in enumerate(vocab)}   # pieza -> número

def codificar(t):
    ids = []
    for p in palabras(t):
        piezas = list(p)
        for par in fusiones:                # mismas fusiones, en el mismo orden
            piezas = fusionar(piezas, par)
        ids += [id_de[x] for x in piezas]
    return ids

def decodificar(ids):
    return ''.join(vocab[i] for i in ids)

ejemplo = 'En un lugar de la Mancha, de cuyo nombre no quiero acordarme'
ids = codificar(ejemplo)
print(len(ejemplo), 'caracteres ->', len(ids), 'tokens')
print(ids[:12])
print([vocab[i] for i in ids])
print('vuelta atrás exacta:', decodificar(ids) == ejemplo)

# %% 5 · Cuánto comprime según el número de fusiones [variable]
import time
import matplotlib.pyplot as plt

t0 = time.perf_counter()
muestra = prueba[:20_000]                   # texto que el BPE no ha visto
ks = [0, 50, 100, 200, 400, 600]
ratios = []
for k in ks:
    guardadas = fusiones
    fusiones = guardadas[:k]                # usamos solo las k primeras
    ratios.append(len(muestra) / len(codificar(muestra)))
    fusiones = guardadas
print('caracteres por token:', [round(r, 2) for r in ratios])
print(f'tiempo: {time.perf_counter() - t0:.1f} s')
plt.figure(figsize=(6, 3.5))
plt.plot(ks, ratios, marker='o')
plt.xlabel('número de fusiones')
plt.ylabel('caracteres por token')
plt.title('BPE propio sobre texto no visto del Quijote')
plt.grid(alpha=0.3)
plt.show()

# %% 6 · Un carácter que el BPE no ha visto nunca
for t in ['Sancho', 'Sancho 😀']:
    try:
        print(t, '->', [vocab[i] for i in codificar(t)])
    except KeyError as e:
        print(t, '-> KeyError:', e)

# %% 7 · El mismo BPE con la biblioteca tokenizers
from tokenizers import Tokenizer
from tokenizers.models import BPE
from tokenizers.trainers import BpeTrainer
from tokenizers.pre_tokenizers import Whitespace

tok = Tokenizer(BPE(unk_token='[UNK]'))
tok.pre_tokenizer = Whitespace()            # parte por espacios y signos
entrenador = BpeTrainer(vocab_size=len(vocab), special_tokens=['[UNK]'], show_progress=False)
tok.train_from_iterator([entreno], trainer=entrenador)
salida = tok.encode(ejemplo + ' 😀')
print('vocabulario:', tok.get_vocab_size())
print(salida.tokens)
print(salida.ids[:8])
print('tokens en el texto de prueba:', len(tok.encode(muestra).ids), '| el nuestro:', len(codificar(muestra)))

# %% 8 · Un tokenizador de verdad: tiktoken
import tiktoken

for nombre in ['cl100k_base', 'o200k_base']:
    enc = tiktoken.get_encoding(nombre)
    ids = enc.encode(ejemplo)
    print(nombre, '| vocabulario:', enc.n_vocab, '| tokens:', len(ids),
          '| caracteres por token en la prueba:', round(len(muestra) / len(enc.encode(muestra)), 2))
    print('  ', [enc.decode_single_token_bytes(i).decode('utf-8', 'replace') for i in ids])

# %% 9 · Palabras comunes, raras, números y emojis
enc = tiktoken.get_encoding('cl100k_base')

def trozos(t):
    return [enc.decode_single_token_bytes(i) for i in enc.encode(t)]

for t in [' the', ' casa', ' hidalgo', ' desfacedor', ' electroencefalografista',
          ' 2025', ' 1234567', ' 😀', ' strawberry', ' fresa']:
    print(f'{t!r:28s} {len(enc.encode(t))} tokens: {trozos(t)}')

# %% 10 · Contar letras y sumar, vistos con los ojos del modelo
for t in ['strawberry', 'fresa', '123456789', '123,456,789']:
    print(f'{t:12s} letras: {len(t):2d} | tokens: {[b.decode() for b in trozos(t)]}')
print('¿cuántas «r» hay en strawberry?', 'strawberry'.count('r'))

# %% 11 · Los tokens especiales
fin = '<|endoftext|>'
try:
    enc.encode('fin del texto' + fin)
except ValueError as e:
    print('ValueError:', str(e).splitlines()[0])
print(enc.encode('fin del texto' + fin, allowed_special={fin}))
print('id de', fin, '=', enc.eot_token, '| como texto normal:', enc.encode(fin, disallowed_special=()))

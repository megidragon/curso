# Clase ia-6.1.2 · Modelos de n-gramas y perplejidad
# Un modelo de bigramas de letras con una matriz de NumPy, entrenado con los nombres
# de los municipios de España (INE, 1 de enero de 2025). La limpieza es la de ia-6.1.1.

# %% 1 · Los nombres y el alfabeto
import numpy as np

def limpiar(nombre):                        # la misma limpieza que en ia-6.1.1
    if ', ' in nombre:
        resto, articulo = nombre.rsplit(', ', 1)
        nombre = articulo + ('' if articulo.endswith("'") else ' ') + resto
    return nombre.lower().replace('-', ' ')

PERMITIDAS = set('abcdefghijklmnopqrstuvwxyzñáéíóúü ')
crudos = open('municipios.txt', encoding='utf-8').read().splitlines()
nombres = [n for linea in crudos for n in (limpiar(p.strip()) for p in linea.split('/'))
           if set(n) <= PERMITIDAS]

alfabeto = ['.'] + sorted(PERMITIDAS)       # '.' = principio o final; ' ' = espacio
indice = {c: i for i, c in enumerate(alfabeto)}   # 'a' -> 2, 'b' -> 3...
V = len(alfabeto)
print('nombres:', len(nombres), '| símbolos:', V)
print(''.join(alfabeto))

# %% 2 · La tabla de conteos como matriz
def contar(lista):
    N = np.zeros((V, V), dtype=int)         # forma: (35, 35)
    for n in lista:
        letras = '.' + n + '.'
        for a, b in zip(letras, letras[1:]):
            N[indice[a], indice[b]] += 1    # fila: letra actual; columna: siguiente
    return N

N = contar(nombres)
print('forma:', N.shape, '| total de pares:', N.sum())
print('veces que «a» sigue a «l»:', N[indice['l'], indice['a']])
print('pares posibles nunca vistos:', (N == 0).sum(), 'de', V * V)

# %% 3 · La matriz, en una imagen
import matplotlib.pyplot as plt

plt.figure(figsize=(7, 6))
plt.imshow(np.log1p(N), cmap='Blues')       # log(1 + conteo) para ver también los pares raros
etiquetas = ['·' if c == '.' else ('␣' if c == ' ' else c) for c in alfabeto]
plt.xticks(range(V), etiquetas, fontsize=7)
plt.yticks(range(V), etiquetas, fontsize=7)
plt.xlabel('letra siguiente')
plt.ylabel('letra actual')
plt.title('Conteos de bigramas (escala logarítmica)')
plt.colorbar(shrink=0.8, label='log(1 + conteo)')
plt.show()

# %% 4 · De conteos a probabilidades, con suavizado
def probabilidades(N, alfa):
    M = N + alfa                            # suavizado de Laplace: alfa ficticio en cada casilla
    return M / M.sum(axis=1, keepdims=True) # cada fila suma 1; forma: (35, 35)

P0 = probabilidades(N, 0)
P1 = probabilidades(N, 1)
fila = indice['q']
print('suma de cada fila:', P1.sum(axis=1)[:4])
print('P(u | q) sin suavizar:', P0[fila, indice['u']], '| con alfa=1:', round(P1[fila, indice['u']], 4))
print('P(z | q) sin suavizar:', P0[fila, indice['z']], '| con alfa=1:', round(P1[fila, indice['z']], 5))

# %% 5 · Generar nombres muestreando de la tabla
rng = np.random.default_rng(42)
existentes = set(nombres)

def generar(P):
    i, salida = 0, ''                       # empezamos en '.' (índice 0)
    while True:
        i = rng.choice(V, p=P[i])           # siguiente letra según la fila actual
        if i == 0:
            return salida
        salida += alfabeto[i]

for _ in range(12):
    n = generar(P1)
    print(f'{n:24s}', '<- existe' if n in existentes else '')

# %% 6 · Verosimilitud y perplejidad
def perplejidad(P, lista):
    log_total, pasos = 0.0, 0
    for n in lista:
        letras = '.' + n + '.'
        for a, b in zip(letras, letras[1:]):
            log_total += np.log(P[indice[a], indice[b]])   # log-verosimilitud
            pasos += 1
    nll = -log_total / pasos                # log-verosimilitud negativa media
    return nll, np.exp(nll)

nll, ppl = perplejidad(P1, ['leza'])
print(f'«leza»: NLL media = {nll:.4f}  perplejidad = {ppl:.3f}')
print('probabilidades paso a paso:', [round(float(P1[indice[a], indice[b]]), 4) for a, b in zip('.leza', 'leza.')])

# %% 7 · Entrenar con unos nombres y medir con otros
orden = rng.permutation(len(nombres))
corte = int(0.9 * len(nombres))
entreno = [nombres[i] for i in orden[:corte]]
prueba = [nombres[i] for i in orden[corte:]]
N_ent = contar(entreno)
print('entreno:', len(entreno), '| prueba:', len(prueba))
print(f'{"alfa":>6s} {"ppl entreno":>12s} {"ppl prueba":>11s}')
with np.errstate(divide='ignore'):          # log(0) = -inf sin avisos
    for alfa in [0, 0.01, 0.1, 1, 10, 100]:
        P = probabilidades(N_ent, alfa)
        print(f'{alfa:6g} {perplejidad(P, entreno)[1]:12.3f} {perplejidad(P, prueba)[1]:11.3f}')

# %% 8 · Trigramas: dos letras de contexto
def contar3(lista):
    T = np.zeros((V, V, V), dtype=int)      # forma: (35, 35, 35)
    for n in lista:
        letras = '..' + n + '.'             # dos marcas al principio
        for a, b, c in zip(letras, letras[1:], letras[2:]):
            T[indice[a], indice[b], indice[c]] += 1
    return T

def perplejidad3(T, alfa, lista):
    P = (T + alfa) / (T + alfa).sum(axis=2, keepdims=True)
    log_total, pasos = 0.0, 0
    for n in lista:
        letras = '..' + n + '.'
        for a, b, c in zip(letras, letras[1:], letras[2:]):
            log_total += np.log(P[indice[a], indice[b], indice[c]])
            pasos += 1
    return np.exp(-log_total / pasos)

T_ent = contar3(entreno)
for alfa in [0.01, 0.1, 1]:
    print(f'trigramas, alfa={alfa}: ppl entreno {perplejidad3(T_ent, alfa, entreno):.3f}'
          f'  ppl prueba {perplejidad3(T_ent, alfa, prueba):.3f}')

# %% 9 · Nombres con trigramas
T = contar3(nombres)
P3 = (T + 0.1) / (T + 0.1).sum(axis=2, keepdims=True)
rng = np.random.default_rng(7)
for _ in range(12):
    a, b, salida = 0, 0, ''
    while True:
        c = rng.choice(V, p=P3[a, b])
        if c == 0:
            break
        salida += alfabeto[c]
        a, b = b, c
    print(f'{salida:24s}', '<- existe' if salida in existentes else '')

# %% 10 · La tabla explota al alargar el contexto
from collections import Counter
for n in range(2, 7):
    contextos = Counter()
    for nombre in nombres:
        letras = '.' * (n - 1) + nombre + '.'
        for i in range(len(letras) - n + 1):
            contextos[letras[i:i + n - 1]] += 1
    posibles = V ** (n - 1)
    vistos = len(contextos)
    una_vez = sum(1 for c in contextos.values() if c == 1)
    print(f'n={n}: casillas de la tabla {posibles * V:>14,d} | contextos vistos {vistos:6d}'
          f' de {posibles:>12,d} | vistos una sola vez {una_vez:6d}')

# %% 11 · Un error al muestrear: probabilidades que no suman 1
fila_mal = N[indice['q']] / 1000            # conteos divididos por un número cualquiera
print('la fila suma', fila_mal.sum())
try:
    rng.choice(V, p=fila_mal)
except ValueError as e:
    print('ValueError:', e)
print(alfabeto[rng.choice(V, p=fila_mal / fila_mal.sum())])  # arreglo: normalizar

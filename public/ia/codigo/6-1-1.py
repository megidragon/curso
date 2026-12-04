# Clase ia-6.1.1 · ¿Qué es un modelo de lenguaje?
# Contamos qué letra sigue a cada letra en los nombres de los municipios de España
# (lista del INE a 1 de enero de 2025) y usamos esos conteos para predecir y generar.

# %% 1 · Leer y limpiar la lista de municipios
with open('municipios.txt', encoding='utf-8') as f:
    crudos = f.read().splitlines()          # una línea por municipio
print('municipios en el archivo:', len(crudos))
print(crudos[:3], [c for c in crudos if ', ' in c][:2])

PERMITIDAS = set('abcdefghijklmnopqrstuvwxyzñáéíóúü ')

def limpiar(nombre):
    """'Coruña, A' -> 'a coruña'; 'Oyón-Oion' -> 'oyón oion'."""
    if ', ' in nombre:                      # artículo pospuesto: lo ponemos delante
        resto, articulo = nombre.rsplit(', ', 1)
        separador = '' if articulo.endswith("'") else ' '
        nombre = articulo + separador + resto
    return nombre.lower().replace('-', ' ')

nombres, descartados = [], []
for linea in crudos:
    for parte in linea.split('/'):          # 'Agurain/Salvatierra' son dos nombres
        n = limpiar(parte.strip())
        (nombres if set(n) <= PERMITIDAS else descartados).append(n)
print('nombres limpios:', len(nombres), '| descartados:', len(descartados))
print(nombres[:4], descartados[:3])

# %% 2 · Contar pares de letras con un diccionario
FIN = '.'                                   # marca de principio y de final de nombre
pares = {}                                  # pares[('m', 'a')] = cuántas veces 'a' sigue a 'm'
for n in nombres:
    letras = FIN + n + FIN                  # 'leza' -> '.leza.'
    for a, b in zip(letras, letras[1:]):    # ('.', 'l'), ('l', 'e'), ...
        pares[(a, b)] = pares.get((a, b), 0) + 1

print('pares distintos:', len(pares), '| pares en total:', sum(pares.values()))
mas_frecuentes = sorted(pares.items(), key=lambda kv: kv[1], reverse=True)
for (a, b), c in mas_frecuentes[:8]:
    print(f'{a!r} -> {b!r}: {c}')

# %% 3 · Los pares más frecuentes, en una gráfica
import matplotlib.pyplot as plt

top = mas_frecuentes[:15]
etiquetas = [a + b for (a, b), _ in top]    # '.' marca el principio o el final
alturas = [c for _, c in top]
plt.figure(figsize=(8, 3.5))
plt.bar(etiquetas, alturas)
plt.xlabel('par de letras (el punto es principio o final de nombre)')
plt.ylabel('veces que aparece')
plt.title('Los 15 pares más frecuentes en los nombres de municipios')
plt.show()

# %% 4 · ¿Qué letra suele seguir a una letra dada?
def siguientes(letra):
    """Probabilidad de cada letra que puede seguir a `letra`, de mayor a menor."""
    cuenta = {b: c for (a, b), c in pares.items() if a == letra}
    total = sum(cuenta.values())
    return sorted(((b, c / total) for b, c in cuenta.items()), key=lambda x: -x[1])

for letra in ['q', 'ñ', '.']:
    print(letra, '->', [(b, round(p, 3)) for b, p in siguientes(letra)[:4]])

# %% 5 · La probabilidad de un nombre entero
import math

def prob_siguiente(a, b):
    cuenta_a = sum(c for (x, _), c in pares.items() if x == a)
    return pares.get((a, b), 0) / cuenta_a

def prob_nombre(nombre):
    letras = FIN + nombre + FIN
    p = 1.0
    for a, b in zip(letras, letras[1:]):    # una probabilidad por cada paso
        p *= prob_siguiente(a, b)
    return p

for n in ['leza', 'lezo', 'zelá', 'madrid']:
    p = prob_nombre(n)
    print(f'{n:8s} p = {p:.3e}   log p = {math.log(p) if p > 0 else float("-inf"):.2f}')

# %% 6 · Generar: predecir, elegir, añadir y repetir
import numpy as np

rng = np.random.default_rng(0)              # semilla fija: siempre los mismos nombres

def generar():
    nombre, actual = '', FIN
    while True:
        opciones = siguientes(actual)       # predecir: probabilidades de la siguiente
        letras = [b for b, _ in opciones]
        probs = [p for _, p in opciones]
        actual = rng.choice(letras, p=probs)  # elegir una al azar según esas probabilidades
        if actual == FIN:                   # ¿ha elegido terminar?
            return nombre
        nombre += actual                    # añadir y repetir

existentes = set(nombres)
for _ in range(10):
    n = generar()
    print(f'{n:22s}', 'existe' if n in existentes else '')

# %% 7 · Lo mismo con palabras: ¿qué sigue a «don» en el Quijote?
from collections import Counter
import re

texto = open('quijote.txt', encoding='utf-8').read().lower()
palabras = re.findall(r'[a-záéíóúüñ]+', texto)     # forma: lista de palabras
print('palabras del Quijote:', len(palabras))
tras_don = Counter(b for a, b in zip(palabras, palabras[1:]) if a == 'don')
total = sum(tras_don.values())
for palabra, c in tras_don.most_common(5):
    print(f'don {palabra:10s} {c:5d}  ({c / total:.3f})')

# %% 8 · Un par que no se ha visto nunca [error]
print(pares[('q', 'z')])                    # ¿cuántas veces sigue 'z' a 'q'?

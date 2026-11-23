# Clase ia-0.1.3 · NumPy: vectores y matrices en código
# Todo el código de la clase, dividido en bloques. Los bloques comparten variables: cópialos en orden.

# %% 1 · Crear un array
import numpy as np                     # el apodo «np» es la costumbre de todo el mundo

lista = [2.0, 4.0, 6.0, 8.0]           # una lista normal de Python
a = np.array(lista)                    # el mismo contenido, como array de NumPy; forma: (4,)
print(a)
print(type(a))
print(a.shape)                         # la forma: 4 elementos en una sola fila
print(a.dtype)                         # el tipo de todos sus elementos
print(a[0], a[-1], a[1:3])             # se indexa y se trocea como una lista

# %% 2 · Operaciones elemento a elemento
b = np.array([1.0, 0.5, 2.0, 1.0])     # forma: (4,)
print(a * 2)                           # cada elemento por 2
print(a + b)                           # elemento a elemento: 2+1, 4+0.5, ...
print(a * b)                           # 2*1, 4*0.5, 6*2, 8*1
print(np.sqrt(a))                      # la raíz de cada elemento
print(a > 5)                           # una comparación también va elemento a elemento

# %% 3 · Lo mismo con un bucle, para comparar
lista_b = [1.0, 0.5, 2.0, 1.0]         # los números de b, en una lista normal
producto = []
for i in range(len(lista)):            # recorremos las posiciones 0, 1, 2, 3
    producto.append(lista[i] * lista_b[i])
print(producto)
print(lista * 2)                       # ¡ojo! con una lista, «* 2» la repite

# %% 4 · Una tabla: alumnos por asignaturas
# filas: Ana, Luis, Marta, Pablo · columnas: Matemáticas, Lengua, Ciencias (datos inventados)
notas = np.array([[7.0, 6.5, 8.0],
                  [4.0, 5.5, 3.5],
                  [9.0, 8.5, 9.5],
                  [6.0, 7.0, 5.0]])    # forma: (4, 3)
print(notas.shape)
print(notas[2, 0])                     # fila 2 (Marta), columna 0 (Matemáticas)
print(notas[1])                        # la fila 1 entera: las notas de Luis
print(notas[:, 1])                     # la columna 1 entera: todas las notas de Lengua
print(notas[1:3, :2])                  # filas 1 y 2, columnas 0 y 1; forma: (2, 2)

# %% 5 · Sumas y medias por ejes
print(notas.mean())                    # la media de los 12 números
print(notas.mean(axis=1))              # una media por fila: la de cada alumno; forma: (4,)
print(notas.mean(axis=0))              # una media por columna: la de cada asignatura; forma: (3,)
print(notas.sum(axis=0))               # la suma de cada columna
print(notas.max(axis=1))               # la mejor nota de cada alumno

# %% 6 · Difusión (broadcasting)
extra = np.array([0.5, 0.0, 1.0])      # un punto extra distinto por asignatura; forma: (3,)
print(notas + extra)                   # (4, 3) + (3,): se suma a cada fila
media_asig = notas.mean(axis=0)        # forma: (3,)
print(notas - media_asig)              # cuánto se aleja cada nota de la media de su asignatura

# %% 7 · Cambiar la forma con reshape
c = np.arange(12)                      # los enteros del 0 al 11; forma: (12,)
print(c)
m = c.reshape(3, 4)                    # los mismos 12 números en 3 filas y 4 columnas
print(m)
print(m.shape, c.reshape(4, 3).shape, c.reshape(2, -1).shape)   # -1: «calcúlalo tú»

# %% 8 · Una imagen es una tabla de números
cara = np.array([
    [255, 255, 255, 255, 255, 255, 255, 255],
    [255, 255,   0, 255, 255,   0, 255, 255],
    [255, 255,   0, 255, 255,   0, 255, 255],
    [255, 255, 255, 255, 255, 255, 255, 255],
    [255,   0, 255, 255, 255, 255,   0, 255],
    [255, 255,   0,   0,   0,   0, 255, 255],
    [255, 255, 255, 255, 255, 255, 255, 255],
    [128, 128, 128, 128, 128, 128, 128, 128]], dtype=np.uint8)   # forma: (8, 8)
print(cara.shape, cara.dtype, cara.min(), cara.max())

import matplotlib.pyplot as plt
plt.figure(figsize=(6, 3))
plt.subplot(1, 2, 1)                   # 1 fila y 2 columnas de dibujos: el primero
plt.imshow(cara, cmap='gray', vmin=0, vmax=255)
plt.title('cara')
plt.subplot(1, 2, 2)                   # el segundo
plt.imshow(255 - cara, cmap='gray', vmin=0, vmax=255)   # negativo: una resta elemento a elemento
plt.title('255 - cara')
plt.show()

# %% 9 · Números aleatorios con semilla
rng = np.random.default_rng(42)        # generador con semilla 42
dados = rng.integers(1, 7, size=10)    # 10 enteros del 1 al 6 (el 7 no entra); forma: (10,)
print(dados)
print(rng.random(3))                   # 3 decimales entre 0 y 1
rng = np.random.default_rng(42)        # misma semilla: se repite la misma secuencia
print(rng.integers(1, 7, size=10))

# %% 10 · Cronometrar: bucle frente a NumPy [variable]
import time
n = 1_000_000
datos = rng.random(n)                  # un millón de números; forma: (1000000,)
lista_datos = list(datos)              # los mismos, en una lista normal

t0 = time.perf_counter()
total = 0.0
for x in lista_datos:                  # suma con un bucle de Python
    total = total + x
t_bucle = time.perf_counter() - t0

t0 = time.perf_counter()
total_np = datos.sum()                 # la misma suma con NumPy
t_numpy = time.perf_counter() - t0

print('bucle:', round(t_bucle, 4), 's    NumPy:', round(t_numpy, 4), 's')
print('NumPy es unas', round(t_bucle / t_numpy), 'veces más rápido')
print('¿misma suma?', np.isclose(total, total_np))

# %% 11 · Un error de formas [error]
mal = np.array([1.0, 2.0, 3.0, 4.0])   # forma: (4,): una por alumno
print(notas + mal)                     # (4, 3) + (4,): no encajan

# %% 12 · El arreglo: dar la forma correcta
bien = mal.reshape(4, 1)               # forma: (4, 1): una columna
print(bien.shape)
print(notas + bien)                    # ahora se suma a cada columna: una cantidad por alumno

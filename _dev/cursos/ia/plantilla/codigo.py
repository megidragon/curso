# Clase ia-N.M.C · Plantilla: la media aritmética
# Todo el código de la clase va en este archivo, dividido en bloques «# %% N · Título».
# Los bloques comparten variables, como las celdas de un cuaderno.

# %% 1 · La media a mano
notas = [6.0, 7.5, 9.0, 4.5]          # las notas de cuatro exámenes
suma = 0.0
for nota in notas:                    # recorremos la lista sumando
    suma = suma + nota
media = suma / len(notas)             # dividimos entre cuántas hay
print(suma, media)

# %% 2 · Lo mismo con NumPy y una gráfica
import numpy as np
import matplotlib.pyplot as plt

x = np.array(notas)                   # forma: (4,)
print(x.mean())                       # la misma media, en una línea

plt.bar(range(1, 5), x)
plt.axhline(x.mean(), color='red', label='media')
plt.xlabel('examen')
plt.ylabel('nota')
plt.legend()
plt.show()

# %% 3 · Un error frecuente [error]
vacia = []
print(sum(vacia) / len(vacia))        # ¿la media de nada?

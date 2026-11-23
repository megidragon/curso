# Clase ia-0.1.4 · Ver los datos: tablas con pandas y gráficas con Matplotlib
# Todo el código de la clase, dividido en bloques. Los bloques comparten variables: cópialos en orden.
# Los bloques 1 y 2 crean los archivos de datos iris.csv y pisos.csv en la carpeta de trabajo.

# %% 1 · Crear iris.csv a partir de scikit-learn [oculto]
import pandas as pd
from sklearn.datasets import load_iris

iris_sk = load_iris()
tabla = pd.DataFrame(iris_sk.data, columns=['largo_sepalo', 'ancho_sepalo', 'largo_petalo', 'ancho_petalo'])
tabla['especie'] = [iris_sk.target_names[k] for k in iris_sk.target]
tabla.to_csv('iris.csv', index=False)
print(tabla.shape)

# %% 2 · Crear pisos.csv con datos inventados y un error a propósito [oculto]
import numpy as np
rng = np.random.default_rng(7)
n = 40
habitaciones = rng.integers(1, 5, size=n)                          # de 1 a 4 habitaciones
metros = np.round(25 + 22 * habitaciones + rng.normal(0, 8, size=n))
precio = np.round(1.9 * metros + rng.normal(0, 15, size=n))        # en miles de euros
metros[17] = 10 * metros[17]                                       # el error: un cero de más al teclear
pisos = pd.DataFrame({'metros': metros.astype(int), 'habitaciones': habitaciones, 'precio_miles': precio.astype(int)})
pisos.to_csv('pisos.csv', index=False)
print(pisos.shape)

# %% 3 · Cargar una tabla desde un CSV
import pandas as pd                    # el apodo «pd» es la costumbre

iris = pd.read_csv('iris.csv')         # lee el archivo y crea un DataFrame
print(iris.shape)                      # (filas, columnas)
print(iris.head())                     # las 5 primeras filas

# %% 4 · Resumir la tabla
pd.set_option('display.width', 100)    # que las tablas anchas quepan en una línea
print(iris.describe().round(2))        # recuento, media, desviación, mínimo, cuartiles y máximo

# %% 5 · Seleccionar columnas y filtrar filas
petalo = iris['largo_petalo']          # una columna: una Series; forma: (150,)
print(petalo.mean(), petalo.min(), petalo.max())
print(iris[['largo_petalo', 'especie']].head(3))    # dos columnas: un DataFrame
setosas = iris[iris['especie'] == 'setosa']          # solo las filas de setosa
print(setosas.shape)
print(iris['especie'].value_counts())               # cuántas flores de cada especie

# %% 6 · Una media por especie
print(iris.groupby('especie').mean().round(2))

# %% 7 · Histograma: ¿cómo se reparten los valores?
import matplotlib.pyplot as plt

for especie in ['setosa', 'versicolor', 'virginica']:
    valores = iris[iris['especie'] == especie]['largo_petalo']
    plt.hist(valores, bins=10, alpha=0.6, label=especie)   # alpha: transparencia
plt.xlabel('largo del pétalo (cm)')
plt.ylabel('número de flores')
plt.title('Largo del pétalo por especie')
plt.legend()
plt.show()

# %% 8 · El mismo histograma con el largo del sépalo
for especie in ['setosa', 'versicolor', 'virginica']:
    valores = iris[iris['especie'] == especie]['largo_sepalo']
    plt.hist(valores, bins=10, alpha=0.6, label=especie)
plt.xlabel('largo del sépalo (cm)')
plt.ylabel('número de flores')
plt.title('Largo del sépalo por especie')
plt.legend()
plt.show()

# %% 9 · Dispersión: dos medidas a la vez
for especie in ['setosa', 'versicolor', 'virginica']:
    parte = iris[iris['especie'] == especie]
    plt.scatter(parte['largo_petalo'], parte['ancho_petalo'], label=especie, alpha=0.7)
plt.xlabel('largo del pétalo (cm)')
plt.ylabel('ancho del pétalo (cm)')
plt.title('Iris: pétalos')
plt.legend()
plt.show()

# %% 10 · Los pisos: el resumen numérico
pisos = pd.read_csv('pisos.csv')       # datos inventados para la clase
print(pisos.shape)
print(pisos.describe().round(1))

# %% 11 · Los pisos: la gráfica delata el error
plt.scatter(pisos['metros'], pisos['precio_miles'])
plt.xlabel('superficie (m²)')
plt.ylabel('precio (miles de euros)')
plt.title('Pisos: precio frente a superficie')
plt.show()

# %% 12 · Encontrar el dato y quitarlo
print(pisos[pisos['metros'] > 300])             # la fila sospechosa
limpios = pisos[pisos['metros'] < 300]          # nos quedamos con el resto
print(limpios.shape)
print(limpios['metros'].mean().round(1), limpios['metros'].max())

plt.scatter(limpios['metros'], limpios['precio_miles'])
plt.xlabel('superficie (m²)')
plt.ylabel('precio (miles de euros)')
plt.title('Pisos sin el dato erróneo')
plt.show()

# %% 13 · Línea: el precio medio según las habitaciones
medias = limpios.groupby('habitaciones')['precio_miles'].mean()   # una media por grupo
print(medias.round(1))
plt.plot(medias.index, medias.values, marker='o')   # puntos unidos por una línea
plt.xlabel('habitaciones')
plt.ylabel('precio medio (miles de euros)')
plt.title('Precio medio según el número de habitaciones')
plt.xticks([1, 2, 3, 4])
plt.show()

# %% 14 · Un nombre de columna mal escrito [error]
print(iris['Largo_petalo'])

# Clase ia-1.1.1 · Regresión lineal: la recta que mejor se ajusta

# %% 1 · Cincuenta pisos inventados
import numpy as np

rng = np.random.default_rng(0)                  # generador de azar con semilla fija
n = 50                                          # número de pisos
metros = np.round(rng.uniform(40, 120, n))      # superficies entre 40 y 120 m²; forma: (50,)
ruido = rng.normal(0, 15, n)                    # lo que la superficie no explica; forma: (50,)
precio = np.round(1.8 * metros + 30 + ruido, 1) # en miles de euros; forma: (50,)

print('forma:', metros.shape, precio.shape)
print('primeros metros:', metros[:5])
print('primeros precios:', precio[:5])

# %% 2 · Mirar los datos antes de nada
import matplotlib.pyplot as plt

plt.scatter(metros, precio)                     # un punto por piso
plt.xlabel('superficie (m²)')
plt.ylabel('precio (miles de euros)')
plt.title('50 pisos inventados')
plt.show()

# %% 3 · La nota de una recta: el error cuadrático medio
def ecm(w, b, x, y):
    """Error cuadrático medio de la recta y = w·x + b sobre los puntos (x, y)."""
    prediccion = w * x + b                      # lo que dice la recta; misma forma que x
    errores = y - prediccion                    # el error de cada punto
    return np.mean(errores ** 2)                # media de los errores al cuadrado

# los cuatro pisos del ejemplo a mano
x4 = np.array([40.0, 60.0, 80.0, 100.0])        # forma: (4,)
y4 = np.array([110.0, 150.0, 160.0, 200.0])     # forma: (4,)
for w, b in [(2, 0), (1, 100), (1.5, 50)]:
    print(f'recta w={w}, b={b}:  ECM = {ecm(w, b, x4, y4)}')

# %% 4 · Las mismas tres rectas con los 50 pisos
for w, b in [(2, 0), (1, 100), (1.5, 50)]:
    print(f'recta w={w}, b={b}:  ECM = {ecm(w, b, metros, precio):.1f}')

# %% 5 · La recta óptima con la fórmula de mínimos cuadrados
def minimos_cuadrados(x, y):
    """Pendiente w y altura b de la recta que hace mínimo el ECM."""
    dx = x - np.mean(x)                         # distancia de cada x a su media
    dy = y - np.mean(y)                         # distancia de cada y a su media
    w = np.sum(dx * dy) / np.sum(dx ** 2)
    b = np.mean(y) - w * np.mean(x)
    return w, b

w4, b4 = minimos_cuadrados(x4, y4)
print(f'cuatro pisos: w = {w4:.4f}, b = {b4:.4f}')
w, b = minimos_cuadrados(metros, precio)
print(f'cincuenta pisos: w = {w:.4f}, b = {b:.4f}')
print(f'ECM de la recta óptima: {ecm(w, b, metros, precio):.1f}')

# %% 6 · Comprobación con np.polyfit
coef = np.polyfit(metros, precio, 1)            # ajusta un polinomio de grado 1; forma: (2,)
print('np.polyfit da:', coef)                   # primero la pendiente, después la altura
print('¿coinciden?', np.allclose(coef, [w, b]))

# %% 7 · La recta, los errores y la respuesta
x_dib = np.linspace(40, 120, 2)                 # dos puntos bastan para una recta
plt.scatter(metros, precio, label='pisos')
plt.plot(x_dib, w * x_dib + b, color='red', label='recta óptima')
for xi, yi in zip(metros, precio):              # un segmento vertical por piso: su error
    plt.plot([xi, xi], [yi, w * xi + b], color='gray', linewidth=0.8)
plt.xlabel('superficie (m²)')
plt.ylabel('precio (miles de euros)')
plt.legend()
plt.show()
print(f'precio estimado de un piso de 80 m²: {w * 80 + b:.1f} miles de euros')

# %% 8 · Un error frecuente: listas de distinta longitud [error]
np.polyfit(metros, precio[:49], 1)              # falta un precio

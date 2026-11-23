# Clase ia-1.1.2 · Descenso de gradiente: aprender bajando la cuesta

# %% 1 · Los pisos de la clase anterior
import numpy as np

rng = np.random.default_rng(0)                  # la misma semilla que en ia-1.1.1
n = 50
metros = np.round(rng.uniform(40, 120, n))      # forma: (50,)
precio = np.round(1.8 * metros + 30 + rng.normal(0, 15, n), 1)  # miles de euros; forma: (50,)

x = metros / 100                                # superficie en cientos de m²: 80 m² -> 0.8
y = precio
print('primeras x:', x[:5])
print('primeras y:', y[:5])

# %% 2 · La pérdida y su gradiente
def perdida(w, b, x, y):
    """Error cuadrático medio de la recta w·x + b."""
    return np.mean((w * x + b - y) ** 2)

def gradiente(w, b, x, y):
    """Derivadas parciales del ECM respecto a w y a b."""
    error = w * x + b - y                       # predicho menos real; forma: (n,)
    d_w = np.mean(2 * error * x)
    d_b = np.mean(2 * error)
    return d_w, d_b

# comprobación con diferencias centrales (ia-0.2.3) en un punto cualquiera
h = 1e-6
w0, b0 = 100.0, 50.0
num_w = (perdida(w0 + h, b0, x, y) - perdida(w0 - h, b0, x, y)) / (2 * h)
num_b = (perdida(w0, b0 + h, x, y) - perdida(w0, b0 - h, x, y)) / (2 * h)
g_w, g_b = gradiente(w0, b0, x, y)
print(f'fórmula:              d_w = {g_w:.6f}, d_b = {g_b:.6f}')
print(f'diferencias finitas:  d_w = {num_w:.6f}, d_b = {num_b:.6f}')

# %% 3 · Tres pasos a mano con tres puntos
x3 = np.array([1.0, 2.0, 3.0])                  # forma: (3,)
y3 = np.array([3.0, 5.0, 7.0])                  # forma: (3,)
w, b = 0.0, 0.0                                 # el modelo empieza sin saber nada
tasa = 0.1                                      # tasa de aprendizaje
for paso in range(1, 4):
    d_w, d_b = gradiente(w, b, x3, y3)
    w = w - tasa * d_w                          # un paso cuesta abajo en w
    b = b - tasa * d_b                          # y otro en b, a la vez
    print(f'paso {paso}: gradiente = ({d_w:.4f}, {d_b:.4f})  ->  w = {w:.4f}, b = {b:.4f},'
          f'  pérdida = {perdida(w, b, x3, y3):.5f}')

# %% 4 · El bucle de entrenamiento completo
def entrenar(x, y, tasa, epocas):
    w, b = 0.0, 0.0                             # punto de partida
    historial = []                              # la pérdida en cada época
    for epoca in range(epocas):
        historial.append(perdida(w, b, x, y))   # anotamos cómo vamos
        d_w, d_b = gradiente(w, b, x, y)        # hacia dónde sube la pérdida
        w = w - tasa * d_w                      # bajamos en sentido contrario
        b = b - tasa * d_b
    historial.append(perdida(w, b, x, y))       # la pérdida final
    return w, b, historial

w, b, historial = entrenar(x, y, tasa=0.5, epocas=1000)
print(f'w = {w:.4f}, b = {b:.4f}')
print('pérdida al empezar:', round(historial[0], 1))
print('pérdida tras 10, 100 y 1000 épocas:', round(historial[10], 1), round(historial[100], 2), round(historial[1000], 2))

# %% 5 · La curva de pérdida
import matplotlib.pyplot as plt

plt.plot(historial)
plt.yscale('log')                               # eje vertical logarítmico: 10, 100, 1000…
plt.xlabel('época')
plt.ylabel('pérdida (ECM)')
plt.title('Curva de pérdida con tasa 0.5')
plt.show()

# %% 6 · La recta acercándose a los datos
plt.scatter(metros, precio, color='lightgray')
x_dib = np.array([0.4, 1.2])                    # de 40 a 120 m², en cientos
for epocas in [1, 5, 20, 100, 1000]:
    w_e, b_e, _ = entrenar(x, y, tasa=0.5, epocas=epocas)
    plt.plot(x_dib * 100, w_e * x_dib + b_e, label=f'{epocas} épocas')
plt.xlabel('superficie (m²)')
plt.ylabel('precio (miles de euros)')
plt.legend()
plt.show()

# %% 7 · Comparación con la solución exacta
w_exacta, b_exacta = np.polyfit(metros, precio, 1)   # mínimos cuadrados, en m² (ia-1.1.1)
print(f'descenso de gradiente: {w / 100:.4f} por m², b = {b:.4f}')
print(f'mínimos cuadrados:     {w_exacta:.4f} por m², b = {b_exacta:.4f}')
print('¿coinciden?', np.allclose([w / 100, b], [w_exacta, b_exacta]))
print(f'precio para 80 m²: {w * 0.8 + b:.1f} miles de euros')

# %% 8 · Tres tasas de aprendizaje
for tasa in [0.05, 0.5, 0.6]:
    w_t, b_t, hist_t = entrenar(x, y, tasa=tasa, epocas=1000)
    print(f'tasa {tasa}: pérdida tras 1000 épocas = {hist_t[-1]:.4g},  w = {w_t:.4g},  b = {b_t:.4g}')

# %% 9 · La regla del factor con una sola variable
a, w_estrella = 1.0, 2.0                        # pérdida (w - 2)² + 1, de ia-0.2.3
for tasa in [0.1, 0.25, 0.5, 0.9, 1.0, 1.1]:
    w = -3.0
    for _ in range(3):
        w = w - tasa * 2 * a * (w - w_estrella) # paso de descenso
    print(f'tasa {tasa}: factor 1 - 2·a·tasa = {1 - 2 * a * tasa:+.2f};  w tras 3 pasos = {w:.4f}')

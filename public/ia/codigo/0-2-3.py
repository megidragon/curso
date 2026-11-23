# Clase ia-0.2.3 · La derivada: cuánto cambia la salida si muevo un poco la entrada

# %% 1 · La pendiente de una recta a partir de dos puntos
def pendiente(x1, y1, x2, y2):
    return (y2 - y1) / (x2 - x1)       # cuánto sube y por cada unidad de x

print('taxi, de (1, 4.2) a (5, 9.0):', round(pendiente(1, 4.2, 5, 9.0), 4))
print('recta que baja, de (0, 10) a (4, 2):', pendiente(0, 10, 4, 2))
print('recta horizontal, de (0, 3) a (7, 3):', pendiente(0, 3, 7, 3))

# %% 2 · La pendiente de una curva: acercar el segundo punto
def f(x):
    return x ** 2

x0 = 3.0
for h in [1, 0.1, 0.01, 0.001, 0.0001]:
    secante = (f(x0 + h) - f(x0)) / h  # pendiente entre x0 y x0 + h
    print('h =', h, '-> pendiente', round(secante, 6))
print('derivada exacta 2 * x0 =', 2 * x0)

# %% 3 · Diferencia hacia delante frente a diferencia central
import numpy as np

def derivada_adelante(f, x, h):
    return (f(x + h) - f(x)) / h

def derivada_central(f, x, h):
    return (f(x + h) - f(x - h)) / (2 * h)

exacta = np.exp(1.0)                   # la derivada de e^x es e^x: en x = 1 vale e
for h in [0.1, 0.01, 0.001]:
    e1 = abs(derivada_adelante(np.exp, 1.0, h) - exacta)
    e2 = abs(derivada_central(np.exp, 1.0, h) - exacta)
    print(f'h = {h:<6} error adelante = {e1:.2e}   error central = {e2:.2e}')

# %% 4 · Si h es demasiado pequeño, mandan los redondeos
for h in [1e-4, 1e-6, 1e-8, 1e-10, 1e-12, 1e-14]:
    err = abs(derivada_central(np.exp, 1.0, h) - exacta)
    print(f'h = {h:.0e}   error central = {err:.2e}')

# %% 5 · Dibujar la recta tangente
import matplotlib.pyplot as plt

def g(x):
    return x ** 3 - 3 * x              # una curva con una cima y un valle

def dg(x):
    return 3 * x ** 2 - 3              # su derivada exacta (reglas de la sección 3.6)

a = 2.0
m = derivada_central(g, a, 1e-5)       # pendiente numérica en x = 2
print('pendiente numérica:', round(m, 6), '  exacta:', dg(a))
print('derivada en x = -1 y en x = 1:', dg(-1), dg(1))

x = np.linspace(-2.5, 2.8, 300)        # forma: (300,)
plt.plot(x, g(x), label='g(x) = x³ − 3x')
plt.plot(x, g(a) + m * (x - a), '--', label='tangente en x = 2')
plt.plot([-1, 1], [g(-1), g(1)], 'o', label='derivada cero')
plt.ylim(-5, 8)
plt.grid(True)
plt.legend()
plt.show()

# %% 6 · La velocidad es la derivada de la posición
def posicion(t):
    return 2 * t + 0.5 * t ** 2        # metros recorridos tras t segundos (ejemplo inventado)

for t in [0, 1, 2, 4]:
    v_num = derivada_central(posicion, t, 1e-4)
    print('t =', t, 's   velocidad numérica =', round(v_num, 6), '  exacta 2 + t =', 2 + t)

# %% 7 · Bajar al valle mirando solo la pendiente
def error(w):
    return (w - 2) ** 2 + 1            # el «paisaje» que el buscador no ve entero

w = -3.0                               # punto de partida
paso = 0.25                            # cuánto nos movemos por unidad de pendiente
for i in range(8):
    p = derivada_central(error, w, 1e-5)
    print(f'paso {i}: w = {w:8.5f}   pendiente = {p:9.5f}   error = {error(w):.5f}')
    w = w - paso * p                   # pendiente positiva: a la izquierda; negativa: a la derecha
print('w final:', round(w, 5))

# %% 8 · Un error típico: listas en lugar de arrays [error]
xs = [1, 2, 3]                         # lista de Python, no array de NumPy
print(derivada_central(f, xs, 0.001))

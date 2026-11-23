# Clase ia-0.2.4 · Varias variables: derivadas parciales, gradiente y regla de la cadena

# %% 1 · Una función con dos entradas
import numpy as np

def f(x, y):
    return x ** 2 + 2 * y ** 2          # un valle con el fondo en (0, 0)

for punto in [(0, 0), (1, 0), (0, 1), (1, 1), (2, 1)]:
    print('f', punto, '=', f(*punto))  # *punto separa la pareja en x e y

xs = np.array([-1, 0, 1])
ys = np.array([-1, 0, 1])
X, Y = np.meshgrid(xs, ys)              # todas las parejas (x, y) de la rejilla; forma: (3, 3)
print(f(X, Y))                          # la altura en cada casilla de la rejilla

# %% 2 · Derivadas parciales: mover una entrada y dejar quieta la otra
h = 1e-5
x0, y0 = 1.0, 1.0
df_dx = (f(x0 + h, y0) - f(x0 - h, y0)) / (2 * h)   # solo se mueve x
df_dy = (f(x0, y0 + h) - f(x0, y0 - h)) / (2 * h)   # solo se mueve y
print('parcial respecto a x:', round(df_dx, 6), '  exacta 2x =', 2 * x0)
print('parcial respecto a y:', round(df_dy, 6), '  exacta 4y =', 4 * y0)

# %% 3 · El gradiente numérico de cualquier función
def gradiente(F, p, h=1e-5):
    p = np.array(p, dtype=float)       # el punto, como vector; forma: (n,)
    g = np.zeros_like(p)               # un hueco por cada entrada
    for i in range(len(p)):
        e = np.zeros_like(p)
        e[i] = h                       # empujamos solo la entrada i
        g[i] = (F(p + e) - F(p - e)) / (2 * h)
    return g

def f_vec(p):
    return p[0] ** 2 + 2 * p[1] ** 2   # la misma f, recibiendo un vector

for punto in [(1, 1), (2, 1), (-1, 0.5), (0, 0)]:
    g = gradiente(f_vec, punto)
    print(punto, '-> gradiente', np.round(g, 5), '  longitud', round(np.linalg.norm(g), 4))

# %% 4 · Curvas de nivel con las flechas del gradiente
import matplotlib.pyplot as plt

x = np.linspace(-2.5, 2.5, 200)
y = np.linspace(-2, 2, 200)
X, Y = np.meshgrid(x, y)                # forma: (200, 200)
plt.contour(X, Y, f(X, Y), levels=[0.5, 1, 2, 4, 6, 8, 10])

xf = np.linspace(-2, 2, 9)
yf = np.linspace(-1.5, 1.5, 7)
XF, YF = np.meshgrid(xf, yf)            # una rejilla más gruesa para las flechas; forma: (7, 9)
plt.quiver(XF, YF, 2 * XF, 4 * YF, color='crimson')   # gradiente exacto: (2x, 4y)
plt.gca().set_aspect('equal')
plt.xlabel('x')
plt.ylabel('y')
plt.show()

# %% 5 · Bajar al fondo moviendo las dos entradas a la vez
p = np.array([2.0, 1.5])               # punto de partida
tasa = 0.1
camino = [p.copy()]
for paso in range(10):
    p = p - tasa * gradiente(f_vec, p) # un paso en contra del gradiente
    camino.append(p.copy())
camino = np.array(camino)              # forma: (11, 2)
print('primeros puntos:')
print(np.round(camino[:4], 4))
print('punto final:', np.round(p, 4), '  f =', round(f_vec(p), 5))

# %% 6 · La regla de la cadena: engranajes y funciones encadenadas
def engranaje_1(x):
    return 2 * x                       # el primero gira el doble
def engranaje_2(u):
    return 3 * u                       # el segundo, el triple de lo que recibe

def total(x):
    return engranaje_2(engranaje_1(x))
print('derivada de la cadena de engranajes:', round((total(1 + h) - total(1 - h)) / (2 * h), 6))

def g(x):
    return (3 * x + 1) ** 2            # por fuera «elevar al cuadrado», por dentro 3x + 1
x0 = 1.0
numerica = (g(x0 + h) - g(x0 - h)) / (2 * h)
cadena = 2 * (3 * x0 + 1) * 3          # (derivada de fuera) * (derivada de dentro)
print('(3x + 1)^2 en x = 1: numérica', round(numerica, 6), '  regla de la cadena', cadena)

# %% 7 · Una cadena de tres piezas, recorrida hacia atrás
x = 1.0
u = 2 * x + 1                          # pieza 1: u = 2x + 1
v = u ** 2                             # pieza 2: v = u²
salida = 3 * v                         # pieza 3: salida = 3v
print('hacia delante: u =', u, ' v =', v, ' salida =', salida)

d_salida_dv = 3                        # de atrás hacia delante:
d_v_du = 2 * u
d_u_dx = 2
print('derivadas locales:', d_salida_dv, d_v_du, d_u_dx)
print('regla de la cadena:', d_salida_dv * d_v_du * d_u_dx)

def todo(x):
    return 3 * (2 * x + 1) ** 2
print('comprobación numérica:', round((todo(x + h) - todo(x - h)) / (2 * h), 6))

# %% 8 · math no trabaja con arrays [error]
import math
def colina(x, y):
    return math.exp(-(x ** 2 + y ** 2))
print(colina(X, Y))

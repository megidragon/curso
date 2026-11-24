# Clase ia-2.2.1 · El grafo de cálculo y la regla de la cadena

# %% 1 · Hacia delante, paso a paso
a, b, c = 2.0, -3.0, 10.0      # las tres entradas
p = a * b                      # nodo producto
d = p + c                      # nodo suma
f = d ** 2                     # nodo potencia: la salida
print('p =', p, '  d =', d, '  f =', f)

# %% 2 · Hacia atrás, nodo a nodo
df_df = 1.0                    # la salida respecto de sí misma
df_dd = df_df * (2 * d)        # potencia: derivada local 2·d
df_dp = df_dd * 1.0            # suma: derivada local 1
df_dc = df_dd * 1.0            # suma: derivada local 1
df_da = df_dp * b              # producto: derivada local, la otra entrada
df_db = df_dp * a              # producto: derivada local, la otra entrada
print('df/dd =', df_dd, '  df/dp =', df_dp)
print('df/da =', df_da, '  df/db =', df_db, '  df/dc =', df_dc)

# %% 3 · Comprobación moviendo un poco cada entrada
def f_de(a, b, c):
    return (a * b + c) ** 2

h = 1e-5                       # el «poco» que movemos
num_a = (f_de(a + h, b, c) - f_de(a - h, b, c)) / (2 * h)
num_b = (f_de(a, b + h, c) - f_de(a, b - h, c)) / (2 * h)
num_c = (f_de(a, b, c + h) - f_de(a, b, c - h)) / (2 * h)
print(f'numérica:  {num_a:.6f}  {num_b:.6f}  {num_c:.6f}')
print(f'grafo:     {df_da:.6f}  {df_db:.6f}  {df_dc:.6f}')

# %% 4 · Un valor que se usa en dos sitios
# g = (a·b + a)²: la entrada a entra en el producto y en la suma
p = a * b                      # -6
q = p + a                      # -4
g = q ** 2                     # 16
dg_dq = 2 * q                  # -8
dg_dp = dg_dq * 1.0
dg_da = dg_dp * b + dg_dq * 1.0   # camino por el producto + camino directo
dg_db = dg_dp * a
num = (((a + h) * b + (a + h)) ** 2 - ((a - h) * b + (a - h)) ** 2) / (2 * h)
print('g =', g, '  dg/da (grafo) =', dg_da, '  dg/db =', dg_db)
print(f'dg/da (numérica) = {num:.6f}')
print('si olvidamos sumar:', dg_dp * b)

# %% 5 · Una neurona como grafo
import numpy as np

x1, x2 = 1.0, -2.0             # entradas de la neurona
w1, w2, s = 0.5, 0.25, 0.1     # pesos y sesgo
z = w1 * x1 + w2 * x2 + s      # suma ponderada
y = 1 / (1 + np.exp(-z))       # sigmoide
dy_dz = y * (1 - y)            # derivada local de la sigmoide
dy_dw1 = dy_dz * x1
dy_dw2 = dy_dz * x2
dy_ds = dy_dz * 1.0
print(f'z = {z:.4f}   y = {y:.4f}   dy/dz = {dy_dz:.4f}')
print(f'dy/dw1 = {dy_dw1:.4f}   dy/dw2 = {dy_dw2:.4f}   dy/ds = {dy_ds:.4f}')

# %% 6 · Comprobar todas las entradas a la vez con NumPy
def neurona(v):                # v = [x1, x2, w1, w2, s], forma: (5,)
    return 1 / (1 + np.exp(-(v[2] * v[0] + v[3] * v[1] + v[4])))

def gradiente_numerico(fun, v, h=1e-5):
    g = np.zeros_like(v)       # forma: igual que v
    for i in range(len(v)):
        e = np.zeros_like(v)
        e[i] = h               # mueve solo la entrada i
        g[i] = (fun(v + e) - fun(v - e)) / (2 * h)
    return g

v = np.array([x1, x2, w1, w2, s])
print(np.round(gradiente_numerico(neurona, v), 6))
print(np.round([dy_dz * w1, dy_dz * w2, dy_dw1, dy_dw2, dy_ds], 6))

# %% 7 · La pendiente, dibujada
import matplotlib.pyplot as plt

aa = np.linspace(-1, 5, 200)                    # valores de a, forma: (200,)
plt.plot(aa, f_de(aa, b, c), label='f(a) con b = -3, c = 10')
plt.plot(aa, 16 + df_da * (aa - 2), '--', label='recta con pendiente df/da = -24')
plt.scatter([2], [16], color='red', zorder=3)
plt.ylim(-20, 120)
plt.xlabel('a')
plt.ylabel('f')
plt.legend()
plt.show()

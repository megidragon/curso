# Clase ia-0.2.2 · Funciones, exponenciales y logaritmos

# %% 1 · Funciones como máquinas
def taxi(km):
    return 3.0 + 1.2 * km              # función lineal: 3 € de bajada + 1.20 € por km

def cuadrado(x):
    return x ** 2                      # función no lineal

for km in [0, 1, 2, 10]:
    print('taxi(', km, ') =', round(taxi(km), 2))
print('cuadrado(3) =', cuadrado(3), '  cuadrado(-3) =', cuadrado(-3))
print('saltos del taxi:', round(taxi(2) - taxi(1), 2), round(taxi(10) - taxi(9), 2))
print('saltos del cuadrado:', cuadrado(2) - cuadrado(1), cuadrado(10) - cuadrado(9))

# %% 2 · Dibujar una función lineal y una no lineal
import numpy as np
import matplotlib.pyplot as plt

x = np.linspace(-3, 3, 200)            # 200 valores de x entre -3 y 3; forma: (200,)
plt.plot(x, 2 * x + 1, label='lineal: 2x + 1')
plt.plot(x, x ** 2, label='no lineal: x²')
plt.axhline(0, color='gray', linewidth=0.8)
plt.axvline(0, color='gray', linewidth=0.8)
plt.xlabel('x')
plt.ylabel('f(x)')
plt.legend()
plt.grid(True)
plt.show()

# %% 3 · Interés compuesto: año a año y con la fórmula
capital = 1000.0                       # euros iniciales
r = 0.05                               # 5 % anual, en tanto por uno
for anio in range(1, 4):
    capital = capital * (1 + r)        # cada año se multiplica por 1.05
    print('año', anio, ':', round(capital, 3))

print('fórmula, 3 años: ', round(1000 * (1 + r) ** 3, 3))
print('fórmula, 30 años:', round(1000 * (1 + r) ** 30, 2))
print('si fuera lineal (50 € al año), 30 años:', 1000 + 50 * 30)

# %% 4 · El número e aparece al repartir el interés
for n in [1, 2, 12, 365, 1_000_000]:
    print('n =', n, '->', (1 + 1 / n) ** n)   # interés del 100 % repartido en n trozos
print('np.exp(1) =', np.exp(1))
print('np.exp([0, 1, 2]) =', np.exp(np.array([0, 1, 2])))

# %% 5 · El logaritmo deshace la exponencial
print('np.log(np.e) =', np.log(np.e))
print('np.log(np.exp(5)) =', np.log(np.exp(5)))
print('np.log10(1000) =', np.log10(1000))
a, b = 20.0, 50.0
print('log(a*b) =', np.log(a * b))
print('log(a) + log(b) =', np.log(a) + np.log(b))

t = np.linspace(0.05, 3, 200)          # el logaritmo solo existe para números positivos
plt.plot(t, np.exp(t), label='exp(x)')
plt.plot(t, np.log(t), label='log(x)')
plt.plot(t, t, '--', color='gray', label='y = x')
plt.ylim(-3, 6)
plt.legend()
plt.grid(True)
plt.show()

# %% 6 · Cien probabilidades pequeñas: el producto se vuelve cero
probs = np.full(100, 0.0005)           # 100 probabilidades de 0.0005; forma: (100,)
producto = 1.0
for p in probs:
    producto = producto * p
print('producto de las 100:', producto)
print('producto de las 50 primeras:', np.prod(probs[:50]))
print('número normal más pequeño de float64:', np.finfo(np.float64).smallest_normal)
print('el más pequeño de todos (subnormal): ', np.finfo(np.float64).smallest_subnormal)

# %% 7 · El arreglo: sumar logaritmos
suma_logs = np.sum(np.log(probs))      # log del producto = suma de los logs
print('suma de logaritmos:', suma_logs)
print('100 * log(0.0005) =', 100 * np.log(0.0005))
print('en base 10:', np.sum(np.log10(probs)), '-> el producto real es 10 elevado a eso')

rng = np.random.default_rng(0)
texto_a = rng.uniform(0.0001, 0.001, size=120)   # probabilidades inventadas de dos textos
texto_b = rng.uniform(0.0001, 0.001, size=120)
print('productos:', np.prod(texto_a), np.prod(texto_b))
print('sumas de logs:', round(np.sum(np.log(texto_a)), 2), round(np.sum(np.log(texto_b)), 2))

# %% 8 · Logaritmo de cero [error]
import math
print(math.log(0))

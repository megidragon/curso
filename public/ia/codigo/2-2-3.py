# Clase ia-2.2.3 · Construye tu propio motor de derivación automática
# Motor escalar inspirado en micrograd (https://github.com/karpathy/micrograd, licencia MIT).

# %% 1 · La pieza: un Valor que recuerda de dónde viene
class Valor:
    def __init__(self, dato, hijos=(), op=''):
        self.dato = dato                 # el número
        self.grad = 0.0                  # d(salida)/d(este valor); empieza en 0
        self._hijos = tuple(hijos)       # los valores de los que salió
        self._op = op                    # la operación que lo creó
        self._atras = lambda: None       # cómo repartir su gradiente (lo define cada operación)

    def __repr__(self):
        return f'Valor(dato={self.dato:.4f}, grad={self.grad:.4f})'

a = Valor(2.0)
print(a, a._op == '', len(a._hijos))

# %% 2 · Suma y producto que construyen el grafo
def _suma(self, otro):
    otro = otro if isinstance(otro, Valor) else Valor(otro)
    sal = Valor(self.dato + otro.dato, (self, otro), '+')
    def _atras():
        self.grad += 1.0 * sal.grad      # la suma copia el gradiente a sus dos entradas
        otro.grad += 1.0 * sal.grad
    sal._atras = _atras
    return sal

def _producto(self, otro):
    otro = otro if isinstance(otro, Valor) else Valor(otro)
    sal = Valor(self.dato * otro.dato, (self, otro), '*')
    def _atras():
        self.grad += otro.dato * sal.grad   # el producto multiplica por la otra entrada
        otro.grad += self.dato * sal.grad
    sal._atras = _atras
    return sal

Valor.__add__ = _suma
Valor.__mul__ = _producto
b, c = Valor(-3.0), Valor(10.0)
d = a * b + c                        # Python llama a __mul__ y después a __add__
print(d, d._op, sorted(h.dato for h in d._hijos))

# %% 3 · Potencia, el resto de operaciones y tanh
import math

def _potencia(self, n):              # n es un número normal, no un Valor
    sal = Valor(self.dato ** n, (self,), f'**{n}')
    def _atras():
        self.grad += n * self.dato ** (n - 1) * sal.grad
    sal._atras = _atras
    return sal

def _tanh(self):
    t = math.tanh(self.dato)
    sal = Valor(t, (self,), 'tanh')
    def _atras():
        self.grad += (1 - t ** 2) * sal.grad
    sal._atras = _atras
    return sal

Valor.__pow__ = _potencia
Valor.tanh = _tanh
Valor.__neg__ = lambda self: self * -1
Valor.__sub__ = lambda self, otro: self + (-otro)
Valor.__radd__ = lambda self, otro: self + otro      # para 2 + Valor
Valor.__rmul__ = lambda self, otro: self * otro      # para 2 * Valor
Valor.__rsub__ = lambda self, otro: otro + (-self)   # para 2 - Valor
Valor.__truediv__ = lambda self, otro: self * otro ** -1
print(2 * a + 1, (a ** 2).dato, (1 - a).dato, round(Valor(0.5).tanh().dato, 4))

# %% 4 · Orden topológico y retropropagación
def orden_topologico(raiz):
    orden, visto = [], set()
    def visitar(v):
        if v not in visto:
            visto.add(v)
            for hijo in v._hijos:        # primero, todo aquello de lo que depende
                visitar(hijo)
            orden.append(v)              # después, el propio valor
    visitar(raiz)
    return orden

def _retro(self):
    orden = orden_topologico(self)
    self.grad = 1.0                      # d(salida)/d(salida) = 1
    for v in reversed(orden):            # de la salida hacia las entradas
        v._atras()

Valor.retro = _retro
f = d ** 2
print([v._op or v.dato for v in orden_topologico(f)])

# %% 5 · La expresión de la clase ia-2.2.1
a, b, c = Valor(2.0), Valor(-3.0), Valor(10.0)
f = (a * b + c) ** 2
f.retro()
print('f =', f.dato)
print('df/da =', a.grad, '  df/db =', b.grad, '  df/dc =', c.grad)
a, b = Valor(2.0), Valor(-3.0)
g = (a * b + a) ** 2                 # a se usa dos veces
g.retro()
print('g =', g.dato, '  dg/da =', a.grad, '  dg/db =', b.grad)

# %% 6 · Neurona, Capa y Red
import random

class Neurona:
    def __init__(self, n_entradas):
        self.w = [Valor(random.uniform(-1, 1)) for _ in range(n_entradas)]
        self.b = Valor(0.0)
    def __call__(self, x):
        z = sum((wi * xi for wi, xi in zip(self.w, x)), self.b)   # suma ponderada más sesgo
        return z.tanh()
    def parametros(self):
        return self.w + [self.b]

class Capa:
    def __init__(self, n_entradas, n_salidas):
        self.neuronas = [Neurona(n_entradas) for _ in range(n_salidas)]
    def __call__(self, x):
        sal = [n(x) for n in self.neuronas]
        return sal[0] if len(sal) == 1 else sal
    def parametros(self):
        return [p for n in self.neuronas for p in n.parametros()]

class Red:
    def __init__(self, tamanos):             # por ejemplo [2, 8, 8, 1]
        self.capas = [Capa(tamanos[i], tamanos[i + 1]) for i in range(len(tamanos) - 1)]
    def __call__(self, x):
        for capa in self.capas:
            x = capa(x)
        return x
    def parametros(self):
        return [p for c in self.capas for p in c.parametros()]

random.seed(0)
red = Red([2, 8, 8, 1])
print('parámetros:', len(red.parametros()))
print(red([0.5, -1.0]))

# %% 7 · Las dos lunas
import numpy as np
from sklearn.datasets import make_moons

X, y = make_moons(n_samples=60, noise=0.1, random_state=0)   # X forma: (60, 2), y forma: (60,)
y = 2 * y - 1                                 # clases -1 y +1, como la salida de tanh
print(X.shape, y.shape, X[:3].round(3).tolist(), y[:3].tolist())

# %% 8 · El bucle de entrenamiento
def perdida_y_acierto():
    salidas = [red(list(xi)) for xi in X]
    perdida = sum((s - yi) ** 2 for s, yi in zip(salidas, y)) * (1 / len(y))   # error cuadrático medio
    acierto = np.mean([(s.dato > 0) == (yi > 0) for s, yi in zip(salidas, y)])
    return perdida, acierto

tasa = 0.5
for paso in range(80):
    perdida, acierto = perdida_y_acierto()   # 1 y 2: hacia delante y pérdida
    for p in red.parametros():
        p.grad = 0.0                         # borrar los gradientes del paso anterior
    perdida.retro()                          # 3: hacia atrás
    for p in red.parametros():
        p.dato -= tasa * p.grad              # 4: actualizar
    if paso % 10 == 0 or paso == 79:
        print(f'paso {paso:2d}   pérdida {perdida.dato:.4f}   acierto {acierto:.3f}')

# %% 9 · La frontera aprendida
import matplotlib.pyplot as plt

xs = np.linspace(-1.6, 2.6, 60)
ys = np.linspace(-1.1, 1.6, 40)
Z = np.array([[red([u, v]).dato for u in xs] for v in ys])   # forma: (40, 60)
plt.contourf(xs, ys, Z > 0, alpha=0.3, cmap='coolwarm')
plt.scatter(X[:, 0], X[:, 1], c=y, cmap='coolwarm', edgecolors='k')
plt.xlabel('x1')
plt.ylabel('x2')
plt.show()

# %% 10 · Comparar con PyTorch
import torch

ta = torch.tensor(2.0, dtype=torch.float64, requires_grad=True)
tb = torch.tensor(-3.0, dtype=torch.float64, requires_grad=True)
tc = torch.tensor(10.0, dtype=torch.float64, requires_grad=True)
tf = (ta * tb + tc) ** 2
tf.backward()                                # PyTorch recorre su propio grafo hacia atrás
print('PyTorch:', ta.grad.item(), tb.grad.item(), tc.grad.item())

n = red.capas[0].neuronas[0]                 # la primera neurona de nuestra red
for p in red.parametros():
    p.grad = 0.0
sal = n([0.5, -1.0]); sal.retro()
tw = torch.tensor([w.dato for w in n.w], dtype=torch.float64, requires_grad=True)
tsal = torch.tanh(tw @ torch.tensor([0.5, -1.0], dtype=torch.float64) + n.b.dato)
tsal.backward()
print('nuestro motor:', [round(w.grad, 6) for w in n.w])
print('PyTorch:      ', [round(g, 6) for g in tw.grad.tolist()])

# %% 11 · Por qué hace falta __radd__ [error]
class ValorCorto:                            # un Valor sin __radd__
    def __init__(self, dato):
        self.dato = dato
    def __add__(self, otro):
        return ValorCorto(self.dato + (otro.dato if isinstance(otro, ValorCorto) else otro))

print(sum([ValorCorto(1.0), ValorCorto(2.0)]))   # sum empieza por 0 + ValorCorto(1.0)

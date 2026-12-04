# Clase ia-4.2.2 · NEAT (I): evolucionar también la forma de la red

# %% 1 · El genoma: genes de nodo y genes de conexión
import copy
from dataclasses import dataclass
import numpy as np

@dataclass
class GenConexion:
    entrada: int        # nodo de origen
    salida: int         # nodo de destino
    peso: float
    activa: bool        # el «bit de activación» del artículo
    innovacion: int     # número de innovación: la marca histórica

class Genoma:
    def __init__(self, nodos, conexiones):
        self.nodos = dict(nodos)            # id -> 'entrada', 'sesgo', 'oculta' o 'salida'
        self.conexiones = list(conexiones)  # lista de GenConexion

    def mostrar(self):
        print('nodos:', self.nodos)
        for c in sorted(self.conexiones, key=lambda c: c.innovacion):
            estado = '' if c.activa else '  (DESACTIVADA)'
            print(f'  innov {c.innovacion:2d}: {c.entrada} -> {c.salida}   peso {c.peso:+.2f}{estado}')

base = Genoma({1: 'entrada', 2: 'entrada', 3: 'sesgo', 4: 'salida'},
              [GenConexion(1, 4, 0.7, True, 1),
               GenConexion(2, 4, -0.5, True, 2),
               GenConexion(3, 4, 0.5, True, 3)])
base.mostrar()

# %% 2 · Del genoma a la red: calcular la salida
def sigmoide(z):
    return 1 / (1 + np.exp(-4.9 * z))           # la sigmoide «inclinada» del artículo

def evaluar(genoma, x1, x2):
    """Calcula cada nodo cuando ya están listos todos los que le llegan."""
    activas = [c for c in genoma.conexiones if c.activa]
    valores = {n: v for n, v in zip([1, 2, 3], [x1, x2, 1.0])}  # el sesgo vale siempre 1
    pendientes = [n for n, t in genoma.nodos.items() if t in ('oculta', 'salida')]
    while pendientes:
        listos = [n for n in pendientes
                  if all(c.entrada in valores for c in activas if c.salida == n)]
        if not listos:
            raise ValueError('la red tiene un ciclo: no se puede calcular hacia delante')
        for n in listos:
            z = sum(valores[c.entrada] * c.peso for c in activas if c.salida == n)
            valores[n] = sigmoide(z)
            pendientes.remove(n)
    return valores[4]

for x1, x2 in [(0, 0), (0, 1), (1, 0), (1, 1)]:
    print(f'entrada ({x1}, {x2}) -> salida {evaluar(base, x1, x2):.4f}')

# %% 3 · El registro de innovaciones
class Historial:
    """Da números de innovación; repite el número si la misma novedad ocurre en la misma generación."""
    def __init__(self, siguiente_innov, siguiente_nodo):
        self.siguiente_innov = siguiente_innov
        self.siguiente_nodo = siguiente_nodo
        self.esta_generacion = {}

    def conexion(self, entrada, salida):
        clave = ('conexion', entrada, salida)
        if clave not in self.esta_generacion:
            self.esta_generacion[clave] = self.siguiente_innov
            self.siguiente_innov += 1
        return self.esta_generacion[clave]

    def nodo(self, innov_partida):
        """Al partir la conexión innov_partida: (nodo nuevo, innov de entrada, innov de salida)."""
        clave = ('nodo', innov_partida)
        if clave not in self.esta_generacion:
            self.esta_generacion[clave] = (self.siguiente_nodo, self.siguiente_innov,
                                           self.siguiente_innov + 1)
            self.siguiente_nodo += 1
            self.siguiente_innov += 2
        return self.esta_generacion[clave]

    def nueva_generacion(self):
        self.esta_generacion = {}

hist = Historial(siguiente_innov=4, siguiente_nodo=5)
print('la conexión 1 -> 5, dos veces en esta generación:', hist.conexion(1, 5), hist.conexion(1, 5))
hist.nueva_generacion()
print('la misma conexión en otra generación:', hist.conexion(1, 5))

# %% 4 · Mutación estructural 1: añadir una conexión
def llega(genoma, desde, hasta):
    """¿Hay un camino de conexiones activas de 'desde' a 'hasta'?"""
    vistos, pila = set(), [desde]
    while pila:
        n = pila.pop()
        if n == hasta:
            return True
        if n not in vistos:
            vistos.add(n)
            pila += [c.salida for c in genoma.conexiones if c.entrada == n]
    return False

def mutar_conexion(genoma, hist, rng):
    existentes = {(c.entrada, c.salida) for c in genoma.conexiones}
    candidatas = [(a, b) for a in genoma.nodos for b in genoma.nodos
                  if genoma.nodos[b] in ('oculta', 'salida') and a != b
                  and (a, b) not in existentes and not llega(genoma, b, a)]  # sin ciclos
    if not candidatas:
        return None
    a, b = candidatas[rng.integers(len(candidatas))]
    nueva = GenConexion(a, b, float(rng.normal(0, 1)), True, hist.conexion(a, b))
    genoma.conexiones.append(nueva)
    return nueva

# %% 5 · Mutación estructural 2: añadir un nodo partiendo una conexión
def mutar_nodo(genoma, hist, rng):
    activas = [c for c in genoma.conexiones if c.activa]
    vieja = activas[rng.integers(len(activas))]
    vieja.activa = False                                    # se desactiva, no se borra
    nodo, inn_a, inn_b = hist.nodo(vieja.innovacion)
    genoma.nodos[nodo] = 'oculta'
    genoma.conexiones.append(GenConexion(vieja.entrada, nodo, 1.0, True, inn_a))  # peso 1
    genoma.conexiones.append(GenConexion(nodo, vieja.salida, vieja.peso, True, inn_b))  # peso viejo
    return vieja

rng = np.random.default_rng(3)
hist = Historial(siguiente_innov=4, siguiente_nodo=5)
hijo = copy.deepcopy(base)
partida = mutar_nodo(hijo, hist, rng)
print('se parte la conexión', partida.entrada, '->', partida.salida)
hijo.mostrar()
for x1, x2 in [(0, 0), (1, 1)]:
    print(f'({x1}, {x2}): antes {evaluar(base, x1, x2):.4f}   después {evaluar(hijo, x1, x2):.4f}')

# %% 6 · Dibujar la red a partir de su genoma
import matplotlib.pyplot as plt

def dibujar(genoma, eje, titulo=''):
    capa = {n: 0 for n, t in genoma.nodos.items() if t in ('entrada', 'sesgo')}
    for _ in range(len(genoma.nodos)):                      # profundidad = camino más largo
        for c in genoma.conexiones:
            if c.activa and c.entrada in capa:
                capa[c.salida] = max(capa.get(c.salida, 0), capa[c.entrada] + 1)
    salida_max = max(capa.get(n, 1) for n, t in genoma.nodos.items() if t == 'salida')
    for n, t in genoma.nodos.items():
        if t == 'salida':
            capa[n] = salida_max
        capa.setdefault(n, 1)
    pos = {}
    for k in set(capa.values()):
        fila = sorted(n for n in capa if capa[n] == k)
        for i, n in enumerate(fila):
            pos[n] = (i - (len(fila) - 1) / 2, k)
    for c in genoma.conexiones:
        (x0, y0), (x1, y1) = pos[c.entrada], pos[c.salida]
        t = np.linspace(0, 1, 30)
        curva = 0 if c.activa else -0.4 * np.sin(np.pi * t)     # las desactivadas, en arco
        xs, ys = x0 + (x1 - x0) * t + curva, y0 + (y1 - y0) * t
        if c.activa:
            eje.plot(xs, ys, color='tab:red' if c.peso > 0 else 'tab:blue',
                     lw=0.8 + 1.5 * min(abs(c.peso), 2))
        else:
            eje.plot(xs, ys, color='gray', ls='--', lw=1)
        eje.text(xs[15], ys[15], str(c.innovacion), fontsize=8,
                 bbox=dict(boxstyle='round', fc='white', ec='none', alpha=0.8))
    colores = {'entrada': 'lightgreen', 'sesgo': 'khaki', 'oculta': 'lightgray', 'salida': 'lightskyblue'}
    for n, (x, y) in pos.items():
        eje.scatter(x, y, s=500, color=colores[genoma.nodos[n]], edgecolor='black', zorder=3)
        eje.text(x, y, str(n), ha='center', va='center', zorder=4)
    eje.set_title(titulo, fontsize=10); eje.axis('off'); eje.margins(0.2)

hijo2 = copy.deepcopy(hijo)
nueva = mutar_conexion(hijo2, hist, rng)
print('conexión añadida:', nueva.entrada, '->', nueva.salida, ' innovación', nueva.innovacion)
fig, ejes = plt.subplots(1, 3, figsize=(11, 3.6))
dibujar(base, ejes[0], 'genoma inicial')
dibujar(hijo, ejes[1], 'tras añadir un nodo')
dibujar(hijo2, ejes[2], 'tras añadir una conexión')
plt.show()

# %% 7 · Alinear dos genomas por su número de innovación
def alinear(g1, g2):
    a = {c.innovacion: c for c in g1.conexiones}
    b = {c.innovacion: c for c in g2.conexiones}
    filas = []
    for i in sorted(set(a) | set(b)):
        if i in a and i in b:
            tipo = 'coincide'
        elif i > max(b) or i > max(a):
            tipo = 'exceso'
        else:
            tipo = 'disjunto'
        filas.append((i, a.get(i), b.get(i), tipo))
    return filas

hist = Historial(siguiente_innov=4, siguiente_nodo=5)
padre_a, padre_b = copy.deepcopy(base), copy.deepcopy(base)
for g in (padre_a, padre_b):                    # los dos parten la conexión 2 -> 4
    vieja = [c for c in g.conexiones if c.innovacion == 2][0]
    vieja.activa = False
    nodo, i1, i2 = hist.nodo(2)
    g.nodos[nodo] = 'oculta'
    g.conexiones += [GenConexion(2, nodo, 1.0, True, i1), GenConexion(nodo, 4, vieja.peso, True, i2)]
padre_a.conexiones.append(GenConexion(1, 5, 0.9, True, hist.conexion(1, 5)))
hist.nueva_generacion()
padre_b.conexiones.append(GenConexion(3, 5, -1.1, True, hist.conexion(3, 5)))
padre_b.conexiones.append(GenConexion(1, 5, -0.3, True, hist.conexion(1, 5)))
for i, ca, cb, tipo in alinear(padre_a, padre_b):
    txt = lambda c: f'{c.entrada}->{c.salida}' + ('' if c.activa else ' DES') if c else '   ---'
    print(f'innov {i}:  A {txt(ca):10s}  B {txt(cb):10s}  {tipo}')

# %% 8 · El cruce
def cruzar(mejor, peor, rng):
    """Coincidentes: de cualquiera al azar. Disjuntos y de exceso: del más apto."""
    hijo = Genoma({n: t for n, t in mejor.nodos.items()}, [])
    a = {c.innovacion: c for c in mejor.conexiones}
    b = {c.innovacion: c for c in peor.conexiones}
    for i, c in sorted(a.items()):
        gen = copy.copy(c if i not in b or rng.random() < 0.5 else b[i])
        if i in b and (not c.activa or not b[i].activa):
            gen.activa = rng.random() >= 0.75               # 75 %: queda desactivado
        hijo.conexiones.append(gen)
    return hijo

rng = np.random.default_rng(0)
hijo = cruzar(padre_a, padre_b, rng)                    # suponemos que A es el más apto
hijo.mostrar()
fig, ejes = plt.subplots(1, 3, figsize=(11, 3.6))
dibujar(padre_a, ejes[0], 'padre A (más apto)')
dibujar(padre_b, ejes[1], 'padre B')
dibujar(hijo, ejes[2], 'hijo')
plt.show()

# %% 9 · ¿Para qué sirve repetir números en una generación?
def mutar_pesos(genoma, rng):
    if rng.random() < 0.8:                                   # 80 % de los genomas
        for c in genoma.conexiones:
            if rng.random() < 0.9:
                c.peso += float(rng.uniform(-0.5, 0.5))       # 90 %: perturbación uniforme
            else:
                c.peso = float(rng.normal(0, 1))             # 10 %: valor nuevo

def poblacion_que_crece(repetir, generaciones=30, tam=50, semilla=0):
    rng = np.random.default_rng(semilla)
    hist = Historial(siguiente_innov=4, siguiente_nodo=5)
    pob = [copy.deepcopy(base) for _ in range(tam)]
    for g in range(generaciones):
        if repetir:
            hist.nueva_generacion()
        else:
            hist.esta_generacion = {}                        # olvidar tras cada mutación
        for genoma in pob:
            mutar_pesos(genoma, rng)
            if rng.random() < 0.03:
                mutar_nodo(genoma, hist, rng)
            if not repetir: hist.esta_generacion = {}
            if rng.random() < 0.05:
                mutar_conexion(genoma, hist, rng)
            if not repetir: hist.esta_generacion = {}
    distintos = {c.innovacion for genoma in pob for c in genoma.conexiones}
    return len(distintos), sum(len(g.nodos) - 4 for g in pob)

for repetir in (True, False):
    n_innov, ocultas = poblacion_que_crece(repetir)
    print(f'repetir números en la generación = {repetir}: {n_innov} innovaciones distintas, '
          f'{ocultas} neuronas ocultas en total')

# %% 10 · Un error típico: una conexión que forma un ciclo [error]
con_ciclo = copy.deepcopy(hijo2)
con_ciclo.conexiones.append(GenConexion(4, 5, 0.3, True, 99))   # salida -> oculta: ciclo
evaluar(con_ciclo, 1, 0)

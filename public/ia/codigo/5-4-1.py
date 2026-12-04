# Clase ia-5.4.1 · De AlphaGo a AlphaZero

# %% 1 · ¿Cuántas partidas caben en el árbol?
import math
# anchura b (jugadas por turno) y profundidad d (turnos por partida), del artículo de AlphaGo
juegos = {'ajedrez': (35, 80), 'go': (250, 150)}
for nombre, (b, d) in juegos.items():
    exponente = d * math.log10(b)            # b**d = 10**exponente
    print(f'{nombre:8s} b={b:3d} d={d:3d} -> b^d ≈ 10^{exponente:.1f}')
print('cociente go/ajedrez ≈ 10^%.1f' % (150 * math.log10(250) - 80 * math.log10(35)))

# %% 2 · El tres en raya y su valor exacto
from functools import lru_cache
LINEAS = [(0, 1, 2), (3, 4, 5), (6, 7, 8), (0, 3, 6), (1, 4, 7), (2, 5, 8), (0, 4, 8), (2, 4, 6)]

def ganador(t):                     # t: tupla de 9 casillas con 1 (X), -1 (O) o 0 (vacía)
    for a, b, c in LINEAS:
        if t[a] != 0 and t[a] == t[b] == t[c]:
            return t[a]
    return 0

def terminal(t): return ganador(t) != 0 or 0 not in t
def turno(t): return 1 if t.count(1) == t.count(-1) else -1
def jugadas(t): return [] if terminal(t) else [i for i in range(9) if t[i] == 0]
def jugar(t, i): u = list(t); u[i] = turno(t); return tuple(u)

@lru_cache(maxsize=None)
def valor_exacto(t):                # minimax (ia-5.1.1): +1 gana, 0 empata, -1 pierde el que mueve
    if ganador(t): return -1        # el rival acaba de hacer tres en raya
    if 0 not in t: return 0
    return max(-valor_exacto(jugar(t, i)) for i in jugadas(t))

def optimas(t):
    return [i for i in jugadas(t) if -valor_exacto(jugar(t, i)) == valor_exacto(t)]

vacio = (0,) * 9
print('valor del tablero vacío:', valor_exacto(vacio))
ejemplo = (1, 0, 0, 0, -1, 0, 0, 0, 1)     # X en dos esquinas opuestas, O en el centro; mueve O
print('mueve:', 'O' if turno(ejemplo) == -1 else 'X', '· jugadas óptimas:', optimas(ejemplo))

# %% 3 · El esqueleto del MCTS (versión compacta de ia-5.1.3)
class Nodo:
    def __init__(self, t, P=1.0):
        self.t, self.P = t, P       # posición y probabilidad previa de la jugada que lleva aquí
        self.N, self.W = 0, 0.0     # visitas y suma de valores (vistos por quien movió para llegar)
        self.hijos = {}             # jugada -> Nodo
    def Q(self):
        return self.W / self.N if self.N else 0.0

def simular(raiz, evaluar, puntuar):
    camino = [raiz]
    while camino[-1].hijos:                                    # 1. selección
        padre = camino[-1]
        camino.append(max(padre.hijos.values(), key=lambda h: puntuar(padre, h)))
    hoja = camino[-1]
    if terminal(hoja.t):
        v = -1.0 if ganador(hoja.t) else 0.0                   # valor exacto para el que mueve
    else:
        previas, v = evaluar(hoja.t)                           # 2. expansión y evaluación
        for i, p in previas.items():
            hoja.hijos[i] = Nodo(jugar(hoja.t, i), p)
    for nodo in reversed(camino):                              # 3. retropropagación
        nodo.N += 1
        nodo.W += -v                # el valor cambia de signo en cada nivel
        v = -v

def buscar(t, n_sim, evaluar, puntuar):
    raiz = Nodo(t)
    for _ in range(n_sim):
        simular(raiz, evaluar, puntuar)
    return raiz

print('MCTS listo: Nodo, simular y buscar están definidos')

# %% 4 · UCB1 y partidas al azar: el MCTS de siempre
import numpy as np
rng = np.random.default_rng(0)

def ucb1(padre, h, c=1.4):
    if h.N == 0: return math.inf                  # primero, probar cada jugada una vez
    return h.Q() + c * math.sqrt(math.log(padre.N) / h.N)

def evaluar_azar(t):                              # previas iguales + una partida al azar
    yo, u = turno(t), t
    while not terminal(u):
        js = jugadas(u)
        u = jugar(u, js[rng.integers(len(js))])
    g = ganador(u)
    return {i: 1 / len(jugadas(t)) for i in jugadas(t)}, (0.0 if g == 0 else 1.0 if g == yo else -1.0)

raiz = buscar(ejemplo, 200, evaluar_azar, ucb1)
print('visitas con UCB1 y partidas al azar:', {i: h.N for i, h in raiz.hijos.items()})

# %% 5 · PUCT con un ejemplo de juguete
P = np.array([0.6, 0.3, 0.1])        # probabilidades previas de A, B y C
v = np.array([-0.5, 0.5, 0.0])       # valor que da la función a cada hijo
N, W, c = np.zeros(3), np.zeros(3), 1.0
for sim in range(1, 5):
    N_padre = 1 + N.sum()            # la raíz ya tiene una visita: la que la expandió
    Q = np.where(N > 0, W / np.maximum(N, 1), 0.0)
    U = c * P * np.sqrt(N_padre) / (1 + N)
    a = int(np.argmax(Q + U))
    print(f'simulación {sim}: Q+U = {np.round(Q + U, 3)} -> elige {"ABC"[a]}')
    N[a] += 1
    W[a] += v[a]
print('visitas finales:', N)

# %% 6 · El MCTS guiado: previas y valor dados por una función
def puct(padre, h, c=1.0):
    return h.Q() + c * h.P * math.sqrt(padre.N) / (1 + h.N)

def abiertas(t, p):                  # líneas con fichas de p y sin fichas del rival
    return sum(1 for l in LINEAS if all(t[k] != -p for k in l) and any(t[k] == p for k in l))

def evaluar_heur(t):                 # una «red» hecha a mano: reglas sencillas, sin aprendizaje
    yo, peso = turno(t), {}
    for i in jugadas(t):
        gana = ganador(jugar(t, i)) == yo
        u = list(t); u[i] = -yo
        bloquea = ganador(tuple(u)) == -yo
        peso[i] = 1 + 8 * gana + 4 * bloquea + (1 if i == 4 else 0.5 if i in (0, 2, 6, 8) else 0)
    s = sum(peso.values())
    v = 0.9 if max(peso.values()) >= 9 else (abiertas(t, yo) - abiertas(t, -yo)) / 8
    return {i: peso[i] / s for i in peso}, v

previas, v0 = evaluar_heur(ejemplo)
raiz = buscar(ejemplo, 200, evaluar_heur, puct)
print('jugada  previa  visitas  pi     valor exacto')
for i, h in raiz.hijos.items():
    print(f'{i:5d}  {previas[i]:6.3f}  {h.N:7d}  {h.N / (raiz.N - 1):.3f}  {-valor_exacto(h.t):+d}')

# %% 7 · ¿Cuántas simulaciones hacen falta para acertar?
import matplotlib.pyplot as plt

def alcanzables(t, vistas):                   # todas las posiciones a las que se puede llegar
    if t in vistas or terminal(t): return
    vistas.add(t)
    for i in jugadas(t): alcanzables(jugar(t, i), vistas)

todas = set(); alcanzables(vacio, todas)
dificiles = sorted(t for t in todas if len(optimas(t)) < len(jugadas(t)))
elegidas = [dificiles[k] for k in rng.choice(len(dificiles), 60, replace=False)]
def uniforme_heur(t):
    previas, v = evaluar_heur(t); return {i: 1 / len(previas) for i in previas}, v
metodos = {'UCB1 + azar (ia-5.1.3)': (evaluar_azar, ucb1), 'PUCT, previas iguales': (uniforme_heur, puct),
           'PUCT + función': (evaluar_heur, puct)}
presupuestos = [5, 10, 20, 50, 100, 200]
for nombre, (ev, pu) in metodos.items():
    acierto = []
    for n in presupuestos:
        bien = 0
        for t in elegidas:
            r = buscar(t, n, ev, pu)
            bien += max(r.hijos, key=lambda i: r.hijos[i].N) in optimas(t)
        acierto.append(bien / len(elegidas))
    print(f'{nombre:24s}', ' '.join(f'{a:.2f}' for a in acierto))
    plt.plot(presupuestos, acierto, marker='o', label=nombre)
plt.xscale('log'); plt.xlabel('simulaciones por jugada'); plt.ylabel('acierto (jugada óptima)')
plt.title(f'{len(elegidas)} posiciones con alguna jugada mala'); plt.legend(); plt.grid(alpha=0.3)
plt.show()

# %% 8 · Elegir la jugada con probabilidades que no suman 1 [error]
visitas = np.array([h.N for h in raiz.hijos.values()])   # forma: (6,)
pi = visitas / raiz.N                     # ¡raiz.N cuenta también la visita que la expandió!
print('suma de pi:', pi.sum())
jugada = rng.choice(list(raiz.hijos), p=pi)

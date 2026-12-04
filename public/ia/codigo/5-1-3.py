# Clase ia-5.1.3 · Búsqueda en árbol de Monte Carlo (MCTS)
# Todo el código de la clase, en bloques. Los bloques comparten variables.
# Las reglas de Conecta 4 y el jugador alfa-beta están copiados de la clase ia-5.1.2.

# %% 1 · Conecta 4 como «juego» genérico
class Conecta4:
    """Estado: (tablero como tupla de 42 casillas, ficha que juega, última casilla)."""
    F, C = 6, 7
    def inicial(self):
        return (tuple([0] * 42), 1, None)
    def turno(self, s):
        return s[1]                               # 1 = X, -1 = O
    def jugadas(self, s):
        return [c for c in range(7) if s[0][35 + c] == 0]   # columnas no llenas
    def jugar(self, s, c):
        t = list(s[0])
        i = next(f * 7 + c for f in range(6) if t[f * 7 + c] == 0)
        t[i] = s[1]
        return (tuple(t), -s[1], i)
    def resultado(self, s):
        """1 si gana X, -1 si gana O, 0 si empate, None si sigue."""
        t, i = s[0], s[2]
        if i is not None:
            f, c, yo = i // 7, i % 7, t[i]        # solo puede ganar quien acaba de jugar
            for df, dc in [(0, 1), (1, 0), (1, 1), (1, -1)]:
                n = 1
                for signo in (1, -1):
                    ff, cc = f + signo * df, c + signo * dc
                    while 0 <= ff < 6 and 0 <= cc < 7 and t[ff * 7 + cc] == yo:
                        n += 1; ff += signo * df; cc += signo * dc
                if n >= 4:
                    return yo
        return 0 if 0 not in t[35:] else None

juego = Conecta4()
s = juego.inicial()
for c in [3, 3, 4, 4, 5, 5]:
    s = juego.jugar(s, c)
print('le toca a', juego.turno(s), '| resultado:', juego.resultado(s))
print('tras X en la columna 6:', juego.resultado(juego.jugar(s, 6)))

# %% 2 · Diez partidas al azar para dos jugadas
import random
rng = random.Random(0)                            # generador con semilla

def simular(juego, s, rng):
    while juego.resultado(s) is None:             # juega al azar hasta el final
        s = juego.jugar(s, rng.choice(juego.jugadas(s)))
    return juego.resultado(s)

s = juego.inicial()
for c in [3, 0]:
    r = [simular(juego, juego.jugar(s, c), rng) for _ in range(10)]
    print('X empieza en la columna', c, '→', r)

# %% 3 · El método de Monte Carlo puro
for n in (10, 100, 1000):
    tasas = []
    for c in range(7):
        r = [simular(juego, juego.jugar(s, c), rng) for _ in range(n)]
        tasas.append(sum(1 for x in r if x == 1) / n)   # proporción de victorias de X
    print(f'{n:5} partidas por columna:', [round(p, 2) for p in tasas])

# %% 4 · La fórmula UCB1, con números
import math

def ucb(w, n, N, c=math.sqrt(2)):
    return w / n + c * math.sqrt(math.log(N) / n)

N = 20                                            # simulaciones del padre
for nombre, w, n in [('A', 6, 10), ('B', 2, 4), ('C', 4, 6)]:
    print(nombre, f'tasa {w / n:.3f} | bonus {ucb(w, n, N) - w / n:.3f} | UCB {ucb(w, n, N):.3f}')

# %% 5 · MCTS completo y genérico
class Nodo:
    def __init__(self, s, juego, padre=None, jugada=None):
        self.s, self.padre, self.jugada = s, padre, jugada
        self.hijos = []
        self.sin_probar = juego.jugadas(s) if juego.resultado(s) is None else []
        self.n, self.w = 0, 0.0                   # visitas y victorias de quien jugó para llegar aquí

def mcts(juego, s, iteraciones, rng, c=math.sqrt(2)):
    raiz = Nodo(s, juego)
    for _ in range(iteraciones):
        nodo = raiz
        while not nodo.sin_probar and nodo.hijos:                 # 1. selección
            nodo = max(nodo.hijos, key=lambda h: ucb(h.w, h.n, nodo.n, c))
        if nodo.sin_probar:                                       # 2. expansión
            m = nodo.sin_probar.pop(rng.randrange(len(nodo.sin_probar)))
            nodo.hijos.append(Nodo(juego.jugar(nodo.s, m), juego, nodo, m))
            nodo = nodo.hijos[-1]
        r = simular(juego, nodo.s, rng)                           # 3. simulación
        while nodo is not None:                                   # 4. retropropagación
            nodo.n += 1
            if nodo.padre is not None:
                quien = juego.turno(nodo.padre.s)                 # quien hizo la jugada
                nodo.w += 1 if r == quien else (0.5 if r == 0 else 0)
            nodo = nodo.padre
    return max(raiz.hijos, key=lambda h: h.n).jugada, raiz

jugada, raiz = mcts(juego, juego.inicial(), 2000, random.Random(1))
print('jugada elegida:', jugada)
for h in sorted(raiz.hijos, key=lambda h: h.jugada):
    print(f'columna {h.jugada}: visitas {h.n:4} | tasa {h.w / h.n:.3f}')

# %% 6 · El mismo MCTS en el tres en raya
class TresEnRaya:
    LINEAS = [(0, 1, 2), (3, 4, 5), (6, 7, 8), (0, 3, 6), (1, 4, 7), (2, 5, 8), (0, 4, 8), (2, 4, 6)]
    def inicial(self): return (' ',) * 9
    def turno(self, s): return 1 if s.count('X') == s.count('O') else -1
    def jugadas(self, s): return [i for i in range(9) if s[i] == ' ']
    def jugar(self, s, i):
        t = list(s); t[i] = 'X' if self.turno(s) == 1 else 'O'; return tuple(t)
    def resultado(self, s):
        for a, b, c in self.LINEAS:
            if s[a] != ' ' and s[a] == s[b] == s[c]:
                return 1 if s[a] == 'X' else -1
        return 0 if ' ' not in s else None

ter = TresEnRaya()
s = tuple('XO  O   X')                            # posición del bloque 6 de ia-5.1.1
jugada, raiz = mcts(ter, s, 1000, random.Random(2))
print('jugada elegida:', jugada, '| visitas:', {h.jugada: h.n for h in raiz.hijos})

# %% 7 · El rival: alfa-beta de la clase anterior
VENT = [[(f + k * df) * 7 + c + k * dc for k in range(4)]
        for f in range(6) for c in range(7) for df, dc in [(0, 1), (1, 0), (1, 1), (1, -1)]
        if 0 <= f + 3 * df < 6 and 0 <= c + 3 * dc < 7]
PUNTOS = [0, 1, 5, 50]
def evaluar(t):
    total = 0
    for v in VENT:
        x = sum(t[i] == 1 for i in v); o = sum(t[i] == -1 for i in v)
        total += PUNTOS[x] if x and not o else (-PUNTOS[o] if o and not x else 0)
    return total

def alfabeta(s, prof, alfa, beta):
    r = juego.resultado(s)
    if r is not None:
        return r * (10**6 + prof)
    if prof == 0:
        return evaluar(s[0])
    for c in [x for x in [3, 2, 4, 1, 5, 0, 6] if x in juego.jugadas(s)]:
        v = alfabeta(juego.jugar(s, c), prof - 1, alfa, beta)
        if s[1] == 1: alfa = max(alfa, v)
        else: beta = min(beta, v)
        if alfa >= beta: break
    return alfa if s[1] == 1 else beta

def jugador_ab(prof):
    def elegir(s, rng):
        js = [x for x in [3, 2, 4, 1, 5, 0, 6] if x in juego.jugadas(s)]
        return max(js, key=lambda c: s[1] * alfabeta(juego.jugar(s, c), prof - 1, -math.inf, math.inf))
    return elegir
print('alfa-beta a prof. 4 empieza en la columna', jugador_ab(4)(juego.inicial(), None))

# %% 8 · Torneo: MCTS contra alfa-beta
def jugador_mcts(iteraciones):
    return lambda s, rng: mcts(juego, s, iteraciones, rng)[0]

def partida(jx, jo, rng):
    s = juego.inicial()
    for k in range(2):                            # dos primeras jugadas al azar, para variar
        s = juego.jugar(s, rng.choice(juego.jugadas(s)))
    while juego.resultado(s) is None:
        s = juego.jugar(s, (jx if s[1] == 1 else jo)(s, rng))
    return juego.resultado(s)

rng = random.Random(3)
marcador = {}
for presupuesto in (50, 200, 800, 3200):
    res = []
    for k in range(6):                            # 6 partidas, alternando colores
        if k % 2 == 0: res.append(partida(jugador_mcts(presupuesto), jugador_ab(4), rng))
        else: res.append(-partida(jugador_ab(4), jugador_mcts(presupuesto), rng))
    marcador[presupuesto] = (res.count(1), res.count(0), res.count(-1))
    print(f'MCTS con {presupuesto:3} simulaciones: gana {res.count(1)}, empata {res.count(0)}, pierde {res.count(-1)}')

# %% 9 · El marcador, en una gráfica
import matplotlib.pyplot as plt
pres = list(marcador)
gana = [marcador[p][0] / 6 * 100 for p in pres]
plt.figure(figsize=(6, 3.5))
plt.bar([str(p) for p in pres], gana, color='tab:green')
plt.ylim(0, 100)
plt.xlabel('simulaciones de MCTS por jugada')
plt.ylabel('% de partidas ganadas por MCTS')
plt.title('MCTS contra alfa-beta (profundidad 4), 6 partidas por barra')
plt.show()

# %% 10 · Un error frecuente: UCB de un hijo sin visitas
try:
    print(ucb(0, 0, 10))
except ZeroDivisionError as e:
    print('ZeroDivisionError:', e)
print('por eso cada hijo se visita una vez (expansión) antes de usar UCB')

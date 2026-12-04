# Clase ia-5.1.4 · Personajes que parecen inteligentes: caminos y comportamiento
# Todo el código de la clase, en bloques. Los bloques comparten variables.

# %% 1 · Un mapa en cuadrícula
# Mapa inventado: '.' suelo, '#' muro. Una casilla es (fila, columna); (0, 0) arriba a la izquierda.
MAPA = ['..........',
        '.####.....',
        '....#..##.',
        '.##.#...#.',
        '.#..#.#.#.',
        '.#.##.#...',
        '.#....#.#.',
        '.####.#.#.',
        '......#...',
        '..........']
FILAS, COLS = len(MAPA), len(MAPA[0])

def vecinos(casilla):
    f, c = casilla
    for df, dc in [(-1, 0), (1, 0), (0, -1), (0, 1)]:        # arriba, abajo, izquierda, derecha
        ff, cc = f + df, c + dc
        if 0 <= ff < FILAS and 0 <= cc < COLS and MAPA[ff][cc] == '.':
            yield (ff, cc)

def manhattan(a, b):
    return abs(a[0] - b[0]) + abs(a[1] - b[1])

print('vecinos de (0, 0):', list(vecinos((0, 0))))
print('Manhattan de (0, 0) a (9, 9):', manhattan((0, 0), (9, 9)))

# %% 2 · El algoritmo A*
import heapq

def a_estrella(inicio, meta, h=manhattan):
    abiertos = [(h(inicio, meta), 0, inicio)]   # montón de (f, g, casilla)
    g = {inicio: 0}                             # mejor coste conocido desde el inicio
    padre = {inicio: None}
    explorados = []                             # casillas en el orden en que se expanden
    while abiertos:
        f, gc, actual = heapq.heappop(abiertos) # la de menor f = g + h
        if actual in explorados:
            continue                            # ya la habíamos expandido
        explorados.append(actual)
        if actual == meta:
            break
        for v in vecinos(actual):
            if gc + 1 < g.get(v, float('inf')):
                g[v], padre[v] = gc + 1, actual
                heapq.heappush(abiertos, (gc + 1 + h(v, meta), gc + 1, v))
    camino, c = [], meta
    while c is not None:                        # reconstruimos el camino hacia atrás
        camino.append(c)
        c = padre.get(c)
    return camino[::-1], explorados

camino, explorados = a_estrella((0, 0), (9, 9))
print('pasos del camino:', len(camino) - 1, '| casillas exploradas:', len(explorados))
print(camino)

# %% 3 · El papel de la heurística
heuristicas = {'cero (Dijkstra)': lambda a, b: 0,
               'Manhattan': manhattan,
               'Manhattan × 3': lambda a, b: 3 * manhattan(a, b)}
for nombre, h in heuristicas.items():
    cam, exp = a_estrella((9, 9), (4, 0), h)
    print(f'{nombre:16} | pasos: {len(cam) - 1:2} | exploradas: {len(exp):2}')

# %% 4 · Las casillas exploradas, fotograma a fotograma
import numpy as np
import matplotlib.pyplot as plt
muros = np.array([[c == '#' for c in fila] for fila in MAPA])     # forma: (10, 10)
cam, exp = a_estrella((9, 9), (4, 0))
fig, ejes = plt.subplots(1, 4, figsize=(13, 3.4))
for eje, k in zip(ejes, [8, 18, 28, len(exp)]):
    img = np.where(muros, 0.0, 1.0)
    for (f, c) in exp[:k]:
        img[f, c] = 0.6                                           # explorada
    eje.imshow(img, cmap='gray', vmin=0, vmax=1)
    if k == len(exp):
        eje.plot([c for f, c in cam], [f for f, c in cam], 'r-', lw=3)
    eje.plot(9, 9, 'go', ms=10); eje.plot(0, 4, 'b*', ms=14)       # inicio y meta (x = columna, y = fila)
    eje.set_title(f'{k} casillas exploradas'); eje.set_xticks([]); eje.set_yticks([])
plt.show()

# %% 5 · El guardia como máquina de estados
RUTA_PUNTOS = [(0, 5), (0, 9), (4, 9), (2, 6)]                   # esquinas de la ronda
RONDA = []                                                        # la ronda, casilla a casilla
for a, b in zip(RUTA_PUNTOS, RUTA_PUNTOS[1:] + RUTA_PUNTOS[:1]):
    RONDA += a_estrella(a, b)[0][:-1]
VISTA = 3                                                         # ve a 3 casillas (Manhattan)

def paso_hacia(desde, hacia):
    cam = a_estrella(desde, hacia)[0]
    return cam[1] if len(cam) > 1 else desde

# El jugador corre 2 casillas por paso por un camino fijado de antemano.
recorrido = a_estrella((9, 0), (2, 9))[0] + a_estrella((2, 9), (9, 0))[0][1:]
JUGADOR = [recorrido[min(2 * t, len(recorrido) - 1)] for t in range(24)]

def actuar(gu, accion, jugador):                 # las tres acciones, comunes a FSM y árbol
    if accion == 'patrullar':
        gu['k'] = (gu['k'] + 1) % len(RONDA); gu['pos'] = RONDA[gu['k']]
    elif accion == 'perseguir':
        gu['pos'] = paso_hacia(gu['pos'], jugador)
    elif accion == 'volver':
        destino = min(RONDA, key=lambda c: manhattan(c, gu['pos']))
        gu['pos'] = paso_hacia(gu['pos'], destino)
    if gu['pos'] in RONDA and accion != 'patrullar':
        gu['k'] = RONDA.index(gu['pos'])          # retoma la ronda desde aquí
print('casillas de la ronda:', len(RONDA))

# %% 6 · Las transiciones de la máquina de estados
def fsm(estado, gu, jugador):
    ve = manhattan(gu['pos'], jugador) <= VISTA
    en_ronda = gu['pos'] in RONDA
    if estado == 'patrullar' and ve:
        estado = 'perseguir'
    elif estado == 'perseguir' and not ve:
        estado = 'patrullar' if en_ronda else 'volver'
    elif estado == 'volver':
        if ve: estado = 'perseguir'
        elif en_ronda: estado = 'patrullar'
    return estado

gu, estado, traza_fsm = {'pos': RONDA[0], 'k': 0}, 'patrullar', []
for t, jugador in enumerate(JUGADOR):
    estado = fsm(estado, gu, jugador)
    actuar(gu, estado, jugador)
    traza_fsm.append((estado, gu['pos']))
print(' '.join(e[:4] for e, p in traza_fsm))

# %% 7 · El recorrido del guardia, en el mapa
fig, eje = plt.subplots(figsize=(5, 5))
eje.imshow(np.where(muros, 0.0, 1.0), cmap='gray', vmin=0, vmax=1)
eje.plot([c for f, c in RONDA + RONDA[:1]], [f for f, c in RONDA + RONDA[:1]], 'g:', lw=2, label='ronda')
eje.plot([c for f, c in JUGADOR], [f for f, c in JUGADOR], 'b.-', label='jugador')
colores = {'patrullar': 'green', 'perseguir': 'red', 'volver': 'orange'}
for estado in ['patrullar', 'volver', 'perseguir']:          # lo último se pinta encima
    for e, (f, c) in traza_fsm:
        if e == estado:
            eje.plot(c, f, 's', color=colores[e], ms=7)
eje.set_title('guardia: verde patrulla, rojo persigue, naranja vuelve', fontsize=9)
eje.legend(loc='lower right', fontsize=8); eje.set_xticks([]); eje.set_yticks([])
plt.show()

# %% 8 · El mismo guardia como árbol de comportamiento
EXITO, FRACASO = 'éxito', 'fracaso'
class Condicion:
    def __init__(self, f): self.f = f
    def tick(self, gu, j): return EXITO if self.f(gu, j) else FRACASO
class Accion:
    def __init__(self, nombre): self.nombre = nombre
    def tick(self, gu, j):
        actuar(gu, self.nombre, j); gu['ultima'] = self.nombre; return EXITO
class Secuencia:                     # éxito si todos sus hijos tienen éxito, en orden
    def __init__(self, *hijos): self.hijos = hijos
    def tick(self, gu, j):
        return EXITO if all(h.tick(gu, j) == EXITO for h in self.hijos) else FRACASO
class Selector:                      # prueba hijos en orden hasta que uno tiene éxito
    def __init__(self, *hijos): self.hijos = hijos
    def tick(self, gu, j):
        return EXITO if any(h.tick(gu, j) == EXITO for h in self.hijos) else FRACASO

ve = Condicion(lambda gu, j: manhattan(gu['pos'], j) <= VISTA)
fuera = Condicion(lambda gu, j: gu['pos'] not in RONDA)
arbol = Selector(Secuencia(ve, Accion('perseguir')),
                 Secuencia(fuera, Accion('volver')),
                 Accion('patrullar'))
gu, traza_bt = {'pos': RONDA[0], 'k': 0}, []
for j in JUGADOR:
    arbol.tick(gu, j)
    traza_bt.append((gu['ultima'], gu['pos']))
print('¿misma conducta que la máquina de estados?', traza_bt == traza_fsm)

# %% 9 · Añadir una conducta nueva: huir
def huir(gu, j):                     # se aleja: vecino con mayor distancia al jugador
    gu['pos'] = max(vecinos(gu['pos']), key=lambda v: manhattan(v, j)); gu['ultima'] = 'huir'
    return EXITO
class AccionLibre(Accion):
    def __init__(self, f): self.f = f
    def tick(self, gu, j): return self.f(gu, j)

herido = Condicion(lambda gu, j: gu['vida'] < 30)
arbol2 = Selector(Secuencia(herido, ve, AccionLibre(huir)), arbol)   # una rama más, delante
gu = {'pos': RONDA[0], 'k': 0, 'vida': 100}
acciones = []
for t, j in enumerate(JUGADOR):
    if t == 9: gu['vida'] = 20                                       # recibe un golpe
    arbol2.tick(gu, j); acciones.append(gu['ultima'][:4])
print(' '.join(acciones))

# %% 10 · Un error frecuente: comparar casillas que no se pueden ordenar
abiertos = []
try:
    heapq.heappush(abiertos, (5, {'fila': 0, 'col': 0}))
    heapq.heappush(abiertos, (5, {'fila': 1, 'col': 0}))           # mismo f: compara los dict
except TypeError as e:
    print('TypeError:', e)
abiertos = []
heapq.heappush(abiertos, (5, 0, (0, 0)))
heapq.heappush(abiertos, (5, 1, (1, 0)))
print('con tuplas (f, g, casilla) no hay problema:', heapq.heappop(abiertos))

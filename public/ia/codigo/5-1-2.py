# Clase ia-5.1.2 · Poda alfa-beta y funciones de evaluación
# Todo el código de la clase, en bloques. Los bloques comparten variables.

# %% 1 · El árbol de la clase anterior, con poda
# Árbol inventado de ia-5.1.1: MAX elige entre A, B y C; MIN responde con dos hojas.
arbol = {'A': [3, 12], 'B': [2, 8], 'C': [1, 20]}

def alfabeta_arbol(arbol):
    alfa = float('-inf')                 # lo mejor que MAX ya tiene asegurado
    miradas = []
    for jugada, hojas in arbol.items():
        valor = float('inf')             # nodo MIN: empieza en +infinito
        for h in hojas:
            miradas.append(h)
            valor = min(valor, h)
            if valor <= alfa:            # MIN ya me deja en algo no mejor que alfa
                break                    # poda: el resto de hojas no importa
        print(jugada, 'vale como mucho', valor)
        alfa = max(alfa, valor)
    return alfa, miradas

v, miradas = alfabeta_arbol(arbol)
print('valor:', v, '| hojas miradas:', miradas, 'de 6')

# %% 2 · Alfa-beta en el tres en raya completo
# Reglas del tres en raya copiadas (en versión compacta) de la clase ia-5.1.1.
LINEAS = [(0, 1, 2), (3, 4, 5), (6, 7, 8), (0, 3, 6), (1, 4, 7), (2, 5, 8), (0, 4, 8), (2, 4, 6)]
def resultado3(t):
    for a, b, c in LINEAS:
        if t[a] != ' ' and t[a] == t[b] == t[c]:
            return 1 if t[a] == 'X' else -1
    return 0 if ' ' not in t else None

def alfabeta3(t, alfa, beta, juega_x, cuenta, podar=True):
    cuenta[0] += 1
    r = resultado3(t)
    if r is not None:
        return r
    mejor = -2 if juega_x else 2
    for i in range(9):
        if t[i] == ' ':
            t[i] = 'X' if juega_x else 'O'
            v = alfabeta3(t, alfa, beta, not juega_x, cuenta, podar)
            t[i] = ' '
            if juega_x:
                mejor, alfa = max(mejor, v), max(alfa, v)
            else:
                mejor, beta = min(mejor, v), min(beta, v)
            if podar and alfa >= beta:
                break                    # poda
    return mejor

for podar in (False, True):
    cuenta = [0]
    v = alfabeta3([' '] * 9, -2, 2, True, cuenta, podar)
    print('con poda' if podar else 'sin poda', '| valor:', v, '| nodos visitados:', cuenta[0])

# %% 3 · El tablero de Conecta 4
FILAS, COLS = 6, 7
# Casilla de la fila f (0 = abajo) y columna c: índice f*7 + c. Fichas: 1 (X), -1 (O), 0 vacío.
def nuevo():
    return [0] * (FILAS * COLS)

def jugadas(t, orden=range(COLS)):
    return [c for c in orden if t[(FILAS - 1) * COLS + c] == 0]   # columnas no llenas

def soltar(t, c, ficha):
    for f in range(FILAS):
        if t[f * COLS + c] == 0:
            t[f * COLS + c] = ficha
            return f * COLS + c          # devolvemos la casilla para poder deshacer

def mostrar(t):
    simbolo = {0: '.', 1: 'X', -1: 'O'}
    for f in range(FILAS - 1, -1, -1):
        print(' '.join(simbolo[t[f * COLS + c]] for c in range(COLS)))
    print('0 1 2 3 4 5 6')

t = nuevo()
for c, ficha in [(3, 1), (3, -1), (4, 1), (2, -1), (5, 1)]:
    soltar(t, c, ficha)
mostrar(t)
print('jugadas posibles:', jugadas(t))

# %% 4 · Ventanas de cuatro y ganador
VENTANAS = []                            # todos los grupos de 4 casillas en línea
for f in range(FILAS):
    for c in range(COLS):
        for df, dc in [(0, 1), (1, 0), (1, 1), (1, -1)]:          # → ↑ ↗ ↖
            celdas = [(f + k * df, c + k * dc) for k in range(4)]
            if all(0 <= ff < FILAS and 0 <= cc < COLS for ff, cc in celdas):
                VENTANAS.append([ff * COLS + cc for ff, cc in celdas])

def ganador(t):
    for v in VENTANAS:
        s = t[v[0]] + t[v[1]] + t[v[2]] + t[v[3]]
        if s == 4 or s == -4:
            return s // 4                # 1 si gana X, -1 si gana O
    return 0

print('ventanas de 4:', len(VENTANAS), '| ganador ahora:', ganador(t))
soltar(t, 6, 1)                          # X completa la fila de abajo: 3, 4, 5, 6
print('ganador tras X en la columna 6:', ganador(t))

# %% 5 · Una función de evaluación
PUNTOS = [0, 1, 5, 50]                   # puntos por ventana con 0, 1, 2 o 3 fichas propias

def evaluar(t):
    """Puntuación de una posición sin terminar: positiva si es buena para X."""
    total = 0
    for v in VENTANAS:
        x = (t[v[0]] == 1) + (t[v[1]] == 1) + (t[v[2]] == 1) + (t[v[3]] == 1)
        o = (t[v[0]] == -1) + (t[v[1]] == -1) + (t[v[2]] == -1) + (t[v[3]] == -1)
        if x and not o:
            total += PUNTOS[x]           # ventana que solo puede usar X
        elif o and not x:
            total -= PUNTOS[o]           # ventana que solo puede usar O
    return total

def evaluar_nula(t):
    return 0                             # no sabe nada: solo ve victorias y derrotas

t = nuevo()
for c, ficha in [(3, 1), (3, -1), (4, 1), (2, -1), (5, 1)]:
    soltar(t, c, ficha)
print('evaluación de la posición del bloque 3:', evaluar(t))
print('tablero vacío:', evaluar(nuevo()))

# %% 6 · Alfa-beta con límite de profundidad
INF = float('inf')
GANA = 10**6
CENTRO = [3, 2, 4, 1, 5, 0, 6]           # orden de jugadas: del centro hacia fuera

def buscar(t, prof, alfa, beta, ficha, cuenta, evaluar, podar=True, orden=range(COLS)):
    cuenta[0] += 1
    g = ganador(t)
    if g:
        return g * (GANA + prof)         # ganar pronto vale más que ganar tarde
    js = jugadas(t, orden)
    if not js:
        return 0                         # tablero lleno: empate
    if prof == 0:
        return evaluar(t)                # no seguimos: estimamos
    mejor = -INF if ficha == 1 else INF
    for c in js:
        i = soltar(t, c, ficha)
        v = buscar(t, prof - 1, alfa, beta, -ficha, cuenta, evaluar, podar, orden)
        t[i] = 0                         # deshacer
        if ficha == 1:
            mejor, alfa = max(mejor, v), max(alfa, v)
        else:
            mejor, beta = min(mejor, v), min(beta, v)
        if podar and alfa >= beta:
            break
    return mejor

cuenta = [0]
print('valor a profundidad 4:', buscar(nuevo(), 4, -INF, INF, 1, cuenta, evaluar), '| nodos:', cuenta[0])

# %% 7 · Contar posiciones con y sin poda
tabla = []
for prof in range(1, 7):
    fila = [prof]
    for podar, orden in [(False, range(COLS)), (True, range(COLS)), (True, CENTRO)]:
        cuenta = [0]
        v = buscar(nuevo(), prof, -INF, INF, 1, cuenta, evaluar, podar, orden)
        fila += [v, cuenta[0]]
    tabla.append(fila)
print('prof | minimax (valor, nodos) | alfa-beta | alfa-beta + centro primero')
for f in tabla:
    print(f'{f[0]:4} | {f[1]:5} {f[2]:7} | {f[3]:5} {f[4]:6} | {f[5]:5} {f[6]:6}')

# %% 8 · El ahorro, en una gráfica
import numpy as np
import matplotlib.pyplot as plt
T = np.array(tabla)                      # forma: (6, 7)
profs = T[:, 0]
plt.figure(figsize=(7, 4))
plt.semilogy(profs, T[:, 2], 'o-', label='minimax')
plt.semilogy(profs, T[:, 4], 's-', label='alfa-beta')
plt.semilogy(profs, T[:, 6], '^-', label='alfa-beta, centro primero')
plt.semilogy(profs, 7.0 ** profs, 'k:', label='$7^d$')
plt.xlabel('profundidad $d$ (jugadas por delante)')
plt.ylabel('posiciones visitadas (escala log)')
plt.legend()
plt.show()

# %% 9 · Jugadores y partidas
def jugador(prof, evaluar):
    def elegir(t, ficha):
        mejor_c, mejor_v = None, -INF
        for c in jugadas(t, CENTRO):
            i = soltar(t, c, ficha)
            v = ficha * buscar(t, prof - 1, -INF, INF, -ficha, [0], evaluar, True, CENTRO)
            t[i] = 0
            if v > mejor_v:              # valor visto desde quien juega
                mejor_c, mejor_v = c, v
        return mejor_c
    return elegir

def partida(j1, j2, rng, aperturas=2):
    t, ficha = nuevo(), 1
    for k in range(FILAS * COLS):
        if k < aperturas:
            c = int(rng.choice(jugadas(t)))      # primeras jugadas al azar, para variar
        else:
            c = (j1 if ficha == 1 else j2)(t, ficha)
        soltar(t, c, ficha)
        if ganador(t):
            return ganador(t)
        ficha = -ficha
    return 0                                     # tablero lleno: empate

rng = np.random.default_rng(1)
print('ganador de una partida de prueba:', partida(jugador(4, evaluar), jugador(4, evaluar_nula), rng))

# %% 10 · ¿Mejora la función de evaluación?
def torneo(ja, jb, n, rng):
    gana_a = empates = 0
    for k in range(n):
        if k % 2 == 0:
            r = partida(ja, jb, rng)             # A juega con X
        else:
            r = -partida(jb, ja, rng)            # A juega con O
        gana_a += (r == 1)
        empates += (r == 0)
    return gana_a, empates, n - gana_a - empates

rng = np.random.default_rng(2)
print('evaluar contra evaluar_nula, ambos a prof. 4 (A, empates, B):',
      torneo(jugador(4, evaluar), jugador(4, evaluar_nula), 10, rng))

# %% 11 · Un jugador que ve seis jugadas por delante
rng = np.random.default_rng(3)
print('prof. 6 contra prof. 2 (A, empates, B):',
      torneo(jugador(6, evaluar), jugador(2, evaluar), 6, rng))
cuenta = [0]
buscar(nuevo(), 6, -INF, INF, 1, cuenta, evaluar, True, CENTRO)
print('posiciones para decidir la primera jugada a prof. 6:', cuenta[0])

# %% 12 · Un error frecuente: soltar en una columna llena
t = nuevo()
for k in range(FILAS):
    soltar(t, 0, 1 if k % 2 == 0 else -1)        # llenamos la columna 0
i = soltar(t, 0, 1)                              # una séptima ficha no cabe
print('soltar devolvió:', i)
try:
    t[i] = 0                                     # intentamos «deshacer»
except TypeError as e:
    print('TypeError:', e)
print('columnas válidas:', jugadas(t))

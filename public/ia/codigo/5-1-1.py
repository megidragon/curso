# Clase ia-5.1.1 · Los juegos como árboles: el algoritmo minimax
# Todo el código de la clase, en bloques. Los bloques comparten variables.

# %% 1 · El tablero y las jugadas
# El tablero es una lista de 9 casillas, numeradas así:
#   0 | 1 | 2
#   3 | 4 | 5
#   6 | 7 | 8
VACIO = ' '

def mostrar(t):
    filas = [' | '.join(t[i:i + 3]) for i in (0, 3, 6)]
    print('\n---------\n'.join(filas))

def jugadas(t):
    return [i for i in range(9) if t[i] == VACIO]   # casillas libres

t = ['X', 'O', 'X',
     ' ', 'O', ' ',
     ' ', ' ', ' ']
mostrar(t)
print('Jugadas posibles:', jugadas(t))

# %% 2 · ¿Ha terminado la partida?
LINEAS = [(0, 1, 2), (3, 4, 5), (6, 7, 8),      # filas
          (0, 3, 6), (1, 4, 7), (2, 5, 8),      # columnas
          (0, 4, 8), (2, 4, 6)]                 # diagonales

def ganador(t):
    for a, b, c in LINEAS:
        if t[a] != VACIO and t[a] == t[b] == t[c]:
            return t[a]                         # 'X' u 'O'
    return None

def resultado(t):
    """+1 si gana X, -1 si gana O, 0 si empate y None si la partida sigue."""
    g = ganador(t)
    if g == 'X':
        return 1
    if g == 'O':
        return -1
    if not jugadas(t):
        return 0
    return None

print(resultado(list('XXXOO    ')), resultado(list('XOXXOOOXX')), resultado(t))

# %% 3 · Recorrer el árbol entero
def turno(t):
    return 'X' if t.count('X') == t.count('O') else 'O'   # siempre empieza X

def contar(t, cuenta):
    cuenta['nodos'] += 1
    r = resultado(t)
    if r is not None:                           # hoja: la partida ha terminado
        cuenta[r] += 1
        return
    for i in jugadas(t):
        t[i] = turno(t)                         # jugar...
        contar(t, cuenta)
        t[i] = VACIO                            # ...y deshacer la jugada

cuenta = {'nodos': 0, 1: 0, 0: 0, -1: 0}
contar([VACIO] * 9, cuenta)
print('nodos del árbol:', cuenta['nodos'])
print('partidas completas:', cuenta[1] + cuenta[0] + cuenta[-1])
print('gana X:', cuenta[1], '| empate:', cuenta[0], '| gana O:', cuenta[-1])

# %% 4 · Minimax recursivo
def minimax(t):
    r = resultado(t)
    if r is not None:
        return r                                # hoja: su valor es el resultado
    valores = []
    for i in jugadas(t):
        t[i] = turno(t)
        valores.append(minimax(t))              # valor de cada hijo
        t[i] = VACIO
    if turno(t) == 'X':
        return max(valores)                     # X quiere el valor más alto
    return min(valores)                         # O quiere el más bajo

print('valor de la posición inicial:', minimax([VACIO] * 9))

# %% 5 · Recordar las posiciones ya resueltas
memoria = {}                                    # clave: el tablero como texto

def minimax_m(t):
    clave = ''.join(t)
    if clave in memoria:
        return memoria[clave]                   # ya la habíamos resuelto
    r = resultado(t)
    if r is None:
        valores = []
        for i in jugadas(t):
            t[i] = turno(t)
            valores.append(minimax_m(t))
            t[i] = VACIO
        r = max(valores) if turno(t) == 'X' else min(valores)
    memoria[clave] = r
    return r

print('valor:', minimax_m([VACIO] * 9), '| posiciones distintas:', len(memoria))

# %% 6 · Elegir la mejor jugada
def mejor_jugada(t):
    yo = turno(t)
    puntos = {}
    for i in jugadas(t):
        t[i] = yo
        puntos[i] = minimax_m(t)                # valor de la posición resultante
        t[i] = VACIO
    elegir = max if yo == 'X' else min
    return elegir(puntos, key=puntos.get), puntos

t = ['X', 'O', ' ',
     ' ', 'O', ' ',
     ' ', ' ', 'X']
mostrar(t)
print('Le toca a', turno(t))
print(mejor_jugada(t))

# %% 7 · Una partida con jugadas fijadas
def partida(jugador_x, jugador_o, ver=False):
    t = [VACIO] * 9
    historia = [t.copy()]
    while resultado(t) is None:
        jugador = jugador_x if turno(t) == 'X' else jugador_o
        t[jugador(t)] = turno(t)
        historia.append(t.copy())
    if ver:
        mostrar(t)
    return resultado(t), historia

mis_jugadas = [4, 0, 5, 7, 6]                   # «tú» juegas con X en este orden
def humano(t):
    return next(c for c in mis_jugadas if t[c] == VACIO)
def programa(t):
    return mejor_jugada(t)[0]

r, historia = partida(humano, programa, ver=True)
print('resultado:', r)

# %% 8 · Minimax contra un jugador al azar
import numpy as np
rng = np.random.default_rng(0)
def azar(t):
    return int(rng.choice(jugadas(t)))

tabla = {}
for nombre, jx, jo in [('minimax con X', programa, azar), ('minimax con O', azar, programa)]:
    res = [partida(jx, jo)[0] for _ in range(200)]
    tabla[nombre] = {'gana X': res.count(1), 'empate': res.count(0), 'gana O': res.count(-1)}
for nombre, fila in tabla.items():
    print(nombre, fila)

# %% 9 · La partida perfecta, fotograma a fotograma
import matplotlib.pyplot as plt
r, historia = partida(programa, programa)
print('minimax contra minimax:', r, '| jugadas:', len(historia) - 1)
fig, ejes = plt.subplots(1, len(historia), figsize=(13, 1.9))
for k, (eje, tab) in enumerate(zip(ejes, historia)):
    for i, s in enumerate(tab):
        eje.text(i % 3, 2 - i // 3, s, ha='center', va='center', fontsize=13,
                 color='tab:blue' if s == 'X' else 'tab:red')
    for x in (0.5, 1.5):
        eje.axvline(x, color='gray'); eje.axhline(x, color='gray')
    eje.set_xlim(-0.5, 2.5); eje.set_ylim(-0.5, 2.5)
    eje.set_xticks([]); eje.set_yticks([]); eje.set_title(f'jugada {k}', fontsize=9)
plt.show()

# %% 10 · Un error frecuente: el tablero como texto
tablero_texto = 'XO  O   X'                     # parece un tablero, pero es un str
try:
    tablero_texto[2] = 'X'
except TypeError as e:
    print('TypeError:', e)
print(list(tablero_texto))                      # el arreglo: convertirlo en lista

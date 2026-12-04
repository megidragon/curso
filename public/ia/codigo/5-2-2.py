# Clase ia-5.2.2 · Valor, política y ecuación de Bellman

# %% 1 · Un mundo de cuadrícula inventado
import numpy as np

N = 4                                       # cuadrícula de 4 x 4
META, POZO = (0, 3), (1, 3)                 # (fila, columna); fila 0 = arriba
ACCIONES = {0: (-1, 0), 1: (0, 1), 2: (1, 0), 3: (0, -1)}   # arriba, derecha, abajo, izquierda
FLECHA = {0: '↑', 1: '→', 2: '↓', 3: '←'}

def paso(f, c, a):
    """Reglas del mundo: devuelve (fila nueva, columna nueva, recompensa)."""
    df, dc = ACCIONES[a]
    nf, nc = f + df, c + dc
    if not (0 <= nf < N and 0 <= nc < N):   # chocar con el borde: no se mueve
        nf, nc = f, c
    if (nf, nc) == META:
        return nf, nc, 1.0
    if (nf, nc) == POZO:
        return nf, nc, -1.0
    return nf, nc, 0.0

def es_final(f, c):
    return (f, c) in (META, POZO)

print(paso(0, 2, 1))                        # desde (0, 2) a la derecha: la meta
print(paso(2, 3, 0))                        # desde (2, 3) hacia arriba: el pozo
print(paso(3, 0, 3))                        # desde (3, 0) a la izquierda: el borde

# %% 2 · Tres rondas de Bellman, como a mano
def ronda(V, gamma):
    """Una pasada de la ecuación de Bellman óptima por todas las casillas."""
    nuevo = np.zeros_like(V)                # forma: (4, 4)
    for f in range(N):
        for c in range(N):
            if es_final(f, c):
                continue                    # las casillas finales valen 0
            opciones = []
            for a in ACCIONES:
                nf, nc, r = paso(f, c, a)
                opciones.append(r + gamma * V[nf, nc])
            nuevo[f, c] = max(opciones)
    return nuevo

gamma = 0.9
V = np.zeros((N, N))                        # ronda 0: todo vale 0
for k in range(1, 4):
    V = ronda(V, gamma)
    print('ronda', k)
    print(np.round(V, 3))

# %% 3 · Repetir hasta que nada cambie
V = np.zeros((N, N))
for k in range(1, 100):
    nuevo = ronda(V, gamma)
    cambio = np.abs(nuevo - V).max()        # el mayor cambio de esta ronda
    V = nuevo
    if cambio < 1e-8:
        break
print('rondas:', k, ' último cambio:', cambio)
print(np.round(V, 3))

# %% 4 · Valores de acción y la mejor política
def valores_q(V, f, c, gamma):
    """Q(s, a) para las cuatro acciones desde la casilla (f, c)."""
    q = []
    for a in ACCIONES:
        nf, nc, r = paso(f, c, a)
        q.append(r + gamma * V[nf, nc])
    return np.array(q)                      # forma: (4,)

print('Q en (1, 2):', np.round(valores_q(V, 1, 2, gamma), 3), '(arriba, derecha, abajo, izquierda)')
politica = np.full((N, N), ' ')
for f in range(N):
    for c in range(N):
        if (f, c) == META:
            politica[f, c] = 'M'
        elif (f, c) == POZO:
            politica[f, c] = 'P'
        else:
            politica[f, c] = FLECHA[int(np.argmax(valores_q(V, f, c, gamma)))]
for fila in politica:
    print(' '.join(fila))

# %% 5 · El mapa de valores con sus flechas
import matplotlib.pyplot as plt

def dibujar(V, politica, titulo):
    plt.figure(figsize=(4.2, 4.2))
    plt.imshow(V, cmap='RdYlGn', vmin=-1, vmax=1)
    for f in range(N):
        for c in range(N):
            plt.text(c, f - 0.2, politica[f, c], ha='center', va='center', fontsize=18)
            plt.text(c, f + 0.25, f'{V[f, c]:.2f}', ha='center', va='center', fontsize=10)
    plt.xticks(range(N)); plt.yticks(range(N))
    plt.title(titulo)
    plt.show()

print('valor de la salida (3, 0):', round(V[3, 0], 3))
dibujar(V, politica, 'valores óptimos y mejor política')

# %% 6 · El valor de una política al azar
def evaluar_azar(gamma, rondas=500):
    """Ecuación de Bellman para la política que elige cada acción con prob. 1/4."""
    V = np.zeros((N, N))
    for _ in range(rondas):
        nuevo = np.zeros_like(V)
        for f in range(N):
            for c in range(N):
                if es_final(f, c):
                    continue
                total = 0.0
                for a in ACCIONES:
                    nf, nc, r = paso(f, c, a)
                    total += 0.25 * (r + gamma * V[nf, nc])
                nuevo[f, c] = total
        V = nuevo
    return V

V_azar = evaluar_azar(gamma)
print(np.round(V_azar, 3))
print('salida (3, 0): al azar', round(V_azar[3, 0], 3), ' con la mejor política', round(V[3, 0], 3))

# %% 7 · Un mundo resbaladizo
def q_resbala(V, f, c, gamma, acierto):
    """Q(s, a) cuando la acción sale con prob. acierto y si no resbala a un lado."""
    q = []
    for a in ACCIONES:
        lados = [(a + 1) % 4, (a + 3) % 4]           # las dos perpendiculares
        valor = 0.0
        for b, p in [(a, acierto), (lados[0], (1 - acierto) / 2), (lados[1], (1 - acierto) / 2)]:
            nf, nc, r = paso(f, c, b)
            valor += p * (r + gamma * V[nf, nc])     # media ponderada por la probabilidad
        q.append(valor)
    return np.array(q)                               # forma: (4,)

V_r = np.zeros((N, N))
for _ in range(500):                                 # iteración de valores
    nuevo = np.zeros_like(V_r)
    for f in range(N):
        for c in range(N):
            if not es_final(f, c):
                nuevo[f, c] = q_resbala(V_r, f, c, gamma, 0.8).max()
    V_r = nuevo
print(np.round(V_r, 3))
print('casilla (2, 3), bajo el pozo: firme', round(V[2, 3], 3), ' resbaladizo', round(V_r[2, 3], 3))

# %% 8 · La mejor política con resbalones
for f in range(N):
    fila = ''
    for c in range(N):
        if es_final(f, c):
            fila += ('M' if (f, c) == META else 'P') + ' '
        else:
            fila += FLECHA[int(np.argmax(q_resbala(V_r, f, c, gamma, 0.8)))] + ' '
    print(fila)
print('Q en (2, 3):', np.round(q_resbala(V_r, 2, 3, gamma, 0.8), 3))

# %% 9 · Un fallo silencioso: los índices negativos
V_prueba = np.arange(16).reshape(4, 4)      # forma: (4, 4), casillas numeradas 0..15
print('V_prueba[-1, 0] =', V_prueba[-1, 0], '(¡es la fila 3, no un error!)')
try:
    print(V_prueba[4, 0])
except IndexError as e:
    print('IndexError ->', e)

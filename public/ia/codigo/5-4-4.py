# Clase ia-5.4.4 · Juegos, evolución e IA generativa

# %% 1 · Mazmorras con un autómata celular
import numpy as np
import matplotlib.pyplot as plt

def vecinos_muro(m):                    # cuántos muros hay en el bloque 3x3 de cada casilla (ella incluida)
    p = np.pad(m, 1, constant_values=1)                 # fuera del mapa cuenta como muro
    return sum(p[1 + df:1 + df + m.shape[0], 1 + dc:1 + dc + m.shape[1]]
               for df in (-1, 0, 1) for dc in (-1, 0, 1))

def mazmorra(semilla, filas=20, cols=40, relleno=0.45, pasos=4):
    rng = np.random.default_rng(semilla)
    m = (rng.random((filas, cols)) < relleno).astype(int)   # 1 = muro, 0 = suelo; forma: (20, 40)
    etapas = [m.copy()]
    for _ in range(pasos):
        m = (vecinos_muro(m) >= 5).astype(int)              # regla de la mayoría
        etapas.append(m.copy())
    return m, etapas

m, etapas = mazmorra(3)
fig, ejes = plt.subplots(1, 3, figsize=(12, 2.6))
for e, k in zip(ejes, (0, 1, 4)):
    e.imshow(etapas[k], cmap='gray_r'); e.set_title(f'paso {k}: {etapas[k].mean():.0%} muros'); e.axis('off')
plt.show()
print('fracción de muros por paso:', [round(float(x.mean()), 3) for x in etapas])

# %% 2 · ¿Se puede ir de la entrada a la salida? A* (versión compacta de ia-5.1.4)
import heapq

def a_estrella(m, inicio, meta):        # devuelve la lista de casillas del camino, o None
    h = lambda c: abs(c[0] - meta[0]) + abs(c[1] - meta[1])   # distancia Manhattan: nunca sobrestima
    abierta, g, padre = [(h(inicio), 0, inicio)], {inicio: 0}, {inicio: None}
    while abierta:
        f, gc, c = heapq.heappop(abierta)
        if c == meta:
            camino = []
            while c: camino.append(c); c = padre[c]
            return camino[::-1]
        if gc > g[c]: continue                               # entrada vieja de la cola
        for df, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            v = (c[0] + df, c[1] + dc)
            if 0 <= v[0] < m.shape[0] and 0 <= v[1] < m.shape[1] and m[v] == 0 and gc + 1 < g.get(v, 1e9):
                g[v], padre[v] = gc + 1, c
                heapq.heappush(abierta, (gc + 1 + h(v), gc + 1, v))
    return None

def puertas(m):                         # entrada a la izquierda y salida a la derecha, a media altura
    f = m.shape[0] // 2
    m[f, :2] = 0; m[f, -2:] = 0
    return (f, 0), (f, m.shape[1] - 1)

ent, sal = puertas(m)
camino = a_estrella(m, ent, sal)
print('¿tiene solución?', camino is not None, '· pasos del camino:', None if camino is None else len(camino) - 1)

# %% 3 · Generar y comprobar: 200 mazmorras
longitudes = []
for semilla in range(200):
    mm, _ = mazmorra(semilla)
    e, s = puertas(mm)
    c = a_estrella(mm, e, s)
    longitudes.append(None if c is None else len(c) - 1)
validas = [x for x in longitudes if x is not None]
print(f'con solución: {len(validas)} de 200 · pasos: mínimo {min(validas)}, medio {np.mean(validas):.1f}, máximo {max(validas)}')
plt.hist(validas, bins=15); plt.xlabel('pasos del camino más corto'); plt.ylabel('mazmorras')
plt.title('Mazmorras con solución (generar y comprobar)'); plt.show()

# %% 4 · Evolucionar un nivel hasta una dificultad buscada
TAM = 12

def aptitud(genoma, objetivo):          # cuanto más cerca de la longitud buscada, mejor
    nivel = genoma.reshape(TAM, TAM).copy()
    nivel[0, 0] = nivel[-1, -1] = 0     # entrada arriba a la izquierda, salida abajo a la derecha
    c = a_estrella(nivel, (0, 0), (TAM - 1, TAM - 1))
    return -100 if c is None else -abs(len(c) - 1 - objetivo)

def evolucionar(objetivo, semilla, n=60, generaciones=60, p_mut=0.02):
    rng = np.random.default_rng(semilla)
    pob = (rng.random((n, TAM * TAM)) < 0.3).astype(int)               # forma: (60, 144)
    mejores = []
    for gen in range(generaciones):
        apt = np.array([aptitud(x, objetivo) for x in pob])
        mejores.append(int(apt.max()))
        if apt.max() == 0: break                                       # longitud exacta conseguida
        hijos = [pob[apt.argmax()].copy()]                             # elitismo: el mejor pasa tal cual
        while len(hijos) < n:
            a, b = [pob[max(rng.choice(n, 3), key=lambda i: apt[i])] for _ in range(2)]   # torneos de 3
            corte = rng.integers(1, TAM * TAM)                         # cruce de un punto
            hijo = np.concatenate([a[:corte], b[corte:]])
            hijo[rng.random(TAM * TAM) < p_mut] ^= 1                   # mutación: cambiar casillas
            hijos.append(hijo)
        pob = np.array(hijos)
    return pob[apt.argmax()], mejores

mejor, curva = evolucionar(objetivo=40, semilla=0)
print('aptitud del mejor por generación:', curva[:8], '...', curva[-3:])
print('generaciones:', len(curva), '· aptitud final:', curva[-1])

# %% 5 · Tres dificultades distintas
fig, ejes = plt.subplots(1, 3, figsize=(11, 3.8))
for e, objetivo in zip(ejes, (30, 45, 60)):
    g, curva = evolucionar(objetivo, semilla=1)
    nivel = g.reshape(TAM, TAM).copy(); nivel[0, 0] = nivel[-1, -1] = 0
    c = a_estrella(nivel, (0, 0), (TAM - 1, TAM - 1))
    pasos = None if c is None else len(c) - 1
    print(f'objetivo {objetivo}: camino de {pasos} pasos en {len(curva)} generaciones · muros {nivel.mean():.0%}')
    e.imshow(nivel, cmap='gray_r')
    if c: e.plot([x[1] for x in c], [x[0] for x in c], color='tab:red', lw=2)
    e.set_title(f'objetivo {objetivo} → {pasos} pasos'); e.axis('off')
plt.show()

# %% 6 · Neuroevolución: evolucionar los pesos de un agente de CartPole
import gymnasium as gym
env = gym.make('CartPole-v1')

def episodio(w, semilla=0):             # política lineal: empujar a la derecha si w·obs > 0
    obs, _ = env.reset(seed=semilla)
    total, fin = 0.0, False
    while not fin:
        obs, r, term, trunc, _ = env.step(int(obs @ w > 0))
        total += r; fin = term or trunc
    return total

rng = np.random.default_rng(5)
pob = rng.normal(0, 1, (20, 4))                                          # 20 agentes de 4 pesos; forma: (20, 4)
for gen in range(8):
    apt = np.array([np.mean([episodio(w, s) for s in range(3)]) for w in pob])
    print(f'generación {gen}: mejor {apt.max():5.1f} · media {apt.mean():5.1f}')
    padres = pob[np.argsort(apt)[-5:]]                                   # los 5 mejores
    pob = np.vstack([padres, padres[rng.integers(0, 5, 15)] + rng.normal(0, 0.3, (15, 4))])

# %% 7 · La cola de prioridad no sabe comparar diccionarios [error]
abierta = []
heapq.heappush(abierta, (4, {'casilla': (0, 1)}))
heapq.heappush(abierta, (4, {'casilla': (1, 0)}))   # mismo f: Python compara el segundo elemento

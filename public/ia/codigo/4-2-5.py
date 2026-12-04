# Clase ia-4.2.5 · Neuroevolución moderna: gran escala, novedad y diversidad

# %% 1 · Estimar la dirección de mejora con perturbaciones al azar
import numpy as np
import matplotlib.pyplot as plt

def F(theta):                                   # aptitud: máxima (0) en el origen
    return -(theta[..., 0] ** 2 + 10 * theta[..., 1] ** 2)

def gradiente_es(F, theta, n, sigma, rng):
    """Estimación de Salimans et al. (2017) con muestreo simétrico (+eps y -eps)."""
    eps = rng.normal(size=(n, theta.size))
    dif = F(theta + sigma * eps) - F(theta - sigma * eps)
    return (dif[:, None] * eps).sum(axis=0) / (2 * n * sigma)

theta = np.array([2.0, 1.0])
verdad = np.array([-2 * theta[0], -20 * theta[1]])
print('gradiente exacto:', verdad)
rng = np.random.default_rng(0)
for n in (5, 50, 500):
    g = gradiente_es(F, theta, n, 0.1, rng)
    coseno = g @ verdad / np.linalg.norm(g) / np.linalg.norm(verdad)
    print(f'n = {n:3d}: estimación {np.round(g, 2)}, coseno con el exacto {coseno:.3f}')

# %% 2 · Una estrategia evolutiva completa
def es(F, theta, iteraciones, n=10, sigma=0.1, alfa=0.04, semilla=0):
    rng = np.random.default_rng(semilla)
    camino = [theta.copy()]
    for t in range(iteraciones):
        theta = theta + alfa * gradiente_es(F, theta, n, sigma, rng)
        camino.append(theta.copy())
    return np.array(camino)

camino = es(F, np.array([2.0, 1.0]), 60)
print('aptitud en las iteraciones 0, 10, 30 y 60:', [round(float(F(camino[t])), 4) for t in (0, 10, 30, 60)])
a, b = np.meshgrid(np.linspace(-2.5, 2.5, 200), np.linspace(-1.5, 1.5, 200))
plt.figure(figsize=(6, 3.4))
plt.contour(a, b, F(np.dstack([a, b])), levels=15, cmap='viridis')
plt.plot(camino[:, 0], camino[:, 1], 'o-', ms=3, color='tab:red')
plt.xlabel(r'$\theta_1$'); plt.ylabel(r'$\theta_2$'); plt.show()

# %% 3 · ES con una política lineal en el CartPole
import gymnasium as gym

env = gym.make('CartPole-v1')

def episodio(theta, semilla):
    obs, info = env.reset(seed=semilla)
    pasos, fin = 0, False
    while not fin:
        obs, r, terminado, truncado, info = env.step(int(obs @ theta > 0))
        pasos, fin = pasos + 1, terminado or truncado
    return pasos

def rangos_centrados(x):                         # transforma aptitudes en rangos entre -0.5 y 0.5
    r = np.empty(len(x)); r[np.argsort(x)] = np.arange(len(x))
    return r / (len(x) - 1) - 0.5

rng = np.random.default_rng(1)
theta, sigma, alfa, n = np.zeros(4), 0.1, 0.05, 10
for t in range(16):
    eps = rng.normal(size=(n, 4))
    eps = np.vstack([eps, -eps])                 # pares simétricos
    apt = np.array([np.mean([episodio(theta + sigma * e, s) for s in (0, 1, 2)]) for e in eps])
    theta = theta + alfa / (2 * n * sigma) * rangos_centrados(apt) @ eps
    if t % 3 == 0 or t == 15:
        print(f'iteración {t:2d}: aptitud media de las perturbaciones {apt.mean():6.1f}, '
              f'política ya actualizada {np.mean([episodio(theta, s) for s in (0, 1, 2)]):5.1f}')
print('pesos de la política:', np.round(theta, 3))
print('pasos en 10 episodios nuevos:', [episodio(theta, s) for s in range(1000, 1010)])

# %% 4 · Un laberinto engañoso
MUROS = np.array([[1, 6.5, 9, 6.5], [1, 6.5, 1, 2], [9, 6.5, 9, 2]])   # (x1, y1, x2, y2)
INICIO, META = np.array([5.0, 3.0]), np.array([5.0, 9.0])
FORMAS = [(2, 8), (8,), (8, 2), (2,)]           # red 2-8-2: de la posición a la velocidad
N_GENES = sum(int(np.prod(f)) for f in FORMAS)

def cruza(p, q, a, b):
    """¿Corta el paso p -> q (uno por fila) al muro a -> b?"""
    r, s, ap = q - p, b - a, a - p
    den = r[:, 0] * s[1] - r[:, 1] * s[0]
    with np.errstate(divide='ignore', invalid='ignore'):
        t = (ap[:, 0] * s[1] - ap[:, 1] * s[0]) / den
        u = (ap[:, 0] * r[:, 1] - ap[:, 1] * r[:, 0]) / den
    return (den != 0) & (t >= 0) & (t <= 1) & (u >= 0) & (u <= 1)

def recorrer(G, pasos=60):
    """Mueve a toda la población a la vez; devuelve las trayectorias (pasos+1, N, 2)."""
    N, i, partes = len(G), 0, []
    for f in FORMAS:
        k = int(np.prod(f)); partes.append(G[:, i:i + k].reshape((N,) + f)); i += k
    W1, b1, W2, b2 = partes
    pos = np.tile(INICIO, (N, 1)); tray = [pos]
    for _ in range(pasos):
        h = np.tanh(np.einsum('ni,nij->nj', (pos - 5) / 5, W1) + b1)
        nueva = np.clip(pos + 0.4 * np.tanh(np.einsum('ni,nij->nj', h, W2) + b2), 0, 10)
        choca = np.zeros(N, bool)
        for m in MUROS:
            choca |= cruza(pos, nueva, m[:2], m[2:])
        pos = np.where(choca[:, None], pos, nueva)           # si choca, se queda quieto
        tray.append(pos)
    return np.array(tray)

def dibujar_laberinto(eje):
    for m in MUROS: eje.plot(m[[0, 2]], m[[1, 3]], color='black', lw=3)
    eje.plot(*INICIO, 'o', color='tab:green', ms=9); eje.plot(*META, '*', color='tab:red', ms=14)
    eje.set_xlim(0, 10); eje.set_ylim(0, 10); eje.set_aspect('equal')

tray = recorrer(np.random.default_rng(0).normal(size=(30, N_GENES)))
fig, eje = plt.subplots(figsize=(4, 4))
dibujar_laberinto(eje)
for j in range(30): eje.plot(tray[:, j, 0], tray[:, j, 1], lw=0.8, alpha=0.7)
plt.show()
final = tray[-1]
print('distancia a la meta de los 30 al azar: mínima', round(float(np.linalg.norm(final - META, axis=1).min()), 2))

# %% 5 · Buscar la meta o buscar la novedad
def novedad(B, archivo, k=15):
    """Distancia media a los k comportamientos más cercanos (población + archivo)."""
    ref = np.vstack([B] + archivo)
    d = np.linalg.norm(B[:, None] - ref[None], axis=2)
    return np.partition(d, k, axis=1)[:, :k + 1].sum(axis=1) / k    # el propio (0) no suma

def evolucionar(modo, semilla, tam=100, gens=150, sigma=0.3):
    rng = np.random.default_rng(semilla)
    G, archivo = rng.normal(size=(tam, N_GENES)), []
    for gen in range(gens):
        B = recorrer(G)[-1]                                   # comportamiento: posición final
        dist = np.linalg.norm(B - META, axis=1)
        if dist.min() < 0.5:
            return gen, B
        if modo == 'aptitud':
            puntos = -dist
        else:
            puntos = novedad(B, archivo)
            archivo += [B[j:j + 1] for j in rng.choice(tam, 3, replace=False)]
        padres = G[np.argsort(puntos)[::-1][:20]]                # los 20 mejores
        hijos = padres[rng.integers(20, size=tam - 20)] + sigma * rng.normal(size=(tam - 20, N_GENES))
        G = np.vstack([padres, hijos])
    return None, B

fig, ejes = plt.subplots(1, 2, figsize=(7.5, 3.8))
for eje, modo in zip(ejes, ('aptitud', 'novedad')):
    gen, B = evolucionar(modo, semilla=0)
    dibujar_laberinto(eje); eje.scatter(B[:, 0], B[:, 1], s=8)
    eje.set_title(f'{modo}: ' + ('sin resolver en 150 gen.' if gen is None else f'meta en la gen. {gen}'), fontsize=9)
    print(f'{modo}: generación en que se llega a la meta = {gen}, '
          f'distancia mínima final = {np.linalg.norm(B - META, axis=1).min():.2f}')
plt.show()

# %% 6 · Diez semillas de cada
for modo in ('aptitud', 'novedad'):
    gens = [evolucionar(modo, s)[0] for s in range(10)]
    resueltos = [g for g in gens if g is not None]
    print(f'{modo:8s}: {gens}  ->  {len(resueltos)}/10 resueltos')

# %% 7 · MAP-Elites: un catálogo de brazos
L = np.full(5, 0.2)                                          # brazo de 5 tramos, largo total 1

def punta(angulos):
    """Posición de la punta del brazo (ángulos relativos, uno por fila)."""
    acum = np.cumsum(angulos, axis=-1)
    return np.stack([(L * np.cos(acum)).sum(-1), (L * np.sin(acum)).sum(-1)], axis=-1)

def celda(p, n=20):
    return tuple(np.clip(((p + 1) / 2 * n).astype(int), 0, n - 1))

def calidad(a):
    return -np.std(a)                                         # mejor cuanto más parejos los ángulos

def map_elites(evaluaciones, rng, n=20):
    rendimiento = np.full((n, n), np.nan); elite = {}
    for e in range(evaluaciones):
        if e < 200:                                           # al principio, al azar
            a = rng.uniform(-np.pi / 2, np.pi / 2, 5)
        else:                                                 # después, mutar una élite al azar
            claves = list(elite)
            a = elite[claves[rng.integers(len(claves))]] + 0.2 * rng.normal(size=5)
            a = np.clip(a, -np.pi / 2, np.pi / 2)
        c, q = celda(punta(a)), calidad(a)
        if c not in elite or q > rendimiento[c]:
            elite[c], rendimiento[c] = a, q
    return rendimiento, elite

rend, elite = map_elites(10000, np.random.default_rng(0))
azar = np.random.default_rng(0).uniform(-np.pi / 2, np.pi / 2, (10000, 5))
mejor_azar = {}                                              # el mejor brazo al azar de cada celda
for a, p in zip(azar, punta(azar)):
    c = celda(p)
    mejor_azar[c] = max(mejor_azar.get(c, -np.inf), calidad(a))
comunes = set(elite) & set(mejor_azar)
print('celdas ocupadas con MAP-Elites:', len(elite), 'de 400')
print('celdas ocupadas con 10000 brazos al azar:', len(mejor_azar), 'de 400')
print(f'calidad media en las {len(comunes)} celdas comunes: MAP-Elites '
      f'{np.mean([rend[c] for c in comunes]):.3f}, al azar {np.mean([mejor_azar[c] for c in comunes]):.3f}')
fig, ejes = plt.subplots(1, 2, figsize=(8, 3.6))
im = ejes[0].imshow(rend, origin='lower', extent=(-1, 1, -1, 1), cmap='viridis')
ejes[0].set_title('MAP-Elites: calidad de cada celda', fontsize=9); plt.colorbar(im, ax=ejes[0])
for c in list(elite)[::12]:                                    # algunos brazos del catálogo
    acum = np.cumsum(elite[c])
    xs = np.concatenate([[0], np.cumsum(L * np.cos(acum))]); ys = np.concatenate([[0], np.cumsum(L * np.sin(acum))])
    ejes[1].plot(xs, ys, lw=1)
ejes[1].set_aspect('equal'); ejes[1].set_xlim(-1, 1); ejes[1].set_ylim(-1, 1)
ejes[1].set_title('algunos brazos del catálogo', fontsize=9)
plt.show()

# %% 8 · Un error típico: más vecinos que puntos [error]
B = np.random.default_rng(0).uniform(0, 10, (10, 2))
print(novedad(B, [], k=5).round(2))
novedad(B, [], k=15)

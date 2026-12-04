# Clase ia-4.2.1 · Evolucionar los pesos de una red fija

# %% 1 · Todos los pesos en un solo vector
import numpy as np

FORMAS = [(2, 2), (2,), (2, 1), (1,)]        # W1, b1, W2, b2 de una red 2-2-1

def desplegar(genes, formas):
    """Corta el vector de genes en las matrices de la red, en orden."""
    piezas, inicio = [], 0
    for forma in formas:
        n = int(np.prod(forma))
        piezas.append(genes[inicio:inicio + n].reshape(forma))
        inicio += n
    return piezas

n_genes = sum(int(np.prod(f)) for f in FORMAS)
print('genes de la red 2-2-1:', n_genes)
W1, b1, W2, b2 = desplegar(np.arange(n_genes, dtype=float), FORMAS)
print('W1 =', W1.tolist(), ' b1 =', b1.tolist())
print('W2 =', W2.tolist(), ' b2 =', b2.tolist())

# %% 2 · La red actúa y recibe una nota
X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]], dtype=float)   # forma: (4, 2)
T = np.array([0, 1, 1, 0], dtype=float)                         # forma: (4,)

def red(genes, X, formas=FORMAS):
    W1, b1, W2, b2 = desplegar(genes, formas)
    h = np.tanh(X @ W1 + b1)                      # capa oculta, forma: (4, 2)
    return 1 / (1 + np.exp(-(h @ W2 + b2)))[:, 0]  # salida entre 0 y 1, forma: (4,)

def aptitud_xor(genes):
    """4 menos la suma de errores al cuadrado: 4 sería perfecto."""
    return 4 - np.sum((red(genes, X) - T) ** 2)

rng = np.random.default_rng(1)
al_azar = rng.normal(0, 1, n_genes)
print('salidas de una red al azar:', np.round(red(al_azar, X), 3))
print('su aptitud:', round(aptitud_xor(al_azar), 4))

# %% 3 · El algoritmo genético de ia-4.1.2, versión compacta
def algoritmo_genetico(aptitud, n_genes, tam_pob=50, generaciones=100, p_mut=0.1,
                       sigma=0.5, elite=2, torneo=3, semilla=0):
    """Maximiza aptitud(genes). Devuelve el mejor de cada generación y la historia."""
    rng = np.random.default_rng(semilla)
    pob = rng.normal(0, 1, (tam_pob, n_genes))        # forma: (tam_pob, n_genes)
    mejores, historia = [], []
    for g in range(generaciones):
        apt = np.array([aptitud(ind) for ind in pob])
        orden = np.argsort(-apt)                        # de mejor a peor
        mejores.append(pob[orden[0]].copy())
        historia.append((apt.max(), apt.mean()))
        nueva = [pob[i].copy() for i in orden[:elite]]  # elitismo
        while len(nueva) < tam_pob:
            c1 = rng.choice(tam_pob, torneo, replace=False)
            c2 = rng.choice(tam_pob, torneo, replace=False)
            p1, p2 = pob[c1[np.argmax(apt[c1])]], pob[c2[np.argmax(apt[c2])]]
            hijo = np.where(rng.random(n_genes) < 0.5, p1, p2)     # cruce uniforme
            muta = rng.random(n_genes) < p_mut
            nueva.append(hijo + muta * rng.normal(0, sigma, n_genes))  # mutación
        pob = np.array(nueva)
    return mejores, np.array(historia)

mejores_xor, hist_xor = algoritmo_genetico(aptitud_xor, n_genes, semilla=1)
for g in [0, 10, 25, 50, 99]:
    print(f'generación {g:3d}: mejor aptitud {hist_xor[g, 0]:.4f}')
print('salidas del mejor final:', np.round(red(mejores_xor[-1], X), 3))

# %% 4 · La curva de aptitud del XOR
import matplotlib.pyplot as plt

plt.figure(figsize=(6, 3))
plt.plot(hist_xor[:, 0], label='mejor')
plt.plot(hist_xor[:, 1], label='media de la población')
plt.axhline(4, color='gray', ls='--', lw=1)
plt.xlabel('generación'); plt.ylabel('aptitud (máximo 4)')
plt.legend(); plt.show()
print('primera generación con aptitud > 3.9:', int(np.argmax(hist_xor[:, 0] > 3.9)))

# %% 5 · ¿Funciona siempre? Diez semillas
finales = []
for semilla in range(10):
    m, h = algoritmo_genetico(aptitud_xor, n_genes, semilla=semilla)
    finales.append(round(float(h[-1, 0]), 3))
print('mejor aptitud final con cada semilla:', finales)
print('resuelven el XOR (aptitud > 3.9):', sum(f > 3.9 for f in finales), 'de 10')

# %% 6 · El carrito con el palo: CartPole-v1
import gymnasium as gym

env = gym.make('CartPole-v1')
print('observación:', env.observation_space.shape, ' acciones:', env.action_space.n)
rng = np.random.default_rng(0)
pasos_azar = []
for ep in range(10):
    obs, info = env.reset(seed=ep)
    pasos, fin = 0, False
    while not fin:
        obs, r, terminado, truncado, info = env.step(int(rng.integers(2)))
        pasos, fin = pasos + 1, terminado or truncado
    pasos_azar.append(pasos)
print('pasos con acciones al azar:', pasos_azar)
print('media:', np.mean(pasos_azar))

# %% 7 · Una red que decide hacia dónde empujar
FORMAS_CP = [(4, 4), (4,), (4, 1), (1,)]            # red 4-4-1
n_genes_cp = sum(int(np.prod(f)) for f in FORMAS_CP)

def accion(genes, obs):
    W1, b1, W2, b2 = desplegar(genes, FORMAS_CP)
    h = np.tanh(obs @ W1 + b1)
    return int((h @ W2 + b2)[0] > 0)                # 1: derecha, 0: izquierda

def jugar(genes, semilla, env=env):
    obs, info = env.reset(seed=semilla)
    pasos, fin = 0, False
    while not fin:
        obs, r, terminado, truncado, info = env.step(accion(genes, obs))
        pasos, fin = pasos + 1, terminado or truncado
    return pasos

def aptitud_cp(genes):
    return np.mean([jugar(genes, s) for s in (0, 1, 2)])   # media de 3 episodios

print('genes de la red 4-4-1:', n_genes_cp)
mejores_cp, hist_cp = algoritmo_genetico(aptitud_cp, n_genes_cp, tam_pob=30,
                                         generaciones=15, semilla=0)
for g in range(15):
    print(f'generación {g:2d}: mejor {hist_cp[g, 0]:6.1f}   media {hist_cp[g, 1]:6.1f}')

# %% 8 · El mejor de cada generación, en acción
def recorrido(genes, semilla):
    """Juega un episodio y guarda la posición del carrito y el ángulo del palo."""
    obs, info = env.reset(seed=semilla)
    lista, fin = [obs], False
    while not fin:
        obs, r, terminado, truncado, info = env.step(accion(genes, obs))
        lista.append(obs); fin = terminado or truncado
    return np.array(lista)                          # forma: (pasos + 1, 4)

iguales = [g for g in range(1, 15) if np.array_equal(mejores_cp[g], mejores_cp[g - 1])]
print('generaciones cuyo mejor es el mismo que el de la anterior:', iguales)
fig, (e1, e2) = plt.subplots(1, 2, figsize=(10, 3))
for g in [0, 2]:
    r = recorrido(mejores_cp[g], semilla=100)
    e1.plot(r[:, 0], label=f'generación {g} ({len(r) - 1} pasos)')
    e2.plot(np.degrees(r[:, 2]))
    print(f'generación {g}: {len(r) - 1} pasos, posición final {r[-1, 0]:.2f}, ángulo final {np.degrees(r[-1, 2]):.1f}°')
for lim in (2.4, -2.4): e1.axhline(lim, color='gray', ls='--', lw=1)
for lim in (12, -12): e2.axhline(lim, color='gray', ls='--', lw=1)
e1.set_xlabel('paso'); e1.set_ylabel('posición del carrito'); e1.legend(fontsize=8)
e2.set_xlabel('paso'); e2.set_ylabel('ángulo del palo (grados)')
plt.show()

# %% 9 · Fotogramas del campeón
env_img = gym.make('CartPole-v1', render_mode='rgb_array')
obs, info = env_img.reset(seed=100)
fotos, fin = [env_img.render()], False
while not fin:
    obs, r, terminado, truncado, info = env_img.step(accion(mejores_cp[-1], obs))
    fotos.append(env_img.render()); fin = terminado or truncado
env_img.close()
print('pasos aguantados:', len(fotos) - 1)
elegidos = np.linspace(0, len(fotos) - 1, 5).astype(int)
fig, ejes = plt.subplots(1, 5, figsize=(12, 2))
for eje, i in zip(ejes, elegidos):
    eje.imshow(fotos[i][120:330]); eje.set_title(f'paso {i}'); eje.axis('off')
plt.show()

# %% 10 · ¿Sirve con carritos que no ha visto?
nuevos = [jugar(mejores_cp[-1], s) for s in range(1000, 1020)]
print('pasos en 20 episodios nuevos:', nuevos)
print('media:', np.mean(nuevos), ' episodios de 500:', sum(p == 500 for p in nuevos))

# %% 11 · Un error típico: el vector no tiene los genes que pide la red [error]
genes_cortos = np.zeros(24)                 # ¡falta uno!
accion(genes_cortos, np.zeros(4))

# Clase ia-5.2.4 · Explorar o explotar

# %% 1 · Un banco de tragaperras inventado
import numpy as np

PROB = np.array([0.30, 0.50, 0.55, 0.60, 0.20])   # forma: (5,) prob. de premio de cada máquina
MEJOR = PROB.max()                                 # el agente NO ve estos números

def tirar(maquina, rng):
    """Una tirada: premio 1 con probabilidad PROB[maquina], si no 0."""
    return 1.0 if rng.random() < PROB[maquina] else 0.0

rng = np.random.default_rng(0)
print('diez tiradas de la máquina 3:', [tirar(3, rng) for _ in range(10)])
medias = [np.mean([tirar(m, rng) for _ in range(1000)]) for m in range(5)]
print('mil tiradas de cada máquina:', np.round(medias, 3))

# %% 2 · Estimar sin guardar la lista: la media incremental
rng = np.random.default_rng(1)
estimacion, n = 0.0, 0
for premio in [1, 0, 1, 1]:                 # cuatro tiradas fijadas a mano
    n += 1
    estimacion += (premio - estimacion) / n  # media incremental
    print('tras', n, 'tiradas: estimación', round(estimacion, 4))
print('media directa:', np.mean([1, 0, 1, 1]))

# %% 3 · Cuatro estrategias en una sola función
def jugar(estrategia, tiradas, rng, eps=0.1):
    """Juega un banco de 5 máquinas y devuelve los premios y las máquinas elegidas."""
    Q, N = np.zeros(5), np.zeros(5)         # estimación y número de tiradas por máquina
    premios, elegidas = np.zeros(tiradas), np.zeros(tiradas, dtype=int)
    for t in range(tiradas):
        if estrategia == 'ucb1' and t < 5:
            m = t                           # UCB1: primero, una tirada de cada
        elif estrategia == 'ucb1':
            m = int(np.argmax(Q + np.sqrt(2 * np.log(t) / N)))
        else:
            e = {'voraz': 0.0, 'e-voraz': eps, 'e-decreciente': min(1.0, 5 / (t + 1))}[estrategia]
            if rng.random() < e:
                m = int(rng.integers(5))    # explorar
            else:                           # explotar (empates al azar)
                m = int(rng.choice(np.flatnonzero(Q == Q.max())))
        r = tirar(m, rng)
        N[m] += 1
        Q[m] += (r - Q[m]) / N[m]           # media incremental
        premios[t], elegidas[t] = r, m
    return premios, elegidas

for est in ['voraz', 'e-voraz', 'e-decreciente', 'ucb1']:
    premios, elegidas = jugar(est, 1000, np.random.default_rng(2))
    print(f'{est:14s} premio total {premios.sum():5.0f}   veces por máquina {np.bincount(elegidas, minlength=5)}')

# %% 4 · Muchas repeticiones: la recompensa media
ESTR = ['voraz', 'e-voraz', 'e-decreciente', 'ucb1']
REP, T = 200, 1000
premios = {e: np.zeros((REP, T)) for e in ESTR}           # cada una: forma (200, 1000)
optima = {e: np.zeros((REP, T)) for e in ESTR}
for e in ESTR:
    for k in range(REP):
        p, m = jugar(e, T, np.random.default_rng(1000 + k))
        premios[e][k], optima[e][k] = p, (m == PROB.argmax())

import matplotlib.pyplot as plt
fig, ejes = plt.subplots(1, 2, figsize=(10, 3.4))
for e in ESTR:
    ejes[0].plot(premios[e].mean(axis=0).cumsum() / np.arange(1, T + 1), label=e)
    ejes[1].plot(optima[e].mean(axis=0), label=e)
ejes[0].axhline(MEJOR, color='gray', linestyle='--')
ejes[0].set_xlabel('tirada'); ejes[0].set_ylabel('premio medio acumulado')
ejes[1].set_xlabel('tirada'); ejes[1].set_ylabel('fracción que elige la mejor')
ejes[0].legend(); plt.show()
for e in ESTR:
    print(f'{e:14s} premio medio {premios[e].mean():.3f}   elige la mejor en la tirada 1000: {optima[e][:, -1].mean():.2f}')

# %% 5 · El arrepentimiento acumulado
plt.figure(figsize=(6, 3.4))
for e in ESTR:
    arrepentimiento = np.cumsum(MEJOR - premios[e].mean(axis=0))   # forma: (1000,)
    plt.plot(arrepentimiento, label=e)
    print(f'{e:14s} arrepentimiento tras 100: {arrepentimiento[99]:5.1f}   tras 1000: {arrepentimiento[-1]:5.1f}')
plt.xlabel('tirada'); plt.ylabel('arrepentimiento acumulado')
plt.legend(); plt.show()

# %% 6 · Qué le pasa al voraz
_, eleg_voraz = jugar('voraz', 1000, np.random.default_rng(5))
print('primeras 15 elecciones:', eleg_voraz[:15])
fin_voraz = np.array([np.bincount(jugar('voraz', 1000, np.random.default_rng(1000 + k))[1], minlength=5).argmax()
                      for k in range(REP)])
print('máquina favorita del voraz en 200 repeticiones:', np.bincount(fin_voraz, minlength=5))

# %% 7 · Q-learning con distintos calendarios de exploración
import gymnasium as gym

def q_learning(env, episodios, alfa, gamma, calendario, semilla):
    """Q-learning de ia-5.2.3 con epsilon = calendario(episodio)."""
    rng = np.random.default_rng(semilla)
    Q = np.zeros((env.observation_space.n, env.action_space.n))
    for ep in range(episodios):
        s, info = env.reset(seed=semilla * 100_000 + ep)
        eps, fin = calendario(ep), False
        while not fin:
            a = int(rng.integers(4)) if rng.random() < eps else int(rng.choice(np.flatnonzero(Q[s] == Q[s].max())))
            s2, r, terminado, truncado, info = env.step(a)
            Q[s, a] += alfa * ((r if terminado else r + gamma * Q[s2].max()) - Q[s, a])
            s, fin = s2, terminado or truncado
    return Q

def probar(env, Q, episodios):
    total = 0.0
    for ep in range(episodios):
        s, info = env.reset(seed=10_000 + ep)
        fin = False
        while not fin:
            s, r, terminado, truncado, info = env.step(int(Q[s].argmax()))
            total, fin = total + r, terminado or truncado
    return total / episodios

lago = gym.make('FrozenLake-v1', map_name='4x4', is_slippery=True)
CAL = {'sin exploración (0)': lambda ep: 0.0,
       'fija 0.1': lambda ep: 0.1,
       'fija 0.5': lambda ep: 0.5,
       'de 1 a 0.01': lambda ep: max(0.01, 1 - ep / 2000)}
for nombre, cal in CAL.items():
    tasas = [probar(lago, q_learning(lago, 3000, 0.1, 0.99, cal, semilla=s), 500) for s in range(3)]
    print(f'{nombre:20s} llegada sin explorar (3 semillas): {np.round(tasas, 3)}  media {np.mean(tasas):.3f}')

# %% 8 · Un error típico: UCB1 sin la primera ronda
N_vacio = np.zeros(5)
print('con NumPy:', np.sqrt(2 * np.log(10) / N_vacio))   # divide entre 0: da infinito
import math
try:
    print(math.sqrt(2 * math.log(10) / 0))
except ZeroDivisionError as e:
    print('ZeroDivisionError ->', e)

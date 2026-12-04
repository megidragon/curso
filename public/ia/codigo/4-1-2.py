# Clase ia-4.1.2 · El algoritmo genético, paso a paso
# Todo el código de la clase, en bloques. Los bloques comparten variables.

# %% 1 · Una mochila pequeña (inventada)
import numpy as np

# Seis objetos inventados para el ejemplo: nombre, peso (kg) y valor (puntos)
NOMBRES = ['tienda', 'saco', 'hornillo', 'cámara', 'libro', 'botiquín']
PESOS   = np.array([5, 4, 3, 2, 1, 2])          # forma: (6,)
VALORES = np.array([8, 6, 5, 6, 1, 5])          # forma: (6,)
CAPACIDAD = 10                                   # la mochila aguanta 10 kg

def aptitud_mochila(genes, pesos=PESOS, valores=VALORES, cap=CAPACIDAD):
    # genes: array de 0 y 1 (1 = el objeto va en la mochila)
    if genes @ pesos > cap:                      # se pasa de peso: no vale
        return 0
    return int(genes @ valores)                  # si cabe: suma de valores

x = np.array([1, 0, 1, 0, 0, 1])                 # tienda, hornillo y botiquín
print('peso:', x @ PESOS, 'kg | valor:', x @ VALORES, '| aptitud:', aptitud_mochila(x))
y = np.array([1, 1, 1, 0, 0, 0])
print('peso:', y @ PESOS, 'kg | valor:', y @ VALORES, '| aptitud:', aptitud_mochila(y))

# %% 2 · Las cuatro piezas: selección por torneo, cruce, mutación y elitismo
def torneo(pob, apt, rng, k=2):
    # elige k individuos al azar y devuelve una copia del mejor
    ids = rng.integers(len(pob), size=k)
    return pob[ids[np.argmax(apt[ids])]].copy(), ids

def cruce_un_punto(p1, p2, rng):
    c = rng.integers(1, len(p1))                 # punto de corte entre 1 y n-1
    return np.concatenate([p1[:c], p2[c:]]), c

def mutar_bits(genes, rng, p=1/6):
    cambia = rng.random(len(genes)) < p          # cada gen cambia con prob. p
    hijo = genes.copy()
    hijo[cambia] = 1 - hijo[cambia]              # 0 -> 1 y 1 -> 0
    return hijo, np.flatnonzero(cambia)

rng = np.random.default_rng(3)
pob = [rng.integers(0, 2, size=6) for _ in range(4)]   # población de 4
apt = np.array([aptitud_mochila(g) for g in pob])
for i, (g, a) in enumerate(zip(pob, apt)):
    print(f'individuo {i}: {g}  peso {g @ PESOS:2d}  aptitud {a}')

# %% 3 · Dos generaciones a mano (el ordenador enseña cada paso)
for gen in [1, 2]:
    print(f'--- generación {gen} ---')
    elite = pob[int(np.argmax(apt))].copy()       # elitismo: el mejor pasa tal cual
    nueva = [elite]
    print('élite:', elite, 'aptitud', aptitud_mochila(elite))
    while len(nueva) < 4:
        p1, t1 = torneo(pob, apt, rng)
        p2, t2 = torneo(pob, apt, rng)
        hijo, c = cruce_un_punto(p1, p2, rng)
        hijo_m, cambios = mutar_bits(hijo, rng)
        print(f'torneos {t1.tolist()} y {t2.tolist()} -> padres {p1} {p2} | corte {c} -> {hijo}'
              f' | muta {cambios.tolist()} -> {hijo_m} aptitud {aptitud_mochila(hijo_m)}')
        nueva.append(hijo_m)
    pob = nueva
    apt = np.array([aptitud_mochila(g) for g in pob])
    print('aptitudes:', apt.tolist(), '| mejor:', apt.max())

# %% 4 · El óptimo por fuerza bruta (2^6 = 64 combinaciones)
todas = np.array([[(n >> i) & 1 for i in range(6)] for n in range(2**6)])  # forma: (64, 6)
aptitudes = np.array([aptitud_mochila(g) for g in todas])
mejor = todas[np.argmax(aptitudes)]
print('mejor aptitud posible:', aptitudes.max())
print('objetos:', [NOMBRES[i] for i in np.flatnonzero(mejor)], '| peso', mejor @ PESOS)

# %% 5 · Un algoritmo genético genérico y reutilizable
def ruleta(pob, apt, rng):
    # probabilidad de cada individuo proporcional a su aptitud
    p = apt / apt.sum() if apt.sum() > 0 else np.full(len(apt), 1 / len(apt))
    return pob[rng.choice(len(pob), p=p)].copy()

def algoritmo_genetico(aptitud, crear, cruzar, mutar, rng, n_pob=50, n_gen=100,
                       p_cruce=0.9, k=3, elite=1, seleccion='torneo'):
    pob = [crear(rng) for _ in range(n_pob)]
    apt = np.array([aptitud(x) for x in pob], dtype=float)
    historia = []                                     # (mejor, media, distintos)
    for g in range(n_gen):
        orden = np.argsort(-apt)
        nueva = [pob[i].copy() for i in orden[:elite]]          # elitismo
        while len(nueva) < n_pob:
            if seleccion == 'torneo':
                p1, p2 = torneo(pob, apt, rng, k)[0], torneo(pob, apt, rng, k)[0]
            else:
                p1, p2 = ruleta(pob, apt, rng), ruleta(pob, apt, rng)
            hijo = cruzar(p1, p2, rng) if rng.random() < p_cruce else p1
            nueva.append(mutar(hijo, rng))
        pob = nueva
        apt = np.array([aptitud(x) for x in pob], dtype=float)
        historia.append((apt.max(), apt.mean(), len({tuple(x) for x in pob})))
    i = int(np.argmax(apt))
    return pob[i], apt[i], np.array(historia)

print('listo: algoritmo_genetico(aptitud, crear, cruzar, mutar, rng, ...)')

# %% 6 · Una mochila de 20 objetos: genético frente a fuerza bruta
rng = np.random.default_rng(42)
N = 20
P20 = rng.integers(1, 16, size=N)                  # pesos inventados, 1 a 15 kg
V20 = rng.integers(1, 31, size=N)                  # valores inventados, 1 a 30
C20 = int(0.4 * P20.sum())                         # capacidad: 40 % del peso total
print('capacidad:', C20, 'kg | peso de todo:', P20.sum(), 'kg')

# fuerza bruta: las 2^20 = 1 048 576 combinaciones, de golpe con NumPy
todas = ((np.arange(2**N)[:, None] >> np.arange(N)) & 1).astype(np.int8)  # forma: (1048576, 20)
peso_t, valor_t = todas @ P20, todas @ V20
optimo = valor_t[peso_t <= C20].max()
print('óptimo por fuerza bruta:', optimo)

apt20 = lambda g: aptitud_mochila(g, P20, V20, C20)
crear20 = lambda rng: (rng.random(N) < 0.3).astype(int)   # mochilas poco llenas al empezar
cruzar20 = lambda a, b, rng: cruce_un_punto(a, b, rng)[0]
mutar20 = lambda g, rng: mutar_bits(g, rng, p=1 / N)[0]
rng = np.random.default_rng(0)
mejor, apt_mejor, hist = algoritmo_genetico(apt20, crear20, cruzar20, mutar20, rng)
print('genético: aptitud', int(apt_mejor), '| evaluaciones', 50 * 101,
      '| ¿encuentra el óptimo?', apt_mejor == optimo)
print('generación en que llega a su mejor valor:', int(np.argmax(hist[:, 0])) + 1)

# %% 7 · Curvas: mejor, media y diversidad
import matplotlib.pyplot as plt

fig, ejes = plt.subplots(1, 2, figsize=(9, 3.4))
ejes[0].plot(hist[:, 0], label='mejor')
ejes[0].plot(hist[:, 1], label='media de la población')
ejes[0].axhline(optimo, color='gray', linestyle='--', label='óptimo')
ejes[0].set_xlabel('generación'); ejes[0].set_ylabel('aptitud'); ejes[0].legend()
ejes[1].plot(hist[:, 2])
ejes[1].set_xlabel('generación'); ejes[1].set_ylabel('individuos distintos (de 50)')
plt.tight_layout()
plt.show()

# %% 8 · Efecto de la mutación y del tamaño de la población
for n_pob in [10, 50]:
    for p_mut in [0.0, 0.01, 0.05, 0.2]:
        aciertos, valores = 0, []
        for semilla in range(5):
            rng = np.random.default_rng(semilla)
            mut = lambda g, rng: mutar_bits(g, rng, p=p_mut)[0]
            _, a, _ = algoritmo_genetico(apt20, crear20, cruzar20, mut, rng,
                                         n_pob=n_pob, n_gen=5000 // n_pob)
            valores.append(a); aciertos += (a == optimo)
        print(f'población {n_pob:2d}, mutación {p_mut:4}: media {np.mean(valores):6.1f}'
              f'  óptimo en {aciertos}/5')

# %% 9 · El viajante: diez ciudades inventadas
rng = np.random.default_rng(7)
CIUDADES = rng.uniform(0, 100, size=(10, 2))       # forma: (10, 2), coordenadas en km
D = np.linalg.norm(CIUDADES[:, None] - CIUDADES[None, :], axis=2)   # forma: (10, 10)

def longitud(ruta):
    return D[ruta, np.roll(ruta, -1)].sum()        # suma de tramos, volviendo al inicio

def cruce_orden(p1, p2, rng):
    # OX: copia un tramo de p1 y rellena el resto en el orden en que aparece en p2
    a, b = sorted(rng.choice(len(p1), size=2, replace=False))
    hijo = -np.ones(len(p1), dtype=int)
    hijo[a:b + 1] = p1[a:b + 1]
    resto = [c for c in p2 if c not in hijo[a:b + 1]]
    hijo[[i for i in range(len(p1)) if hijo[i] < 0]] = resto
    return hijo

def mutar_ruta(ruta, rng, p=0.3):
    ruta = ruta.copy()
    if rng.random() < p:                           # invierte un tramo de la ruta
        a, b = sorted(rng.choice(len(ruta), size=2, replace=False))
        ruta[a:b + 1] = ruta[a:b + 1][::-1]
    return ruta

rng = np.random.default_rng(1)
ruta_ga, apt_ga, hist_tsp = algoritmo_genetico(
    lambda r: -longitud(r), lambda rng: rng.permutation(10), cruce_orden, mutar_ruta,
    rng, n_pob=60, n_gen=150)
print('ruta del genético:', ruta_ga.tolist(), '| longitud', round(-apt_ga, 2), 'km')

# %% 10 · Comprobación: las 9! = 362 880 rutas que empiezan en la ciudad 0
from itertools import permutations
perms = np.array(list(permutations(range(1, 10))))               # forma: (362880, 9)
rutas = np.hstack([np.zeros((len(perms), 1), dtype=int), perms])  # forma: (362880, 10)
largos = D[rutas, np.roll(rutas, -1, axis=1)].sum(axis=1)
print('rutas distintas (sin contar el sentido):', len(rutas) // 2)
print('ruta más corta posible:', round(largos.min(), 2), 'km')
print('¿la encontró el genético?', bool(np.isclose(-apt_ga, largos.min())))
print('evaluaciones del genético:', 60 * 151)

# %% 11 · Un error frecuente: cruzar rutas con un solo punto [error]
p1, p2 = rng.permutation(10), rng.permutation(10)
hijo = np.concatenate([p1[:5], p2[5:]])            # cruce de un punto en una permutación
print('hijo:', hijo)
assert len(set(hijo)) == 10, 'la ruta repite ciudades y se salta otras'

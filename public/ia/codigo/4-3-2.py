# Clase ia-4.3.2 · Proyecto (II): evolucionar, visualizar y analizar

# %% 1 · El simulador de ia-4.3.1, compacto (I): pista y sensores
import numpy as np
import matplotlib.pyplot as plt

def pista(forma, n=60, ancho=30.0):
    th = np.linspace(0, 2 * np.pi, n, endpoint=False)
    r = 1 + sum(a * np.sin(k * th + f) for a, k, f in forma)
    centro = np.stack([300 * r * np.cos(th), 180 * r * np.sin(th)], 1)      # forma: (60, 2)
    tang = np.roll(centro, -1, 0) - np.roll(centro, 1, 0)
    nor = np.stack([-tang[:, 1], tang[:, 0]], 1)
    nor = nor / np.linalg.norm(nor, axis=1, keepdims=True)
    izq, der = centro + ancho * nor, centro - ancho * nor
    return {'centro': centro, 'izq': izq, 'der': der, 'A': np.concatenate([izq, der]),
            'B': np.concatenate([np.roll(izq, -1, 0), np.roll(der, -1, 0)])}   # 120 tramos

def cruz(v, w):
    return v[..., 0] * w[..., 1] - v[..., 1] * w[..., 0]

def distancias(pos, d, p):
    e, ap = p['B'] - p['A'], p['A'] - pos[..., None, :]
    den = cruz(d[..., None, :], e)
    with np.errstate(divide='ignore', invalid='ignore'):
        t, u = cruz(ap, e) / den, cruz(ap, d[..., None, :]) / den
    return np.where((t > 0) & (u >= 0) & (u <= 1), t, np.inf).min(-1)

ANGULOS, ALCANCE = np.radians([-90, -45, 0, 45, 90]), 150.0
def sensores(pos, rumbo, p):                                     # → forma (P, 5)
    ang = rumbo[:, None] + ANGULOS
    d = np.stack([np.cos(ang), np.sin(ang)], -1)
    return np.minimum(distancias(pos[:, None, :], d, p), ALCANCE) / ALCANCE

PISTAS = {'A': pista([(0.25, 3, 0.0)]),                          # la de entrenamiento
          'B': pista([(0.2, 2, 1.0), (0.12, 4, 0.5)]),           # una segunda pista
          'C': pista([(0.18, 3, 2.0), (0.1, 5, 0.0)])}           # la que nadie ve al entrenar
print({k: p['A'].shape for k, p in PISTAS.items()})

# %% 2 · El simulador de ia-4.3.1, compacto (II): física y carrera
VMAX, ACEL, GIRO, T = 5.0, 0.5, 0.2, 600

def evaluar(controlador, P, p):
    c, n = p['centro'], len(p['centro'])
    pos = np.tile(c[0], (P, 1)); rumbo = np.full(P, np.arctan2(*(c[1] - c[0])[::-1]))
    v, vivo, k = np.zeros(P), np.ones(P, bool), np.zeros(P, int)
    r = {'distancia': np.zeros(P), 'pasos': np.zeros(P), 'progreso': np.zeros(P)}
    tray = [pos.copy()]
    for _ in range(T):
        giro, acel = controlador(np.concatenate([sensores(pos, rumbo, p), (v / VMAX)[:, None]], 1))
        rumbo = rumbo + giro * GIRO
        v_n = np.clip(v + acel * ACEL, 0, VMAX)
        nueva = pos + v_n[:, None] * np.stack([np.cos(rumbo), np.sin(rumbo)], 1)
        vivo = vivo & ~(distancias(pos, nueva - pos, p) <= 1)       # ¿cruza una pared?
        pos, v = np.where(vivo[:, None], nueva, pos), np.where(vivo, v_n, 0)
        r['distancia'] += v; r['pasos'] += vivo
        kn = np.argmin(((pos[:, None, :] - c) ** 2).sum(-1), 1)
        r['progreso'] += (kn - k + n // 2) % n - n // 2; k = kn
        tray.append(pos.copy())
        if not vivo.any():
            break
    r['tray'] = np.array(tray)                                    # forma: (pasos + 1, P, 2)
    return r

def piloto_reglas(x):
    return np.clip(3 * (x[:, 3] + x[:, 4] - x[:, 0] - x[:, 1]), -1, 1), np.where(x[:, 2] > 0.5, 1.0, -1.0)

for nombre, p in PISTAS.items():
    r = evaluar(piloto_reglas, 1, p)
    print(f"pista {nombre}: piloto de reglas → progreso {r['progreso'][0]:.0f}, pasos {r['pasos'][0]:.0f}")

# %% 3 · Las tres pistas
def dibujar_pista(eje, p):
    for borde in (p['izq'], p['der']):
        eje.plot(*np.vstack([borde, borde[:1]]).T, color='black', lw=1.2)
    eje.plot(*p['centro'][0], 'o', color='tab:red', ms=4)
    eje.set_aspect('equal'); eje.axis('off')

fig, ejes = plt.subplots(1, 3, figsize=(13, 3.2))
for eje, (nombre, p) in zip(ejes, PISTAS.items()):
    dibujar_pista(eje, p); eje.set_title(f'pista {nombre}')
plt.show()

# %% 4 · Pesos fijos: la red y el algoritmo genético (copiados de ia-4.3.1)
N_GENES = 6 * 8 + 8 + 8 * 2 + 2                                   # 74

def red(G):
    W1, b1 = G[:, :48].reshape(-1, 6, 8), G[:, 48:56]
    W2, b2 = G[:, 56:72].reshape(-1, 8, 2), G[:, 72:74]
    def controlador(x):
        h = np.tanh(np.einsum('pi,pio->po', x, W1) + b1)
        y = np.tanh(np.einsum('pi,pio->po', h, W2) + b2)
        return y[:, 0], y[:, 1]
    return controlador

def evolucionar(aptitud, gens=40, P=50, semilla=0, sigma=0.3, prob_mut=0.2, elite=2):
    """aptitud(pob) → array de P números. Devuelve el mejor genoma y la media de cada generación."""
    rng = np.random.default_rng(semilla)
    pob = rng.normal(0, 1, (P, N_GENES))
    mejores, medias = [], []
    for g in range(gens):
        f = aptitud(pob)
        orden = np.argsort(-f)
        mejores.append((f[orden[0]], pob[orden[0]].copy())); medias.append(f.mean())
        hijos = [pob[i] for i in orden[:elite]]
        while len(hijos) < P:
            i, j, k, l = rng.integers(0, P, 4)
            m1, m2 = (pob[i] if f[i] > f[j] else pob[j]), (pob[k] if f[k] > f[l] else pob[l])
            hijo = np.where(rng.random(N_GENES) < 0.5, m1, m2)
            hijos.append(hijo + rng.normal(0, sigma, N_GENES) * (rng.random(N_GENES) < prob_mut))
        pob = np.array(hijos)
    return mejores, medias

# %% 5 · Evolucionar 40 generaciones en la pista A
def progreso_en(nombre):
    return lambda pob: evaluar(red(pob), len(pob), PISTAS[nombre])['progreso']

mejores_ga, medias_ga = evolucionar(progreso_en('A'), gens=40)
for g in [0, 4, 9, 19, 29, 39]:
    print(f'generación {g + 1:2d}: mejor progreso {mejores_ga[g][0]:4.0f} | media {medias_ga[g]:6.1f}')

# %% 6 · El mejor de las generaciones 1, 10 y 40
fig, ejes = plt.subplots(1, 3, figsize=(13, 3.6))
for eje, g in zip(ejes, [0, 9, 39]):
    f, genoma = mejores_ga[g]
    r = evaluar(red(genoma[None]), 1, PISTAS['A'])
    dibujar_pista(eje, PISTAS['A'])
    tr = r['tray'][:, 0]
    eje.scatter(tr[:, 0], tr[:, 1], c=np.arange(len(tr)), cmap='viridis', s=3)
    eje.plot(*tr[-1], 'x', color='tab:red', ms=9, mew=2)
    eje.set_title(f'generación {g + 1}: progreso {f:.0f}, {r["pasos"][0]:.0f} pasos')
plt.show()

# %% 7 · NEAT con neat-python: la configuración
import neat, os, random, tempfile

CONFIG = """
[NEAT]
fitness_criterion      = max
fitness_threshold      = 1000
no_fitness_termination = True
pop_size               = 50
reset_on_extinction    = False

[DefaultGenome]
num_inputs             = 6
num_hidden             = 0
num_outputs            = 2
initial_connection     = full_direct
feed_forward           = True
activation_default     = tanh
activation_options     = tanh
activation_mutate_rate = 0.0
aggregation_default    = sum
aggregation_options    = sum
aggregation_mutate_rate = 0.0
bias_init_mean         = 0.0
bias_init_stdev        = 1.0
bias_max_value         = 30.0
bias_min_value         = -30.0
bias_mutate_power      = 0.5
bias_mutate_rate       = 0.7
bias_replace_rate      = 0.1
response_init_mean     = 1.0
response_init_stdev    = 0.0
response_max_value     = 30.0
response_min_value     = -30.0
response_mutate_power  = 0.0
response_mutate_rate   = 0.0
response_replace_rate  = 0.0
weight_init_mean       = 0.0
weight_init_stdev      = 1.0
weight_max_value       = 30.0
weight_min_value       = -30.0
weight_mutate_power    = 0.5
weight_mutate_rate     = 0.8
weight_replace_rate    = 0.1
enabled_default        = True
enabled_mutate_rate    = 0.01
conn_add_prob          = 0.5
conn_delete_prob       = 0.2
node_add_prob          = 0.2
node_delete_prob       = 0.1
compatibility_disjoint_coefficient = 1.0
compatibility_weight_coefficient   = 0.5

[DefaultSpeciesSet]
compatibility_threshold = 3.0

[DefaultStagnation]
species_fitness_func   = max
max_stagnation         = 15
species_elitism        = 2

[DefaultReproduction]
elitism                = 2
survival_threshold     = 0.2
"""
ruta = os.path.join(tempfile.gettempdir(), 'coches_neat.cfg')
with open(ruta, 'w') as f:
    f.write(CONFIG)
config = neat.Config(neat.DefaultGenome, neat.DefaultReproduction,
                     neat.DefaultSpeciesSet, neat.DefaultStagnation, ruta)
print('versión de neat-python:', neat.__version__)
print('entradas:', config.genome_config.input_keys, '| salidas:', config.genome_config.output_keys)

# %% 8 · NEAT: evolucionar 40 generaciones en la pista A
def controlador_neat(redes):
    """Conduce a la vez a varios coches, cada uno con su red de neat-python."""
    def controlador(x):
        y = np.array([r.activate(fila) for r, fila in zip(redes, x.tolist())])
        return y[:, 0], y[:, 1]
    return controlador

def evaluar_genomas(genomas, config):
    redes = [neat.nn.FeedForwardNetwork.create(g, config) for _, g in genomas]
    r = evaluar(controlador_neat(redes), len(redes), PISTAS['A'])
    for (_, g), prog in zip(genomas, r['progreso']):
        g.fitness = float(prog)

random.seed(0)
poblacion = neat.Population(config, seed=0)
estadisticas = neat.StatisticsReporter()
poblacion.add_reporter(estadisticas)
ganador_neat = poblacion.run(evaluar_genomas, 40)

mejores_neat = [g.fitness for g in estadisticas.most_fit_genomes]
medias_neat = estadisticas.get_fitness_mean()
especies = estadisticas.get_species_sizes()
for g in [0, 4, 9, 19, 29, 39]:
    m = estadisticas.most_fit_genomes[g]
    ocultas = len(m.nodes) - 2
    activas = sum(c.enabled for c in m.connections.values())
    print(f'generación {g + 1:2d}: mejor {mejores_neat[g]:4.0f} | media {medias_neat[g]:6.1f} | '
          f'especies {sum(1 for s in especies[g] if s > 0)} | ocultas {ocultas} | conexiones {activas}')

# %% 9 · Pesos fijos frente a NEAT: las curvas
gens = np.arange(1, 41)
plt.figure(figsize=(8, 4))
plt.plot(gens, [m[0] for m in mejores_ga], color='tab:blue', label='pesos fijos: mejor')
plt.plot(gens, medias_ga, ':', color='tab:blue', label='pesos fijos: media')
plt.plot(gens, mejores_neat, color='tab:orange', label='NEAT: mejor')
plt.plot(gens, medias_neat, ':', color='tab:orange', label='NEAT: media')
plt.axhline(60, color='gray', lw=0.8); plt.text(1, 62, 'una vuelta', color='gray')
plt.xlabel('generación'); plt.ylabel('progreso (puntos de control)'); plt.legend()
plt.show()

def primera(curva, umbral):
    return next((g + 1 for g, v in enumerate(curva) if v >= umbral), None)
print('primera generación con una vuelta: pesos fijos', primera([m[0] for m in mejores_ga], 60),
      '| NEAT', primera(mejores_neat, 60))

# %% 10 · El examen: una pista que nunca han visto
genoma_ga = mejores_ga[-1][1]
red_neat = neat.nn.FeedForwardNetwork.create(ganador_neat, config)
conductores = {'pesos fijos': red(genoma_ga[None]), 'NEAT': controlador_neat([red_neat])}
fig, ejes = plt.subplots(1, 2, figsize=(11, 3.8))
for eje, (nombre, ctrl) in zip(ejes, conductores.items()):
    for pis in ['A', 'B', 'C']:
        r = evaluar(ctrl, 1, PISTAS[pis])
        print(f"{nombre:>11} en la pista {pis}: progreso {r['progreso'][0]:4.0f}, pasos {r['pasos'][0]:3.0f}")
    dibujar_pista(eje, PISTAS['C'])
    eje.plot(*r['tray'][:, 0].T, color='tab:blue'); eje.plot(*r['tray'][-1, 0], 'x', color='tab:red', ms=9, mew=2)
    eje.set_title(f'{nombre} en la pista C')
plt.show()

# %% 11 · Entrenar en dos pistas a la vez
def progreso_en_varias(nombres):
    """La aptitud es el peor progreso entre todas las pistas: obliga a ir bien en todas."""
    return lambda pob: np.min([progreso_en(n)(pob) for n in nombres], axis=0)

mejores_ab, medias_ab = evolucionar(progreso_en_varias(['A', 'B']), gens=40)
genoma_ab = mejores_ab[-1][1]
print('mejor aptitud (peor de A y B) en la generación 40:', mejores_ab[-1][0])
for pis in ['A', 'B', 'C']:
    r = evaluar(red(genoma_ab[None]), 1, PISTAS[pis])
    print(f"entrenado en A y B, en la pista {pis}: progreso {r['progreso'][0]:4.0f}, pasos {r['pasos'][0]:3.0f}")

# %% 12 · Mirar dentro: ¿qué hace el volante?
dif = np.linspace(-1, 1, 9)                         # (izquierda − derecha) de los sensores laterales
x = np.zeros((9, 6))
x[:, 0] = x[:, 1] = 0.5 - dif / 2                   # sensores de la derecha
x[:, 3] = x[:, 4] = 0.5 + dif / 2                   # sensores de la izquierda
x[:, 2], x[:, 5] = 1.0, 0.8                         # frente despejado, velocidad 4
giro_ab, acel_ab = red(np.tile(genoma_ab, (9, 1)))(x)
print('izq − dcha:', dif.round(2))
print('giro      :', giro_ab.round(2))
print('acelerador:', acel_ab.round(2))
x[:, 2] = 0.1                                       # ahora, una pared justo enfrente
print('acelerador con pared delante:', red(np.tile(genoma_ab, (9, 1)))(x)[1].round(2))

# %% 13 · Mirar dentro de la red de NEAT
nombres = {-1: 's_dcha', -2: 's_diag_dcha', -3: 's_frente', -4: 's_diag_izq', -5: 's_izq',
           -6: 'velocidad', 0: 'GIRO', 1: 'ACELERADOR'}
print('nodos:', sorted(ganador_neat.nodes))
for (i, o), c in sorted(ganador_neat.connections.items()):
    if c.enabled:
        print(f'{nombres.get(i, f"oculta {i}"):>12} → {nombres.get(o, f"oculta {o}"):<12} peso {c.weight:6.2f}')

# %% 14 · Un parámetro que falta en la configuración [error]
sin_pop = CONFIG.replace('pop_size               = 50\n', '')
with open(ruta, 'w') as f:
    f.write(sin_pop)
neat.Config(neat.DefaultGenome, neat.DefaultReproduction,
            neat.DefaultSpeciesSet, neat.DefaultStagnation, ruta)

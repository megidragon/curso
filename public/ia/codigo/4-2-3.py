# Clase ia-4.2.3 · NEAT (II): especies y práctica con neat-python

# %% 1 · El archivo de configuración
import os
import tempfile
import neat

CONFIG_XOR = """
[NEAT]
fitness_criterion      = max
fitness_threshold      = 3.9
pop_size               = 150
reset_on_extinction    = False
no_fitness_termination = False

[DefaultGenome]
num_inputs              = 2
num_outputs             = 1
num_hidden              = 0
feed_forward            = True
initial_connection      = full_direct
activation_default      = sigmoid
activation_mutate_rate  = 0.0
activation_options      = sigmoid
aggregation_default     = sum
aggregation_mutate_rate = 0.0
aggregation_options     = sum
bias_init_mean          = 0.0
bias_init_stdev         = 1.0
bias_max_value          = 30.0
bias_min_value          = -30.0
bias_mutate_power       = 0.5
bias_mutate_rate        = 0.7
bias_replace_rate       = 0.1
response_init_mean      = 1.0
response_init_stdev     = 0.0
response_max_value      = 30.0
response_min_value      = -30.0
response_mutate_power   = 0.0
response_mutate_rate    = 0.0
response_replace_rate   = 0.0
weight_init_mean        = 0.0
weight_init_stdev       = 1.0
weight_max_value        = 30
weight_min_value        = -30
weight_mutate_power     = 0.5
weight_mutate_rate      = 0.8
weight_replace_rate     = 0.1
enabled_default         = True
enabled_mutate_rate     = 0.01
conn_add_prob           = 0.5
conn_delete_prob        = 0.5
node_add_prob           = 0.2
node_delete_prob        = 0.2
compatibility_disjoint_coefficient = 1.0
compatibility_weight_coefficient   = 0.5

[DefaultSpeciesSet]
compatibility_threshold = 3.0

[DefaultStagnation]
species_fitness_func = max
max_stagnation       = 20
species_elitism      = 2

[DefaultReproduction]
elitism            = 2
survival_threshold = 0.2
min_species_size   = 2
"""

def cargar(texto, nombre):
    """Escribe la configuración en un archivo temporal y la carga."""
    ruta = os.path.join(tempfile.gettempdir(), nombre)
    with open(ruta, 'w') as f:
        f.write(texto)
    return neat.Config(neat.DefaultGenome, neat.DefaultReproduction,
                       neat.DefaultSpeciesSet, neat.DefaultStagnation, ruta)

config = cargar(CONFIG_XOR, 'xor.cfg')
print('neat-python', neat.__version__)
print('población:', config.pop_size, ' umbral de aptitud:', config.fitness_threshold)
print('entradas:', config.genome_config.input_keys, ' salidas:', config.genome_config.output_keys)
print('umbral de compatibilidad:', config.species_set_config.compatibility_threshold)

# %% 2 · NEAT resuelve el XOR
X = [(0.0, 0.0), (0.0, 1.0), (1.0, 0.0), (1.0, 1.0)]
T = [0.0, 1.0, 1.0, 0.0]

def evaluar_xor(genomas, config):
    for gid, genoma in genomas:
        red = neat.nn.FeedForwardNetwork.create(genoma, config)
        genoma.fitness = 4.0 - sum((red.activate(x)[0] - t) ** 2 for x, t in zip(X, T))

pob = neat.Population(config, seed=0)          # la semilla fija el módulo random
stats = neat.StatisticsReporter()               # guarda la historia de cada generación
pob.add_reporter(stats)
ganador = pob.run(evaluar_xor, 300)             # como mucho 300 generaciones
print('generaciones evaluadas:', len(stats.most_fit_genomes))
print('aptitud del ganador:', round(ganador.fitness, 4))
print('tamaño (nodos, conexiones activas):', ganador.size())
red = neat.nn.FeedForwardNetwork.create(ganador, config)
for x, t in zip(X, T):
    print(f'  {x} -> {red.activate(x)[0]:.3f}   (esperado {t})')

# %% 3 · Las curvas de aptitud
import matplotlib.pyplot as plt
import numpy as np

mejor = [g.fitness for g in stats.most_fit_genomes]
media = stats.get_fitness_mean()
plt.figure(figsize=(6, 3))
plt.plot(mejor, label='mejor'); plt.plot(media, label='media')
plt.axhline(3.9, color='gray', ls='--', lw=1, label='umbral 3.9')
plt.xlabel('generación'); plt.ylabel('aptitud'); plt.legend(); plt.show()
print('mejor en las generaciones 0, 25, 50 y 75:', [round(mejor[g], 3) for g in (0, 25, 50, 75)])

# %% 4 · Las especies a lo largo del tiempo
tamanos = np.array(stats.get_species_sizes())   # forma: (generaciones, especies)
print('forma de la tabla de especies:', tamanos.shape)
vivas = (tamanos > 0).sum(axis=1)
print('especies vivas en las generaciones 0, 25, 50, 75 y última:',
      [int(vivas[g]) for g in (0, 25, 50, 75, -1)])
plt.figure(figsize=(6, 3))
plt.stackplot(range(len(tamanos)), tamanos.T)
plt.xlabel('generación'); plt.ylabel('individuos por especie'); plt.show()

# %% 5 · La red ganadora, dibujada
from neat.graphs import required_for_output

def dibujar_red(genoma, config, eje):
    entradas, salidas = config.genome_config.input_keys, config.genome_config.output_keys
    activas = [c.key for c in genoma.connections.values() if c.enabled]
    usados = required_for_output(entradas, salidas, activas)
    ocultos = sorted(n for n in usados if n not in salidas)
    pos = {k: (i, 0) for i, k in enumerate(entradas)}
    pos.update({k: (i + 0.5, 1) for i, k in enumerate(ocultos)})
    pos.update({k: (i + 0.5, 2) for i, k in enumerate(salidas)})
    for (a, b) in activas:
        if a in pos and b in pos:
            w = genoma.connections[(a, b)].weight
            eje.annotate('', xy=pos[b], xytext=pos[a], arrowprops=dict(arrowstyle='->',
                         color='tab:red' if w > 0 else 'tab:blue', lw=0.5 + min(abs(w), 4)))
    for k, (x, y) in pos.items():
        eje.scatter(x, y, s=600, color='white', edgecolor='black', zorder=3)
        eje.text(x, y, str(k), ha='center', va='center', zorder=4)
    eje.axis('off'); eje.margins(0.25)
    return ocultos

fig, eje = plt.subplots(figsize=(4, 3.5))
ocultos = dibujar_red(ganador, config, eje)
plt.show()
print('nodos ocultos que influyen en la salida:', ocultos)
for c in sorted(ganador.connections.values(), key=lambda c: c.innovation):
    print(f'  innov {c.innovation:3d}: {c.key}  peso {c.weight:+.2f}  activa {c.enabled}')

# %% 6 · ¿Necesita NEAT una neurona oculta? Diez ejecuciones
resultados = []
for semilla in range(10):
    cfg = cargar(CONFIG_XOR, 'xor.cfg')            # configuración nueva en cada ejecución
    p = neat.Population(cfg, seed=semilla)
    s = neat.StatisticsReporter(); p.add_reporter(s)
    g = p.run(evaluar_xor, 300)
    activas = [c.key for c in g.connections.values() if c.enabled]
    n_ocultos = len(required_for_output([-1, -2], [0], activas) - {0})
    resultados.append((semilla, len(s.most_fit_genomes), round(g.fitness, 3), n_ocultos))
    print(f'semilla {semilla}: {len(s.most_fit_genomes):3d} generaciones, aptitud {g.fitness:.3f}, '
          f'{n_ocultos} ocultos')
print('media de generaciones:', np.mean([r[1] for r in resultados]))
p = neat.Population(config, seed=0)                # ¡el config del bloque 2, ya usado!
s = neat.StatisticsReporter(); p.add_reporter(s); p.run(evaluar_xor, 300)
print('semilla 0 reutilizando el config del bloque 2:', len(s.most_fit_genomes), 'generaciones')

# %% 7 · La distancia de compatibilidad: artículo y biblioteca
miembros = list(pob.population.values())
a, b = miembros[0], miembros[-1]

def distancia_articulo(a, b, c1=1.0, c2=1.0, c3=0.4):
    ia = {c.innovation: c for c in a.connections.values()}
    ib = {c.innovation: c for c in b.connections.values()}
    corte = min(max(ia), max(ib))                    # lo que pasa de aquí es exceso
    solo = set(ia) ^ set(ib)                         # genes de uno solo
    E = sum(1 for i in solo if i > corte)
    D = len(solo) - E
    W = np.mean([abs(ia[i].weight - ib[i].weight) for i in set(ia) & set(ib)])
    N = max(len(ia), len(ib))
    N = 1 if N < 20 else N                           # genomas pequeños
    return E, D, W, c1 * E / N + c2 * D / N + c3 * W

E, D, W, delta = distancia_articulo(a, b)
print(f'genomas {a.key} y {b.key}: E = {E}, D = {D}, W = {W:.3f}')
print(f'distancia del artículo (c1 = c2 = 1, c3 = 0.4): {delta:.3f}')
print(f'distancia de neat-python: {a.distance(b, config.genome_config):.3f}')

# %% 8 · Repartir la aptitud dentro de cada especie
todas = [g.fitness for g in pob.population.values()]
minimo, rango = min(todas), max(1.0, max(todas) - min(todas))
print('especie  miembros  mejor   media   ajustada')
for sid, esp in pob.species.species.items():
    f = [g.fitness for g in esp.members.values()]
    ajustada = (np.mean(f) - minimo) / rango                  # como en neat-python
    print(f'{sid:7d}  {len(f):8d}  {max(f):.3f}  {np.mean(f):.3f}  {ajustada:.3f}')

# %% 9 · NEAT equilibra el palo del CartPole
import gymnasium as gym

CONFIG_CP = (CONFIG_XOR.replace('fitness_threshold      = 3.9', 'fitness_threshold      = 500')
                       .replace('pop_size               = 150', 'pop_size               = 50')
                       .replace('num_inputs              = 2', 'num_inputs              = 4'))
config_cp = cargar(CONFIG_CP, 'cartpole.cfg')
env = gym.make('CartPole-v1')

def jugar(red, semilla):
    obs, info = env.reset(seed=semilla)
    pasos, fin = 0, False
    while not fin:
        obs, r, terminado, truncado, info = env.step(int(red.activate(obs)[0] > 0.5))
        pasos, fin = pasos + 1, terminado or truncado
    return pasos

def evaluar_cp(genomas, config):
    for gid, genoma in genomas:
        red = neat.nn.FeedForwardNetwork.create(genoma, config)
        genoma.fitness = float(np.mean([jugar(red, s) for s in (0, 1, 2)]))

pob_cp = neat.Population(config_cp, seed=2)
stats_cp = neat.StatisticsReporter(); pob_cp.add_reporter(stats_cp)
ganador_cp = pob_cp.run(evaluar_cp, 30)
print('mejor de cada generación:', [round(g.fitness, 1) for g in stats_cp.most_fit_genomes])
print('tamaño del ganador (nodos, conexiones activas):', ganador_cp.size())

# %% 10 · El ganador del CartPole, en episodios nuevos
red_cp = neat.nn.FeedForwardNetwork.create(ganador_cp, config_cp)
nuevos = [jugar(red_cp, s) for s in range(1000, 1020)]
print('pasos en 20 episodios nuevos:', nuevos)
print('media:', np.mean(nuevos))
fig, eje = plt.subplots(figsize=(4, 3))
dibujar_red(ganador_cp, config_cp, eje)
plt.show()
for c in ganador_cp.connections.values():
    print(f'  {c.key}  peso {c.weight:+.2f}  activa {c.enabled}')

# %% 11 · Un error típico: la configuración no tiene lo que la versión instalada espera [error]
con_exceso = CONFIG_XOR.replace('[DefaultGenome]', '[DefaultGenome]\ncompatibility_excess_coefficient = 2.0')
c = cargar(con_exceso, 'exceso.cfg')
print('¿usa compatibility_excess_coefficient?', hasattr(c.genome_config, 'compatibility_excess_coefficient'))
sin_umbral = CONFIG_XOR.replace('compatibility_threshold = 3.0', '')
cargar(sin_umbral, 'sin_umbral.cfg')

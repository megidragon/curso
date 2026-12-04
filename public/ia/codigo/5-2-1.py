# Clase ia-5.2.1 · Aprender por prueba y error

# %% 1 · El retorno con descuento, desde cero
def retorno(recompensas, gamma):
    """Suma las recompensas multiplicando la del paso t por gamma elevado a t."""
    total = 0.0
    for t, r in enumerate(recompensas):     # t = 0, 1, 2...
        total = total + (gamma ** t) * r
    return total

episodio = [0, 0, 0, 10]                    # recompensas de un episodio inventado
for gamma in [1.0, 0.9, 0.5, 0.0]:
    print('gamma =', gamma, '-> retorno =', round(retorno(episodio, gamma), 3))

# %% 2 · Primer contacto con Gymnasium
import gymnasium as gym
import numpy as np

env = gym.make('CartPole-v1')
obs, info = env.reset(seed=0)               # empieza un episodio con semilla fija
print('acciones posibles:', env.action_space)
print('observación:', env.observation_space.shape, '->', np.round(obs, 3))   # forma: (4,)
obs, r, terminado, truncado, info = env.step(1)   # empujar el carro a la derecha
print('tras un paso:', np.round(obs, 3), 'recompensa', r, terminado, truncado)

# %% 3 · Un episodio completo con acciones al azar
env.action_space.seed(0)                    # el azar de las acciones, también con semilla
obs, info = env.reset(seed=1)
total, pasos, fin = 0.0, 0, False
while not fin:
    accion = env.action_space.sample()      # 0 o 1 al azar
    obs, r, terminado, truncado, info = env.step(accion)
    total += r
    pasos += 1
    fin = terminado or truncado
print('pasos:', pasos, ' recompensa total:', total)
print('terminado:', terminado, ' truncado:', truncado)
print('ángulo final del palo (grados):', round(np.degrees(obs[2]), 1))

# %% 4 · Ver el episodio: fotogramas en fila
import matplotlib.pyplot as plt

env_img = gym.make('CartPole-v1', render_mode='rgb_array')
env_img.action_space.seed(0)
obs, info = env_img.reset(seed=1)
fotos = [env_img.render()]                  # cada foto: forma (400, 600, 3)
fin = False
while not fin:
    obs, r, terminado, truncado, info = env_img.step(env_img.action_space.sample())
    fotos.append(env_img.render())
    fin = terminado or truncado
env_img.close()
elegidas = np.linspace(0, len(fotos) - 1, 4).astype(int)
print('fotogramas guardados:', len(fotos), ' mostramos:', elegidas)
fig, ejes = plt.subplots(1, 4, figsize=(10, 2.2))
for eje, i in zip(ejes, elegidas):
    eje.imshow(fotos[i][100:350])           # recortamos el cielo vacío
    eje.set_title('paso ' + str(i))
    eje.axis('off')
plt.show()

# %% 5 · La línea base: 200 episodios al azar
def jugar(env, politica, episodios, semilla):
    """Juega varios episodios y devuelve la recompensa total de cada uno."""
    env.action_space.seed(semilla)
    totales = []
    for k in range(episodios):
        obs, info = env.reset(seed=semilla + k)
        total, fin = 0.0, False
        while not fin:
            obs, r, terminado, truncado, info = env.step(politica(obs))
            total += r
            fin = terminado or truncado
        totales.append(total)
    return np.array(totales)                # forma: (episodios,)

al_azar = lambda obs: env.action_space.sample()
base = jugar(env, al_azar, 200, semilla=100)
print('media:', base.mean(), ' desviación típica:', round(base.std(), 1))
print('mínimo:', base.min(), ' máximo:', base.max())
plt.figure(figsize=(6, 3))
plt.hist(base, bins=20)
plt.xlabel('recompensa total del episodio')
plt.ylabel('número de episodios')
plt.show()

# %% 6 · Segundo entorno: el lago helado, también al azar
lago = gym.make('FrozenLake-v1', map_name='4x4', is_slippery=True)
print('estados:', lago.observation_space, ' acciones:', lago.action_space)
# las reglas del lago: desde la casilla 0, acción 0 (izquierda)
for prob, destino, r, fin in lago.unwrapped.P[0][0]:
    print('  prob', round(prob, 3), '-> casilla', destino, ' recompensa', r)
lago_azar = lambda obs: lago.action_space.sample()
exitos = jugar(lago, lago_azar, 1000, semilla=0)
print('episodios que llegan a la meta:', int(exitos.sum()), 'de 1000')
print('recompensa media:', exitos.mean())

# %% 7 · Una regla fija (que no aprende) frente al azar
def regla_angulo(obs):
    """Empuja hacia el lado al que cae el palo."""
    angulo = obs[2]
    return 1 if angulo > 0 else 0

regla = jugar(env, regla_angulo, 200, semilla=100)
print('al azar:      media', base.mean())
print('regla fija:   media', regla.mean(), ' máximo', regla.max())

# %% 8 · Dos errores típicos con Gymnasium
nuevo = gym.make('CartPole-v1')
try:
    nuevo.step(0)                           # paso sin haber llamado antes a reset
except Exception as e:
    print(type(e).__name__, '->', e)
nuevo.reset(seed=0)
try:
    nuevo.step(2)                           # CartPole solo tiene las acciones 0 y 1
except Exception as e:
    print(type(e).__name__, '->', e)

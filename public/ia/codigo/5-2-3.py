# Clase ia-5.2.3 · Q-learning: aprender sin conocer las reglas

# %% 1 · Cinco actualizaciones a mano
import numpy as np

# Un pasillo inventado: casillas 0, 1, 2 y 3 (meta). Acciones: 0 izquierda, 1 derecha.
Q = np.zeros((4, 2))                        # forma: (4, 2): una fila por casilla
alfa, gamma = 0.5, 0.9
experiencia = [(2, 1, 1.0, 3, True),        # (estado, acción, recompensa, siguiente, final)
               (1, 1, 0.0, 2, False),
               (2, 0, 0.0, 1, False),
               (2, 1, 1.0, 3, True),
               (0, 1, 0.0, 1, False)]
for s, a, r, s2, final in experiencia:
    objetivo = r if final else r + gamma * Q[s2].max()   # lo recibido + lo mejor esperado
    Q[s, a] = Q[s, a] + alfa * (objetivo - Q[s, a])       # acercarse un paso alfa
    print(f'Q[{s},{a}] <- {Q[s, a]:.5f}   (objetivo {objetivo:.4f})')
print(Q)

# %% 2 · Q-learning para cualquier entorno de Gymnasium
import gymnasium as gym

def q_learning(env, episodios, alfa, gamma, epsilon, semilla):
    """Devuelve la tabla Q aprendida y la recompensa de cada episodio."""
    rng = np.random.default_rng(semilla)
    Q = np.zeros((env.observation_space.n, env.action_space.n))
    recompensas = np.zeros(episodios)
    for ep in range(episodios):
        s, info = env.reset(seed=semilla + ep)
        fin = False
        while not fin:
            if rng.random() < epsilon:                  # a veces, probar al azar
                a = int(rng.integers(env.action_space.n))
            else:                                       # si no, la mejor (empates al azar)
                a = int(rng.choice(np.flatnonzero(Q[s] == Q[s].max())))
            s2, r, terminado, truncado, info = env.step(a)
            objetivo = r if terminado else r + gamma * Q[s2].max()
            Q[s, a] += alfa * (objetivo - Q[s, a])
            s, fin = s2, terminado or truncado
            recompensas[ep] += r
    return Q, recompensas

lago = gym.make('FrozenLake-v1', map_name='4x4', is_slippery=False)
Q_lago, rec_lago = q_learning(lago, 500, alfa=0.5, gamma=0.9, epsilon=0.1, semilla=0)
print('primeros 100 episodios: llegan', int(rec_lago[:100].sum()))
print('últimos 100 episodios:  llegan', int(rec_lago[-100:].sum()))

# %% 3 · La curva de recompensa
import matplotlib.pyplot as plt

def media_movil(x, ventana):
    return np.convolve(x, np.ones(ventana) / ventana, mode='valid')

plt.figure(figsize=(6, 3))
plt.plot(media_movil(rec_lago, 20))
plt.xlabel('episodio')
plt.ylabel('tasa de llegada (media de 20)')
plt.ylim(-0.05, 1.05)
plt.show()
print('primer episodio que llega a la meta:', int(np.argmax(rec_lago > 0)))

# %% 4 · La tabla aprendida y su política
FLECHA = np.array(['←', '↓', '→', '↑'])          # acciones 0, 1, 2 y 3 de FrozenLake
mapa = lago.unwrapped.desc.astype(str)          # forma: (4, 4): letras S, F, H, G
print(np.round(Q_lago[[0, 4, 8, 9, 13, 14]], 3))  # algunas filas de la tabla
politica = FLECHA[Q_lago.argmax(axis=1)].reshape(4, 4)
politica[(mapa == 'H') | (mapa == 'G')] = '·'
for fila in politica:
    print(' '.join(fila))

# %% 5 · ¿Ha aprendido? Jugar sin explorar
def probar(env, Q, episodios, semilla):
    """Juega con la política voraz de Q y devuelve la recompensa media."""
    total = 0.0
    for ep in range(episodios):
        s, info = env.reset(seed=semilla + ep)
        fin = False
        while not fin:
            s, r, terminado, truncado, info = env.step(int(Q[s].argmax()))
            total += r
            fin = terminado or truncado
    return total / episodios

print('lago firme, política aprendida:', probar(lago, Q_lago, 100, semilla=10_000))

# %% 6 · El lago resbaladizo
resb = gym.make('FrozenLake-v1', map_name='4x4', is_slippery=True)
Q_resb, rec_resb = q_learning(resb, 5000, alfa=0.1, gamma=0.99, epsilon=0.1, semilla=0)
print('entrenando, últimos 1000 episodios:', rec_resb[-1000:].mean())
print('sin explorar, 1000 episodios:     ', probar(resb, Q_resb, 1000, semilla=10_000))
pol_resb = FLECHA[Q_resb.argmax(axis=1)].reshape(4, 4)
pol_resb[(mapa == 'H') | (mapa == 'G')] = '·'
for fila in pol_resb:
    print(' '.join(fila))

# %% 7 · El taxi: 500 estados y 6 acciones
taxi = gym.make('Taxi-v3')
Q_taxi, rec_taxi = q_learning(taxi, 2000, alfa=0.5, gamma=0.95, epsilon=0.1, semilla=0)
print('tabla:', Q_taxi.shape)
print('recompensa media, primeros 100 episodios:', rec_taxi[:100].mean())
print('recompensa media, últimos 100 episodios: ', rec_taxi[-100:].mean())
print('sin explorar, 100 episodios nuevos:      ', probar(taxi, Q_taxi, 100, semilla=10_000))
plt.figure(figsize=(6, 3))
plt.plot(media_movil(rec_taxi, 50))
plt.xlabel('episodio'); plt.ylabel('recompensa (media de 50)')
plt.show()

# %% 8 · Un viaje del taxi, fotograma a fotograma
taxi_img = gym.make('Taxi-v3', render_mode='rgb_array')
s, info = taxi_img.reset(seed=10_000)
fotos, fin, pasos = [taxi_img.render()], False, 0
while not fin:
    s, r, terminado, truncado, info = taxi_img.step(int(Q_taxi[s].argmax()))
    fotos.append(taxi_img.render())
    pasos, fin = pasos + 1, terminado or truncado
taxi_img.close()
print('pasos del viaje:', pasos, ' última recompensa:', r)
elegidas = np.linspace(0, len(fotos) - 1, 5).astype(int)
fig, ejes = plt.subplots(1, 5, figsize=(11, 2.6))
for eje, i in zip(ejes, elegidas):
    eje.imshow(fotos[i]); eje.set_title('paso ' + str(i)); eje.axis('off')
plt.show()

# %% 9 · Un error típico: usar el par que devuelve reset
s = lago.reset(seed=0)                      # ¡olvidamos separar (estado, info)!
print('s =', s)
try:
    print(Q_lago[s].max())
except Exception as e:
    print(type(e).__name__, '->', e)

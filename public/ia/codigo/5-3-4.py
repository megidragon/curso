# Clase ia-5.3.4 · Proyecto: un agente que aprende a jugar a la serpiente

# %% 1 · Las piezas del tablero
import numpy as np
DIRECCIONES = [(0, -1), (1, 0), (0, 1), (-1, 0)]   # arriba, derecha, abajo, izquierda, como (dx, dy)

def choca(p, cuerpo, lado):
    x, y = p                                       # ¿fuera del tablero o encima del cuerpo (sin la cola)?
    return x < 0 or y < 0 or x >= lado or y >= lado or p in cuerpo[:-1]

def vista_reducida(cuerpo, direccion, comida, lado):
    x, y = cuerpo[0]; o = []
    for giro in (0, -1, 1):                        # peligro recto, a la izquierda y a la derecha
        dx, dy = DIRECCIONES[(direccion + giro) % 4]
        o.append(float(choca((x + dx, y + dy), cuerpo, lado)))
    o += [float(direccion == i) for i in range(4)]                 # hacia dónde va
    o += [float(comida[0] < x), float(comida[0] > x), float(comida[1] < y), float(comida[1] > y)]   # dónde está la comida
    return np.array(o, np.float32)                 # forma: (11,)

def vista_tablero(cuerpo, comida, lado):
    t = np.zeros((3, lado, lado), np.float32)      # 3 capas: cabeza, cuerpo, comida
    t[0, cuerpo[0][1], cuerpo[0][0]] = 1
    for x, y in cuerpo[1:]: t[1, y, x] = 1
    t[2, comida[1], comida[0]] = 1
    return t.ravel()                               # forma: (3·lado·lado,)

print(vista_reducida([(4, 4), (3, 4), (2, 4)], 1, (6, 1), 8))
print(vista_tablero([(4, 4), (3, 4), (2, 4)], (6, 1), 8).shape)

# %% 2 · El entorno, con la interfaz de Gymnasium
import gymnasium as gym
from gymnasium import spaces

class Serpiente(gym.Env):
    def __init__(self, lado=8, recompensa='comida', vista='reducida', max_pasos=400, hambre=100):
        self.lado, self.recompensa, self.vista, self.max_pasos, self.hambre = lado, recompensa, vista, max_pasos, hambre
        self.action_space = spaces.Discrete(3)     # 0 seguir recto, 1 girar a la izquierda, 2 a la derecha
        n = 11 if vista == 'reducida' else 3 * lado * lado
        self.observation_space = spaces.Box(0, 1, (n,), np.float32)
    def _obs(self):
        if self.vista == 'reducida': return vista_reducida(self.cuerpo, self.dir, self.comida, self.lado)
        return vista_tablero(self.cuerpo, self.comida, self.lado)
    def _poner_comida(self):
        libres = [(x, y) for x in range(self.lado) for y in range(self.lado) if (x, y) not in self.cuerpo]
        self.comida = libres[self.np_random.integers(len(libres))]
    def reset(self, seed=None, options=None):
        super().reset(seed=seed)                   # siembra self.np_random
        c = self.lado // 2
        self.cuerpo, self.dir, self.pasos, self.sin_comer, self.comidas = [(c, c), (c - 1, c), (c - 2, c)], 1, 0, 0, 0
        self._poner_comida()
        return self._obs(), {}

# %% 3 · El paso y las dos recompensas
def paso(self, accion):
    self.dir = (self.dir + (0, -1, 1)[accion]) % 4
    dx, dy = DIRECCIONES[self.dir]; x, y = self.cuerpo[0]; nueva = (x + dx, y + dy)
    self.pasos += 1; self.sin_comer += 1
    if choca(nueva, self.cuerpo, self.lado):       # se acabó: pared o mordisco
        return self._obs(), (-1.0 if self.recompensa == 'comida' else 0.0), True, False, {'comidas': self.comidas}
    self.cuerpo.insert(0, nueva); comio = nueva == self.comida
    if comio:
        self.comidas += 1; self.sin_comer = 0
        if len(self.cuerpo) == self.lado ** 2: return self._obs(), 1.0, True, False, {'comidas': self.comidas}
        self._poner_comida()
    else:
        self.cuerpo.pop()                          # sin comer, la cola avanza y la serpiente no crece
    if self.recompensa == 'supervivencia': r = 1.0                       # +1 por cada paso vivo
    else: r = 1.0 if comio else -0.01                                   # +1 por comer, -0.01 por paso
    corta = self.pasos >= self.max_pasos or (self.recompensa == 'comida' and self.sin_comer >= self.hambre)
    return self._obs(), r, False, corta, {'comidas': self.comidas}

Serpiente.step = paso                              # se lo añadimos a la clase
from gymnasium.utils.env_checker import check_env
check_env(Serpiente())
print('check_env: sin errores')

# %% 4 · Una serpiente que juega al azar
def partidas(env, elegir, n, semilla):
    comidas, pasos, cortadas = [], [], 0
    for i in range(n):
        s, _ = env.reset(seed=semilla + i); fin = False
        while not fin:
            s, r, term, trunc, info = env.step(elegir(s)); fin = term or trunc
        comidas.append(info['comidas']); pasos.append(env.pasos); cortadas += trunc
    return np.mean(comidas), np.mean(pasos), cortadas / n

azar = np.random.default_rng(0)
c, p, f = partidas(Serpiente(), lambda s: int(azar.integers(3)), 200, 0)
print(f'al azar: {c:.2f} comidas por partida · {p:.1f} pasos · {100 * f:.0f} % de partidas cortadas por tiempo')

# %% 5 · PPO, copiado de ia-5.3.3: recoger datos
import torch
from torch import nn
torch.set_num_threads(1)                           # redes pequeñas: un hilo es más rápido y repetible
N, T = 8, 128

def recoger(envs, actor, critico, obs, fines):
    O = np.zeros((T, N, obs.shape[1]), np.float32); A, LP, R, F, V = (np.zeros((T, N), np.float32) for _ in range(5))
    for t in range(T):
        with torch.no_grad():
            o = torch.as_tensor(obs); d = torch.distributions.Categorical(logits=actor(o)); a = d.sample()
            V[t], LP[t] = critico(o).squeeze(-1).numpy(), d.log_prob(a).numpy()
        O[t], A[t] = obs, a.numpy()
        obs, R[t], term, trunc, info = envs.step(a.numpy()); F[t] = term | trunc
        for k in np.where(F[t] > 0)[0]: fines.append((info['final_info']['comidas'][k], bool(trunc[k])))
    with torch.no_grad(): v_ult = critico(torch.as_tensor(obs)).squeeze(-1).numpy()
    return (O, A, LP, R, F, V, v_ult), obs

# %% 6 · PPO, copiado de ia-5.3.3: aprender de los datos
def actualizar(actor, critico, opt, O, A, LP, R, F, V, v_ult, gamma=0.99, lam=0.95, eps=0.2):
    Adv, a = np.zeros_like(R), 0.0
    for t in reversed(range(T)):                   # ventaja generalizada
        v_sig = v_ult if t == T - 1 else V[t + 1]
        a = R[t] + gamma * v_sig * (1 - F[t]) - V[t] + gamma * lam * (1 - F[t]) * a; Adv[t] = a
    O, A, LP, Adv, Ret = (torch.as_tensor(x.reshape(T * N, *x.shape[2:])) for x in (O, A, LP, Adv, Adv + V))
    for _ in range(4):
        for j in torch.randperm(T * N).split(256):
            ad = (Adv[j] - Adv[j].mean()) / (Adv[j].std() + 1e-8)
            d = torch.distributions.Categorical(logits=actor(O[j])); c = torch.exp(d.log_prob(A[j].long()) - LP[j])
            perdida = -torch.min(c * ad, torch.clamp(c, 1 - eps, 1 + eps) * ad).mean() \
                      + 0.5 * ((critico(O[j]).squeeze(-1) - Ret[j]) ** 2).mean() - 0.01 * d.entropy().mean()
            opt.zero_grad(); perdida.backward(); opt.step()

def entrenar(rondas, semilla=0, **opciones):
    torch.manual_seed(semilla)
    envs = gym.vector.SyncVectorEnv([lambda: Serpiente(**opciones) for _ in range(N)], autoreset_mode=gym.vector.AutoresetMode.SAME_STEP)
    n = envs.single_observation_space.shape[0]
    red = lambda salidas: nn.Sequential(nn.Linear(n, 64), nn.Tanh(), nn.Linear(64, 64), nn.Tanh(), nn.Linear(64, salidas))
    actor, critico = red(3), red(1)
    opt = torch.optim.Adam(list(actor.parameters()) + list(critico.parameters()), lr=1e-3)
    obs, _ = envs.reset(seed=[100 * semilla + i for i in range(N)]); fines, curva = [], []
    for ronda in range(rondas):
        datos, obs = recoger(envs, actor, critico, obs, fines)
        actualizar(actor, critico, opt, *datos)
        curva.append(((ronda + 1) * T * N, np.mean([c for c, _ in fines[-50:]]), np.mean([x for _, x in fines[-50:]])))
    return actor, np.array(curva)

# %% 7 · Primer intento: premiar la supervivencia
actor_vivo, curva_vivo = entrenar(100, recompensa='supervivencia')
for pasos, comidas, cortadas in curva_vivo[19::20]:
    print(f'{int(pasos):6,} pasos · {comidas:5.2f} comidas por partida · {100 * cortadas:3.0f} % de partidas cortadas por tiempo')

# %% 8 · ¿Da vueltas de verdad?
def jugar_y_detectar(actor, semilla, **opciones):
    env = Serpiente(**opciones); s, _ = env.reset(seed=semilla); vistos, fotos = {}, []
    for t in range(env.max_pasos):
        foto = (tuple(env.cuerpo), env.comida)     # el estado completo del juego
        if foto in vistos: return t, vistos[foto], fotos
        vistos[foto] = t; fotos.append(foto)
        with torch.no_grad(): a = int(actor(torch.as_tensor(s)).argmax())
        s, r, term, trunc, _ = env.step(a)
        if term or trunc: return t, None, fotos
    return env.max_pasos, None, fotos

t, inicio, fotos_vivo = jugar_y_detectar(actor_vivo, 7, recompensa='supervivencia')
print(f'en el paso {t} el tablero repite exactamente el del paso {inicio}: un bucle de {t - inicio} pasos')
print('comidas antes de entrar en el bucle:', len(fotos_vivo[inicio][0]) - 3)

# %% 9 · Dibujar el bucle
import matplotlib.pyplot as plt

def dibujar(eje, foto, lado=8):
    cuerpo, comida = foto; img = np.ones((lado, lado, 3))
    for x, y in cuerpo[1:]: img[y, x] = (0.45, 0.75, 0.45)
    img[cuerpo[0][1], cuerpo[0][0]] = (0.1, 0.45, 0.1); img[comida[1], comida[0]] = (0.85, 0.2, 0.2)
    eje.imshow(img); eje.set_xticks([]); eje.set_yticks([])

idx = np.linspace(inicio, t - 1, 6).astype(int)
fig, ejes = plt.subplots(1, 6, figsize=(12, 2.4))
for eje, i in zip(ejes, idx): dibujar(eje, fotos_vivo[i]); eje.set_title(f'paso {i}')
plt.show()

# %% 10 · Segundo intento: premiar la comida
actor_comida, curva_comida = entrenar(150, recompensa='comida')
for pasos, comidas, cortadas in curva_comida[29::30]:
    print(f'{int(pasos):6,} pasos · {comidas:5.2f} comidas por partida · {100 * cortadas:3.0f} % cortadas (por tiempo o por hambre)')

# %% 11 · Ver el tablero entero en vez de 11 números
actor_tablero, curva_tablero = entrenar(150, recompensa='comida', vista='tablero')
for pasos, comidas, cortadas in curva_tablero[29::30]:
    print(f'{int(pasos):6,} pasos · {comidas:5.2f} comidas por partida · {100 * cortadas:3.0f} % cortadas (por tiempo o por hambre)')

# %% 12 · Curvas e informe final
plt.figure(figsize=(7, 3.6))
for curva, nombre in [(curva_vivo, 'supervivencia, vista reducida'), (curva_comida, 'comida, vista reducida'), (curva_tablero, 'comida, tablero completo')]:
    plt.plot(curva[:, 0], curva[:, 1], label=nombre)
plt.xlabel('pasos de entrenamiento'); plt.ylabel('comidas por partida (50 últimas)'); plt.legend(); plt.show()
voraz = lambda actor: (lambda s: int(actor(torch.as_tensor(s)).argmax()))                     # siempre la más probable
sorteo = lambda actor: (lambda s: int(torch.distributions.Categorical(logits=actor(torch.as_tensor(s))).sample()))
torch.manual_seed(1)
with torch.no_grad():
    for nombre, actor, ops in [('supervivencia', actor_vivo, {'recompensa': 'supervivencia'}), ('comida', actor_comida, {}), ('tablero', actor_tablero, {'vista': 'tablero'})]:
        for modo, elegir in [('voraz', voraz), ('sorteo', sorteo)]:
            c, p, f = partidas(Serpiente(**ops), elegir(actor), 100, 5000)
            print(f'{nombre:13s} {modo:6s}: {c:5.2f} comidas · {p:5.1f} pasos · {100 * f:3.0f} % cortadas')

# %% 13 · Un step con la interfaz antigua
class Antigua(Serpiente):
    def step(self, accion):
        obs, r, term, trunc, info = paso(self, accion)
        return obs, r, term or trunc, info         # 4 valores, como en la interfaz antigua
try:
    check_env(Antigua())
except Exception as error:
    print(type(error).__name__ + ':', error)

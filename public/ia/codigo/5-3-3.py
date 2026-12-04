# Clase ia-5.3.3 · Actor-crítico y PPO

# %% 1 · Error de diferencia temporal y ventaja, a mano
import numpy as np
r = np.array([1.0, 1.0, 1.0])                      # recompensas de 3 pasos inventados
V = np.array([2.0, 2.5, 1.0, 0.0])                 # lo que el crítico cree que vale cada estado (el último es final)
gamma, lam = 0.9, 0.95
delta = r + gamma * V[1:] - V[:-1]                 # δ_t = r_t + γ·V(s_{t+1}) - V(s_t)
print('errores de diferencia temporal δ_t:', delta.round(4).tolist())
A, a = np.zeros(3), 0.0
for t in reversed(range(3)):                       # ventaja generalizada: suma de δ con peso (γλ)^k
    a = delta[t] + gamma * lam * a
    A[t] = a
print('ventajas generalizadas A_t (λ = 0.95):', A.round(4).tolist())

# %% 2 · Actor y crítico en el carrito
import torch
from torch import nn
import gymnasium as gym
torch.set_num_threads(1)                           # redes pequeñas: un hilo es más rápido y repetible

def actor_critico(semilla, pasos=30000, K=32, lr_actor=3e-3):
    torch.manual_seed(semilla); env = gym.make('CartPole-v1')
    actor = nn.Sequential(nn.Linear(4, 32), nn.ReLU(), nn.Linear(32, 2))     # decide: logits de 2 acciones
    critico = nn.Sequential(nn.Linear(4, 32), nn.ReLU(), nn.Linear(32, 1))   # valora: V(s)
    opt_a, opt_c = torch.optim.Adam(actor.parameters(), lr=lr_actor), torch.optim.Adam(critico.parameters(), lr=1e-2)
    s, _ = env.reset(seed=semilla); dur, duraciones, buf = 0, [], []
    for t in range(pasos):
        with torch.no_grad(): a = int(torch.distributions.Categorical(logits=actor(torch.as_tensor(s))).sample())
        s2, r, term, trunc, _ = env.step(a); buf.append((s, a, r, s2, float(term))); dur += 1; s = s2
        if term or trunc: duraciones.append(dur); dur = 0; s, _ = env.reset()
        if len(buf) == K:                          # cada K pasos, una actualización
            S, A, R, S2, F = [torch.as_tensor(np.array(x), dtype=torch.float32) for x in zip(*buf)]; buf = []
            v = critico(S).squeeze(1)
            with torch.no_grad(): objetivo = R + 0.99 * (1 - F) * critico(S2).squeeze(1)
            ventaja = (objetivo - v).detach()      # δ_t: la ventaja estimada con un paso
            opt_c.zero_grad(); ((objetivo - v) ** 2).mean().backward(); opt_c.step()
            logp = torch.distributions.Categorical(logits=actor(S)).log_prob(A.long())
            opt_a.zero_grad(); (-(logp * ventaja).mean()).backward(); opt_a.step()
    return np.array(duraciones)

for sem in (0, 1):
    d = actor_critico(sem)
    print(f'semilla {sem}: {len(d)} episodios · media de los 20 últimos = {d[-20:].mean():.1f}')

# %% 3 · Pasos demasiado grandes
for sem in (0, 1):
    d = actor_critico(sem, lr_actor=1e-2)          # la misma receta con una tasa del actor 3.3 veces mayor
    print(f'semilla {sem}, lr del actor 0.01: {len(d)} episodios · media de los 20 últimos = {d[-20:].mean():.1f} · mejor = {d.max()}')

# %% 4 · El recorte de PPO, número a número
eps = 0.2
for ventaja in (+1.0, -1.0):
    for cociente in (0.5, 1.0, 1.5):
        sin_recorte = cociente * ventaja
        recortado = np.clip(cociente, 1 - eps, 1 + eps) * ventaja
        print(f'A = {ventaja:+.0f} · r = {cociente:.1f} -> r·A = {sin_recorte:+.2f} · recortado = {recortado:+.2f} · mínimo = {min(sin_recorte, recortado):+.2f}')

# %% 5 · El módulo lunar sin entrenar
import matplotlib.pyplot as plt

luna = gym.make('LunarLander-v3', render_mode='rgb_array')
print('observación:', luna.observation_space.shape, '· acciones:', luna.action_space)
luna.action_space.seed(0)
totales = []
for ep in range(10):                               # 10 episodios con acciones al azar
    s, _ = luna.reset(seed=ep); total, fin = 0.0, False
    while not fin:
        s, r, term, trunc, _ = luna.step(luna.action_space.sample()); total += r; fin = term or trunc
    totales.append(total)
print('puntos de 10 episodios al azar:', np.round(totales, 1).tolist())
print('media:', round(np.mean(totales), 1))

# %% 6 · El actor-crítico de PPO y la recogida de datos
N, T = 8, 256                                      # 8 copias del entorno, 256 pasos cada una por ronda
envs = gym.vector.SyncVectorEnv([lambda: gym.make('LunarLander-v3') for _ in range(N)],
                                autoreset_mode=gym.vector.AutoresetMode.SAME_STEP)
def mlp(salidas):
    return nn.Sequential(nn.Linear(8, 64), nn.Tanh(), nn.Linear(64, 64), nn.Tanh(), nn.Linear(64, salidas))

def recoger(actor, critico, obs, puntos):
    O, A, LP, R, F, V = (np.zeros((T, N) + f, np.float32) for f in [(8,), (), (), (), (), ()])
    for t in range(T):
        with torch.no_grad():
            o = torch.as_tensor(obs); d = torch.distributions.Categorical(logits=actor(o)); a = d.sample()
            V[t], LP[t] = critico(o).squeeze(-1).numpy(), d.log_prob(a).numpy()
        O[t], A[t] = obs, a.numpy()
        obs, R[t], term, trunc, info = envs.step(a.numpy())
        F[t] = term | trunc                        # fin del episodio en esa copia
        if 'episode' in info: puntos += info['episode']['r'][info['_episode']].tolist()   # puntos de los que acaban
    with torch.no_grad(): v_ult = critico(torch.as_tensor(obs)).squeeze(-1).numpy()
    return O, A, LP, R, F, V, v_ult, obs

# %% 7 · La ventaja generalizada y la actualización recortada
def ventajas(R, F, V, v_ult, gamma=0.99, lam=0.95):
    Adv, a = np.zeros_like(R), 0.0
    for t in reversed(range(T)):
        v_sig = v_ult if t == T - 1 else V[t + 1]
        delta = R[t] + gamma * v_sig * (1 - F[t]) - V[t]
        a = delta + gamma * lam * (1 - F[t]) * a; Adv[t] = a
    return Adv, Adv + V                            # ventajas y objetivos del crítico

def actualizar(actor, critico, opt, datos, epocas=4, lote=256, eps=0.2):
    O, A, LP, Adv, Ret = (torch.as_tensor(x.reshape(T * N, *x.shape[2:])) for x in datos)
    for _ in range(epocas):                        # varias pasadas sobre los mismos datos
        for j in torch.randperm(T * N).split(lote):
            ad = (Adv[j] - Adv[j].mean()) / (Adv[j].std() + 1e-8)
            d = torch.distributions.Categorical(logits=actor(O[j]))
            cociente = torch.exp(d.log_prob(A[j].long()) - LP[j])   # π_nueva / π_vieja
            l_clip = torch.min(cociente * ad, torch.clamp(cociente, 1 - eps, 1 + eps) * ad).mean()
            l_v = ((critico(O[j]).squeeze(-1) - Ret[j]) ** 2).mean()
            perdida = -l_clip + 0.5 * l_v - 0.01 * d.entropy().mean()
            opt.zero_grad(); perdida.backward()
            nn.utils.clip_grad_norm_(list(actor.parameters()) + list(critico.parameters()), 0.5); opt.step()

# %% 8 · Entrenar PPO en el módulo lunar
torch.manual_seed(0)
envs = gym.wrappers.vector.RecordEpisodeStatistics(envs)   # anota los puntos de cada episodio terminado
actor, critico = mlp(4), mlp(1)
opt = torch.optim.Adam(list(actor.parameters()) + list(critico.parameters()), lr=1e-3)
obs, _ = envs.reset(seed=list(range(N)))
puntos, historia = [], []
for ronda in range(1, 251):
    O, A, LP, R, F, V, v_ult, obs = recoger(actor, critico, obs, puntos)
    Adv, Ret = ventajas(R, F, V, v_ult)
    actualizar(actor, critico, opt, (O, A, LP, Adv, Ret))
    historia.append((ronda * T * N, np.mean(puntos[-30:])))
    if ronda % 25 == 0:
        print(f'ronda {ronda:3d} · {ronda * T * N:7,} pasos · {len(puntos):4d} episodios · media de los 30 últimos = {historia[-1][1]:7.1f}')

# %% 9 · La curva de aprendizaje
pasos, medias = zip(*historia)
plt.figure(figsize=(7, 3.6))
plt.plot(pasos, medias, label='PPO (media de los 30 últimos episodios)')
plt.axhline(200, color='C2', ls='--', label='umbral de «resuelto» (200)')
plt.axhline(np.mean(totales), color='C3', ls=':', label='acciones al azar')
plt.xlabel('pasos de entorno'); plt.ylabel('puntos por episodio'); plt.legend(); plt.show()

# %% 10 · Antes y después
def aterrizar(actor, semilla, dibujar=False):
    s, _ = luna.reset(seed=semilla); total, fotos, t, fin = 0.0, [], 0, False
    while not fin:
        if dibujar and t % 60 == 0: fotos.append(luna.render())
        with torch.no_grad(): a = int(actor(torch.as_tensor(s)).argmax())   # la acción más probable
        s, r, term, trunc, _ = luna.step(a); total += r; t += 1; fin = term or trunc
    return total, fotos + ([luna.render()] if dibujar else [])

finales = [aterrizar(actor, 1000 + i)[0] for i in range(20)]
print('20 episodios nuevos con el actor entrenado:', np.round(finales, 0).astype(int).tolist())
print(f'media = {np.mean(finales):.1f} · episodios con 200 o más = {sum(f >= 200 for f in finales)} de 20')
total_antes, antes = aterrizar(mlp(4), 1000, dibujar=True)        # una red recién creada, sin entrenar
total_despues, despues = aterrizar(actor, 1000, dibujar=True)
fig, ejes = plt.subplots(2, 5, figsize=(12, 4.2))
for fila, (fotos, total, nombre) in enumerate([(antes, total_antes, 'sin entrenar'), (despues, total_despues, 'entrenado')]):
    elegidas = [fotos[int(i)] for i in np.linspace(0, len(fotos) - 1, 5)]
    for eje, foto in zip(ejes[fila], elegidas): eje.imshow(foto); eje.axis('off')
    ejes[fila][0].set_title(f'{nombre}: {total:.0f} puntos', loc='left')
plt.show()

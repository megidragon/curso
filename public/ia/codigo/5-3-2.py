# Clase ia-5.3.2 · Gradiente de política

# %% 1 · Una red que devuelve probabilidades
import numpy as np
import torch
from torch import nn
import gymnasium as gym
torch.set_num_threads(1)                           # redes pequeñas: un hilo es más rápido y repetible

torch.manual_seed(0)
politica = nn.Sequential(nn.Linear(4, 32), nn.ReLU(), nn.Linear(32, 2))   # 4 números -> 2 logits
s, _ = gym.make('CartPole-v1').reset(seed=0)
logits = politica(torch.as_tensor(s))              # forma: (2,)
dist = torch.distributions.Categorical(logits=logits)
print('probabilidades:', dist.probs.detach().numpy().round(4))
muestras = dist.sample((1000,))                    # 1000 acciones sorteadas, forma: (1000,)
print('veces que sale cada acción en 1000 sorteos:', torch.bincount(muestras).tolist())
print('log π(0|s) =', round(dist.log_prob(torch.tensor(0)).item(), 4), '· log π(1|s) =', round(dist.log_prob(torch.tensor(1)).item(), 4))

# %% 2 · El episodio de tres pasos, a mano
recompensas = np.array([1.0, 0.0, 2.0])            # un episodio inventado de 3 pasos
gamma = 0.9
G = np.zeros(3)
g = 0.0
for t in reversed(range(3)):                       # de atrás hacia delante: G_t = r_t + γ·G_{t+1}
    g = recompensas[t] + gamma * g
    G[t] = g
print('retornos desde cada paso G_t:', G.round(4).tolist())
b = G.mean()
print('línea base (media de los G_t):', round(b, 4))
print('pesos con línea base G_t - b:', (G - b).round(4).tolist())

# %% 3 · Un paso de REINFORCE sube la acción premiada
a = torch.tensor(1)                                # supongamos que se eligió «derecha»…
peso = 5.0                                         # …y que después llegó un retorno de 5
opt = torch.optim.SGD(politica.parameters(), lr=0.01)
for paso in range(3):
    dist = torch.distributions.Categorical(logits=politica(torch.as_tensor(s)))
    perdida = -dist.log_prob(a) * peso             # el menos: el optimizador baja, nosotros queremos subir
    opt.zero_grad(); perdida.backward(); opt.step()
    print(f'paso {paso + 1}: π(derecha|s) antes = {dist.probs[1].item():.4f}')
print('después:', round(torch.softmax(politica(torch.as_tensor(s)), -1)[1].item(), 4))

# %% 4 · REINFORCE completo (con línea base opcional)
def reinforce(semilla, episodios=300, base=False, lr=1e-2, gamma=0.99):
    torch.manual_seed(semilla); env = gym.make('CartPole-v1')
    pol = nn.Sequential(nn.Linear(4, 32), nn.ReLU(), nn.Linear(32, 2))
    v = nn.Sequential(nn.Linear(4, 32), nn.ReLU(), nn.Linear(32, 1))   # la línea base aprendida V(s)
    opt_p, opt_v = torch.optim.Adam(pol.parameters(), lr=lr), torch.optim.Adam(v.parameters(), lr=1e-2)
    duraciones = []
    for ep in range(episodios):
        s, _ = env.reset(seed=1000 * semilla + ep); S, A, R = [], [], []
        while True:                                # 1. jugar un episodio entero
            with torch.no_grad(): a = int(torch.distributions.Categorical(logits=pol(torch.as_tensor(s))).sample())
            s2, r, term, trunc, _ = env.step(a); S.append(s); A.append(a); R.append(r); s = s2
            if term or trunc: break
        G, g = np.zeros(len(R), np.float32), 0.0
        for t in reversed(range(len(R))): g = R[t] + gamma * g; G[t] = g   # 2. retornos G_t
        St, At, Gt = torch.as_tensor(np.array(S)), torch.as_tensor(A), torch.as_tensor(G)
        peso = Gt
        if base:                                   # 3. restar V(s_t) y mejorar V
            vs = v(St).squeeze(1); peso = Gt - vs.detach()
            opt_v.zero_grad(); ((vs - Gt) ** 2).mean().backward(); opt_v.step()
        logp = torch.distributions.Categorical(logits=pol(St)).log_prob(At)
        opt_p.zero_grad(); (-(logp * peso).mean()).backward(); opt_p.step()   # 4. subir log π·peso
        duraciones.append(len(R))
    return np.array(duraciones), pol

# %% 5 · Cuatro semillas sin línea base
sin_base = []
for sem in range(4):
    d, pol = reinforce(sem)
    sin_base.append(d)
    p_izq = torch.softmax(pol(torch.as_tensor(s)), -1)[0].item()    # en el estado del bloque 1
    print(f'semilla {sem}: media de los 20 últimos = {d[-20:].mean():6.1f} · mejor = {d.max():3d} · π(izquierda|s) = {p_izq:.4f}')

# %% 6 · Las mismas cuatro semillas con línea base
con_base, politicas = [], []
for sem in range(4):
    d, pol = reinforce(sem, base=True)
    con_base.append(d); politicas.append(pol)
    print(f'semilla {sem}: media de los 20 últimos episodios = {d[-20:].mean():6.1f} · mejor episodio = {d.max()}')

# %% 7 · Comparar la variabilidad entre semillas
import matplotlib.pyplot as plt

fig, ejes = plt.subplots(1, 2, figsize=(10, 3.6), sharey=True)
for eje, grupo, titulo in zip(ejes, [sin_base, con_base], ['REINFORCE', 'REINFORCE con línea base']):
    for sem, d in enumerate(grupo):
        eje.plot(np.convolve(d, np.ones(10) / 10, mode='valid'), label=f'semilla {sem}')
    eje.set_title(titulo); eje.set_xlabel('episodio')
ejes[0].set_ylabel('duración (media de 10)'); ejes[1].legend(); plt.show()
for nombre, grupo in [('sin línea base', sin_base), ('con línea base', con_base)]:
    finales = [d[-20:].mean() for d in grupo]
    print(f'{nombre}: media entre semillas = {np.mean(finales):6.1f} · desviación típica entre semillas = {np.std(finales):6.1f}')

# %% 8 · El ruido del gradiente, medido
torch.manual_seed(5)
pol0 = nn.Sequential(nn.Linear(4, 32), nn.ReLU(), nn.Linear(32, 2))   # una política fija, sin entrenar
env = gym.make('CartPole-v1')
gradientes = {False: [], True: []}
for ep in range(200):                              # 200 episodios con la misma política
    s, _ = env.reset(seed=ep); logps, R = [], []
    while True:
        dist = torch.distributions.Categorical(logits=pol0(torch.as_tensor(s)))
        a = dist.sample(); logps.append(dist.log_prob(a))
        s, r, term, trunc, _ = env.step(int(a)); R.append(r)
        if term or trunc: break
    G = torch.as_tensor(np.cumsum(R[::-1])[::-1].copy(), dtype=torch.float32)   # G_t con γ = 1
    for base in (False, True):
        peso = G - 10.0 if base else G             # línea base fija: 10, una duración típica al azar
        pol0.zero_grad(); (-(torch.stack(logps) * peso).sum()).backward(retain_graph=True)
        gradientes[base].append(torch.cat([p.grad.flatten() for p in pol0.parameters()]).clone())
for base in (False, True):
    g = torch.stack(gradientes[base])              # forma: (200, 226)
    print(f'línea base {"10" if base else "0 "}: norma del gradiente medio = {g.mean(0).norm():.3f} · varianza total = {g.var(0).sum():.2f}')

# %% 9 · Dos errores al pedir probabilidades
probs_mal = torch.tensor([0.7, 0.5, -0.2])         # «probabilidades» con un número negativo
try:
    torch.distributions.Categorical(probs=probs_mal)
except ValueError as error:
    print('ValueError:', error)
dist = torch.distributions.Categorical(logits=torch.zeros(2))   # dos acciones: 0 y 1
try:
    dist.log_prob(torch.tensor(2))                 # la acción 2 no existe
except ValueError as error:
    print('ValueError:', error)

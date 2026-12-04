# Clase ia-5.3.1 · Redes Q profundas (DQN)

# %% 1 · Por qué no cabe en una tabla
import numpy as np
import gymnasium as gym

entorno = gym.make('CartPole-v1')
print('observación:', entorno.observation_space)
print('acciones:', entorno.action_space)
s, _ = entorno.reset(seed=0)
print('primer estado:', np.round(s, 4))            # forma: (4,)
azar = []
entorno.action_space.seed(0)
for ep in range(100):                              # 100 episodios empujando al azar
    s_, _ = entorno.reset(seed=ep); fin, pasos = False, 0
    while not fin:
        s_, r, term, trunc, _ = entorno.step(entorno.action_space.sample()); pasos += 1; fin = term or trunc
    azar.append(pasos)
print('al azar: duración media', np.mean(azar), '· la más larga', max(azar))
for casillas in [10, 20, 50]:                      # trocear cada variable en «casillas» trozos
    filas = casillas ** 4                          # una fila de la tabla Q por combinación
    print(f'{casillas:2d} trozos por variable -> {filas:>9,} estados x 2 acciones = {2 * filas:>10,} números')

# %% 2 · Una red que da un valor Q por acción
import torch
from torch import nn
torch.set_num_threads(1)                           # redes pequeñas: un hilo es más rápido y repetible

def red_q():
    return nn.Sequential(nn.Linear(4, 64), nn.ReLU(),     # 4 números del estado -> 64
                         nn.Linear(64, 64), nn.ReLU(),
                         nn.Linear(64, 2))                # 2 salidas: Q(s, izquierda), Q(s, derecha)

torch.manual_seed(0)
q = red_q()
valores = q(torch.as_tensor(s))                    # forma: (2,)
print('Q(s, ·) =', valores.detach().numpy().round(4))
print('acción voraz:', int(valores.argmax()), '· parámetros:', sum(p.numel() for p in q.parameters()))

# %% 3 · El objetivo de Bellman para un lote
r_lote = torch.tensor([1.0, 1.0, 1.0])            # recompensas de 3 transiciones inventadas
fin_lote = torch.tensor([0.0, 0.0, 1.0])          # la tercera terminó el episodio
q_siguiente = torch.tensor([[20.0, 22.0],         # Q de la red objetivo en s' (forma: (3, 2))
                            [15.0, 14.0],
                            [30.0, 31.0]])
gamma = 0.99
y = r_lote + gamma * (1 - fin_lote) * q_siguiente.max(dim=1).values
print('máximo en s\':', q_siguiente.max(dim=1).values.tolist())
print('objetivos y :', [round(v, 4) for v in y.tolist()])
q_actual = torch.tensor([21.0, 16.0, 3.0])        # lo que la red estimaba para (s, a)
print('errores y - Q:', [round(v, 4) for v in (y - q_actual).tolist()])
print('pérdida de Huber (SmoothL1):', round(nn.functional.smooth_l1_loss(q_actual, y).item(), 4))

# %% 4 · La memoria de repetición
class Memoria:
    def __init__(self, capacidad, rng):
        self.s = np.zeros((capacidad, 4), np.float32);  self.s2 = np.zeros((capacidad, 4), np.float32)
        self.a = np.zeros(capacidad, np.int64);         self.r = np.zeros(capacidad, np.float32)
        self.fin = np.zeros(capacidad, np.float32)
        self.capacidad, self.n, self.rng = capacidad, 0, rng
    def guardar(self, s, a, r, s2, fin):
        i = self.n % self.capacidad                # al llenarse, pisa la experiencia más vieja
        self.s[i], self.a[i], self.r[i], self.s2[i], self.fin[i] = s, a, r, s2, fin
        self.n += 1
    def muestra(self, k):
        i = self.rng.integers(min(self.n, self.capacidad), size=k)   # k índices al azar
        return [torch.from_numpy(x[i]) for x in (self.s, self.a, self.r, self.s2, self.fin)]

m = Memoria(5, np.random.default_rng(0))
for t in range(7):                                 # 7 experiencias en una memoria de 5
    m.guardar(np.full(4, t), t % 2, 1.0, np.full(4, t + 1), 0.0)
print('estados guardados (primer número):', m.s[:, 0].tolist())
print('una muestra de 3:', m.muestra(3)[0][:, 0].tolist())

# %% 5 · El algoritmo DQN completo
def dqn(semilla, pasos=10000, repeticion=True, objetivo=True, lote=64, copiar_cada=250):
    torch.manual_seed(semilla); rng = np.random.default_rng(semilla)
    env = gym.make('CartPole-v1')
    q, q_obj = red_q(), red_q()
    q_obj.load_state_dict(q.state_dict())           # la red objetivo empieza siendo una copia
    opt = torch.optim.Adam(q.parameters(), lr=1e-3)
    mem = Memoria(10000 if repeticion else 1, rng)  # sin repetición: solo la última experiencia
    k = lote if repeticion else 1
    s, _ = env.reset(seed=semilla); retorno, retornos = 0.0, []
    for t in range(pasos):
        eps = max(0.05, 1 - t / 2000)               # exploración ε-voraz que baja de 1 a 0.05
        if rng.random() < eps: a = int(rng.integers(2))
        else:
            with torch.no_grad(): a = int(q(torch.as_tensor(s)).argmax())
        s2, r, term, trunc, _ = env.step(a); retorno += r
        mem.guardar(s, a, r, s2, float(term)); s = s2
        if term or trunc:
            retornos.append(retorno); retorno = 0.0; s, _ = env.reset()
        if mem.n >= k:
            sb, ab, rb, s2b, fb = mem.muestra(k)    # k experiencias al azar (o la última)
            with torch.no_grad():
                y = rb + 0.99 * (1 - fb) * (q_obj if objetivo else q)(s2b).max(dim=1).values
            perdida = nn.functional.smooth_l1_loss(q(sb).gather(1, ab[:, None]).squeeze(1), y)
            opt.zero_grad(); perdida.backward(); opt.step()
            if objetivo and t % copiar_cada == 0: q_obj.load_state_dict(q.state_dict())
    return np.array(retornos), q

# %% 6 · Entrenar el DQN completo
retornos, q_entrenada = dqn(semilla=0)
print('episodios jugados:', len(retornos))
for i in range(0, len(retornos), max(1, len(retornos) // 8)):
    print(f'episodio {i + 1:4d}: duró {retornos[i]:5.0f} pasos')
print('media de los 10 últimos episodios de entrenamiento:', retornos[-10:].mean())

# %% 7 · Con y sin cada remedio
import matplotlib.pyplot as plt

variantes = {'DQN completo': (True, True), 'sin memoria de repetición': (False, True), 'sin red objetivo': (True, False)}
resultados = {}
for nombre, (rep, obj) in variantes.items():
    resultados[nombre] = [dqn(sem, repeticion=rep, objetivo=obj) for sem in (0, 1)]   # (retornos, red)
    medias = [r[-10:].mean() for r, _ in resultados[nombre]]
    print(f'{nombre:26s} · episodios: {[len(r) for r, _ in resultados[nombre]]} · media últimos 10: {np.round(medias, 1).tolist()}')

for color, (nombre, rs) in zip(['C0', 'C1', 'C3'], resultados.items()):
    for j, (r, _) in enumerate(rs):
        suave = np.convolve(r, np.ones(10) / 10, mode='valid')   # media móvil de 10 episodios
        plt.plot(np.cumsum(r)[9:], suave, color=color, alpha=0.9 if j == 0 else 0.5, label=nombre if j == 0 else None)
plt.xlabel('pasos de entrenamiento'); plt.ylabel('duración del episodio (media de 10)')
plt.legend(); plt.title('DQN en CartPole-v1: dos semillas por variante'); plt.show()

# %% 8 · El agente entrenado, en acción
def jugar(q, semilla, dibujar=False):
    env = gym.make('CartPole-v1', render_mode='rgb_array' if dibujar else None)
    s, _ = env.reset(seed=semilla); total, fotos, acciones = 0, [], []
    while True:
        if dibujar and total % 25 == 0: fotos.append(env.render())
        with torch.no_grad(): a = int(q(torch.as_tensor(s)).argmax())   # sin exploración
        s, r, term, trunc, _ = env.step(a); total += r; acciones.append(a)
        if term or trunc: return total, fotos, acciones

print('duración de 5 partidas sin explorar:', [jugar(q_entrenada, 100 + i)[0] for i in range(5)])
for nombre in ['sin memoria de repetición', 'sin red objetivo']:
    total, _, acciones = jugar(resultados[nombre][0][1], 100)
    print(f'{nombre}: duró {total:.0f} pasos · acciones: {acciones}')
total, fotos, _ = jugar(q_entrenada, 100, dibujar=True)
fig, ejes = plt.subplots(1, len(fotos), figsize=(2.2 * len(fotos), 2))
for k, (eje, foto) in enumerate(zip(ejes, fotos)):
    eje.imshow(foto[150:320]); eje.set_title(f'paso {25 * k}'); eje.axis('off')
plt.show()

# %% 9 · Dos errores típicos al escribir el objetivo
q_sb = q_entrenada(torch.zeros(3, 4))              # forma: (3, 2)
acciones = torch.tensor([0, 1, 1])                 # forma: (3,)
try:
    q_sb.gather(1, acciones)                       # falta la dimensión de columna
except RuntimeError as error:
    print('RuntimeError:', error)
try:
    q_sb.gather(1, acciones[:, None].float())      # índices como números reales
except RuntimeError as error:
    print('RuntimeError:', error)
print('bien:', q_sb.gather(1, acciones[:, None]).shape)

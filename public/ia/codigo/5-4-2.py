# Clase ia-5.4.2 · Proyecto: un AlphaZero en miniatura

# %% 1 · El juego, visto siempre desde el que mueve
import math
import numpy as np
import torch
from torch import nn

class TresEnRaya:
    forma, n_acc = (3, 3), 9
    lineas = np.array([[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]])
    def inicial(self): return np.zeros(9, dtype=np.int8)   # +1: fichas del que mueve, -1: del rival
    def legales(self, s): return np.flatnonzero(s == 0)
    def jugar(self, s, a):
        u = s.copy(); u[a] = 1
        return -u                                            # ahora mueve el otro: cambiamos el punto de vista
    def resultado(self, s):                                  # para el que mueve: -1 perdió, 0 empate, None sigue
        if (s[self.lineas].sum(1) == -len(self.lineas[0])).any(): return -1
        return 0 if len(self.legales(s)) == 0 else None
    def simetrias(self, s, pi):                              # las 8 del cuadrado: giros y reflejos
        out, b, p = [], s.reshape(3, 3), pi.reshape(3, 3)
        for k in range(4):
            for f in (False, True):
                bb, pp = np.rot90(b, k), np.rot90(p, k)
                if f: bb, pp = bb[:, ::-1], pp[:, ::-1]
                out.append((bb.flatten(), pp.flatten()))
        return out

def codificar(juego, s):                                     # dos planos: mis fichas y las del rival
    return np.stack([s == 1, s == -1]).reshape(2, *juego.forma).astype(np.float32)

ttt = TresEnRaya()
s = ttt.jugar(ttt.jugar(ttt.inicial(), 4), 0)                # X en el centro, O en una esquina
print(s.reshape(3, 3), '\ncodificado:', codificar(ttt, s).shape, '· resultado:', ttt.resultado(s))

# %% 2 · La red de política y valor
class RedPV(nn.Module):
    def __init__(self, juego, canales=32):
        super().__init__()
        H, W = juego.forma
        self.cuerpo = nn.Sequential(nn.Conv2d(2, canales, 3, padding=1), nn.ReLU(),
                                    nn.Conv2d(canales, canales, 3, padding=1), nn.ReLU())
        self.politica = nn.Linear(canales * H * W, juego.n_acc)                # una puntuación por jugada
        self.valor = nn.Sequential(nn.Linear(canales * H * W, 64), nn.ReLU(),
                                   nn.Linear(64, 1), nn.Tanh())                # un número entre -1 y 1
    def forward(self, x):                                    # x: forma (lote, 2, H, W)
        h = self.cuerpo(x).flatten(1)                        # forma: (lote, canales*H*W)
        return self.politica(h), self.valor(h).squeeze(1)    # formas: (lote, n_acc) y (lote,)

torch.manual_seed(0)
red = RedPV(ttt)
logits, v = red(torch.from_numpy(codificar(ttt, s))[None])
print('logits:', tuple(logits.shape), '· valor:', round(v.item(), 3))
print('parámetros:', sum(p.numel() for p in red.parameters()))

# %% 3 · La búsqueda guiada por la red (PUCT de ia-5.4.1)
class Nodo:
    def __init__(self, s, P=1.0):
        self.s, self.P, self.N, self.W, self.hijos = s, P, 0, 0.0, {}
    def Q(self): return self.W / self.N if self.N else 0.0

@torch.no_grad()
def evaluar_red(red, juego, s):
    logits, v = red(torch.from_numpy(codificar(juego, s))[None])
    legal = juego.legales(s)
    p = torch.softmax(logits[0, legal], 0).numpy()           # softmax solo sobre las jugadas legales
    return dict(zip(legal.tolist(), p)), v.item()

def buscar(red, juego, s, n_sim, c=1.5, rng=None, ruido=0.25):
    raiz = Nodo(s)
    for k in range(n_sim):
        camino = [raiz]
        while camino[-1].hijos:
            pa = camino[-1]
            camino.append(max(pa.hijos.values(), key=lambda h: h.Q() + c * h.P * math.sqrt(pa.N) / (1 + h.N)))
        hoja = camino[-1]
        v = juego.resultado(hoja.s)
        if v is None:
            previas, v = evaluar_red(red, juego, hoja.s)
            if hoja is raiz and rng is not None:             # ruido de Dirichlet en la raíz (solo al entrenar)
                eta = rng.dirichlet([1.0] * len(previas))
                previas = {a: (1 - ruido) * p + ruido * e for (a, p), e in zip(previas.items(), eta)}
            for a, p in previas.items(): hoja.hijos[a] = Nodo(juego.jugar(hoja.s, a), p)
        for nodo in reversed(camino):
            nodo.N += 1; nodo.W += -v; v = -v
    visitas = np.zeros(juego.n_acc)
    for a, h in raiz.hijos.items(): visitas[a] = h.N
    return visitas

print('visitas desde el tablero vacío (red sin entrenar):', buscar(red, ttt, ttt.inicial(), 50).astype(int))

# %% 4 · Una partida de auto-juego
def autojuego(red, juego, n_sim, rng, explorar=4):
    s, historia = juego.inicial(), []
    while (z := juego.resultado(s)) is None:
        visitas = buscar(red, juego, s, n_sim, rng=rng)
        pi = visitas / visitas.sum()                          # forma: (n_acc,)
        historia.append((s, pi))
        a = rng.choice(juego.n_acc, p=pi) if len(historia) <= explorar else int(visitas.argmax())
        s = juego.jugar(s, a)
    ejemplos = []
    for s_i, pi_i in reversed(historia):                      # z va cambiando de signo hacia atrás
        z = -z
        ejemplos += [(ss, pp, z) for ss, pp in juego.simetrias(s_i, pi_i)]
    return ejemplos

rng = np.random.default_rng(0)
ej = autojuego(red, ttt, 25, rng)
print('ejemplos de una partida:', len(ej), '(8 simetrías por posición)')
s0, pi0, z0 = ej[-1]                                           # la posición inicial
print('pi del primer movimiento:', np.round(pi0, 2), '· z =', z0)

# %% 5 · Entrenar: imitar a la búsqueda y predecir el resultado
def entrenar(red, opt, ejemplos, juego, epocas=4, lote=64):
    S = torch.from_numpy(np.stack([codificar(juego, e[0]) for e in ejemplos]))   # forma: (n, 2, H, W)
    PI = torch.tensor(np.stack([e[1] for e in ejemplos]), dtype=torch.float32)    # forma: (n, n_acc)
    Z = torch.tensor([e[2] for e in ejemplos], dtype=torch.float32)               # forma: (n,)
    for _ in range(epocas):
        orden = torch.randperm(len(Z))
        for i in range(0, len(Z), lote):
            k = orden[i:i + lote]
            logits, v = red(S[k])
            p_valor = ((Z[k] - v) ** 2).mean()
            p_politica = -(PI[k] * torch.log_softmax(logits, 1)).sum(1).mean()
            opt.zero_grad(); (p_valor + p_politica).backward(); opt.step()
    return p_valor.item(), p_politica.item()

opt = torch.optim.Adam(red.parameters(), lr=1e-3, weight_decay=1e-4)   # weight_decay: el término c·||θ||²
print('pérdidas (valor, política) tras una partida:', np.round(entrenar(red, opt, ej, ttt), 3))

# %% 6 · Medir sin trampas: la respuesta exacta del minimax
from functools import lru_cache

@lru_cache(maxsize=None)
def exacto(t):                                               # minimax desde el que mueve
    s = np.array(t, dtype=np.int8); r = ttt.resultado(s)
    if r is not None: return r
    return max(-exacto(tuple(ttt.jugar(s, a))) for a in ttt.legales(s))

def optimas(s):
    return [a for a in ttt.legales(s) if -exacto(tuple(ttt.jugar(s, a))) == exacto(tuple(s))]

pruebas, pendientes = set(), [tuple(ttt.inicial())]
while pendientes:                                            # todas las posiciones alcanzables
    t = pendientes.pop()
    if t in pruebas or ttt.resultado(np.array(t)) is not None: continue
    pruebas.add(t); pendientes += [tuple(ttt.jugar(np.array(t), a)) for a in ttt.legales(np.array(t))]
dificiles = [np.array(t, dtype=np.int8) for t in sorted(pruebas) if len(optimas(np.array(t))) < len(ttt.legales(np.array(t)))]

def acierto_politica(red):                                   # sin búsqueda: ¿la jugada favorita de la red es óptima?
    return np.mean([max(evaluar_red(red, ttt, s)[0].items(), key=lambda x: x[1])[0] in optimas(s) for s in dificiles])

print('posiciones con alguna jugada mala:', len(dificiles), '· acierto de la red actual:', round(acierto_politica(red), 3))

# %% 7 · El bucle completo en tres en raya
import matplotlib.pyplot as plt
from collections import deque

def bucle(red, juego, iteraciones, partidas, n_sim, rng, medir=None):
    opt = torch.optim.Adam(red.parameters(), lr=1e-3, weight_decay=1e-4)
    memoria, historial = deque(maxlen=20000), []
    for it in range(1, iteraciones + 1):
        for _ in range(partidas):
            memoria.extend(autojuego(red, juego, n_sim, rng))
        perdidas = entrenar(red, opt, list(memoria), juego)
        historial.append(medir(red) if medir else perdidas)
        print(f'iteración {it}: ejemplos {len(memoria):5d} · pérdidas {perdidas[0]:.3f} {perdidas[1]:.3f}'
              + (f' · acierto {historial[-1]:.3f}' if medir else ''))
    return historial

torch.manual_seed(1); rng = np.random.default_rng(1)
red_ttt = RedPV(ttt)
red_ttt_inicial = RedPV(ttt); red_ttt_inicial.load_state_dict(red_ttt.state_dict())   # copia de la versión 0
curva = [acierto_politica(red_ttt)] + bucle(red_ttt, ttt, 8, 30, 25, rng, medir=acierto_politica)
plt.plot(range(len(curva)), curva, marker='o')
plt.xlabel('iteración de auto-juego'); plt.ylabel('acierto de la política sola')
plt.title(f'Tres en raya: {len(dificiles)} posiciones con alguna jugada mala'); plt.grid(alpha=0.3); plt.ylim(0, 1)
plt.show()

# %% 8 · Torneo y Elo
def jugar_partida(jug_a, jug_b, juego, rng, apertura=2):     # 1 si gana A, 0.5 empate, 0 si gana B
    s, turno, n = juego.inicial(), 0, 0
    while (r := juego.resultado(s)) is None:
        a = rng.choice(juego.legales(s)) if n < apertura else (jug_a, jug_b)[turno](s)
        s, turno, n = juego.jugar(s, a), 1 - turno, n + 1     # las 2 primeras jugadas, al azar
    if r == 0: return 0.5
    return 1.0 if turno == 1 else 0.0                         # pierde el que debía mover

def torneo(jug_a, jug_b, juego, n, rng):                      # n partidas, alternando quién empieza
    return sum(jugar_partida(jug_a, jug_b, juego, rng) if k % 2 == 0
               else 1 - jugar_partida(jug_b, jug_a, juego, rng) for k in range(n))

def elo(puntos, n):                                           # diferencia de Elo a partir de la puntuación
    p = min(max(puntos / n, 0.5 / n), 1 - 0.5 / n)             # evitamos 0 y 1, que darían infinito
    return 400 * math.log10(p / (1 - p))

def con_busqueda(red, juego, n_sim): return lambda s: int(buscar(red, juego, s, n_sim).argmax())
def sola(red, juego): return lambda s: max(evaluar_red(red, juego, s)[0].items(), key=lambda x: x[1])[0]
def al_azar(rng, juego): return lambda s: int(rng.choice(juego.legales(s)))
def perfecto(s): return optimas(s)[0]

rng_t = np.random.default_rng(7)
duelos = [('red final sola', sola(red_ttt, ttt), 'red inicial sola', sola(red_ttt_inicial, ttt)),
          ('red final sola', sola(red_ttt, ttt), 'azar', al_azar(rng_t, ttt)),
          ('red inicial sola', sola(red_ttt_inicial, ttt), 'azar', al_azar(rng_t, ttt)),
          ('final + 25 sim.', con_busqueda(red_ttt, ttt, 25), 'perfecto', perfecto),
          ('inicial + 25 sim.', con_busqueda(red_ttt_inicial, ttt, 25), 'perfecto', perfecto)]
for na, a, nb, b in duelos:
    pts = torneo(a, b, ttt, 20, rng_t)
    print(f'{na:18s} contra {nb:16s} {pts:4.1f} de 20 · Elo ≈ {elo(pts, 20):+4.0f}')

# %% 9 · Conecta 4 con las mismas piezas
class Conecta4:
    forma, n_acc = (6, 7), 7
    def __init__(self):                                       # las 69 ventanas de 4 casillas en línea
        v = []
        for f in range(6):
            for c in range(7):
                for df, dc in ((0, 1), (1, 0), (1, 1), (1, -1)):
                    cel = [(f + k * df, c + k * dc) for k in range(4)]
                    if all(0 <= a < 6 and 0 <= b < 7 for a, b in cel): v.append([a * 7 + b for a, b in cel])
        self.lineas = np.array(v)                             # forma: (69, 4)
    inicial = lambda self: np.zeros(42, dtype=np.int8)
    legales = lambda self, s: np.flatnonzero(s[:7] == 0)      # columnas con hueco en la fila de arriba
    resultado = TresEnRaya.resultado
    def jugar(self, s, a):
        u = s.copy(); f = max(f for f in range(6) if u[f * 7 + a] == 0)
        u[f * 7 + a] = 1                                      # la ficha cae a la fila libre más baja
        return -u
    def simetrias(self, s, pi):                               # el reflejo izquierda-derecha
        return [(s, pi), (s.reshape(6, 7)[:, ::-1].flatten(), pi[::-1].copy())]

c4 = Conecta4()
print('ventanas de 4:', c4.lineas.shape)
torch.manual_seed(2); red_c4 = RedPV(c4)
ej = autojuego(red_c4, c4, 30, np.random.default_rng(2))
print('una partida de auto-juego:', len(ej) // 2, 'jugadas ·', len(ej), 'ejemplos con el reflejo')

# %% 10 · Entrenar Conecta 4 con el tiempo que cabe
red_c4_inicial = RedPV(c4); red_c4_inicial.load_state_dict(red_c4.state_dict())
torch.manual_seed(3); rng = np.random.default_rng(3)
bucle(red_c4, c4, 6, 25, 30, rng)

# %% 11 · Torneo en Conecta 4: versión inicial, final y el MCTS de siempre
def mcts_azar(juego, n_sim, rng):                             # MCTS clásico (ia-5.1.3): previas iguales y partida al azar
    def evaluar(s):
        yo, u = 1, s
        while (r := juego.resultado(u)) is None:
            u = juego.jugar(u, rng.choice(juego.legales(u))); yo = -yo
        return r * yo                                         # resultado visto por el que movía en s
    def jugada(s):
        raiz = Nodo(s)
        for _ in range(n_sim):
            camino = [raiz]
            while camino[-1].hijos:
                pa = camino[-1]
                camino.append(max(pa.hijos.values(), key=lambda h: math.inf if h.N == 0 else h.Q() + 1.4 * math.sqrt(math.log(pa.N) / h.N)))
            hoja = camino[-1]; v = juego.resultado(hoja.s)
            if v is None:
                v = evaluar(hoja.s)
                for a in juego.legales(hoja.s): hoja.hijos[a] = Nodo(juego.jugar(hoja.s, a))
            for nodo in reversed(camino): nodo.N += 1; nodo.W += -v; v = -v
        return max(raiz.hijos, key=lambda a: raiz.hijos[a].N)
    return jugada

rng_t = np.random.default_rng(11)
final, inicial = con_busqueda(red_c4, c4, 30), con_busqueda(red_c4_inicial, c4, 30)
duelos = [('final', final, 'inicial', inicial, 10), ('final', final, 'azar', al_azar(rng_t, c4), 10),
          ('final', final, 'MCTS clásico 50', mcts_azar(c4, 50, rng_t), 6),
          ('final', final, 'MCTS clásico 200', mcts_azar(c4, 200, rng_t), 6)]
for na, a, nb, b, n in duelos:
    pts = torneo(a, b, c4, n, rng_t)
    print(f'{na} (30 sim.) contra {nb:16s} {pts:4.1f} de {n:2d} · Elo ≈ {elo(pts, n):+4.0f}')

# %% 12 · Un error de formas al calcular la pérdida
logits_c4, _ = red_c4(torch.zeros(1, 2, 6, 7))                # forma: (1, 7)
pi_ttt = torch.full((1, 9), 1 / 9)                            # ¡un objetivo del tres en raya!
try:
    perdida = -(pi_ttt * torch.log_softmax(logits_c4, 1)).sum(1).mean()
except RuntimeError as e:
    print('RuntimeError:', e)

# Clase ia-5.4.3 · Información oculta y varios agentes

# %% 1 · Piedra, papel o tijera como matriz de pagos
import numpy as np
np.set_printoptions(suppress=True)  # sin notación científica al imprimir arrays
NOMBRES = ['piedra', 'papel', 'tijera']
A = np.array([[0, -1, 1],          # lo que gana la fila (yo) contra cada columna (rival)
              [1, 0, -1],
              [-1, 1, 0]])          # forma: (3, 3)

def valor(s1, s2):                  # ganancia media de la fila: s1 · A · s2
    return s1 @ A @ s2

uniforme = np.ones(3) / 3
rival = np.array([0.4, 0.3, 0.3])   # un rival que abusa un poco de la piedra
print('uniforme contra rival     :', round(valor(uniforme, rival), 3))
for a in range(3):
    print(f'siempre {NOMBRES[a]:7s} contra rival:', round(valor(np.eye(3)[a], rival), 3))

# %% 2 · Ajuste por arrepentimiento contra un rival fijo
def estrategia(arrep):              # jugar en proporción a los arrepentimientos positivos
    pos = np.maximum(arrep, 0)
    return pos / pos.sum() if pos.sum() > 0 else np.ones(len(arrep)) / len(arrep)

arrep, suma = np.zeros(3), np.zeros(3)
for t in range(1000):
    s = estrategia(arrep)
    suma += s
    ganancias = A @ rival           # lo que habría ganado cada acción pura, forma: (3,)
    arrep += ganancias - s @ ganancias
print('arrepentimientos acumulados:', np.round(arrep, 1))
print('estrategia media:', np.round(suma / suma.sum(), 3))

# %% 3 · Los dos aprenden a la vez: el equilibrio aparece solo
import matplotlib.pyplot as plt
rng = np.random.default_rng(0)
arrep = [np.array([3.0, 0, 0]), np.zeros(3)]   # el jugador 1 empieza con manía por la piedra
suma = [np.zeros(3), np.zeros(3)]
historia, actual = [], []
for t in range(1, 20001):
    s = [estrategia(arrep[0]), estrategia(arrep[1])]
    a = [rng.choice(3, p=s[0]), rng.choice(3, p=s[1])]           # cada uno juega una mano
    for j in range(2):
        suma[j] += s[j]
        pagos = A[:, a[1 - j]]                                  # qué habría ganado con cada acción
        arrep[j] += pagos - pagos[a[j]]
    historia.append(suma[0] / suma[0].sum()); actual.append(s[0])
historia, actual = np.array(historia), np.array(actual)           # formas: (20000, 3)
for t in (10, 100, 1000, 20000):
    print(f't={t:5d}  actual {np.round(actual[t - 1], 2)}  media {np.round(historia[t - 1], 3)}')
fig, ejes = plt.subplots(1, 2, figsize=(10, 3.5), sharey=True)
for k in range(3):
    ejes[0].plot(actual[:3000, k], lw=0.8, label=NOMBRES[k]); ejes[1].plot(historia[:, k], label=NOMBRES[k])
ejes[0].set_title('estrategia actual (primeras 3000)'); ejes[1].set_title('estrategia media')
ejes[1].axhline(1 / 3, color='gray', ls='--'); ejes[1].set_xscale('log')
for e in ejes: e.set_xlabel('ronda'); e.legend()
plt.show()

# %% 4 · El póker de Kuhn: reglas y pagos
CARTAS = 'JQK'                      # J < Q < K
REPARTOS = [(a, b) for a in range(3) for b in range(3) if a != b]   # 6 repartos igual de probables

def pago(cartas, h):                # pago para el jugador al que le tocaría mover; None si no ha terminado
    if len(h) < 2: return None
    yo = len(h) % 2
    mayor = cartas[yo] > cartas[1 - yo]
    if h[-1] == 'p':                                  # p = pasar (o retirarse si había apuesta)
        return (1 if mayor else -1) if h == 'pp' else 1   # «bp», «pbp»: el otro se retiró
    if h[-2:] == 'bb': return 2 if mayor else -2      # b = apostar (o igualar); se enseñan cartas
    return None

def valor_juego(estr, cartas, h=''):                   # ganancia media del jugador 1 con estas estrategias
    u = pago(cartas, h)
    yo = len(h) % 2
    if u is not None: return u if yo == 0 else -u
    s = estr[CARTAS[cartas[yo]] + h]
    return s[0] * valor_juego(estr, cartas, h + 'p') + s[1] * valor_juego(estr, cartas, h + 'b')

siempre_apuesta = {c + h: np.array([0.0, 1.0]) for c in CARTAS for h in ['', 'p', 'b', 'pb']}
print('pago de «pbb» con J contra K:', pago((0, 2), 'pbb'), '(para quien movería: el jugador 2)')
print('los dos apuestan siempre:', np.mean([valor_juego(siempre_apuesta, r) for r in REPARTOS]))

# %% 5 · Minimización del arrepentimiento contrafactual (CFR)
arrep_k, suma_k = {}, {}

def cfr(cartas, h, alcance):        # alcance[j]: probabilidad de que j haya jugado hasta aquí
    u = pago(cartas, h)
    if u is not None: return u
    yo = len(h) % 2
    clave = CARTAS[cartas[yo]] + h                     # conjunto de información: mi carta y lo jugado
    r = arrep_k.setdefault(clave, np.zeros(2)); sm = suma_k.setdefault(clave, np.zeros(2))
    s = estrategia(r)
    util = np.zeros(2)
    for k, a in enumerate('pb'):
        nuevo = alcance.copy(); nuevo[yo] *= s[k]
        util[k] = -cfr(cartas, h + a, nuevo)           # lo bueno para el otro es malo para mí
    u_nodo = s @ util
    r += alcance[1 - yo] * (util - u_nodo)             # arrepentimiento contrafactual
    sm += alcance[yo] * s
    return u_nodo

def media():
    return {c: sm / sm.sum() for c, sm in suma_k.items()}

for it in range(1, 20001):
    for reparto in REPARTOS:
        cfr(reparto, '', np.ones(2))
v = np.mean([valor_juego(media(), r) for r in REPARTOS])
print(f'valor del juego para el jugador 1: {v:.4f}   (-1/18 = {-1 / 18:.4f})')

# %% 6 · ¿Es el equilibrio de Kuhn?
m = media()
apostar = lambda c: m[c][1]                            # probabilidad de «b» en ese conjunto
alfa = apostar('J')
print(f'jugador 1:  alfa = P(apostar con J) = {alfa:.3f}')
print(f'            P(apostar con K) = {apostar("K"):.3f}   3·alfa = {3 * alfa:.3f}')
print(f'            P(igualar con Q tras pasar y apuesta) = {apostar("Qpb"):.3f}   alfa + 1/3 = {alfa + 1 / 3:.3f}')
print(f'jugador 2:  apostar con J tras pase = {apostar("Jp"):.3f}  igualar con Q = {apostar("Qb"):.3f}  '
      f'igualar con J = {apostar("Jb"):.3f}  apostar/igualar con K = {apostar("Kp"):.3f}/{apostar("Kb"):.3f}')

# %% 7 · ¿Cuánto se le puede sacar? Explotabilidad
from itertools import product
PROPIOS = [[c + h for c in CARTAS for h in ['', 'pb']], [c + h for c in CARTAS for h in ['p', 'b']]]

def mejor_respuesta(estr, j):       # prueba las 2^6 estrategias puras del jugador j
    mejor = -np.inf
    for elecc in product([0, 1], repeat=6):
        e = dict(estr); e.update({clave: np.eye(2)[x] for clave, x in zip(PROPIOS[j], elecc)})
        v = np.mean([valor_juego(e, r) for r in REPARTOS]) * (1 if j == 0 else -1)
        mejor = max(mejor, v)
    return mejor

def explotabilidad(estr):           # lo que ganan de media las dos mejores respuestas
    return (mejor_respuesta(estr, 0) + mejor_respuesta(estr, 1)) / 2

arrep_k, suma_k = {}, {}
marcas, explot = [1, 10, 100, 1000, 10000], []
for it in range(1, 10001):
    for reparto in REPARTOS: cfr(reparto, '', np.ones(2))
    if it in marcas:
        explot.append(explotabilidad(media()))
        print(f'iteración {it:5d}: explotabilidad {explot[-1]:.4f}')
plt.loglog(marcas, explot, marker='o'); plt.xlabel('iteraciones de CFR'); plt.ylabel('explotabilidad')
plt.title('Póker de Kuhn: la estrategia media se acerca al equilibrio'); plt.grid(alpha=0.3)
plt.show()

# %% 8 · Cuando ningún arrepentimiento es positivo [error]
def estrategia_mal(arrep):          # olvida el caso en que todos son <= 0
    pos = np.maximum(arrep, 0)
    return pos / pos.sum()

s = estrategia_mal(np.array([-1.0, -2.0, 0.0]))
print('estrategia:', s)
rng.choice(3, p=s)

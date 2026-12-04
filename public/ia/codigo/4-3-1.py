# Clase ia-4.3.1 · Proyecto (I): el simulador, los sensores y el cerebro

# %% 1 · La pista: una línea central y dos paredes
import numpy as np
import matplotlib.pyplot as plt

def pista(forma, n=60, ancho=30.0):
    th = np.linspace(0, 2 * np.pi, n, endpoint=False)             # forma: (60,)
    r = 1 + sum(a * np.sin(k * th + f) for a, k, f in forma)
    centro = np.stack([300 * r * np.cos(th), 180 * r * np.sin(th)], 1)   # forma: (60, 2)
    tang = np.roll(centro, -1, 0) - np.roll(centro, 1, 0)
    nor = np.stack([-tang[:, 1], tang[:, 0]], 1)
    nor = nor / np.linalg.norm(nor, axis=1, keepdims=True)        # perpendicular, hacia la izquierda
    izq, der = centro + ancho * nor, centro - ancho * nor
    A = np.concatenate([izq, der])                                # inicio de cada pared, forma: (120, 2)
    B = np.concatenate([np.roll(izq, -1, 0), np.roll(der, -1, 0)])  # final de cada pared
    return {'centro': centro, 'izq': izq, 'der': der, 'A': A, 'B': B}

PISTA_A = pista([(0.25, 3, 0.0)])
print('puntos de la línea central:', PISTA_A['centro'].shape)
print('tramos de pared:', PISTA_A['A'].shape[0])
print('salida:', PISTA_A['centro'][0].round(1))

def dibujar_pista(eje, p):
    for borde in (p['izq'], p['der']):
        eje.plot(*np.vstack([borde, borde[:1]]).T, color='black', lw=1.5)
    eje.plot(*p['centro'][0], 'o', color='tab:red')
    eje.set_aspect('equal'); eje.axis('off')

fig, eje = plt.subplots(figsize=(6, 4))
dibujar_pista(eje, PISTA_A)
eje.plot(*PISTA_A['centro'].T, ':', color='gray')
plt.show()

# %% 2 · Dónde corta un rayo a un tramo de pared
def cruz(v, w):
    return v[..., 0] * w[..., 1] - v[..., 1] * w[..., 0]

def corte(p, d, a, b):
    """Rayo p + t·d contra el segmento a + u·(b − a). Devuelve (t, u)."""
    e = b - a
    ap = a - p
    den = cruz(d, e)                        # 0 si el rayo y la pared son paralelos
    with np.errstate(divide='ignore'):      # dividir entre 0 da inf sin avisar
        return cruz(ap, e) / den, cruz(ap, d) / den

p, d = np.array([0.0, 0.0]), np.array([1.0, 0.0])     # rayo hacia la derecha
a, b = np.array([4.0, -1.0]), np.array([4.0, 3.0])    # pared vertical en x = 4
t, u = corte(p, d, a, b)
print('t =', t, '| u =', u)
print('punto de corte:', p + t * d, '=', a + u * (b - a))
t2, u2 = corte(p, np.array([0.0, 1.0]), a, b)          # rayo hacia arriba: paralelo
print('rayo paralelo: den =', cruz(np.array([0.0, 1.0]), b - a), '| t =', t2, '| u =', u2)

# %% 3 · Los sensores: cinco rayos contra todas las paredes
ANGULOS = np.radians([-90, -45, 0, 45, 90])           # de derecha a izquierda
ALCANCE = 150.0

def distancias(pos, d, p):
    e = p['B'] - p['A']                                # forma: (120, 2)
    ap = p['A'] - pos[..., None, :]                    # forma: (..., 120, 2)
    den = cruz(d[..., None, :], e)
    with np.errstate(divide='ignore', invalid='ignore'):
        t = cruz(ap, e) / den
        u = cruz(ap, d[..., None, :]) / den
    valido = (t > 0) & (u >= 0) & (u <= 1)
    return np.where(valido, t, np.inf).min(-1)

def sensores(pos, rumbo, p):
    """pos: (P, 2), rumbo: (P,) → lecturas entre 0 y 1, forma (P, 5)."""
    ang = rumbo[:, None] + ANGULOS
    d = np.stack([np.cos(ang), np.sin(ang)], -1)       # forma: (P, 5, 2)
    return np.minimum(distancias(pos[:, None, :], d, p), ALCANCE) / ALCANCE

c = PISTA_A['centro']
rumbo0 = np.arctan2(*(c[1] - c[0])[::-1])              # mirando hacia el punto 1
lect = sensores(c[:1], np.array([rumbo0]), PISTA_A)
print('rumbo inicial (grados):', np.degrees(rumbo0).round(1))
print('sensores en la salida:', lect.round(3))

fig, eje = plt.subplots(figsize=(6, 4))
dibujar_pista(eje, PISTA_A)
for ang, l in zip(ANGULOS, lect[0]):
    fin = c[0] + l * ALCANCE * np.array([np.cos(rumbo0 + ang), np.sin(rumbo0 + ang)])
    eje.plot([c[0, 0], fin[0]], [c[0, 1], fin[1]], color='tab:orange')
eje.set_xlim(150, 400); eje.set_ylim(-100, 100)
plt.show()

# %% 4 · La física mínima: un paso del coche
VMAX, ACEL, GIRO = 5.0, 0.5, 0.2      # unidades por paso, por paso², radianes por paso

def chocan(pos, nueva, p):
    return distancias(pos, nueva - pos, p) <= 1

def paso(pos, rumbo, v, giro, acel, p):
    rumbo = rumbo + giro * GIRO
    v = np.clip(v + acel * ACEL, 0, VMAX)
    nueva = pos + v[:, None] * np.stack([np.cos(rumbo), np.sin(rumbo)], 1)
    return nueva, rumbo, v, chocan(pos, nueva, p)

pos, rumbo, v = c[:1].copy(), np.array([rumbo0]), np.zeros(1)
for k in range(200):                                   # piloto tonto: recto y acelerando
    pos, rumbo, v, choque = paso(pos, rumbo, v, np.zeros(1), np.ones(1), PISTA_A)
    if choque[0]:
        break
print('choca en el paso', k, 'a velocidad', v[0], 'en', pos[0].round(1))

# %% 5 · Probar el simulador con un piloto de reglas
def piloto_reglas(x):
    """x: (P, 6) = cinco sensores y la velocidad."""
    giro = np.clip(3 * (x[:, 3] + x[:, 4] - x[:, 0] - x[:, 1]), -1, 1)
    acel = np.where(x[:, 2] > 0.5, 1.0, -1.0)          # frena si la pared de enfrente está cerca
    return giro, acel

def evaluar(controlador, P, p, T=600):
    c, n = p['centro'], len(p['centro'])
    pos = np.tile(c[0], (P, 1)); rumbo = np.full(P, np.arctan2(*(c[1] - c[0])[::-1]))
    v = np.zeros(P); vivo = np.ones(P, bool); k = np.zeros(P, int)
    r = {'distancia': np.zeros(P), 'pasos': np.zeros(P), 'progreso': np.zeros(P), 'giro': np.zeros(P)}
    tray = [pos.copy()]
    for _ in range(T):
        x = np.concatenate([sensores(pos, rumbo, p), (v / VMAX)[:, None]], 1)   # forma: (P, 6)
        giro, acel = controlador(x)
        nueva, rumbo_n, v_n, choque = paso(pos, rumbo, v, giro, acel, p)
        vivo = vivo & ~choque
        pos = np.where(vivo[:, None], nueva, pos)
        r['giro'] += np.where(vivo, rumbo_n - rumbo, 0)
        rumbo, v = rumbo_n, np.where(vivo, v_n, 0)
        r['distancia'] += v; r['pasos'] += vivo
        kn = np.argmin(((pos[:, None, :] - c) ** 2).sum(-1), 1)   # punto de control más cercano
        r['progreso'] += (kn - k + n // 2) % n - n // 2; k = kn
        tray.append(pos.copy())
        if not vivo.any():
            break
    r['vueltas_sobre_si'] = r['giro'] / (2 * np.pi)
    r['tray'] = np.array(tray)                          # forma: (pasos + 1, P, 2)
    return r

r = evaluar(piloto_reglas, 1, PISTA_A)
for clave in ['distancia', 'pasos', 'progreso', 'vueltas_sobre_si']:
    print(f'{clave:>17}: {r[clave][0]:.1f}')

# %% 6 · El cerebro: una red de 6 entradas, 8 ocultas y 2 salidas
N_ENT, N_OCU, N_SAL = 6, 8, 2
N_GENES = N_ENT * N_OCU + N_OCU + N_OCU * N_SAL + N_SAL

def red(G):
    """G: (P, 74) pesos de P redes. Devuelve un controlador que conduce las P a la vez."""
    W1 = G[:, :48].reshape(-1, N_ENT, N_OCU); b1 = G[:, 48:56]
    W2 = G[:, 56:72].reshape(-1, N_OCU, N_SAL); b2 = G[:, 72:74]
    def controlador(x):                                 # x: (P, 6)
        h = np.tanh(np.einsum('pi,pio->po', x, W1) + b1)    # forma: (P, 8)
        y = np.tanh(np.einsum('pi,pio->po', h, W2) + b2)    # forma: (P, 2)
        return y[:, 0], y[:, 1]                         # giro y acelerador
    return controlador

rng = np.random.default_rng(0)
G = rng.normal(0, 1, (3, N_GENES))                     # tres cerebros al azar
x = np.array([[0.2, 0.4, 1.0, 0.4, 0.2, 0.0]] * 3)     # mismos sensores para los tres
giro, acel = red(G)(x)
print('genes por cerebro:', N_GENES)
print('giro:', giro.round(3))
print('acelerador:', acel.round(3))

# %% 7 · Cincuenta cerebros al azar, conduciendo a la vez
def clasificar(r):
    circulos = (np.abs(r['vueltas_sobre_si']) > 5) & (np.abs(r['progreso']) < 10)
    parado = (r['pasos'] == 600) & (r['distancia'] < 300) & ~circulos
    conduce = r['progreso'] >= 60                      # al menos una vuelta (60 puntos)
    chocado = (r['pasos'] < 600) & ~conduce
    return {'chocan': chocado.sum(), 'parados': parado.sum(),
            'en círculos': circulos.sum(), 'dan la vuelta': conduce.sum()}

G0 = np.random.default_rng(1).normal(0, 1, (50, N_GENES))
r0 = evaluar(red(G0), 50, PISTA_A)
print({k: int(v) for k, v in clasificar(r0).items()})
for i in np.argsort(-r0['distancia'])[:3]:
    print(f"coche {i:2d}: distancia {r0['distancia'][i]:6.1f}  pasos {r0['pasos'][i]:3.0f}  "
          f"progreso {r0['progreso'][i]:4.0f}  vueltas sobre sí {r0['vueltas_sobre_si'][i]:5.1f}")

# %% 8 · Un algoritmo genético compacto (copiado de la clase ia-4.1.2)
def evolucionar(aptitud, p, gens=25, P=50, semilla=0, sigma=0.3, prob_mut=0.2, elite=2):
    rng = np.random.default_rng(semilla)
    pob = rng.normal(0, 1, (P, N_GENES))
    historia = []
    for g in range(gens):
        r = evaluar(red(pob), P, p)
        f = aptitud(r)
        historia.append(float(f.max()))
        orden = np.argsort(-f)
        hijos = [pob[i] for i in orden[:elite]]            # élite: los mejores pasan tal cual
        while len(hijos) < P:
            i, j, k, l = rng.integers(0, P, 4)              # dos torneos de dos
            m1, m2 = (pob[i] if f[i] > f[j] else pob[j]), (pob[k] if f[k] > f[l] else pob[l])
            hijo = np.where(rng.random(N_GENES) < 0.5, m1, m2)       # cruce uniforme
            hijo = hijo + rng.normal(0, sigma, N_GENES) * (rng.random(N_GENES) < prob_mut)
            hijos.append(hijo)
        pob = np.array(hijos)
    return pob, r, historia

pob, r, hist = evolucionar(lambda r: r['progreso'], PISTA_A, gens=3)
print('mejor progreso en 3 generaciones:', hist)

# %% 9 · Tres funciones de aptitud, tres comportamientos
APTITUDES = {'distancia': lambda r: r['distancia'],
             'tiempo vivo': lambda r: r['pasos'],
             'progreso': lambda r: r['progreso']}
finales = {}
for nombre, apt in APTITUDES.items():
    pob, r, hist = evolucionar(apt, PISTA_A, gens=25)
    finales[nombre] = r
    i = np.argmax(apt(r))
    print(f"{nombre:>11} | mejor: distancia {r['distancia'][i]:6.1f}, pasos {r['pasos'][i]:3.0f}, "
          f"progreso {r['progreso'][i]:4.0f}, vueltas sobre sí {r['vueltas_sobre_si'][i]:5.1f}")
    print(' ' * 13, {k: int(v) for k, v in clasificar(r).items()})

# %% 10 · Lo que hace cada población, dibujado
fig, ejes = plt.subplots(1, 3, figsize=(14, 3.8))
for eje, (nombre, r) in zip(ejes, finales.items()):
    dibujar_pista(eje, PISTA_A)
    for i in range(50):
        eje.plot(*r['tray'][:, i].T, lw=0.7, alpha=0.5)
    eje.set_title(f'aptitud: {nombre}')
plt.show()
r = finales['distancia']
for i in np.argsort(-r['distancia'])[:6]:
    print(f"distancia {r['distancia'][i]:6.1f}  progreso {r['progreso'][i]:4.0f}  "
          f"vueltas sobre sí {r['vueltas_sobre_si'][i]:5.1f}")

# %% 11 · Un error de formas [error]
pos_mal = np.zeros((50, 3))                    # tres columnas en lugar de dos
print(sensores(pos_mal, np.zeros(50), PISTA_A))

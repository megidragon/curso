# Clase ia-4.1.4 · ¿Evolución o gradiente? Cuándo usar cada uno
# Todo el código de la clase, en bloques. Los bloques comparten variables.

# %% 1 · El problema de ajuste: una red pequeña y datos inventados
import numpy as np

rng = np.random.default_rng(0)
X = np.linspace(-3, 3, 40)                          # forma: (40,)
Y = np.sin(X) + 0.1 * rng.standard_normal(40)       # datos inventados: un seno con ruido
OCULTAS = 8
N_PARAM = 3 * OCULTAS + 1                           # W1, b1, W2 (8 cada uno) y b2: 25

contador = {'f': 0, 'grad': 0}      # pasadas hacia delante (f) y hacia atrás (grad) gastadas

def ecm_lote(T, contar=True):
    # T: forma (P, 25), P redes a la vez. Devuelve el ECM de cada una, forma (P,)
    W1, b1, W2, b2 = T[:, :8], T[:, 8:16], T[:, 16:24], T[:, 24]
    h = np.tanh(X[None, :, None] * W1[:, None, :] + b1[:, None, :])   # forma: (P, 40, 8)
    pred = np.einsum('pnk,pk->pn', h, W2) + b2[:, None]              # forma: (P, 40)
    if contar:                                      # mirar la curva no cuenta como gasto
        contador['f'] += len(T)
    return np.mean((pred - Y) ** 2, axis=1)

theta0 = 0.5 * np.random.default_rng(1).standard_normal(N_PARAM)   # el mismo inicio para todos
print('parámetros:', N_PARAM, '| ECM inicial:', round(float(ecm_lote(theta0[None])[0]), 4))

# %% 2 · Descenso de gradiente con retropropagación
def gradiente(t):
    W1, b1, W2, b2 = t[:8], t[8:16], t[16:24], t[24]
    h = np.tanh(X[:, None] * W1 + b1)               # forma: (40, 8)
    d = 2 * (h @ W2 + b2 - Y) / len(X)              # dECM/dpred, forma: (40,)
    dh = d[:, None] * W2 * (1 - h**2)               # hacia atrás por la tanh
    contador['f'] += 1                              # una pasada hacia delante...
    contador['grad'] += 1                           # ...y una hacia atrás
    return np.concatenate([(dh * X[:, None]).sum(0), dh.sum(0), h.T @ d, [d.sum()]])

def descenso(t, pasos, tasa=0.05):
    curva = []
    for _ in range(pasos):
        t = t - tasa * gradiente(t)
        curva.append((contador['f'], ecm_lote(t[None], contar=False)[0]))
    return t, np.array(curva)

contador.update(f=0, grad=0)
theta_gd, curva_gd = descenso(theta0.copy(), 2000)
res_gd = (curva_gd[-1, 1], contador['f'], contador['grad'])
print('ECM final:', round(res_gd[0], 4), '| pasadas hacia delante:', res_gd[1],
      '| hacia atrás:', res_gd[2])

contador.update(f=0, grad=0)                        # lo mismo, diez veces más largo
_, curva_gd10 = descenso(theta0.copy(), 20000)
res_gd10 = (curva_gd10[-1, 1], contador['f'], contador['grad'])
print('con 20000 pasos, ECM final:', round(res_gd10[0], 4))

# %% 3 · Estrategia evolutiva (10+50) sobre los 25 pesos
# Copia compacta de la estrategia con autoadaptación de ia-4.1.3, con la población evaluada en lote.
def es_mas(t0, n_gen, mu=10, lam=50, sigma0=0.3, semilla=0):
    r = np.random.default_rng(semilla)
    P = t0 + sigma0 * r.standard_normal((mu, len(t0)))      # forma: (10, 25)
    S, F = np.full(mu, sigma0), ecm_lote(P)
    curva = []
    for g in range(n_gen):
        e = r.integers(mu, size=lam)
        s = S[e] * np.exp(0.3 * r.standard_normal(lam))
        H = P[e] + s[:, None] * r.standard_normal((lam, len(t0)))   # forma: (50, 25)
        todos, St, Ft = np.vstack([P, H]), np.concatenate([S, s]), np.concatenate([F, ecm_lote(H)])
        o = np.argsort(Ft)[:mu]
        P, S, F = todos[o], St[o], Ft[o]
        curva.append((contador['f'], F[0]))
    return P[0], np.array(curva)

contador.update(f=0, grad=0)
theta_es, curva_es = es_mas(theta0, 400)
res_es = (curva_es[-1, 1], contador['f'], contador['grad'])
print('ECM final:', round(res_es[0], 4), '| pasadas hacia delante:', res_es[1],
      '| hacia atrás:', res_es[2])

# %% 4 · Tabla y curvas: calidad frente a evaluaciones
import matplotlib.pyplot as plt

def primera(curva, umbral):
    i = np.flatnonzero(curva[:, 1] < umbral)
    return int(curva[i[0], 0]) if len(i) else None

print(f'{"método":13s} {"ECM final":>9s} {"delante":>8s} {"atrás":>6s} {"delante hasta ECM<0.05":>23s}')
for nombre, r_, c in [('gradiente', res_gd, curva_gd), ('gradiente x10', res_gd10, curva_gd10),
                      ('ES (10+50)', res_es, curva_es)]:
    print(f'{nombre:13s} {r_[0]:9.4f} {r_[1]:8d} {r_[2]:6d} {str(primera(c, 0.05)):>23s}')

plt.figure(figsize=(6.4, 3.6))
plt.semilogy(curva_gd[:, 0], curva_gd[:, 1], label='descenso de gradiente')
plt.semilogy(curva_es[:, 0], curva_es[:, 1], label='estrategia (10+50)')
plt.xlabel('pasadas hacia delante'); plt.ylabel('ECM'); plt.legend()
plt.show()

# %% 5 · Tiempo de cada método (cambia en cada ordenador) [variable]
import time
for nombre, fn in [('gradiente', lambda: descenso(theta0.copy(), 2000)),
                   ('ES (10+50)', lambda: es_mas(theta0, 400))]:
    t0 = time.perf_counter(); fn(); dt = time.perf_counter() - t0
    print(f'{nombre:12s} {dt:.2f} s')

# %% 6 · Una función a saltos: el clasificador con escalón
rng = np.random.default_rng(3)
A_ = rng.normal([-1, -1], 1.0, size=(50, 2))        # clase 0 (inventada)
B_ = rng.normal([1.5, 1.0], 1.0, size=(50, 2))      # clase 1 (inventada)
Xc = np.vstack([A_, B_]); yc = np.array([0] * 50 + [1] * 50)   # forma: (100, 2) y (100,)

def errores(w):
    # w = (w1, w2, b). Predice 1 si w1*x1 + w2*x2 + b > 0 (un escalón)
    pred = (Xc @ w[:2] + w[2] > 0).astype(int)
    return np.mean(pred != yc)                       # fracción de errores

w = np.array([0.5, -1.0, 0.2])
h = 1e-4
grad_num = np.array([(errores(w + h * np.eye(3)[i]) - errores(w)) / h for i in range(3)])
print('fracción de errores:', errores(w))
print('gradiente numérico: ', grad_num)

# %% 7 · El gradiente no se mueve; la evolución sí
w_gd = w.copy()
for _ in range(100):
    g = np.array([(errores(w_gd + h * np.eye(3)[i]) - errores(w_gd)) / h for i in range(3)])
    w_gd = w_gd - 0.1 * g
print('gradiente: errores', errores(w_gd), '| pesos', np.round(w_gd, 3))

r = np.random.default_rng(0)
padre, f_padre, sigma = w.copy(), errores(w), 0.5
for _ in range(300):                                 # (1+1) con sigma fija, 300 evaluaciones
    hijo = padre + sigma * r.standard_normal(3)
    if errores(hijo) <= f_padre:
        padre, f_padre = hijo, errores(hijo)
print('evolución: errores', f_padre, '| pesos', np.round(padre, 3))

# %% 8 · Recompensa escasa: un premio en un sitio pequeño
META = np.array([4.0, 4.0])
def premio(x):
    return float(np.linalg.norm(x - META) < 0.5)     # 1 si caes a menos de 0.5 de la meta, 0 si no

r = np.random.default_rng(0)
evals = 0
for gen in range(1, 201):                             # 20 puntos al azar por generación
    hijos = np.zeros(2) + 3.0 * r.standard_normal((20, 2))   # alrededor del origen, sigma 3
    evals += 20
    if max(premio(x) for x in hijos) > 0:
        break
print('primer premio tras', evals, 'evaluaciones (generación', gen, ')')
print('gradiente en el origen:', [(premio(np.eye(2)[i] * 1e-4) - premio(np.zeros(2))) / 1e-4 for i in range(2)])

# %% 9 · Combinar los dos: evolución para empezar, gradiente para afinar
contador.update(f=0, grad=0)
t_mix, c1 = es_mas(theta0, 40)                      # una evolución corta
ecm_es_corta = c1[-1, 1]
t_mix, c2 = descenso(t_mix, 500)                    # y después gradiente
print('tras 40 generaciones de ES: ECM', round(ecm_es_corta, 4))
print('tras 500 pasos de gradiente más: ECM', round(c2[-1, 1], 4),
      '| pasadas hacia delante:', contador['f'], '| hacia atrás:', contador['grad'])

# %% 10 · Un error frecuente: pesos enteros [error]
theta_mal = np.zeros(N_PARAM, dtype=int)            # ¡enteros!
theta_mal -= 0.05 * gradiente(theta_mal)

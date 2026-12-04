# Clase ia-4.1.3 · Estrategias evolutivas: evolucionar números reales
# Todo el código de la clase, en bloques. Los bloques comparten variables.

# %% 1 · La función de Rastrigin
import numpy as np

A = 10
def rastrigin(x):
    # x: array de forma (..., n). Devuelve un número por cada punto.
    x = np.asarray(x, dtype=float)
    n = x.shape[-1]
    return A * n + np.sum(x**2 - A * np.cos(2 * np.pi * x), axis=-1)

for punto in [(0, 0), (1, 0), (1, 1), (3, -3), (0.5, 0.5)]:
    print(punto, '->', round(float(rastrigin(punto)), 3))

# %% 2 · El mapa: un valle verdadero y muchos falsos
import matplotlib.pyplot as plt

g = np.linspace(-5.12, 5.12, 301)
X, Y = np.meshgrid(g, g)                         # forma: (301, 301) cada una
Z = rastrigin(np.stack([X, Y], axis=-1))         # forma: (301, 301)
INICIO = np.array([3.2, -2.7])                   # el mismo punto de partida para todos

plt.figure(figsize=(5, 4.3))
plt.contourf(X, Y, Z, levels=30, cmap='viridis')
plt.colorbar(label='f(x, y)')
plt.plot(*INICIO, 'r*', markersize=14, label='inicio')
plt.plot(0, 0, 'wo', label='mínimo global')
plt.legend(loc='upper left')
plt.xlabel('x'); plt.ylabel('y')
plt.show()

# %% 3 · Descenso de gradiente desde el punto de inicio
def grad_rastrigin(x):
    return 2 * x + 2 * np.pi * A * np.sin(2 * np.pi * x)   # derivada de cada término

x = INICIO.copy()
tasa = 0.001
for paso in range(1000):
    x = x - tasa * grad_rastrigin(x)
print('el gradiente termina en', np.round(x, 3), 'con f =', round(float(rastrigin(x)), 3))
print('gradiente allí:', np.round(grad_rastrigin(x), 4))

# %% 4 · Estrategia (1+1) con la regla de 1/5
def es_1mas1(f, x0, sigma=1.0, n_eval=3000, rng=None):
    x, fx = x0.copy(), f(x0)
    exitos, historia = [], [(fx, sigma)]
    for t in range(n_eval):
        hijo = x + sigma * rng.standard_normal(len(x))   # mutación gaussiana
        fh = f(hijo)
        exito = fh <= fx
        if exito:                                       # (1+1): gana el mejor de los dos
            x, fx = hijo, fh
        exitos.append(exito)
        if len(exitos) == 20:                           # cada 20 intentos, regla de 1/5
            tasa_exito = np.mean(exitos)
            sigma = sigma * 1.5 if tasa_exito > 0.2 else sigma / 1.5
            exitos = []
        historia.append((fx, sigma))
    return x, fx, np.array(historia)

rng = np.random.default_rng(0)
x11, f11, h11 = es_1mas1(rastrigin, INICIO, rng=rng)
print('(1+1) termina en', np.round(x11, 3), 'con f =', round(float(f11), 4))
print('sigma final:', f'{h11[-1, 1]:.2e}')

# %% 5 · Estrategia (mu, lambda) con autoadaptación de sigma
def es_mu_lambda(f, x0, mu=10, lam=50, sigma0=2.0, n_gen=60, plus=False, rng=None, guardar=()):
    n = len(x0)
    padres = x0 + sigma0 * rng.standard_normal((mu, n))     # forma: (mu, n)
    sigmas = np.full(mu, sigma0)                             # cada padre lleva su sigma
    fp = f(padres)
    fotos = {}
    for gen in range(n_gen + 1):
        if gen in guardar:
            fotos[gen] = padres.copy()
        elegidos = rng.integers(mu, size=lam)                # un padre al azar por hijo
        s_hijos = sigmas[elegidos] * np.exp(0.3 * rng.standard_normal(lam))  # primero muta sigma
        hijos = padres[elegidos] + s_hijos[:, None] * rng.standard_normal((lam, n))
        fh = f(hijos)
        if plus:                                             # (mu + lambda): padres e hijos compiten
            hijos = np.vstack([padres, hijos]); s_hijos = np.concatenate([sigmas, s_hijos])
            fh = np.concatenate([fp, fh])
        orden = np.argsort(fh)[:mu]                          # (mu, lambda): solo los hijos
        padres, sigmas, fp = hijos[orden], s_hijos[orden], fh[orden]
    return padres[0], fp[0], fotos

rng = np.random.default_rng(0)
xml, fml, fotos = es_mu_lambda(rastrigin, INICIO, rng=rng, guardar=(0, 5, 15, 40))
print('(10,50) termina en', np.round(xml, 4), 'con f =', round(float(fml), 6))
print('evaluaciones:', 10 + 50 * 61)

# %% 6 · La población moviéndose sobre el mapa
fig, ejes = plt.subplots(1, 4, figsize=(12, 3.2))
for eje, gen in zip(ejes, [0, 5, 15, 40]):
    eje.contourf(X, Y, Z, levels=30, cmap='viridis')
    eje.plot(fotos[gen][:, 0], fotos[gen][:, 1], 'wo', markersize=5, markeredgecolor='k')
    eje.plot(*INICIO, 'r*', markersize=10)
    eje.set_title(f'generación {gen}')
    eje.set_xticks([-4, 0, 4]); eje.set_yticks([-4, 0, 4])
    eje.set_xlim(-6, 6); eje.set_ylim(-6, 6)                 # los mismos límites en las cuatro
plt.tight_layout()
plt.show()

# %% 7 · Veinte puntos de partida: gradiente frente a estrategias
rng = np.random.default_rng(123)
inicios = rng.uniform(-5.12, 5.12, size=(20, 2))      # forma: (20, 2)
res = {'gradiente': [], '(1+1)': [], '(10,50)': [], '(10+50)': []}   # puntos finales
for i, x0 in enumerate(inicios):
    x = x0.copy()
    for paso in range(1000):
        x = x - 0.001 * grad_rastrigin(x)
    res['gradiente'].append(x)
    r = np.random.default_rng(i)
    res['(1+1)'].append(es_1mas1(rastrigin, x0, rng=r)[0])
    res['(10,50)'].append(es_mu_lambda(rastrigin, x0, rng=r)[0])
    res['(10+50)'].append(es_mu_lambda(rastrigin, x0, plus=True, rng=r)[0])
for nombre, finales in res.items():
    finales = np.array(finales)                          # forma: (20, 2)
    en_valle = np.all(np.abs(finales) < 0.5, axis=1)     # dentro del valle del mínimo global
    print(f'{nombre:10s} acaba en el valle global: {en_valle.sum():2d}/20'
          f'   mediana de f final: {np.median(rastrigin(finales)):.3f}')

# %% 8 · La idea de CMA-ES: mutar en las direcciones buenas
def valle(x):
    # un valle estrecho y en diagonal (función inventada para el ejemplo)
    u = (x[..., 0] + x[..., 1]) / np.sqrt(2)          # dirección a lo largo del valle
    v = (x[..., 0] - x[..., 1]) / np.sqrt(2)          # dirección a través del valle
    return u**2 + 100 * v**2

m = np.array([2.0, 2.0])                              # un punto en el fondo del valle
rng = np.random.default_rng(1)
z = rng.standard_normal((2000, 2))                    # forma: (2000, 2)
redonda = m + 0.5 * z                                 # sigma^2 * I
R = np.array([[1, 1], [-1, 1]]) / np.sqrt(2)          # gira 45 grados
C = R.T @ np.diag([1.0, 0.01]) @ R                    # covarianza alargada a lo largo del valle
alargada = m + 0.5 * z @ np.linalg.cholesky(C).T      # sigma^2 * C
print('C =', np.round(C, 3).tolist())
print('mejoran con mutación redonda:  ', np.mean(valle(redonda) < valle(m)))
print('mejoran con mutación alargada: ', np.mean(valle(alargada) < valle(m)))

# %% 9 · Las dos nubes de mutaciones sobre el valle
gv = np.linspace(-0.5, 4.5, 200)
VX, VY = np.meshgrid(gv, gv)
VZ = valle(np.stack([VX, VY], axis=-1))
fig, ejes = plt.subplots(1, 2, figsize=(8, 3.8))
for eje, nube, titulo in zip(ejes, [redonda, alargada], ['N(m, σ²I)', 'N(m, σ²C)']):
    eje.contour(VX, VY, VZ, levels=[1, 4, 9, 25, 100], colors='gray')
    mejor = valle(nube) < valle(m)
    eje.plot(nube[~mejor, 0], nube[~mejor, 1], '.', color='lightcoral', markersize=2)
    eje.plot(nube[mejor, 0], nube[mejor, 1], '.', color='green', markersize=2)
    eje.plot(*m, 'k*', markersize=10)
    eje.set_title(titulo); eje.set_aspect('equal')
plt.tight_layout()
plt.show()

# %% 10 · Un error frecuente: ruido con la forma equivocada [error]
padres = rng.standard_normal((30, 2))               # forma: (30, 2): 30 puntos en 2D
ruido = rng.standard_normal(30)                     # forma: (30,): ¡falta la dimensión!
hijos = padres + 0.5 * ruido

# Clase ia-3.4.2 · Modelos de difusión: la idea

# %% 1 · Una espiral de puntos
import numpy as np
import matplotlib.pyplot as plt

rng = np.random.default_rng(0)
s = rng.uniform(1.5, 3 * np.pi, 1000)                       # posición a lo largo de la espiral
espiral = np.stack([s * np.cos(s), s * np.sin(s)], axis=1) / (1.5 * np.pi)   # forma: (1000, 2)
espiral += 0.03 * rng.normal(size=espiral.shape)            # un poco de grosor
print('forma:', espiral.shape)
print('media: %.2f, %.2f · desviación típica: %.2f, %.2f' % (*espiral.mean(axis=0), *espiral.std(axis=0)))
plt.figure(figsize=(4, 4))
plt.scatter(espiral[:, 0], espiral[:, 1], s=3)
plt.axis('equal'); plt.title('1000 puntos en espiral (inventados con semilla)')
plt.show()

# %% 2 · Ruido gaussiano
eps = rng.normal(size=(100000, 2))                          # forma: (100000, 2)
print('media: %.3f · desviación típica: %.3f' % (eps.mean(), eps.std()))
dentro = (np.abs(eps[:, 0]) < 1).mean(), (np.abs(eps[:, 0]) < 2).mean(), (np.abs(eps[:, 0]) < 3).mean()
print('fracción a menos de 1, 2 y 3 desviaciones: %.3f, %.3f, %.3f' % dentro)
print('tres muestras:', eps[:3].round(2).tolist())

# %% 3 · El calendario de ruido lineal
T = 1000
beta = np.linspace(1e-4, 0.02, T)                           # β_1 … β_T, forma: (1000,)
alfa = 1 - beta                                             # α_t = 1 - β_t
alfa_bar = np.cumprod(alfa)                                 # ᾱ_t = α_1·α_2·…·α_t
for t in [1, 10, 100, 250, 500, 750, 1000]:
    print(f't = {t:4d} · β_t = {beta[t - 1]:.5f} · ᾱ_t = {alfa_bar[t - 1]:.5f} · '
          f'√ᾱ_t = {np.sqrt(alfa_bar[t - 1]):.3f} · √(1-ᾱ_t) = {np.sqrt(1 - alfa_bar[t - 1]):.3f}')

# %% 4 · El proceso directo, paso a paso
def un_paso(x, b, rng):
    # x_t = √(1-β_t) · x_{t-1} + √β_t · ε
    return np.sqrt(1 - b) * x + np.sqrt(b) * rng.normal(size=x.shape)

rng = np.random.default_rng(1)
x = espiral.copy()
fotos = {0: x.copy()}
for t in range(1, T + 1):
    x = un_paso(x, beta[t - 1], rng)
    if t in (50, 150, 300, 1000):
        fotos[t] = x.copy()
fig, ejes = plt.subplots(1, 5, figsize=(14, 3))
for eje, (t, pts) in zip(ejes, fotos.items()):
    eje.scatter(pts[:, 0], pts[:, 1], s=2)
    eje.set_xlim(-3.5, 3.5); eje.set_ylim(-3.5, 3.5); eje.set_aspect('equal'); eje.set_title(f't = {t}')
plt.show()
print('t = 1000 · media: %.2f, %.2f · desviación típica: %.2f, %.2f' % (*x.mean(axis=0), *x.std(axis=0)))

# %% 5 · El salto directo: de x_0 a x_t de una vez
def salto(x0, t, rng):
    # x_t = √ᾱ_t · x_0 + √(1-ᾱ_t) · ε
    ab = alfa_bar[t - 1]
    return np.sqrt(ab) * x0 + np.sqrt(1 - ab) * rng.normal(size=x0.shape)

x0 = np.full((20000, 1), 1.5)                               # el mismo punto x_0 = 1.5, repetido
rng = np.random.default_rng(2)
for t in [100, 500]:
    xa = x0.copy()
    for k in range(1, t + 1):                               # camino largo: t pasos pequeños
        xa = un_paso(xa, beta[k - 1], rng)
    xb = salto(x0, t, rng)                                  # camino corto: un solo salto
    print(f't = {t}: paso a paso → media {xa.mean():.3f}, desv. {xa.std():.3f} · '
          f'salto → media {xb.mean():.3f}, desv. {xb.std():.3f} · '
          f'fórmula → media {np.sqrt(alfa_bar[t - 1]) * 1.5:.3f}, desv. {np.sqrt(1 - alfa_bar[t - 1]):.3f}')

# %% 6 · Lineal frente a coseno
def calendario_coseno(T, s=0.008):
    t = np.arange(T + 1)
    f = np.cos((t / T + s) / (1 + s) * np.pi / 2) ** 2
    ab = f / f[0]                                           # ᾱ_t = f(t) / f(0)
    b = np.minimum(1 - ab[1:] / ab[:-1], 0.999)             # β_t a partir de ᾱ
    return b, np.cumprod(1 - b)

beta_cos, alfa_bar_cos = calendario_coseno(T)
for t in [100, 250, 500, 750, 1000]:
    print(f't = {t:4d} · ᾱ lineal = {alfa_bar[t - 1]:.4f} · ᾱ coseno = {alfa_bar_cos[t - 1]:.4f}')
print('paso en que ᾱ baja de 0.5 · lineal: %d · coseno: %d' % (np.argmax(alfa_bar < 0.5) + 1, np.argmax(alfa_bar_cos < 0.5) + 1))
plt.figure(figsize=(5, 3))
plt.plot(range(1, T + 1), alfa_bar, label='lineal')
plt.plot(range(1, T + 1), alfa_bar_cos, label='coseno')
plt.xlabel('paso t'); plt.ylabel('ᾱ_t (señal que queda)'); plt.legend()
plt.show()

# %% 7 · Emborronar una foto
from skimage import data
from skimage.transform import resize

foto = resize(data.camera(), (128, 128), anti_aliasing=True)   # valores 0..1, forma: (128, 128)
foto = foto * 2 - 1                                             # a -1..1, como en los modelos de difusión
rng = np.random.default_rng(3)
ruido = rng.normal(size=foto.shape)                             # el mismo ruido para todas las fotos
pasos = [0, 50, 150, 300, 600, 1000]
fig, ejes = plt.subplots(2, 6, figsize=(13, 4.6))
for fila, (nombre, ab) in enumerate([('lineal', alfa_bar), ('coseno', alfa_bar_cos)]):
    for eje, t in zip(ejes[fila], pasos):
        a = 1.0 if t == 0 else ab[t - 1]
        eje.imshow(np.sqrt(a) * foto + np.sqrt(1 - a) * ruido, cmap='gray', vmin=-2, vmax=2)
        eje.set_title(f'{nombre} · t = {t}', fontsize=9); eje.axis('off')
plt.show()

# %% 8 · Un error de formas al dar un paso distinto a cada punto
t_lote = rng.integers(1, T + 1, size=500)                    # un paso al azar por punto, forma: (500,)
x0_lote = espiral[:500]                                      # forma: (500, 2)
ab = alfa_bar[t_lote - 1]                                    # forma: (500,)
try:
    xt = np.sqrt(ab) * x0_lote                               # (500,) con (500, 2): no encaja
except ValueError as error:
    print('ValueError:', error)
xt = np.sqrt(ab)[:, None] * x0_lote + np.sqrt(1 - ab)[:, None] * rng.normal(size=x0_lote.shape)
print('con [:, None] la forma (500, 1) se estira a (500, 2):', xt.shape)

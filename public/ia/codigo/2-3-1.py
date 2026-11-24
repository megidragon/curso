# Clase ia-2.3.1 · Optimizadores: de SGD a Adam

# %% 1 · Un valle estrecho y alargado
import numpy as np
import matplotlib.pyplot as plt

def f(p):                              # p: punto (x, y), forma: (2,)
    x, y = p
    return x**2 / 100 + y**2           # valle: muy suave en x, empinado en y

def grad(p):                           # gradiente de f, forma: (2,)
    x, y = p
    return np.array([x / 50, 2 * y])

inicio = np.array([-9.0, 2.0])         # punto de salida de todos los optimizadores
print('f(inicio) =', f(inicio))
print('gradiente en el inicio =', grad(inicio))

# %% 2 · Descenso de gradiente simple (SGD)
def sgd(p0, lr, pasos):
    p = p0.copy()
    camino = [p.copy()]
    for _ in range(pasos):
        p = p - lr * grad(p)           # paso contra la pendiente
        camino.append(p.copy())
    return np.array(camino)            # forma: (pasos + 1, 2)

c_sgd = sgd(inicio, lr=0.9, pasos=100)
print('primeros y:', np.round(c_sgd[:6, 1], 3))
print('punto final:', np.round(c_sgd[-1], 3), ' f =', round(f(c_sgd[-1]), 4))

# %% 3 · Momento: una canica con inercia
def momento(p0, lr, beta, pasos):
    p = p0.copy()
    vel = np.zeros(2)                  # velocidad acumulada, forma: (2,)
    camino = [p.copy()]
    for _ in range(pasos):
        vel = beta * vel + grad(p)     # media que recuerda los pasos anteriores
        p = p - lr * vel
        camino.append(p.copy())
    return np.array(camino)

c_mom = momento(inicio, lr=0.3, beta=0.9, pasos=100)
print('punto final:', np.round(c_mom[-1], 3), ' f =', round(f(c_mom[-1]), 4))

# %% 4 · RMSProp: un tamaño de paso para cada dirección
def rmsprop(p0, lr, rho, pasos, eps=1e-8):
    p = p0.copy()
    s = np.zeros(2)                    # media de los gradientes al cuadrado
    camino = [p.copy()]
    for _ in range(pasos):
        g = grad(p)
        s = rho * s + (1 - rho) * g**2
        p = p - lr * g / (np.sqrt(s) + eps)
        camino.append(p.copy())
    return np.array(camino)

c_rms = rmsprop(inicio, lr=0.3, rho=0.9, pasos=100)
print('punto final:', np.round(c_rms[-1], 3), ' f =', round(f(c_rms[-1]), 4))

# %% 5 · Adam: momento + RMSProp + corrección del sesgo
def adam(p0, lr, b1, b2, pasos, eps=1e-8, mostrar=0):
    p = p0.copy()
    m = np.zeros(2)                    # primer momento (media de g)
    v = np.zeros(2)                    # segundo momento (media de g²)
    camino = [p.copy()]
    for t in range(1, pasos + 1):      # t empieza en 1
        g = grad(p)
        m = b1 * m + (1 - b1) * g
        v = b2 * v + (1 - b2) * g**2
        m_hat = m / (1 - b1**t)        # corrección del sesgo
        v_hat = v / (1 - b2**t)
        p = p - lr * m_hat / (np.sqrt(v_hat) + eps)
        if t <= mostrar:
            print(f't={t}: g={np.round(g, 4)} m={np.round(m, 4)} v={np.round(v, 5)}')
            print(f'     m_hat={np.round(m_hat, 4)} v_hat={np.round(v_hat, 4)} p={np.round(p, 4)}')
        camino.append(p.copy())
    return np.array(camino)

c_adam = adam(inicio, lr=0.3, b1=0.9, b2=0.999, pasos=100, mostrar=2)
print('punto final:', np.round(c_adam[-1], 3), ' f =', round(f(c_adam[-1]), 4))

# %% 6 · La carrera, dibujada
gx, gy = np.meshgrid(np.linspace(-10, 3, 200), np.linspace(-3, 3, 200))
plt.contour(gx, gy, gx**2 / 100 + gy**2, levels=15, cmap='Greys', linewidths=0.6)
for camino, nombre in [(c_sgd, 'SGD'), (c_mom, 'momento'), (c_rms, 'RMSProp'), (c_adam, 'Adam')]:
    plt.plot(camino[:, 0], camino[:, 1], '.-', ms=3, lw=1, label=nombre)
plt.plot(0, 0, 'k*', ms=12)
plt.xlabel('x'); plt.ylabel('y'); plt.legend()
plt.title('100 pasos desde (-9, 2)')
plt.show()

for camino, nombre in [(c_sgd, 'SGD'), (c_mom, 'momento'), (c_rms, 'RMSProp'), (c_adam, 'Adam')]:
    d = np.linalg.norm(camino, axis=1)          # distancia al mínimo en cada paso
    llega = np.argmax(d < 0.5) if (d < 0.5).any() else 'nunca'   # primer paso a menos de 0.5
    print(f'{nombre:8s} distancia final {d[-1]:.4f}  pasos hasta < 0.5: {llega}')

# %% 7 · Lote completo, minilote o un ejemplo
rng = np.random.default_rng(0)
xs = rng.uniform(0, 10, 200)                    # 200 datos inventados, forma: (200,)
ys = 3 * xs + 5 + rng.normal(0, 2, 200)         # recta verdadera: w=3, b=5

def ecm(w, b):
    return np.mean((w * xs + b - ys)**2)

def entrenar_lotes(tam_lote, epocas=5, lr=0.01):
    w, b = 0.0, 0.0
    r = np.random.default_rng(1)
    pasos = 0
    for _ in range(epocas):
        orden = r.permutation(200)              # barajar en cada época
        for i in range(0, 200, tam_lote):
            idx = orden[i:i + tam_lote]
            e = w * xs[idx] + b - ys[idx]       # errores del lote
            w -= lr * 2 * np.mean(e * xs[idx])
            b -= lr * 2 * np.mean(e)
            pasos += 1
    return ecm(w, b), pasos

for tam in [200, 20, 1]:
    perdida, pasos = entrenar_lotes(tam)
    print(f'lote de {tam:3d}: {pasos:4d} pasos en 5 épocas, ECM final {perdida:.3f}')

# %% 8 · Lo mismo con scikit-learn: SGD, momento y Adam en una red real
from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split
from sklearn.neural_network import MLPClassifier
import warnings
warnings.filterwarnings('ignore')               # avisos de «no ha convergido» en 15 épocas

X, y = load_digits(return_X_y=True)             # forma: (1797, 64) y (1797,)
X = X / 16                                       # píxeles de 0..16 a 0..1
Xe, Xv, ye, yv = train_test_split(X, y, test_size=0.3, random_state=0)
config = {'SGD': dict(solver='sgd', momentum=0.0),
          'SGD + momento': dict(solver='sgd', momentum=0.9, nesterovs_momentum=False),
          'Adam': dict(solver='adam')}
for nombre, op in config.items():
    red = MLPClassifier(hidden_layer_sizes=(64,), learning_rate_init=0.01,
                        max_iter=15, random_state=0, **op).fit(Xe, ye)
    print(f'{nombre:14s} pérdida final {red.loss_curve_[-1]:.3f}  acierto validación {red.score(Xv, yv):.3f}')

# %% 9 · Un error frecuente: empezar a contar en t = 0 [error]
b1 = 0.9
m = 0.0
g = 4.0                                         # un gradiente cualquiera
t = 0                                           # ¡el contador debería empezar en 1!
m = b1 * m + (1 - b1) * g
m_hat = m / (1 - b1**t)                         # 1 - 0.9**0 = 0
print(m_hat)

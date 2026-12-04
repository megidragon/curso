# Clase ia-4.2.4 · CPPN y HyperNEAT: genomas que dibujan redes

# %% 1 · Una CPPN a mano: funciones que dibujan
import numpy as np
import matplotlib.pyplot as plt

def gauss(z):
    return np.exp(-z ** 2)

def sigmoide(z):
    return 1 / (1 + np.exp(-z))

ACT = {'sin': np.sin, 'gauss': gauss, 'sigmoide': sigmoide, 'tanh': np.tanh, 'abs': np.abs}

def rejilla(res):
    """Coordenadas de cada píxel en [-1, 1] y su distancia al centro."""
    x, y = np.meshgrid(np.linspace(-1, 1, res), np.linspace(-1, 1, res))
    return x, y, np.sqrt(x ** 2 + y ** 2)

x, y, d = rejilla(5)
print(np.round(gauss(2 * d), 2))          # 1 en el centro, casi 0 en las esquinas

x, y, d = rejilla(200)
patrones = {'gauss(3d)': gauss(3 * d), 'sin(8x)': np.sin(8 * x),
            'sin(12d)': np.sin(12 * d), 'sin(3 gauss(2x) + 4y)': np.sin(3 * gauss(2 * x) + 4 * y)}
fig, ejes = plt.subplots(1, 4, figsize=(9, 2.6))
for eje, (nombre, img) in zip(ejes, patrones.items()):
    eje.imshow(img, cmap='gray'); eje.set_title(nombre, fontsize=9); eje.axis('off')
plt.show()

# %% 2 · El genoma de una CPPN
def cppn_aleatoria(n_entradas, n_ocultos, rng):
    """Cada nodo oculto ve las entradas, el sesgo y los nodos anteriores."""
    nodos = [{'act': str(rng.choice(list(ACT))), 'w': rng.normal(0, 3, n_entradas + 1 + k)}
             for k in range(n_ocultos)]
    return {'nodos': nodos, 'salida': rng.normal(0, 1.5, n_entradas + 1 + n_ocultos)}

def evaluar(genoma, entradas):
    """Aplica la CPPN a todos los puntos a la vez (entradas: lista de arrays)."""
    valores = list(entradas) + [np.ones_like(entradas[0])]           # + sesgo
    for nodo in genoma['nodos']:
        z = sum(w * v for w, v in zip(nodo['w'], valores))
        valores.append(ACT[nodo['act']](z))
    return sigmoide(sum(w * v for w, v in zip(genoma['salida'], valores)))

rng = np.random.default_rng(8)
g = cppn_aleatoria(3, 4, rng)                                        # entradas: x, y, d
print('activaciones de los nodos ocultos:', [n['act'] for n in g['nodos']])
print('número de pesos (genes):', sum(len(n['w']) for n in g['nodos']) + len(g['salida']))
img = evaluar(g, rejilla(128))
print('imagen:', img.shape, ' píxeles:', img.size)
plt.figure(figsize=(3, 3)); plt.imshow(img, cmap='gray'); plt.axis('off'); plt.show()

# %% 3 · Nueve CPPN al azar
fig, ejes = plt.subplots(3, 3, figsize=(6, 6))
for semilla, eje in enumerate(ejes.ravel(), start=1):
    r = np.random.default_rng(semilla)
    gen = cppn_aleatoria(3, int(r.integers(2, 6)), r)
    eje.imshow(evaluar(gen, rejilla(96)), cmap='gray', vmin=0, vmax=1)
    eje.set_title(f'semilla {semilla}: {len(gen["nodos"])} nodos', fontsize=8); eje.axis('off')
plt.show()

# %% 4 · La misma CPPN a cualquier resolución
peq = evaluar(g, rejilla(16))
grande = evaluar(g, rejilla(256))
print('16 × 16:', peq.shape, '  256 × 256:', grande.shape)
print('esquina inferior derecha:', round(float(peq[-1, -1]), 6), round(float(grande[-1, -1]), 6))
print('¿coinciden los 16 × 16 puntos comunes?', np.allclose(peq, grande[::17, ::17]))
fig, ejes = plt.subplots(1, 3, figsize=(8, 2.8))
for eje, im, tit in zip(ejes, [peq, np.kron(peq, np.ones((16, 16))), grande],
                        ['CPPN a 16 × 16', 'la de 16 ampliada', 'CPPN a 256 × 256']):
    eje.imshow(im, cmap='gray', vmin=0, vmax=1); eje.set_title(tit, fontsize=9); eje.axis('off')
plt.show()

# %% 5 · Mutar una CPPN
import copy

def mutar(genoma, rng, p_nodo=0.2, sigma=0.5):
    hijo = copy.deepcopy(genoma)
    for vec in [n['w'] for n in hijo['nodos']] + [hijo['salida']]:
        vec += (rng.random(len(vec)) < 0.8) * rng.normal(0, sigma, len(vec))
    if rng.random() < p_nodo:                                        # nodo nuevo al final
        hijo['nodos'].append({'act': str(rng.choice(list(ACT))),
                              'w': rng.normal(0, 3, len(hijo['salida']))})
        hijo['salida'] = np.append(hijo['salida'], rng.normal(0, 1.0))
    return hijo

rng = np.random.default_rng(3)
fig, ejes = plt.subplots(2, 4, figsize=(8, 4.2))
ejes[0, 0].imshow(img, cmap='gray', vmin=0, vmax=1); ejes[0, 0].set_title('padre', fontsize=9)
for k, eje in enumerate(ejes.ravel()[1:], start=1):
    h = mutar(g, rng)
    eje.imshow(evaluar(h, rejilla(128)), cmap='gray', vmin=0, vmax=1)
    eje.set_title(f'hijo {k}: {len(h["nodos"])} nodos', fontsize=9)
for eje in ejes.ravel(): eje.axis('off')
plt.show()

# %% 6 · Cría automática: buscar imágenes simétricas y con contraste
def aptitud(img):
    simetria = 1 - np.mean(np.abs(img - img[:, ::-1]))              # espejo izquierda-derecha
    return simetria * img.std()

rng = np.random.default_rng(0)
REJ = rejilla(64)
pob = [cppn_aleatoria(3, 3, rng) for _ in range(20)]
mejores, historia = {}, []
for gen in range(41):
    apt = np.array([aptitud(evaluar(p, REJ)) for p in pob])
    orden = np.argsort(apt)[::-1]
    historia.append(apt[orden[0]])
    if gen in (0, 10, 40):
        mejores[gen] = pob[orden[0]]
    padres = [pob[i] for i in orden[:5]]                             # los 5 mejores
    pob = padres + [mutar(padres[rng.integers(5)], rng) for _ in range(15)]
print('mejor aptitud en las generaciones 0, 10, 20, 30 y 40:',
      [round(float(historia[k]), 3) for k in (0, 10, 20, 30, 40)])
fig, ejes = plt.subplots(1, 3, figsize=(7, 2.6))
for eje, (gen, p) in zip(ejes, mejores.items()):
    im = evaluar(p, rejilla(128))
    eje.imshow(im, cmap='gray', vmin=0, vmax=1)
    eje.set_title(f'gen. {gen}: aptitud {aptitud(evaluar(p, REJ)):.3f}', fontsize=9); eje.axis('off')
plt.show()

# %% 7 · HyperNEAT: pesos a partir de posiciones
def sustrato(n):
    """Posiciones (x, y) de las neuronas de una capa n × n."""
    c = np.linspace(-1, 1, n)
    X, Y = np.meshgrid(c, c)
    return X.ravel(), Y.ravel()

def pesos(cppn, n):
    """W[j, i] = cppn(posición de la neurona i, posición de la neurona j)."""
    x, y = sustrato(n)
    return cppn(x[None, :], y[None, :], x[:, None], y[:, None])

def difuminar(x1, y1, x2, y2):                                       # una CPPN escrita a mano
    return gauss(4 * (x2 - x1)) * gauss(4 * (y2 - y1))

fig, ejes = plt.subplots(1, 3, figsize=(9, 2.9))
ejes[0].imshow(pesos(difuminar, 9), cmap='viridis'); ejes[0].set_title('W para n = 9 (81 × 81)', fontsize=9)
for eje, n in zip(ejes[1:], (9, 33)):
    W = pesos(difuminar, n)
    x, y = sustrato(n)
    entrada = ((np.abs(x) < 0.15) | (np.abs(y) < 0.15)).astype(float)   # una cruz
    salida = W @ entrada / W.sum(axis=1)
    eje.imshow(salida.reshape(n, n), cmap='gray'); eje.set_title(f'salida, capa {n} × {n}', fontsize=9)
    print(f'n = {n}: {W.size} pesos, todos de la misma CPPN de 2 parámetros (los dos 4)')
for eje in ejes: eje.axis('off')
plt.show()

# %% 8 · Una CPPN al azar como patrón de conexiones
rng = np.random.default_rng(5)
cppn4 = cppn_aleatoria(4, 3, rng)                                    # entradas: x1, y1, x2, y2

def conexiones(x1, y1, x2, y2):
    return 2 * evaluar(cppn4, np.broadcast_arrays(x1, y1, x2, y2)) - 1   # peso en (-1, 1)

fig, ejes = plt.subplots(1, 2, figsize=(6.5, 3))
for eje, n in zip(ejes, (4, 16)):
    W = pesos(conexiones, n)
    eje.imshow(W, cmap='coolwarm', vmin=-1, vmax=1)
    eje.set_title(f'n = {n}: W de {W.shape[0]} × {W.shape[1]}', fontsize=9); eje.axis('off')
    print(f'n = {n}: peso mínimo {W.min():+.3f}, máximo {W.max():+.3f}')
plt.show()
print('genes de la CPPN:', sum(len(nd['w']) for nd in cppn4['nodos']) + len(cppn4['salida']))

# %% 9 · Un error típico: rejillas de tamaños distintos [error]
x16, y16, d16 = rejilla(16)
x32, y32, d32 = rejilla(32)
evaluar(g, [x16, y32, d16])

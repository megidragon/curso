# Clase ia-3.5.2 · Memorias asociativas y mapas: Hopfield, Boltzmann y mapas autoorganizados

# %% 1 · Tres letras como patrones de +1 y -1
import numpy as np
import matplotlib.pyplot as plt

dibujos = {
    'T': ['#######', '#######', '...#...', '...#...', '...#...', '...#...', '...#...'],
    'L': ['#......', '#......', '#......', '#......', '#......', '#######', '#######'],
    'O': ['.#####.', '#.....#', '#.....#', '#.....#', '#.....#', '#.....#', '.#####.'],
}
def a_vector(filas):
    return np.array([1 if c == '#' else -1 for fila in filas for c in fila])   # forma: (49,)

letras = list(dibujos)
P = np.array([a_vector(dibujos[l]) for l in letras])   # una fila por letra; forma: (3, 49)
print('forma de P:', P.shape)
print('píxeles iguales entre T y L:', int((P[0] == P[1]).sum()), 'de 49')

fig, ejes = plt.subplots(1, 3, figsize=(6, 2.2))
for eje, l, p in zip(ejes, letras, P):
    eje.imshow(p.reshape(7, 7), cmap='gray_r'); eje.set_title(l); eje.axis('off')
plt.show()

# %% 2 · Guardar los recuerdos con la regla de Hebb
N = P.shape[1]                                  # 49 neuronas, una por píxel
W = (P.T @ P) / N                               # suma de los productos exteriores; forma: (49, 49)
np.fill_diagonal(W, 0)                          # ninguna neurona se conecta consigo misma
print('forma de W:', W.shape, '· simétrica:', np.allclose(W, W.T))

def energia(s):
    return -0.5 * s @ W @ s

for l, p in zip(letras, P):
    print(f'energía de {l}: {energia(p):.2f}')
azar = np.random.default_rng(0).choice([-1, 1], size=N)
print(f'energía de un dibujo al azar: {energia(azar):.2f}')

# %% 3 · Recuperar una letra dañada
rng = np.random.default_rng(1)

def recordar(s, rng, max_vueltas=20):
    s = s.copy()
    energias = [energia(s)]
    for vuelta in range(max_vueltas):
        cambios = 0
        for i in rng.permutation(N):            # neuronas de una en una, en orden al azar
            nuevo = 1 if W[i] @ s >= 0 else -1
            if nuevo != s[i]:
                s[i] = nuevo; cambios += 1
        energias.append(energia(s))
        if cambios == 0:                        # nadie quiere cambiar: estado estable
            break
    return s, energias

ruidosa = P[0].copy()
volteados = rng.choice(N, size=12, replace=False)   # dañamos 12 de los 49 píxeles
ruidosa[volteados] *= -1
recuperada, energias = recordar(ruidosa, rng)
print('píxeles distintos de la T antes:', int((ruidosa != P[0]).sum()), '· después:', int((recuperada != P[0]).sum()))
print('energía en cada vuelta:', np.round(energias, 2))

fig, ejes = plt.subplots(1, 3, figsize=(6, 2.2))
for eje, img, t in zip(ejes, [P[0], ruidosa, recuperada], ['original', 'con ruido', 'recuperada']):
    eje.imshow(img.reshape(7, 7), cmap='gray_r'); eje.set_title(t); eje.axis('off')
plt.show()

# %% 4 · ¿Cuántos recuerdos caben?
rng = np.random.default_rng(2)
N_grande = 100
for n_patrones in [5, 10, 14, 20, 30]:
    Pg = rng.choice([-1, 1], size=(n_patrones, N_grande))   # patrones al azar; forma: (p, 100)
    Wg = (Pg.T @ Pg) / N_grande
    np.fill_diagonal(Wg, 0)
    bien = 0
    for p in Pg:                                # partimos de cada recuerdo intacto
        s = p.copy()
        for _ in range(10):                     # 10 vueltas completas
            for i in rng.permutation(N_grande):
                s[i] = 1 if Wg[i] @ s >= 0 else -1
        bien += (s == p).mean()
    print(f'{n_patrones:2d} patrones en 100 neuronas · píxeles que se conservan: {bien / n_patrones:.3f}')

# %% 5 · Una máquina de Boltzmann diminuta
from itertools import product

Wb = np.array([[0.0, 2.0, -1.0],
               [2.0, 0.0, 1.0],
               [-1.0, 1.0, 0.0]])               # pesos simétricos, inventados; forma: (3, 3)
b = np.array([-1.0, -1.0, 0.5])                 # sesgos, inventados; forma: (3,)
def energia_b(s):
    return -0.5 * s @ Wb @ s - b @ s

estados = np.array(list(product([0, 1], repeat=3)))   # los 8 estados posibles; forma: (8, 3)
T = 1.0
E = np.array([energia_b(s) for s in estados])
prob = np.exp(-E / T) / np.exp(-E / T).sum()   # distribución de Boltzmann

rng = np.random.default_rng(3)
s = np.zeros(3)
cuenta = np.zeros(8)
for paso in range(30000):                       # muestreo de Gibbs: una neurona cada vez
    i = paso % 3
    p_on = 1 / (1 + np.exp(-(Wb[i] @ s + b[i]) / T))
    s[i] = 1.0 if rng.random() < p_on else 0.0
    cuenta[int(s[0] * 4 + s[1] * 2 + s[2])] += 1
for est, e, p, f in zip(estados, E, prob, cuenta / cuenta.sum()):
    print(est, f'energía {e:5.1f} · teoría {p:.3f} · muestreo {f:.3f}')

# %% 6 · Un mapa autoorganizado que ordena colores
rng = np.random.default_rng(4)
filas, cols = 12, 12
pesos = rng.random((filas, cols, 3))            # un color al azar en cada casilla; forma: (12, 12, 3)
antes = pesos.copy()
colores = rng.random((2000, 3))                 # 2000 colores RGB al azar; forma: (2000, 3)
yy, xx = np.mgrid[0:filas, 0:cols]              # coordenadas de cada casilla en la rejilla

pasos = 4000
for t in range(pasos):
    x = colores[rng.integers(len(colores))]     # un color al azar
    dist = ((pesos - x) ** 2).sum(axis=2)       # distancia del color a cada casilla; forma: (12, 12)
    gi, gj = np.unravel_index(dist.argmin(), dist.shape)   # la ganadora
    frac = t / pasos
    tasa = 0.5 * (1 - frac) + 0.01              # baja de 0.5 a 0.01
    radio = 4.0 * (1 - frac) + 0.5              # baja de 4 a 0.5
    vecindad = np.exp(-((yy - gi) ** 2 + (xx - gj) ** 2) / (2 * radio ** 2))   # forma: (12, 12)
    pesos += tasa * vecindad[:, :, None] * (x - pesos)

def salto_medio(m):                             # diferencia media entre casillas vecinas
    return (np.abs(np.diff(m, axis=0)).mean() + np.abs(np.diff(m, axis=1)).mean()) / 2
print(f'salto medio entre vecinas · antes {salto_medio(antes):.3f} · después {salto_medio(pesos):.3f}')

fig, ejes = plt.subplots(1, 2, figsize=(7, 3.5))
ejes[0].imshow(antes); ejes[0].set_title('antes de entrenar'); ejes[0].axis('off')
ejes[1].imshow(pesos); ejes[1].set_title(f'tras {pasos} pasos'); ejes[1].axis('off')
plt.show()

# %% 7 · Olvidar aplanar la imagen [error]
letra = P[0].reshape(7, 7)                      # la T como cuadrado; forma: (7, 7)
print(W @ letra)                                # W espera un vector de 49

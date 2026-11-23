# Clase ia-1.3.2 · Reducir dimensiones: análisis de componentes principales

# %% 1 · El ejemplo a mano: cuatro alumnos
import numpy as np

# desviación de cada alumno respecto a la media de la clase (datos inventados)
# columna 0: matemáticas, columna 1: física
X = np.array([[-2.0, -1.0],
              [-1.0, -2.0],
              [ 1.0,  2.0],
              [ 2.0,  1.0]])                    # forma: (4, 2)
print('medias:', X.mean(axis=0))               # ya están centrados

C = X.T @ X / (len(X) - 1)                      # matriz de covarianza   forma: (2, 2)
print('covarianza a mano:\n', C)
print('con np.cov:\n', np.cov(X, rowvar=False))

# %% 2 · Varianza en tres direcciones
for nombre, u in [('horizontal', [1, 0]), ('diagonal', [1, 1]), ('antidiagonal', [1, -1])]:
    u = np.array(u) / np.linalg.norm(u)         # vector de longitud 1
    z = X @ u                                   # proyección de cada alumno   forma: (4,)
    print(f'{nombre:13s} proyecciones {z.round(3)}  varianza {z.var(ddof=1):.3f}  uCu {u @ C @ u:.3f}')

# %% 3 · Valores y vectores propios
valores, vectores = np.linalg.eigh(C)           # orden creciente; vectores en columnas
print('valores propios:', valores.round(4))
print('vectores propios (columnas):\n', vectores.round(4))
v = vectores[:, 1]                              # el del valor propio mayor
print('C @ v      =', (C @ v).round(4))
print('lambda * v =', (valores[1] * v).round(4))
print('C @ (-v)   =', (C @ -v).round(4), '  también es propio')
print('fracción de varianza de la 1.ª componente:', round(valores[1] / valores.sum(), 3))

# %% 4 · Aplastar una nube 3D sobre un plano
import matplotlib.pyplot as plt

rng = np.random.default_rng(0)
t = rng.normal(size=(300, 2))                   # dos coordenadas «de verdad»   forma: (300, 2)
base = np.array([[3.0, 1.0, 1.0],               # dos direcciones de un plano inclinado
                 [-1.0, 2.0, 0.5]])
nube = t @ base + rng.normal(scale=0.2, size=(300, 3))   # más un poco de ruido   forma: (300, 3)
centrada = nube - nube.mean(axis=0)
lam, W = np.linalg.eigh(np.cov(centrada, rowvar=False))
lam, W = lam[::-1], W[:, ::-1]                  # de mayor a menor
print('varianza explicada:', (lam / lam.sum()).round(4))
plano = centrada @ W[:, :2]                     # coordenadas en el plano   forma: (300, 2)

fig = plt.figure(figsize=(10, 4))
ax = fig.add_subplot(1, 2, 1, projection='3d')
ax.scatter(*nube.T, s=6)
ax.set_title('nube original (3 columnas)')
ax2 = fig.add_subplot(1, 2, 2)
ax2.scatter(plano[:, 0], plano[:, 1], s=6)
ax2.set_xlabel('componente 1'); ax2.set_ylabel('componente 2')
ax2.set_title('la misma nube en 2 columnas')
plt.show()

# %% 5 · Los dígitos: 64 columnas
from sklearn.datasets import load_digits

digitos = load_digits()
D = digitos.data                                # forma: (1797, 64)
y = digitos.target                              # forma: (1797,)
print(D.shape, y.shape, D.min(), D.max())

fig, ejes = plt.subplots(1, 6, figsize=(9, 1.8))
for i, e in enumerate(ejes):
    e.imshow(digitos.images[i], cmap='gray_r')  # cada imagen: forma (8, 8)
    e.set_title(str(y[i])); e.axis('off')
plt.show()

# %% 6 · PCA paso a paso con NumPy
media = D.mean(axis=0)                          # forma: (64,)
Dc = D - media                                  # 1) centrar
Cd = Dc.T @ Dc / (len(Dc) - 1)                  # 2) covarianza   forma: (64, 64)
val, vec = np.linalg.eigh(Cd)                   # 3) valores y vectores propios
orden = np.argsort(val)[::-1]                   # de mayor a menor
val, vec = val[orden], vec[:, orden]
explicada = val / val.sum()
print('varianza explicada por las 5 primeras:', explicada[:5].round(4))
print('acumulada con 2:', explicada[:2].sum().round(4))
Z = Dc @ vec[:, :2]                             # 4) proyectar   forma: (1797, 2)
print('forma del mapa:', Z.shape)

# %% 7 · El mapa de los dígitos
plt.figure(figsize=(7, 6))
puntos = plt.scatter(Z[:, 0], Z[:, 1], c=y, cmap='tab10', s=8)
plt.colorbar(puntos, label='dígito real')
for d in range(10):                             # escribimos cada dígito en el centro de su nube
    cx, cy = Z[y == d].mean(axis=0)
    plt.text(cx, cy, str(d), fontsize=16, weight='bold')
plt.xlabel('componente 1'); plt.ylabel('componente 2')
plt.title('1797 dígitos de 64 píxeles, en 2 números')
plt.show()

# %% 8 · Lo mismo con scikit-learn
from sklearn.decomposition import PCA

pca = PCA(n_components=2)
Z_sk = pca.fit_transform(D)                     # centra y proyecta   forma: (1797, 2)
print('varianza explicada (sklearn):', pca.explained_variance_ratio_.round(4))
print('varianza explicada (nuestra):', explicada[:2].round(4))
productos = np.sum(pca.components_ * vec[:, :2].T, axis=1)
print('producto escalar entre componentes:', productos.round(4))
print('¿mismo mapa salvo el signo?', np.allclose(np.abs(Z_sk), np.abs(Z)))

# %% 9 · ¿Cuántas componentes hacen falta?
acumulada = np.cumsum(explicada)
for umbral in [0.5, 0.8, 0.9, 0.95]:
    print(f'para conservar el {umbral:.0%}: {np.argmax(acumulada >= umbral) + 1} componentes')

plt.plot(range(1, 65), acumulada, '.-')
plt.axhline(0.9, color='red', linestyle='--')
plt.xlabel('número de componentes'); plt.ylabel('varianza acumulada')
plt.show()

# %% 10 · Reconstruir con pocas componentes
fig, ejes = plt.subplots(1, 5, figsize=(9, 2))
for e, m in zip(ejes, [2, 5, 10, 20, 64]):
    W = vec[:, :m]                              # forma: (64, m)
    rec = (Dc[0] @ W) @ W.T + media             # ida y vuelta del primer dígito   forma: (64,)
    error = np.sqrt(np.mean((rec - D[0]) ** 2))
    e.imshow(rec.reshape(8, 8), cmap='gray_r')
    e.set_title(f'{m} comp.\nerror {error:.2f}'); e.axis('off')
plt.show()

# %% 11 · Proyectar con la matriz sin trasponer [error]
Z_mal = Dc @ pca.components_                    # components_ tiene forma (2, 64)

# %% 12 · Datos para el laboratorio [oculto]
import json
lab = {'media': media.round(3).tolist(),
       'comp': vec[:, :30].T.round(4).tolist(),
       'explicada': explicada.round(5).tolist(),
       'muestras': [D[np.where(y == d)[0][0]].tolist() for d in range(10)]}
with open('1-3-2-lab.js', 'w', encoding='utf-8') as f:
    f.write('window.DATOS_1_3_2 = ' + json.dumps(lab, separators=(',', ':')) + ';\n')
print('ok')

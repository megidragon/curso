# Clase ia-2.4.4 · Proyecto: clasificador de prendas de ropa

# %% 1 · El conjunto Fashion-MNIST
import numpy as np
import torch
from torch import nn

datos = np.load('fashion.npz')
x_np, y_np = datos['x_entreno'], datos['y_entreno']        # formas: (20000, 28, 28) y (20000,)
xp_np, yp_np = datos['x_prueba'], datos['y_prueba']        # formas: (4000, 28, 28) y (4000,)
PRENDAS = ['camiseta', 'pantalón', 'jersey', 'vestido', 'abrigo',
           'sandalia', 'camisa', 'zapatilla', 'bolso', 'botín']   # etiquetas 0 a 9
print('entrenamiento:', x_np.shape, x_np.dtype, '· prueba:', xp_np.shape)
print('ejemplos por clase (entrenamiento):', np.bincount(y_np).tolist())
print('brillo medio de cada prenda:', {PRENDAS[k]: round(float(x_np[y_np == k].mean()), 1) for k in range(10)})

# %% 2 · Mirar las prendas
import matplotlib.pyplot as plt

fig, ejes = plt.subplots(3, 10, figsize=(12, 4))
for k in range(10):
    indices = np.flatnonzero(y_np == k)[:3]                # las tres primeras de cada clase
    for fila, i in enumerate(indices):
        ejes[fila, k].imshow(x_np[i], cmap='gray_r')
        ejes[fila, k].axis('off')
    ejes[0, k].set_title(PRENDAS[k], fontsize=9)
plt.show()

# %% 3 · Tensores, validación y cargadores
from torch.utils.data import TensorDataset, DataLoader

x = torch.from_numpy(x_np.reshape(-1, 784).astype(np.float32) / 255)   # forma: (20000, 784)
y = torch.from_numpy(y_np.astype(np.int64))                             # forma: (20000,)
x_pru = torch.from_numpy(xp_np.reshape(-1, 784).astype(np.float32) / 255)
y_pru = torch.from_numpy(yp_np.astype(np.int64))
torch.manual_seed(0)
orden = torch.randperm(20000)
x_val, y_val = x[orden[:2000]], y[orden[:2000]]           # 2000 para decidir
x_ent, y_ent = x[orden[2000:]], y[orden[2000:]]           # 18000 para aprender
datos_ent = TensorDataset(x_ent, y_ent)
cargador_val = DataLoader(TensorDataset(x_val, y_val), batch_size=1000)
cargador_pru = DataLoader(TensorDataset(x_pru, y_pru), batch_size=1000)
print('entreno:', tuple(x_ent.shape), '· validación:', tuple(x_val.shape), '· prueba:', tuple(x_pru.shape))
print('ejemplos por clase en validación:', torch.bincount(y_val).tolist())

# %% 4 · La plantilla de ia-2.4.2
def entrenar_una_epoca(modelo, cargador, perdida_fn, optimizador):
    modelo.train()
    for xb, yb in cargador:
        optimizador.zero_grad()
        perdida = perdida_fn(modelo(xb), yb)
        perdida.backward()
        optimizador.step()

def evaluar(modelo, cargador):
    modelo.eval()
    aciertos, n = 0, 0
    with torch.no_grad():
        for xb, yb in cargador:
            aciertos += (modelo(xb).argmax(dim=1) == yb).sum().item()
            n += len(yb)
    return aciertos / n

def fabricar_red(ocultas, he=False, dropout=0.0, normalizar=False):
    capas, entradas = [], 784
    for n in ocultas:                                      # una capa oculta por número
        lineal = nn.Linear(entradas, n)
        if he:
            nn.init.kaiming_normal_(lineal.weight, nonlinearity='relu')
            nn.init.zeros_(lineal.bias)
        capas += [lineal] + ([nn.BatchNorm1d(n)] if normalizar else []) + [nn.ReLU()]
        capas += [nn.Dropout(dropout)] if dropout > 0 else []
        entradas = n
    return nn.Sequential(*capas, nn.Linear(entradas, 10))

prueba = fabricar_red((256, 128), he=True, dropout=0.2, normalizar=True)
print(prueba)
print('parámetros:', sum(p.numel() for p in prueba.parameters()))

# %% 5 · El registro de experimentos
registro = []                                              # una fila por experimento

def experimento(nombre, ocultas=(128,), optim='sgd', tasa=0.01, epocas=5, coseno=False, **opciones):
    torch.manual_seed(1)                                   # mismos pesos iniciales y mismos lotes
    modelo = fabricar_red(ocultas, **opciones)
    if optim == 'sgd':
        optimizador = torch.optim.SGD(modelo.parameters(), lr=tasa)
    else:
        optimizador = torch.optim.Adam(modelo.parameters(), lr=tasa)
    calendario = torch.optim.lr_scheduler.CosineAnnealingLR(optimizador, T_max=epocas) if coseno else None
    cargador = DataLoader(datos_ent, batch_size=64, shuffle=True, generator=torch.Generator().manual_seed(2))
    for epoca in range(epocas):
        entrenar_una_epoca(modelo, cargador, nn.CrossEntropyLoss(), optimizador)
        if calendario:
            calendario.step()                              # baja la tasa al final de cada época
    fila = {'nombre': nombre, 'entreno': evaluar(modelo, DataLoader(datos_ent, batch_size=1000)),
            'validación': evaluar(modelo, cargador_val)}
    registro.append(fila)
    print(f"{nombre:34s} entreno {fila['entreno']:.3f} · validación {fila['validación']:.3f}")
    return modelo

print('experimentos apuntados:', len(registro))

# %% 6 · La línea base
base = experimento('0 · base: 128, SGD 0.01, 5 épocas')

# %% 7 · Primeras mejoras: optimizador y tamaño
experimento('1 · Adam 0.001', optim='adam', tasa=1e-3)
experimento('2 · + red 256-128 con He', ocultas=(256, 128), he=True, optim='adam', tasa=1e-3)

# %% 8 · Más épocas, y aparece el sobreajuste
experimento('3 · + 15 épocas', ocultas=(256, 128), he=True, optim='adam', tasa=1e-3, epocas=15)

# %% 9 · Regularizar, normalizar y bajar la tasa
experimento('4 · + dropout 0.2 y normalización', ocultas=(256, 128), he=True, optim='adam',
            tasa=1e-3, epocas=15, dropout=0.2, normalizar=True)
final = experimento('5 · + calendario coseno', ocultas=(256, 128), he=True, optim='adam',
                    tasa=1e-3, epocas=15, dropout=0.2, normalizar=True, coseno=True)

# %% 10 · La tabla de experimentos
print(f"{'experimento':34s} {'entreno':>8s} {'validación':>11s} {'diferencia':>11s}")
for fila in registro:
    print(f"{fila['nombre']:34s} {fila['entreno']:8.3f} {fila['validación']:11.3f} {fila['entreno'] - fila['validación']:11.3f}")

posiciones = np.arange(len(registro))
plt.bar(posiciones - 0.2, [f['entreno'] for f in registro], 0.4, label='entrenamiento')
plt.bar(posiciones + 0.2, [f['validación'] for f in registro], 0.4, label='validación')
plt.xticks(posiciones, [f['nombre'][0] for f in registro])
plt.ylim(0.7, 1.0)
plt.xlabel('experimento')
plt.ylabel('acierto')
plt.legend()
plt.show()

# %% 11 · El examen final, una sola vez
acierto_base = evaluar(base, cargador_pru)
acierto_final = evaluar(final, cargador_pru)
print(f'acierto en prueba · línea base: {acierto_base:.3f} · modelo final: {acierto_final:.3f}')
print(f'errores en las 4000 prendas de prueba: {round((1 - acierto_base) * 4000)} -> {round((1 - acierto_final) * 4000)}')

# %% 12 · La matriz de confusión
from sklearn.metrics import confusion_matrix

final.eval()
with torch.no_grad():
    predicho = final(x_pru).argmax(dim=1).numpy()        # forma: (4000,)
matriz = confusion_matrix(yp_np, predicho)                 # forma: (10, 10); fila = real
print(matriz)
plt.figure(figsize=(7, 6))
plt.imshow(matriz, cmap='Blues')
for i in range(10):
    for j in range(10):
        plt.text(j, i, matriz[i, j], ha='center', va='center', fontsize=8,
                 color='white' if matriz[i, j] > 200 else 'black')
plt.xticks(range(10), PRENDAS, rotation=60)
plt.yticks(range(10), PRENDAS)
plt.xlabel('predicho')
plt.ylabel('real')
plt.show()

# %% 13 · Qué prendas se confunden
acierto_clase = matriz.diagonal() / matriz.sum(axis=1)     # forma: (10,)
for k in np.argsort(acierto_clase):
    print(f'{PRENDAS[k]:10s} {acierto_clase[k]:.3f}')
fuera = matriz.copy()
np.fill_diagonal(fuera, 0)                                 # solo los errores
print('las cinco confusiones más frecuentes:')
for indice in np.argsort(fuera, axis=None)[::-1][:5]:
    real, pred = divmod(int(indice), 10)
    print(f'  {fuera[real, pred]:3d} veces: era {PRENDAS[real]} y la red dijo {PRENDAS[pred]}')

# %% 14 · Mirar los errores
errores = np.flatnonzero(predicho != yp_np)[:10]           # los diez primeros fallos
fig, ejes = plt.subplots(1, 10, figsize=(12, 2.2))
for eje, i in zip(ejes, errores):
    eje.imshow(xp_np[i], cmap='gray_r')
    eje.set_title(f'{PRENDAS[yp_np[i]]}\n→ {PRENDAS[predicho[i]]}', fontsize=8)
    eje.axis('off')
plt.show()

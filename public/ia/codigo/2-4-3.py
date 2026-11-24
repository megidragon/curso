# Clase ia-2.4.3 · GPU, guardar modelos y reproducibilidad

# %% 1 · Elegir el dispositivo sin depender de él
import numpy as np
import torch
from torch import nn

dispositivo = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
print('¿hay GPU con CUDA?', torch.cuda.is_available(), '· usaremos:', dispositivo)
t = torch.ones(3, 4).to(dispositivo)               # forma: (3, 4), ya en el dispositivo
print('el tensor vive en:', t.device)
modelo = nn.Linear(4, 2).to(dispositivo)           # mueve todos los pesos de una vez
print('los pesos viven en:', modelo.weight.device)
print('resultado:', tuple(modelo(t).shape), 'en', modelo(t).device)

# %% 2 · Cronometrar el mismo trabajo [variable]
import time

def cronometrar(dispositivo, n=2000, repeticiones=5):
    a = torch.randn(n, n, device=dispositivo)      # forma: (2000, 2000)
    b = torch.randn(n, n, device=dispositivo)
    a @ b                                          # una vuelta de calentamiento
    if dispositivo.type == 'cuda':
        torch.cuda.synchronize()                   # esperar a que la GPU termine
    inicio = time.perf_counter()
    for _ in range(repeticiones):
        c = a @ b
    if dispositivo.type == 'cuda':
        torch.cuda.synchronize()
    return (time.perf_counter() - inicio) / repeticiones

print(f'CPU: {cronometrar(torch.device("cpu")) * 1000:.1f} ms por producto de matrices 2000×2000')
if torch.cuda.is_available():
    print(f'GPU: {cronometrar(torch.device("cuda")) * 1000:.1f} ms')
else:
    print('No hay GPU en esta máquina: solo podemos medir la CPU.')

# %% 3 · Una función para fijar todas las semillas
import random

def fijar_semillas(semilla):
    random.seed(semilla)                           # el azar de Python
    np.random.seed(semilla)                        # el azar global de NumPy
    torch.manual_seed(semilla)                     # el azar de PyTorch (CPU y GPU)

fijar_semillas(0)
red_a = nn.Linear(784, 10)
fijar_semillas(0)
red_b = nn.Linear(784, 10)
red_c = nn.Linear(784, 10)                         # sin volver a fijar la semilla
print('a y b iguales:', torch.equal(red_a.weight, red_b.weight))
print('b y c iguales:', torch.equal(red_b.weight, red_c.weight))
print('primeros pesos de a:', [round(v, 4) for v in red_a.weight[0, :3].tolist()])

# %% 4 · Qué hay dentro de un state_dict
fijar_semillas(0)
modelo = nn.Sequential(nn.Linear(784, 64), nn.ReLU(), nn.Linear(64, 10))
optimizador = torch.optim.SGD(modelo.parameters(), lr=0.1, momentum=0.9)
for nombre, tensor in modelo.state_dict().items():
    print(f'{nombre:10s} {tuple(tensor.shape)}')
estado_opt = optimizador.state_dict()
print('claves del optimizador:', list(estado_opt.keys()))
print('hiperparámetros:', {k: estado_opt['param_groups'][0][k] for k in ('lr', 'momentum')})

# %% 5 · Guardar los pesos y volver a cargarlos
import os
import shutil
import tempfile
from torch.utils.data import TensorDataset, DataLoader

datos = np.load('mnist.npz')
x = torch.from_numpy(datos['x_entreno'][:5000].reshape(-1, 784).astype(np.float32) / 255)  # forma: (5000, 784)
y = torch.from_numpy(datos['y_entreno'][:5000].astype(np.int64))                            # forma: (5000,)
carpeta = tempfile.mkdtemp()                       # una carpeta temporal del sistema
ruta = os.path.join(carpeta, 'pesos.pt')
torch.save(modelo.state_dict(), ruta)              # solo los pesos
print('tamaño del archivo:', os.path.getsize(ruta) // 1024, 'KiB')

copia = nn.Sequential(nn.Linear(784, 64), nn.ReLU(), nn.Linear(64, 10))   # pesos al azar
copia.load_state_dict(torch.load(ruta, weights_only=True))                # pesos guardados
with torch.no_grad():
    print('¿predicen lo mismo?', torch.equal(modelo(x[:100]), copia(x[:100])))

# %% 6 · Un punto de control para reanudar
def nuevo_entrenamiento():
    fijar_semillas(1)
    m = nn.Sequential(nn.Linear(784, 64), nn.ReLU(), nn.Linear(64, 10))
    o = torch.optim.SGD(m.parameters(), lr=0.05, momentum=0.9)
    g = torch.Generator().manual_seed(2)           # el azar que baraja los lotes
    return m, o, g

def una_epoca(m, o, g):
    m.train()
    total = 0.0
    for xb, yb in DataLoader(TensorDataset(x, y), batch_size=100, shuffle=True, generator=g):
        o.zero_grad()
        perdida = nn.functional.cross_entropy(m(xb), yb)
        perdida.backward()
        o.step()
        total += perdida.item() * len(yb)
    return total / len(y)

m, o, g = nuevo_entrenamiento()                    # A: seis épocas seguidas
seguido = [una_epoca(m, o, g) for _ in range(6)]
pesos_seguido = m.state_dict()
print('seguido   :', [round(p, 4) for p in seguido])

# %% 7 · Interrumpir y reanudar
m, o, g = nuevo_entrenamiento()                    # B: tres épocas y se «apaga»
interrumpido = [una_epoca(m, o, g) for _ in range(3)]
ruta_pc = os.path.join(carpeta, 'punto_control.pt')
torch.save({'epoca': 3, 'modelo': m.state_dict(), 'optimizador': o.state_dict(),
            'generador': g.get_state(), 'perdidas': interrumpido}, ruta_pc)
del m, o, g                                        # como si cerráramos el programa

m, o, g = nuevo_entrenamiento()                    # otro programa: objetos nuevos
pc = torch.load(ruta_pc, weights_only=True)
m.load_state_dict(pc['modelo'])
o.load_state_dict(pc['optimizador'])
g.set_state(pc['generador'])
reanudado = pc['perdidas'] + [una_epoca(m, o, g) for _ in range(pc['epoca'], 6)]
print('reanudado :', [round(p, 4) for p in reanudado])
print('¿pesos finales idénticos?', all(torch.equal(pesos_seguido[k], m.state_dict()[k]) for k in pesos_seguido))

# %% 8 · Reanudar solo con los pesos
m, o, g = nuevo_entrenamiento()
m.load_state_dict(pc['modelo'])                    # pesos sí; optimizador y generador, no
solo_pesos = pc['perdidas'] + [una_epoca(m, o, g) for _ in range(3, 6)]
print('solo pesos:', [round(p, 4) for p in solo_pesos])

import matplotlib.pyplot as plt
epocas = range(1, 7)
plt.plot(epocas, seguido, 'o-', label='seguido', linewidth=4, alpha=0.4)
plt.plot(epocas, reanudado, 'x--', label='reanudado con punto de control')
plt.plot(epocas, solo_pesos, 's:', label='reanudado solo con los pesos')
plt.axvline(3.5, color='gray', linestyle=':')
plt.xlabel('época')
plt.ylabel('pérdida media de entrenamiento')
plt.legend()
plt.show()
shutil.rmtree(carpeta)                             # borramos la carpeta temporal

# %% 9 · Los modos train y eval
fijar_semillas(3)
capa = nn.Dropout(p=0.5)                           # apaga cada valor con probabilidad 0.5
v = torch.ones(8)                                  # forma: (8,)
capa.train()
print('train, pasada 1:', capa(v).tolist())
print('train, pasada 2:', capa(v).tolist())
capa.eval()
print('eval,  pasada 1:', capa(v).tolist())
print('¿modo entrenamiento?', capa.training)

# %% 10 · Mezclar dispositivos o tipos de número
pesos_fantasma = nn.Linear(4, 2).to('meta')        # un dispositivo ficticio, sin datos
try:                                               # intenta ejecutar esto…
    pesos_fantasma(torch.ones(1, 4))               # la entrada está en la CPU
except RuntimeError as error:                      # …y si falla, guarda el error
    print('RuntimeError:', error)
red = nn.Linear(4, 2)                              # pesos float32
entrada = torch.from_numpy(np.ones((1, 4)))        # NumPy crea float64
try:
    red(entrada)
except RuntimeError as error:
    print('RuntimeError:', error)
print('arreglado:', red(entrada.float()).shape)

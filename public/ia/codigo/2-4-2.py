# Clase ia-2.4.2 · Modelos, datos y el bucle de entrenamiento

# %% 1 · Los dígitos, listos para PyTorch
import numpy as np
import torch
from torch import nn

datos = np.load('mnist.npz')
x_np = datos['x_entreno'].reshape(-1, 784).astype(np.float32) / 255   # forma: (20000, 784)
y_np = datos['y_entreno'].astype(np.int64)                            # forma: (20000,)
xp_np = datos['x_prueba'].reshape(-1, 784).astype(np.float32) / 255   # forma: (4000, 784)
yp_np = datos['y_prueba'].astype(np.int64)                            # forma: (4000,)

torch.manual_seed(0)
orden = torch.randperm(20000)                     # barajamos para separar validación
x_todo, y_todo = torch.from_numpy(x_np), torch.from_numpy(y_np)
x_val, y_val = x_todo[orden[:2000]], y_todo[orden[:2000]]          # forma: (2000, 784)
x_ent, y_ent = x_todo[orden[2000:]], y_todo[orden[2000:]]          # forma: (18000, 784)
x_pru, y_pru = torch.from_numpy(xp_np), torch.from_numpy(yp_np)    # forma: (4000, 784)
print('entrenamiento:', tuple(x_ent.shape), '· validación:', tuple(x_val.shape), '· prueba:', tuple(x_pru.shape))
print('tipos:', x_ent.dtype, y_ent.dtype, '· valores de x entre', x_ent.min().item(), 'y', x_ent.max().item())

# %% 2 · Un Dataset hecho a mano
from torch.utils.data import Dataset, TensorDataset

class Digitos(Dataset):
    def __init__(self, x, y):
        self.x, self.y = x, y                     # guardamos los tensores
    def __len__(self):
        return len(self.y)                        # cuántos ejemplos hay
    def __getitem__(self, i):
        return self.x[i], self.y[i]               # el ejemplo número i: (imagen, etiqueta)

propio = Digitos(x_ent, y_ent)
imagen, etiqueta = propio[0]
print(len(propio), tuple(imagen.shape), etiqueta.item())
ya_hecho = TensorDataset(x_ent, y_ent)            # lo mismo, sin escribir la clase
imagen2, etiqueta2 = ya_hecho[0]
print(len(ya_hecho), tuple(imagen2.shape), etiqueta2.item(), torch.equal(imagen, imagen2))

# %% 3 · El DataLoader sirve lotes
from torch.utils.data import DataLoader

g = torch.Generator().manual_seed(1)              # azar propio para barajar, con semilla
cargador = DataLoader(ya_hecho, batch_size=64, shuffle=True, generator=g)
cargador_val = DataLoader(TensorDataset(x_val, y_val), batch_size=500)
print('lotes por época:', len(cargador), '· de validación:', len(cargador_val))
xb, yb = next(iter(cargador))                     # el primer lote
print('primer lote:', tuple(xb.shape), tuple(yb.shape))
print('etiquetas del primer lote:', yb[:12].tolist())
tamanos = [len(yb) for xb, yb in cargador]
print('tamaño del último lote:', tamanos[-1], '· ejemplos servidos:', sum(tamanos))

# %% 4 · La red como nn.Module
class Red(nn.Module):
    def __init__(self):
        super().__init__()                        # prepara la maquinaria de nn.Module
        self.oculta = nn.Linear(784, 128)         # pesos (128, 784) y sesgos (128,)
        self.salida = nn.Linear(128, 10)          # pesos (10, 128) y sesgos (10,)
    def forward(self, x):                         # x: forma (lote, 784)
        h = torch.relu(self.oculta(x))            # forma: (lote, 128)
        return self.salida(h)                     # logits, forma: (lote, 10)

torch.manual_seed(2)
modelo = Red()
print(modelo)
for nombre, p in modelo.named_parameters():
    print(f'{nombre:15s} {tuple(p.shape)}')
print('parámetros en total:', sum(p.numel() for p in modelo.parameters()))
print('salida para el primer lote:', tuple(modelo(xb).shape))

# %% 5 · Un paso de entrenamiento, línea a línea
perdida_fn = nn.CrossEntropyLoss()                # softmax + entropía cruzada, en una pieza
optimizador = torch.optim.SGD(modelo.parameters(), lr=0.1)
for paso in range(3):                             # tres pasos con el mismo lote, para ver el efecto
    optimizador.zero_grad()                       # 1. borrar los gradientes viejos
    logits = modelo(xb)                           # 2. propagación hacia delante
    perdida = perdida_fn(logits, yb)              # 3. comparar con las etiquetas
    perdida.backward()                            # 4. retropropagación: rellena .grad
    optimizador.step()                            # 5. mover cada peso cuesta abajo
    print(f'paso {paso + 1}: pérdida del lote = {perdida.item():.4f}')

# %% 6 · La plantilla: entrenar una época y evaluar
def entrenar_una_epoca(modelo, cargador, perdida_fn, optimizador):
    modelo.train()                                # modo entrenamiento
    total, n = 0.0, 0
    for xb, yb in cargador:                       # un lote cada vez
        optimizador.zero_grad()
        perdida = perdida_fn(modelo(xb), yb)
        perdida.backward()
        optimizador.step()
        total += perdida.item() * len(yb)         # sumamos la pérdida de cada ejemplo
        n += len(yb)
    return total / n                              # pérdida media de la época

def evaluar(modelo, cargador, perdida_fn):
    modelo.eval()                                 # modo evaluación
    total, aciertos, n = 0.0, 0, 0
    with torch.no_grad():                         # aquí no se aprende: sin grafo
        for xb, yb in cargador:
            logits = modelo(xb)
            total += perdida_fn(logits, yb).item() * len(yb)
            aciertos += (logits.argmax(dim=1) == yb).sum().item()
            n += len(yb)
    return total / n, aciertos / n                # pérdida media y acierto

print('antes de entrenar, en validación: pérdida %.3f, acierto %.3f' % evaluar(Red(), cargador_val, perdida_fn))

# %% 7 · El bucle completo
torch.manual_seed(2)
modelo = Red()
optimizador = torch.optim.SGD(modelo.parameters(), lr=0.1)
g.manual_seed(1)                                  # el mismo orden de lotes en cada ejecución
historia = []
for epoca in range(1, 11):
    p_ent = entrenar_una_epoca(modelo, cargador, perdida_fn, optimizador)
    p_val, a_val = evaluar(modelo, cargador_val, perdida_fn)
    historia.append((p_ent, p_val, a_val))
    print(f'época {epoca:2d} · pérdida entreno {p_ent:.3f} · pérdida val {p_val:.3f} · acierto val {a_val:.3f}')

# %% 8 · Las curvas de aprendizaje
import matplotlib.pyplot as plt

epocas = range(1, 11)
plt.plot(epocas, [h[0] for h in historia], 'o-', label='entrenamiento')
plt.plot(epocas, [h[1] for h in historia], 's-', label='validación')
plt.xlabel('época')
plt.ylabel('pérdida (entropía cruzada)')
plt.legend()
plt.title('Red 784-128-10 en PyTorch')
plt.show()

# %% 9 · El examen final y la red de NumPy como referencia
cargador_pru = DataLoader(TensorDataset(x_pru, y_pru), batch_size=500)
_, a_torch = evaluar(modelo, cargador_pru, perdida_fn)

def red_numpy(X, Y, epocas=10, tasa=0.1, lote=64):     # la red de ia-2.2.4, resumida
    rng = np.random.default_rng(0)
    W1 = rng.normal(0, np.sqrt(2 / 784), (784, 128)); b1 = np.zeros(128)
    W2 = rng.normal(0, np.sqrt(2 / 128), (128, 10)); b2 = np.zeros(10)
    for _ in range(epocas):
        orden = rng.permutation(len(X))
        for i in range(0, len(X), lote):
            x, y = X[orden[i:i + lote]], Y[orden[i:i + lote]]
            z1 = x @ W1 + b1; h = np.maximum(z1, 0); z2 = h @ W2 + b2
            p = np.exp(z2 - z2.max(axis=1, keepdims=True)); p /= p.sum(axis=1, keepdims=True)
            p[np.arange(len(y)), y] -= 1; d2 = p / len(y)          # gradiente de softmax + entropía
            dh = d2 @ W2.T; dh[z1 <= 0] = 0                        # hacia atrás por la ReLU
            W2 -= tasa * h.T @ d2; b2 -= tasa * d2.sum(axis=0)
            W1 -= tasa * x.T @ dh; b1 -= tasa * dh.sum(axis=0)
    return W1, b1, W2, b2

W1, b1, W2, b2 = red_numpy(x_ent.numpy(), y_ent.numpy())
pred = (np.maximum(xp_np @ W1 + b1, 0) @ W2 + b2).argmax(axis=1)
print(f'acierto en prueba · PyTorch: {a_torch:.3f} · NumPy: {(pred == yp_np).mean():.3f}')

# %% 10 · El mismo punto de partida
rng = np.random.default_rng(0)                    # los mismos pesos iniciales que red_numpy
W1_ini = rng.normal(0, np.sqrt(2 / 784), (784, 128))
W2_ini = rng.normal(0, np.sqrt(2 / 128), (128, 10))
gemela = Red()
with torch.no_grad():                             # copiar pesos no es aprender
    gemela.oculta.weight.copy_(torch.from_numpy(W1_ini.T))   # nn.Linear guarda (salidas, entradas)
    gemela.salida.weight.copy_(torch.from_numpy(W2_ini.T))
    gemela.oculta.bias.zero_()
    gemela.salida.bias.zero_()
optimizador = torch.optim.SGD(gemela.parameters(), lr=0.1)
for epoca in range(10):
    entrenar_una_epoca(gemela, cargador, perdida_fn, optimizador)
_, a_gemela = evaluar(gemela, cargador_pru, perdida_fn)
print(f'acierto en prueba · PyTorch con los pesos iniciales de NumPy: {a_gemela:.3f}')

# %% 11 · Dos errores típicos
imagenes = torch.from_numpy(datos['x_prueba'][:8].astype(np.float32) / 255)  # forma: (8, 28, 28)
try:                                              # intenta ejecutar esto…
    modelo(imagenes)                              # imágenes sin aplanar
except RuntimeError as error:                     # …y si falla, guarda el error
    print('RuntimeError:', error)
try:
    perdida_fn(modelo(xb), yb.float())            # etiquetas como números reales
except RuntimeError as error:
    print('RuntimeError:', error)

# Clase ia-6.2.2 · Modelos de lenguaje recurrentes

# %% 1 · El Quijote, letra a letra
import numpy as np

texto = open('quijote.txt', encoding='utf-8').read()
inicio = texto.find('En un lugar de la Mancha')         # saltamos los preliminares
fragmento = texto[inicio:inicio + 200_000]               # lo que cabe en el tiempo de la clase
validacion = texto[inicio + 200_000:inicio + 220_000]    # los 20 000 caracteres siguientes
simbolos = sorted(set(texto))                            # todos los caracteres de la obra
indice = {c: i for i, c in enumerate(simbolos)}
V = len(simbolos)
print('caracteres de la obra:', len(texto), '· fragmento:', len(fragmento), '· validación:', len(validacion))
print('vocabulario:', V, 'símbolos')
print(fragmento[:150])

# %% 2 · Trozos de texto para entrenar
import torch
from torch import nn

datos = torch.tensor([indice[c] for c in fragmento])     # forma: (200000,)
datos_val = torch.tensor([indice[c] for c in validacion])
LARGO = 100                                              # caracteres por trozo

def trozos(serie, desplazamiento=0):
    n = (len(serie) - desplazamiento - 1) // LARGO
    bloque = serie[desplazamiento:desplazamiento + n * LARGO + 1]
    x = bloque[:-1].reshape(n, LARGO)                    # forma: (n, 100)
    y = bloque[1:].reshape(n, LARGO)                     # lo mismo, una letra más adelante
    return x, y

x, y = trozos(datos)
x_val, y_val = trozos(datos_val)
print('trozos de entrenamiento:', tuple(x.shape), '· de validación:', tuple(x_val.shape))
a_texto = lambda fila: ''.join(simbolos[i] for i in fila.tolist())
print('entrada :', repr(a_texto(x[0, :40])))
print('objetivo:', repr(a_texto(y[0, :40])))

# %% 3 · El modelo: embedding, LSTM y una capa de salida
class ModeloLSTM(nn.Module):
    def __init__(self, V, m=32, h=192):
        super().__init__()
        self.emb = nn.Embedding(V, m)
        self.lstm = nn.LSTM(m, h, batch_first=True)
        self.salida = nn.Linear(h, V)
    def forward(self, x, estado=None):                   # x: forma (lote, pasos)
        z, estado = self.lstm(self.emb(x), estado)       # z: forma (lote, pasos, h)
        return self.salida(z), estado                    # logits: forma (lote, pasos, V)

torch.manual_seed(0)
modelo = ModeloLSTM(V)
logits, (h, c) = modelo(x[:8])
print('logits:', tuple(logits.shape), '· estado h:', tuple(h.shape), '· celda c:', tuple(c.shape))
perdida = nn.functional.cross_entropy(logits.transpose(1, 2), y[:8])
print(f'pérdida inicial {perdida.item():.4f} · ln(V) = {np.log(V):.4f}')
for nombre, p in modelo.lstm.named_parameters():
    print(f'{nombre:12s} {tuple(p.shape)}')
print('parámetros:', sum(p.numel() for p in modelo.parameters()))

# %% 4 · Generar con temperatura
def generar(modelo, comienzo, n=250, temperatura=1.0, semilla=0):
    g = torch.Generator().manual_seed(semilla)
    with torch.no_grad():
        logits, estado = modelo(torch.tensor([[indice[c] for c in comienzo]]))
        salida = comienzo
        for _ in range(n):
            p = torch.softmax(logits[0, -1] / temperatura, dim=0)   # la temperatura divide los logits
            i = torch.multinomial(p, 1, generator=g).item()
            salida += simbolos[i]
            logits, estado = modelo(torch.tensor([[i]]), estado)    # un paso, con el estado de antes
    return salida

print(generar(modelo, 'En un lugar de la Mancha', n=120))

# %% 5 · Una pasada por el fragmento
historia, muestras = [], {}
opt = torch.optim.Adam(modelo.parameters(), lr=0.004)
g_lotes = torch.Generator().manual_seed(1)

def una_pasada():
    modelo.train()
    desp = torch.randint(0, LARGO, (1,), generator=g_lotes).item()   # cortes distintos en cada pasada
    xs, ys = trozos(datos, desp)
    orden = torch.randperm(len(xs), generator=g_lotes)
    total = 0.0
    for i in range(0, len(xs), 64):
        lote = orden[i:i + 64]
        logits, _ = modelo(xs[lote])                     # cada trozo empieza con el estado a cero
        perdida = nn.functional.cross_entropy(logits.transpose(1, 2), ys[lote])
        opt.zero_grad()
        perdida.backward()
        nn.utils.clip_grad_norm_(modelo.parameters(), 1.0)
        opt.step()
        total += perdida.item() * len(lote)
    modelo.eval()
    with torch.no_grad():
        p_val = nn.functional.cross_entropy(modelo(x_val)[0].transpose(1, 2), y_val).item()
    historia.append((total / len(xs), p_val))

def entrenar_hasta(pasadas):
    while len(historia) < pasadas:
        una_pasada()
        k = len(historia)
        if k % 10 == 0 or k in (1, 5):
            print(f'pasada {k:2d} · pérdida entreno {historia[-1][0]:.3f} · validación {historia[-1][1]:.3f}')
    muestras[pasadas] = generar(modelo, 'En un lugar de la Mancha', semilla=3)
    print(muestras[pasadas])

entrenar_hasta(1)

# %% 6 · Diez pasadas
entrenar_hasta(10)

# %% 7 · Cincuenta pasadas
entrenar_hasta(50)

# %% 8 · Qué ha aprendido: curvas y palabras de verdad
import re
import matplotlib.pyplot as plt

palabras_obra = set(re.findall(r'[a-záéíóúüñ]+', texto.lower()))
def reales(muestra, saltar=24):
    p = re.findall(r'[a-záéíóúüñ]+', muestra[saltar:].lower())   # sin el comienzo que dimos
    return sum(w in palabras_obra for w in p), len(p)
for k in (1, 10, 50):
    r, t = reales(muestras[k])
    print(f'tras {k:2d} pasadas: {r} de {t} palabras existen en el Quijote ({r / t:.0%})')
pasadas = range(1, len(historia) + 1)
plt.figure(figsize=(7, 3.5))
plt.plot(pasadas, [h[0] for h in historia], label='entrenamiento')
plt.plot(pasadas, [h[1] for h in historia], label='validación')
plt.xlabel('pasada')
plt.ylabel('entropía cruzada (nats)')
plt.legend()
plt.show()

# %% 9 · Tres temperaturas
for T in (0.2, 0.8, 1.5):
    print(f'--- temperatura {T}')
    muestra = generar(modelo, 'Dijo don Quijote', n=200, temperatura=T, semilla=5)
    r, t = reales(muestra, saltar=16)
    print(muestra)
    print(f'({r} de {t} palabras existen en el Quijote)')

# %% 10 · Por qué cuesta paralelizar [variable]
import time
for pasos in (250, 500, 1000):
    en_fila = torch.randn(1, pasos, 32)                  # un texto de «pasos» letras
    sueltas = torch.randn(pasos, 1, 32)                  # «pasos» textos de una letra
    with torch.no_grad():
        t0 = time.perf_counter()
        modelo.lstm(en_fila)                             # cada paso espera al anterior
        t1 = time.perf_counter()
        modelo.lstm(sueltas)                             # todos a la vez, en un solo paso
        t2 = time.perf_counter()
    print(f'{pasos:4d} letras · en fila {1000 * (t1 - t0):6.2f} ms · a la vez {1000 * (t2 - t1):5.2f} ms')

# %% 11 · Un error frecuente: arrastrar el estado sin cortarlo
estado = None
try:
    for i in range(2):
        logits, estado = modelo(x[i:i + 1], estado)      # el estado viene del trozo anterior...
        perdida = nn.functional.cross_entropy(logits.transpose(1, 2), y[i:i + 1])
        perdida.backward()                               # ...y su grafo ya se liberó
except RuntimeError as error:
    print('RuntimeError:', str(error).split('.')[0])
estado = None
for i in range(2):
    logits, estado = modelo(x[i:i + 1], estado)
    estado = tuple(s.detach() for s in estado)           # cortar: el gradiente no viaja más atrás
    nn.functional.cross_entropy(logits.transpose(1, 2), y[i:i + 1]).backward()
print('con detach() funciona')

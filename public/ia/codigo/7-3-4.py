# Clase ia-7.3.4 · Fronteras: hacia dónde va el campo
# Lectura guiada de «Attention Is All You Need» (Vaswani y otros, 2017, arXiv:1706.03762):
# cada ecuación y cada tabla del artículo, localizada en código propio compacto y comprobada
# contra las piezas de PyTorch. No se entrena nada ni se descarga nada.

# %% 1 · Ecuación 1: la atención de producto escalar escalada
import math
import numpy as np
import torch
import torch.nn as nn
import torch.nn.functional as F

torch.manual_seed(0)
torch.set_num_threads(4)

def atencion(Q, K, V, mascara=None):
    """Attention(Q, K, V) = softmax(Q K^T / sqrt(d_k)) V   (sección 3.2.1)"""
    d_k = Q.shape[-1]
    puntos = Q @ K.transpose(-2, -1) / math.sqrt(d_k)
    if mascara is not None:
        puntos = puntos.masked_fill(~mascara, float('-inf'))
    return puntos.softmax(dim=-1) @ V

Q, K, V = torch.randn(2, 5, 64), torch.randn(2, 5, 64), torch.randn(2, 5, 64)   # (lote, n, d_k)
nuestra = atencion(Q, K, V)
de_pytorch = F.scaled_dot_product_attention(Q, K, V)
print('forma:', tuple(nuestra.shape))
print('igual que F.scaled_dot_product_attention:', torch.allclose(nuestra, de_pytorch, atol=1e-5))

# %% 2 · Por qué se divide entre la raíz de d_k (nota al pie 4)
for d_k in [4, 64, 512]:
    q, k = torch.randn(1000, d_k), torch.randn(8, d_k)   # 1000 consultas, 8 claves
    puntos = q @ k.T                                     # forma: (1000, 8)
    sin = puntos.softmax(1).max(1).values.mean()         # peso medio de la clave ganadora
    con = (puntos / math.sqrt(d_k)).softmax(1).max(1).values.mean()
    print(f'd_k={d_k:3d}  varianza de q·k = {puntos.var():6.1f}   '
          f'peso de la ganadora sin escalar = {sin:.3f}   escalando = {con:.3f}')

# %% 3 · Ecuación de la atención multicabeza (sección 3.2.2)
d_modelo, h = 512, 8
d_k = d_modelo // h
mha = nn.MultiheadAttention(d_modelo, h)
print('d_k = d_v =', d_k)
print('parámetros de nn.MultiheadAttention(512, 8):', sum(p.numel() for p in mha.parameters()))
print('W^Q, W^K, W^V (8 cabezas de 512x64) + W^O (512x512):', 3 * h * d_modelo * d_k + h * d_k * d_modelo)

# %% 4 · La máscara del decodificador (sección 3.2.3)
mascara = torch.tril(torch.ones(4, 4, dtype=torch.bool))
print(mascara.int())
print(nn.Transformer.generate_square_subsequent_mask(4))
x = torch.randn(1, 4, 64)
print('con máscara, igual que is_causal=True:',
      torch.allclose(atencion(x, x, x, mascara), F.scaled_dot_product_attention(x, x, x, is_causal=True), atol=1e-5))

# %% 5 · Ecuación 2: la red de avance por posición (sección 3.3)
d_ff = 2048
W1, b1 = torch.randn(d_modelo, d_ff) * 0.02, torch.zeros(d_ff)
W2, b2 = torch.randn(d_ff, d_modelo) * 0.02, torch.zeros(d_modelo)
x = torch.randn(3, 10, d_modelo)
ffn = torch.clamp(x @ W1 + b1, min=0) @ W2 + b2          # max(0, x W1 + b1) W2 + b2
capa1, capa2 = nn.Linear(d_modelo, d_ff), nn.Linear(d_ff, d_modelo)
with torch.no_grad():
    capa1.weight.copy_(W1.T); capa1.bias.copy_(b1); capa2.weight.copy_(W2.T); capa2.bias.copy_(b2)
print('igual que Linear -> ReLU -> Linear:', torch.allclose(ffn, capa2(F.relu(capa1(x))), atol=1e-5))
print('parámetros de la FFN:', d_modelo * d_ff + d_ff + d_ff * d_modelo + d_modelo)

# %% 6 · Embeddings compartidos y multiplicados por la raíz de d_modelo (sección 3.4)
vocab = 37000
emb = nn.Embedding(vocab, d_modelo)
salida = nn.Linear(d_modelo, vocab, bias=False)
salida.weight = emb.weight                                # la misma matriz en la entrada y en la salida
print('¿la misma matriz?', salida.weight.data_ptr() == emb.weight.data_ptr())
print('parámetros ahorrados al compartirla:', vocab * d_modelo)
print('factor sqrt(d_modelo):', round(math.sqrt(d_modelo), 3))

# %% 7 · La codificación posicional (sección 3.5)
import matplotlib.pyplot as plt

def codificacion_posicional(n, d):
    pos = torch.arange(n).unsqueeze(1).float()
    i2 = torch.arange(0, d, 2).float()                    # 2i = 0, 2, 4, ...
    angulo = pos / 10000 ** (i2 / d)
    PE = torch.zeros(n, d)
    PE[:, 0::2], PE[:, 1::2] = torch.sin(angulo), torch.cos(angulo)
    return PE

PE = codificacion_posicional(100, d_modelo)
print('forma:', tuple(PE.shape))
print('posición 1, dimensiones 0 a 3:', PE[1, :4].numpy().round(4))
print('periodo de la dimensión 0:', round(2 * math.pi, 2), ' de la última pareja:', round(2 * math.pi * 10000 ** (510 / 512)))
cerca = [round(float(PE[p] @ PE[p + 5]), 2) for p in [0, 30, 60]]
print('producto PE(p)·PE(p+5) para p = 0, 30, 60:', cerca)
plt.figure(figsize=(9, 3))
plt.imshow(PE[:, :128].T, aspect='auto', cmap='RdBu', origin='lower')
plt.xlabel('posición'); plt.ylabel('dimensión'); plt.colorbar()
plt.title('Codificación posicional (primeras 128 de 512 dimensiones)')
plt.show()

# %% 8 · Tabla 1: coste por capa de cada tipo de capa
d = 512
print(' n      atención n²·d     recurrente n·d²   convolución k·n·d² (k=3)')
for n in [50, 512, 4096]:
    print(f'{n:5d}  {n * n * d:16,d}  {n * d * d:16,d}  {3 * n * d * d:16,d}')

# %% 9 · Ecuación 3: el ritmo de aprendizaje con calentamiento (sección 5.3)
def lrate(paso, d_modelo=512, calentamiento=4000):
    paso = max(paso, 1)
    return d_modelo ** -0.5 * min(paso ** -0.5, paso * calentamiento ** -1.5)

pasos = np.arange(1, 100001)
curva = np.array([lrate(p) for p in pasos])
print('máximo en el paso', pasos[curva.argmax()], ' valor', round(curva.max(), 6))
print('paso 100 000 (fin del modelo base):', round(lrate(100000), 6))
red = nn.Linear(2, 2)
opt = torch.optim.Adam(red.parameters(), lr=1.0, betas=(0.9, 0.98), eps=1e-9)
plan = torch.optim.lr_scheduler.LambdaLR(opt, lambda paso: lrate(paso + 1))
for _ in range(3999):
    opt.step(); plan.step()
print('LambdaLR en el paso 4000:', round(plan.get_last_lr()[0], 6))
plt.figure(figsize=(7, 2.8))
plt.plot(pasos, curva)
plt.axvline(4000, ls=':', color='gray')
plt.xlabel('paso de entrenamiento'); plt.ylabel('lrate'); plt.title('Ecuación 3 con d_modelo = 512 y 4000 pasos de calentamiento')
plt.show()

# %% 10 · Regularización: suavizado de etiquetas (sección 5.4)
logits = torch.tensor([[2.0, 0.5, -1.0, 0.0]])
correcta = torch.tensor([0])
eps, C = 0.1, 4
objetivo = torch.full((1, C), eps / C)
objetivo[0, 0] += 1 - eps                                 # 0.925 a la correcta, 0.025 a cada otra
a_mano = -(objetivo * logits.log_softmax(1)).sum()
print('objetivo suavizado:', objetivo.numpy().round(3))
print('a mano:', round(a_mano.item(), 4), '  F.cross_entropy(label_smoothing=0.1):',
      round(F.cross_entropy(logits, correcta, label_smoothing=0.1).item(), 4))
print('sin suavizar:', round(F.cross_entropy(logits, correcta).item(), 4))

# %% 11 · Tabla 3: contar los parámetros del modelo base y del grande
def contar(d, h, d_ff, N=6, vocab=37000):
    t = nn.Transformer(d_model=d, nhead=h, num_encoder_layers=N, num_decoder_layers=N,
                       dim_feedforward=d_ff, batch_first=True)
    cuerpo = sum(p.numel() for p in t.parameters())
    return cuerpo, cuerpo + vocab * d                        # + una sola matriz de embeddings compartida

for nombre, d, h, d_ff in [('base', 512, 8, 2048), ('grande', 1024, 16, 4096)]:
    cuerpo, total = contar(d, h, d_ff)
    print(f'{nombre:7s} capas: {cuerpo:11,d}   con embeddings: {total:11,d}  (~{total / 1e6:.0f} M)')

# %% 12 · Un número de cabezas que no divide a d_modelo [error]
nn.MultiheadAttention(512, 7)

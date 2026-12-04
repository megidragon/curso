# Clase ia-7.1.1 · Datos, parámetros y cómputo
# Copia, compacto, el GPT de ia-6.3.5 (atención de ia-6.3.1, bloque de ia-6.3.3) para contarlo,
# medir su memoria y entrenarlo en tres tamaños. La configuración de Qwen2.5-0.5B está copiada de
# su config.json en huggingface.co (no se descarga ningún modelo).

# %% 1 · Contar los parámetros del GPT propio a mano
def parametros_gpt(V, T, d, L):
    tablas = V * d + T * d                  # embeddings de tokens y de posiciones
    bloques = L * (12 * d**2 + 13 * d)      # ficha «Parámetros de un bloque Transformer» (ia-6.3.3)
    final = 2 * d + d * V + V               # LayerNorm final y cabeza lineal con sesgo
    return tablas + bloques + final

for nombre, (d, L) in {'pequeño': (32, 2), 'mediano': (64, 3), 'grande (ia-6.3.5)': (128, 4)}.items():
    print(f'{nombre:18s} d = {d:3d}, L = {L}: {parametros_gpt(92, 64, d, L):>9,d} parámetros')

# %% 2 · El GPT de ia-6.3.5 y la cuenta de PyTorch
import math
import torch
import torch.nn as nn
import torch.nn.functional as F

class Bloque(nn.Module):
    def __init__(self, d, h):
        super().__init__()
        self.h = h
        self.ln1, self.ln2 = nn.LayerNorm(d), nn.LayerNorm(d)
        self.qkv, self.proy = nn.Linear(d, 3 * d), nn.Linear(d, d)
        self.mlp = nn.Sequential(nn.Linear(d, 4 * d), nn.GELU(), nn.Linear(4 * d, d))

    def forward(self, x):                                   # x: (B, T, d)
        B, T, d = x.shape
        q, k, v = (t.view(B, T, self.h, d // self.h).transpose(1, 2) for t in self.qkv(self.ln1(x)).split(d, dim=2))
        y = F.scaled_dot_product_attention(q, k, v, is_causal=True)
        x = x + self.proy(y.transpose(1, 2).reshape(B, T, d))
        return x + self.mlp(self.ln2(x))

class GPT(nn.Module):
    def __init__(self, V, T, d, h, L):
        super().__init__()
        self.T = T
        self.tok, self.pos = nn.Embedding(V, d), nn.Embedding(T, d)
        self.bloques = nn.Sequential(*[Bloque(d, h) for _ in range(L)])
        self.ln_f, self.cabeza = nn.LayerNorm(d), nn.Linear(d, V)
        for m in self.modules():
            if isinstance(m, (nn.Linear, nn.Embedding)):
                nn.init.normal_(m.weight, std=0.02)
            if isinstance(m, nn.Linear):
                nn.init.zeros_(m.bias)

    def forward(self, ids, objetivos=None):                 # ids: (B, T)
        B, T = ids.shape
        x = self.bloques(self.tok(ids) + self.pos(torch.arange(T)))
        logits = self.cabeza(self.ln_f(x))                  # (B, T, V)
        if objetivos is None:
            return logits, None
        return logits, F.cross_entropy(logits.view(B * T, -1), objetivos.view(B * T))

modelo = GPT(V=92, T=64, d=128, h=4, L=4)
contar = lambda m: sum(p.numel() for p in m.parameters())
print(f'PyTorch cuenta {contar(modelo):,d}; la fórmula daba {parametros_gpt(92, 64, 128, 4):,d}')
print(f'sin las tablas de embeddings: {contar(modelo) - 92 * 128 - 64 * 128:,d}')

# %% 3 · Un modelo real sin descargarlo: Qwen2.5-0.5B
from transformers import Qwen2Config, Qwen2ForCausalLM

# Copiado de https://huggingface.co/Qwen/Qwen2.5-0.5B/blob/main/config.json (solo los campos que cuentan)
config_json = {'hidden_size': 896, 'intermediate_size': 4864, 'num_hidden_layers': 24,
               'num_attention_heads': 14, 'num_key_value_heads': 2, 'vocab_size': 151936,
               'max_position_embeddings': 32768, 'tie_word_embeddings': True}

def parametros_qwen2(c):
    d, ff, L, V = c['hidden_size'], c['intermediate_size'], c['num_hidden_layers'], c['vocab_size']
    d_kv = c['num_key_value_heads'] * (d // c['num_attention_heads'])   # claves y valores compartidos (GQA)
    atencion = (d * d + d) + 2 * (d * d_kv + d_kv) + d * d              # Q, K y V con sesgo; salida sin sesgo
    mlp = 3 * d * ff                                                    # tres matrices, sin sesgos
    capa = atencion + mlp + 2 * d                                       # dos RMSNorm de d pesos
    return V * d, L * capa + d                                          # (embeddings, resto)

emb, resto = parametros_qwen2(config_json)
print(f'a mano: embeddings {emb:,d} + resto {resto:,d} = {emb + resto:,d}')

with torch.device('meta'):                                  # 'meta': formas sin memoria ni pesos
    esqueleto = Qwen2ForCausalLM(Qwen2Config(**config_json))
print(f'transformers (sin pesos): {contar(esqueleto):,d}')
print('la ficha del modelo dice: 0.49B en total y 0.36B sin embeddings')

# %% 4 · La calculadora de memoria
BYTES = {'float32': 4, 'bfloat16': 2, 'int8': 1, 'int4': 0.5}

def memoria_gb(n_parametros, formato):
    return n_parametros * BYTES[formato] / 1e9          # 1 GB = 10^9 bytes

for nombre, n in [('GPT propio', 825_180), ('Qwen2.5-0.5B', 494_032_768), ('7 mil millones', 7e9)]:
    fila = '  '.join(f'{f} {memoria_gb(n, f):9.3f}' for f in BYTES)
    print(f'{nombre:15s} {fila}')
print(f'entrenar 7 mil millones con Adam en precisión mixta (16 bytes por parámetro): {7e9 * 16 / 1e9:.0f} GB')

# %% 5 · Cuánto cuesta una ventana de contexto larga
def flops_por_token(N, L, n_ctx, d):
    return 2 * N + 2 * L * n_ctx * d                     # ecuación 2.2 de Kaplan y otros (2020)

N_qwen = resto - 896                                      # sin embeddings ni la normalización final
for n_ctx in [64, 2048, 32768]:
    total = flops_por_token(N_qwen, 24, n_ctx, 896)
    print(f'contexto {n_ctx:6d}: {total:.3e} operaciones por token; la atención al contexto es el {100 * (total - 2 * N_qwen) / total:4.1f} %')

# %% 6 · El cómputo de un entrenamiento: C ≈ 6·N·D
def computo(N, D):
    return 6 * N * D

nuestro = computo(825_180, 1500 * 32 * 64)               # ia-6.3.5: 1500 pasos de 32 × 64 caracteres
gpt3 = computo(174_600e6, 300e9)                          # tabla D.1 del artículo de GPT-3
chinchilla = computo(70e9, 1.4e12)
print(f'GPT propio : {nuestro:.2e} operaciones')
print(f'GPT-3      : {gpt3:.2e} operaciones (el artículo da 3.14e+23)')
print(f'Chinchilla : {chinchilla:.2e} operaciones')
print(f'GPT-3 / GPT propio = {gpt3 / nuestro:.1e}')

# %% 7 · Tres tamaños del GPT propio entrenados igual
with open('quijote.txt', encoding='utf-8') as f:
    texto = f.read()
caracteres = sorted(set(texto))
a_id = {c: i for i, c in enumerate(caracteres)}
datos = torch.tensor([a_id[c] for c in texto])            # forma: (2110705,)
corte = int(0.9 * len(datos))
entreno, valida = datos[:corte], datos[corte:]
T, B, PASOS = 64, 32, 400

def obtener_lote(parte, g):
    inicio = torch.randint(len(parte) - T - 1, (B,), generator=g)
    return torch.stack([parte[i:i + T] for i in inicio]), torch.stack([parte[i + 1:i + T + 1] for i in inicio])

@torch.no_grad()
def perdida_validacion(m, n_lotes=20):
    m.eval()
    g = torch.Generator().manual_seed(123)
    media = sum(m(*obtener_lote(valida, g))[1].item() for _ in range(n_lotes)) / n_lotes
    m.train()
    return media

resultados = []
for d, L in [(32, 2), (64, 3), (128, 4)]:
    torch.manual_seed(0)
    m = GPT(V=len(caracteres), T=T, d=d, h=4, L=L)
    opt = torch.optim.AdamW(m.parameters(), lr=3e-3, weight_decay=0.01)
    calendario = torch.optim.lr_scheduler.LambdaLR(      # calentamiento de 60 pasos y coseno (ia-6.3.5)
        opt, lambda p: (p + 1) / 60 if p < 60 else 0.1 + 0.45 * (1 + math.cos(math.pi * (p - 60) / (PASOS - 60))))
    g = torch.Generator().manual_seed(1)                  # los mismos lotes para los tres
    for paso in range(PASOS):
        _, perdida = m(*obtener_lote(entreno, g))
        opt.zero_grad()
        perdida.backward()
        torch.nn.utils.clip_grad_norm_(m.parameters(), 1.0)
        opt.step()
        calendario.step()
    resultados.append((contar(m), perdida_validacion(m)))
    print(f'd = {d:3d}, L = {L}: {contar(m):>7,d} parámetros, pérdida de validación {resultados[-1][1]:.3f}')

# %% 8 · Nuestra pequeña ley de escala
import numpy as np
import matplotlib.pyplot as plt

N = np.array([r[0] for r in resultados], dtype=float)      # forma: (3,)
Lv = np.array([r[1] for r in resultados])                  # forma: (3,)
pendiente, ordenada = np.polyfit(np.log(N), np.log(Lv), 1) # recta en escala log-log
print(f'L(N) ≈ {math.exp(ordenada):.2f} · N^({pendiente:.4f})  →  exponente α = {-pendiente:.4f}')
print(f'predicción para 8 millones de parámetros: {math.exp(ordenada) * 8e6 ** pendiente:.3f}')

plt.figure(figsize=(6.5, 3.6))
plt.loglog(N, Lv, 'o', label='medido (400 pasos)')
xs = np.logspace(4, 7, 50)
plt.loglog(xs, math.exp(ordenada) * xs ** pendiente, '--', label='recta ajustada')
plt.xlabel('parámetros N')
plt.ylabel('pérdida de validación')
plt.legend()
plt.show()

# %% 9 · La fórmula de Chinchilla
E, A, B_, alfa, beta = 1.69, 406.4, 410.7, 0.34, 0.28     # ecuación (10) de Hoffmann y otros (2022)

def perdida_chinchilla(N, D):
    return E + A / N**alfa + B_ / D**beta

print(f'Chinchilla (70e9, 1.4e12): {perdida_chinchilla(70e9, 1.4e12):.3f}')
print(f'GPT-3 (175e9, 300e9):      {perdida_chinchilla(175e9, 300e9):.3f}')
C = 5.76e23                                               # el cómputo de Gopher
candidatos = np.logspace(9, 12, 3001)                     # de mil millones a un billón de parámetros
perdidas = perdida_chinchilla(candidatos, C / (6 * candidatos))
mejor = candidatos[perdidas.argmin()]
print(f'con C = {C:.2e}: mejor N = {mejor:.3g}, D = {C / (6 * mejor):.3g}, D/N = {C / (6 * mejor) / mejor:.1f}')

# %% 10 · Un error frecuente: nombres de campos de otra familia [error]
print(config_json['n_layer'])                             # así se llama en GPT-2, no en Qwen2

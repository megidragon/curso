# Clase ia-6.3.5 · Entrenar tu modelo de lenguaje y generar texto
# Quinto y último archivo del módulo ia-6.3. Copia, compacto, el GPT de ia-6.3.4 (con la atención
# de ia-6.3.1, las posiciones aprendidas de ia-6.3.2 y el bloque de ia-6.3.3) y lo entrena con el Quijote.

# %% 1 · Los datos: texto, tokens y dos partes
import math
import torch
import torch.nn as nn
import torch.nn.functional as F

with open('quijote.txt', encoding='utf-8') as f:
    texto = f.read()
caracteres = sorted(set(texto))
V = len(caracteres)
a_id = {c: i for i, c in enumerate(caracteres)}
a_car = {i: c for i, c in enumerate(caracteres)}
codificar = lambda s: [a_id[c] for c in s]
decodificar = lambda ids: ''.join(a_car[i] for i in ids)

datos = torch.tensor(codificar(texto))          # forma: (2110705,)
corte = int(0.9 * len(datos))
entreno, valida = datos[:corte], datos[corte:]  # el 90 % primero para entrenar, el 10 % final para validar
print('V =', V)
print('entrenamiento:', len(entreno), 'caracteres | validación:', len(valida))

# %% 2 · El GPT de ia-6.3.4, compacto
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
        y = F.scaled_dot_product_attention(q, k, v, is_causal=True)   # la atención con máscara de ia-6.3.1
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

torch.manual_seed(0)
modelo = GPT(V=V, T=64, d=128, h=4, L=4)
print(f'parámetros: {sum(p.numel() for p in modelo.parameters()):,d}')

# %% 3 · Lotes de fragmentos
T, B = 64, 32

def obtener_lote(parte, generador):
    inicio = torch.randint(len(parte) - T - 1, (B,), generator=generador)
    x = torch.stack([parte[i:i + T] for i in inicio])           # (B, T)
    y = torch.stack([parte[i + 1:i + T + 1] for i in inicio])   # (B, T): desplazado una posición
    return x, y

g_lotes = torch.Generator().manual_seed(1)
x, y = obtener_lote(entreno, g_lotes)
print('formas:', tuple(x.shape), tuple(y.shape))
print('entrada :', repr(decodificar(x[0, :30].tolist())))
print('objetivo:', repr(decodificar(y[0, :30].tolist())))

# %% 4 · Optimizador y calendario de la tasa
pasos, calentamiento, tasa_max = 1500, 100, 3e-3
optimizador = torch.optim.AdamW(modelo.parameters(), lr=tasa_max, weight_decay=0.01)

def factor(paso):                       # calentamiento lineal y después decaimiento en coseno hasta el 10 %
    if paso < calentamiento:
        return (paso + 1) / calentamiento
    avance = (paso - calentamiento) / (pasos - calentamiento)
    return 0.1 + 0.9 * 0.5 * (1 + math.cos(math.pi * avance))

calendario = torch.optim.lr_scheduler.LambdaLR(optimizador, factor)
for paso in [0, 50, 99, 100, 800, 1499]:
    print(f'paso {paso:4d}: tasa {tasa_max * factor(paso):.6f}')

# %% 5 · Medir la pérdida y generar
@torch.no_grad()
def estimar_perdida(modelo, parte, n_lotes=20):
    modelo.eval()
    g = torch.Generator().manual_seed(123)          # siempre los mismos lotes, para comparar
    media = sum(modelo(*obtener_lote(parte, g))[1].item() for _ in range(n_lotes)) / n_lotes
    modelo.train()
    return media

@torch.no_grad()
def generar(modelo, inicio, n, generador, temperatura=1.0, top_k=None, top_p=None):
    ids = torch.tensor([codificar(inicio)])
    for _ in range(n):
        logits = modelo(ids[:, -modelo.T:])[0][:, -1, :]            # (1, V): la última posición
        p = muestreo(logits, temperatura, top_k, top_p)
        ids = torch.cat([ids, torch.multinomial(p, 1, generator=generador)], dim=1)
    return decodificar(ids[0].tolist())

def muestreo(logits, temperatura=1.0, top_k=None, top_p=None):
    logits = logits / temperatura                                    # la temperatura
    if top_k is not None:                                            # top-k: solo los k mejores
        corte_k = torch.topk(logits, top_k).values[:, -1:]
        logits = logits.masked_fill(logits < corte_k, float('-inf'))
    p = torch.softmax(logits, dim=-1)
    if top_p is not None:                                            # top-p: el núcleo que suma p
        orden, idx = torch.sort(p, descending=True)
        fuera = orden.cumsum(dim=-1) - orden > top_p                 # ya se había llegado a top_p antes
        orden[fuera] = 0.0
        p = torch.zeros_like(p).scatter(-1, idx, orden)
        p = p / p.sum(dim=-1, keepdim=True)
    return p

print(f'pérdida de validación sin entrenar: {estimar_perdida(modelo, valida):.4f} | ln(V) = {math.log(V):.4f}')

# %% 6 · El bucle de entrenamiento
historia, muestras = [], {}
inicio_texto = 'En un lugar de la Mancha'
for paso in range(pasos + 1):
    if paso % 100 == 0:
        historia.append((paso, estimar_perdida(modelo, entreno), estimar_perdida(modelo, valida)))
        print(f'paso {paso:4d} | entrenamiento {historia[-1][1]:.3f} | validación {historia[-1][2]:.3f}')
    if paso in (0, pasos // 2, pasos):
        muestras[paso] = generar(modelo, inicio_texto, 120, torch.Generator().manual_seed(7), temperatura=0.8)
    if paso == pasos:
        break
    xb, yb = obtener_lote(entreno, g_lotes)
    _, perdida = modelo(xb, yb)
    optimizador.zero_grad()
    perdida.backward()
    torch.nn.utils.clip_grad_norm_(modelo.parameters(), 1.0)       # recorte del gradiente (ia-2.3.2)
    optimizador.step()
    calendario.step()

# %% 7 · La curva de pérdida
import matplotlib.pyplot as plt

h_pasos, h_ent, h_val = zip(*historia)
plt.figure(figsize=(7, 3.6))
plt.plot(h_pasos, h_ent, marker='o', label='entrenamiento')
plt.plot(h_pasos, h_val, marker='s', label='validación')
plt.axhline(math.log(V), color='gray', ls='--', label='ln V (azar)')
plt.xlabel('paso')
plt.ylabel('entropía cruzada')
plt.legend()
plt.show()

# %% 8 · Lo que escribe al principio, a mitad y al final
for paso, s in muestras.items():
    print(f'--- paso {paso} ---')
    print(s)

# %% 9 · Tres temperaturas
for temp in [0.2, 0.8, 1.5]:
    print(f'--- temperatura {temp} ---')
    print(generar(modelo, inicio_texto, 200, torch.Generator().manual_seed(3), temperatura=temp))

# %% 10 · Qué hace la temperatura con las probabilidades
contexto = torch.tensor([codificar('dijo Sancho Pan')])
logits = modelo(contexto)[0][:, -1, :]                       # (1, V)
for temp in [0.2, 0.8, 1.5]:
    p = torch.softmax(logits / temp, dim=-1)[0]
    valores, indices = torch.topk(p, 4)
    texto_top = ', '.join(f'{a_car[i.item()]!r} {v.item():.3f}' for v, i in zip(valores, indices))
    print(f'T = {temp}: {texto_top}')

# %% 11 · Elegir siempre lo más probable, top-k y top-p
ids = torch.tensor([codificar(inicio_texto)])
for _ in range(150):                                         # voraz: siempre el máximo
    siguiente = modelo(ids[:, -64:])[0][:, -1, :].argmax(dim=-1, keepdim=True)
    ids = torch.cat([ids, siguiente], dim=1)
print('--- voraz (argmax) ---')
print(decodificar(ids[0].tolist()))
print('--- top-k = 5 ---')
print(generar(modelo, inicio_texto, 150, torch.Generator().manual_seed(3), top_k=5))
print('--- top-p = 0.9 ---')
print(generar(modelo, inicio_texto, 150, torch.Generator().manual_seed(3), top_p=0.9))
p = muestreo(logits, top_p=0.9)
print('caracteres que deja top-p = 0.9 tras «dijo Sancho Pan»:', int((p > 0).sum()))

# %% 12 · Un error típico: temperatura cero
try:
    generar(modelo, inicio_texto, 5, torch.Generator().manual_seed(3), temperatura=0.0)
except RuntimeError as e:
    print('RuntimeError:', e)

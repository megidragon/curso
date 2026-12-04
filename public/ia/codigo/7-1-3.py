# Clase ia-7.1.3 · Entrenar a gran escala
# Copia, compacto, el GPT y el bucle de ia-6.3.5 y les añade los trucos de los entrenamientos grandes:
# limpieza de datos, acumulación de gradientes, precisión mixta, puntos de control y reparto entre
# varias «máquinas» (simulado), más la calculadora de coste con C ≈ 6·N·D (ia-7.1.1).

# %% 1 · Limpiar los datos: documentos cortos, repetidos y raros
import re
from collections import Counter

with open('quijote.txt', encoding='utf-8') as f:
    texto = f.read()
parrafos = [p.strip() for p in texto.split('\n\n') if p.strip()]       # cada párrafo hará de «documento»

def normalizar(p):
    return re.sub(r'\s+', ' ', p.lower())

vistos, motivos, ejemplos = set(), Counter(), {}
for p in parrafos:
    letras = sum(c.isalpha() for c in p) / len(p)
    if len(p) < 40:
        motivo = 'demasiado corto'
    elif letras < 0.7:
        motivo = 'pocas letras'
    elif normalizar(p) in vistos:
        motivo = 'repetido'
    else:
        motivo = 'se queda'
    vistos.add(normalizar(p))
    motivos[motivo] += 1
    ejemplos.setdefault(motivo, p[:60].replace('\n', ' '))
print('párrafos:', len(parrafos))
for motivo, n in motivos.most_common():
    print(f'{motivo:16s} {n:5d}   p. ej.: {ejemplos[motivo]!r}')

# %% 2 · El GPT de ia-6.3.5, compacto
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

    def forward(self, x):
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

    def forward(self, ids, objetivos=None):
        B, T = ids.shape
        logits = self.cabeza(self.ln_f(self.bloques(self.tok(ids) + self.pos(torch.arange(T)))))
        if objetivos is None:
            return logits, None
        return logits, F.cross_entropy(logits.view(B * T, -1).float(), objetivos.view(B * T))

caracteres = sorted(set(texto))
a_id = {c: i for i, c in enumerate(caracteres)}
datos = torch.tensor([a_id[c] for c in texto])                       # forma: (2110705,)
corte = int(0.9 * len(datos))
entreno, valida = datos[:corte], datos[corte:]
T = 64

def obtener_lote(parte, g, B):
    inicio = torch.randint(len(parte) - T - 1, (B,), generator=g)
    return torch.stack([parte[i:i + T] for i in inicio]), torch.stack([parte[i + 1:i + T + 1] for i in inicio])

torch.manual_seed(0)
modelo = GPT(len(caracteres), T, d=128, h=4, L=4)
N = sum(p.numel() for p in modelo.parameters())
print(f'parámetros: {N:,d}')

# %% 3 · Acumular gradientes: 4 lotes de 8 = 1 lote de 32
x, y = obtener_lote(entreno, torch.Generator().manual_seed(1), 32)    # (32, 64) y (32, 64)

modelo.zero_grad()
modelo(x, y)[1].backward()                                           # un lote grande de 32
grande = [p.grad.clone() for p in modelo.parameters()]

modelo.zero_grad()
for i in range(4):                                                   # 4 microlotes de 8
    perdida = modelo(x[8 * i:8 * i + 8], y[8 * i:8 * i + 8])[1]
    (perdida / 4).backward()                                         # backward suma en .grad: dividimos entre 4
acumulado = [p.grad.clone() for p in modelo.parameters()]

diferencia = max((a - b).abs().max().item() for a, b in zip(grande, acumulado))
mayor = max(a.abs().max().item() for a in grande)
print(f'mayor componente del gradiente: {mayor:.3e} | mayor diferencia: {diferencia:.1e}')

modelo.zero_grad()
for i in range(4):                                                   # el error típico: sin dividir
    modelo(x[8 * i:8 * i + 8], y[8 * i:8 * i + 8])[1].backward()
print(f'sin dividir entre 4, el gradiente sale {modelo.tok.weight.grad.norm() / grande[0].norm():.2f} veces mayor')
modelo.zero_grad()

# %% 4 · Tres formatos de coma flotante
for tipo in [torch.float32, torch.float16, torch.bfloat16]:
    info = torch.finfo(tipo)
    print(f'{str(tipo):15s} bits {info.bits:2d} | épsilon {info.eps:.2e} | máximo {info.max:.2e} | mínimo normal {info.tiny:.2e}')

for tipo in [torch.float32, torch.float16, torch.bfloat16]:
    valores = torch.tensor([1.001, 3.14159265, 70000.0, 1e-8]).to(tipo)
    print(f'{str(tipo):15s}', [f'{v:.8g}' for v in valores.float().tolist()])

# %% 5 · Precisión mixta en CPU con torch.autocast
with torch.no_grad():
    logits32, perdida32 = modelo(x, y)
    with torch.autocast(device_type='cpu', dtype=torch.bfloat16):
        logits16, perdida16 = modelo(x, y)
print('tipo de los logits:', logits32.dtype, 'frente a', logits16.dtype)
print(f'pérdida float32 {perdida32.item():.5f} | con autocast bfloat16 {perdida16.item():.5f}')
print(f'mayor diferencia en los logits: {(logits32 - logits16.float()).abs().max().item():.4f}')

# %% 6 · ¿Acelera en CPU? [variable]
import time

def medir_pasos(mezcla, n):
    opt = torch.optim.AdamW(modelo.parameters(), lr=1e-4)
    g = torch.Generator().manual_seed(2)
    for paso in range(n + 1):                                        # 1 paso de calentamiento sin medir
        if paso == 1:
            t0 = time.perf_counter()
        xb, yb = obtener_lote(entreno, g, 32)
        with torch.autocast(device_type='cpu', dtype=torch.bfloat16, enabled=mezcla):
            perdida = modelo(xb, yb)[1]
        opt.zero_grad()
        perdida.backward()                                           # backward fuera del autocast
        opt.step()
    return (time.perf_counter() - t0) / n

copia = {k: v.clone() for k, v in modelo.state_dict().items()}
t32, t16 = medir_pasos(False, n=8), medir_pasos(True, n=2)            # pocos pasos: el segundo es lento
modelo.load_state_dict(copia)                                        # deshacer los pasos de la medida
print(f'float32: {1000 * t32:.0f} ms por paso | autocast bfloat16: {1000 * t16:.0f} ms por paso | cociente {t16 / t32:.2f}')
print(f'tokens por segundo en float32: {32 * T / t32:,.0f}')

# %% 7 · Entrenar con acumulación y un punto de control
import os
import tempfile

carpeta = tempfile.mkdtemp()                                         # una carpeta temporal para el punto de control
ruta = os.path.join(carpeta, 'punto_de_control.pt')
PASOS, MICRO, ACUM = 120, 8, 4                                       # lote efectivo: 8 × 4 = 32

def entrenar(modelo, opt, g, desde, hasta, guardar_en=None):
    for paso in range(desde, hasta):
        opt.zero_grad()
        for _ in range(ACUM):
            xb, yb = obtener_lote(entreno, g, MICRO)
            perdida = modelo(xb, yb)[1]                              # en float32: en esta CPU es lo rápido
            (perdida / ACUM).backward()
        torch.nn.utils.clip_grad_norm_(modelo.parameters(), 1.0)
        opt.step()
        if guardar_en and paso + 1 == guardar_en[0]:
            torch.save({'paso': paso + 1, 'modelo': modelo.state_dict(), 'optimizador': opt.state_dict(),
                        'generador': g.get_state()}, guardar_en[1])
            print(f'paso {paso + 1}: punto de control guardado ({os.path.getsize(guardar_en[1]) / 1e6:.1f} MB)')
    return perdida.item()

torch.manual_seed(0)
modelo = GPT(len(caracteres), T, d=128, h=4, L=4)
opt = torch.optim.AdamW(modelo.parameters(), lr=3e-3, weight_decay=0.01)
g = torch.Generator().manual_seed(1)
final = entrenar(modelo, opt, g, 0, PASOS, guardar_en=(60, ruta))
print(f'pérdida del último microlote, paso {PASOS}: {final:.4f}')

# %% 8 · Reanudar desde el punto de control
punto = torch.load(ruta, weights_only=True)
torch.manual_seed(123)                                               # otra semilla: no debe importar
otro = GPT(len(caracteres), T, d=128, h=4, L=4)
otro.load_state_dict(punto['modelo'])
opt2 = torch.optim.AdamW(otro.parameters(), lr=3e-3, weight_decay=0.01)
opt2.load_state_dict(punto['optimizador'])
g2 = torch.Generator()
g2.set_state(punto['generador'])                                     # también el azar de los lotes
final2 = entrenar(otro, opt2, g2, punto['paso'], PASOS)
print(f'reanudado desde el paso {punto["paso"]}: pérdida final {final2:.4f}')
print('¿pesos idénticos?', all(torch.equal(a, b) for a, b in zip(modelo.state_dict().values(), otro.state_dict().values())))

# %% 9 · Repartir el lote entre cuatro «máquinas»
x, y = obtener_lote(entreno, torch.Generator().manual_seed(9), 32)
modelo.zero_grad()
modelo(x, y)[1].backward()
gradiente_lote = modelo.cabeza.weight.grad.clone()

gradientes = []
for maquina in range(4):                                             # cada copia del modelo ve 8 ejemplos
    modelo.zero_grad()
    modelo(x[8 * maquina:8 * maquina + 8], y[8 * maquina:8 * maquina + 8])[1].backward()
    gradientes.append(modelo.cabeza.weight.grad.clone())
promedio = torch.stack(gradientes).mean(0)                           # lo que hace el «all-reduce»
print(f'diferencia entre el promedio de las 4 y el lote entero: {(promedio - gradiente_lote).abs().max().item():.1e}')
print(f'datos que se intercambian por paso: {N:,d} números por máquina ({4 * N / 1e6:.1f} MB en float32)')
modelo.zero_grad()

# %% 10 · La calculadora de coste
def coste(N, D, flops_por_segundo, n_maquinas=1):
    C = 6 * N * D
    segundos = C / (flops_por_segundo * n_maquinas)
    return C, segundos

D_nuestro = 1500 * 32 * T                                            # lo que leyó en ia-6.3.5
for nombre, (n, d) in {'GPT propio, ×1': (N, D_nuestro), 'GPT propio, ×100 datos': (N, 100 * D_nuestro),
                       'GPT-3': (174_600e6, 300e9)}.items():
    C, s = coste(n, d, 39e12)                                        # una GPU a 39 billones de operaciones por segundo
    print(f'{nombre:24s} C = {C:.2e} | una GPU: {s:.3g} s = {s / 86400:.3g} días = {s / 86400 / 365:.3g} años')
C, s = coste(174_600e6, 300e9, 39e12, n_maquinas=1000)
print(f'GPT-3 con 1000 GPU a la vez (reparto perfecto): {s / 86400:.1f} días')

# %% 11 · Cuánto tardaría tu ordenador [variable]
flops_cpu = 6 * N * (32 * T / t32)                                   # lo que hizo de verdad tu CPU en el bloque 6
for nombre, d in [('×1 (ia-6.3.5)', D_nuestro), ('×100 datos', 100 * D_nuestro)]:
    print(f'{nombre:14s} {6 * N * d / flops_cpu / 60:8.1f} minutos')
print(f'tu CPU: {flops_cpu:.2e} operaciones útiles por segundo')

# %% 12 · Un error frecuente: cargar un punto de control en otro modelo [error]
pequeno = GPT(len(caracteres), T, d=64, h=4, L=4)
pequeno.load_state_dict(punto['modelo'])

# Clase ia-7.2.1 · Ajuste fino: completo y eficiente (LoRA)
# LoRA desde cero sobre una capa lineal y, después, con la biblioteca peft sobre una copia compacta
# del GPT de ia-6.3.5, preentrenado aquí sobre el Quijote y ajustado al estilo de los apuntes del curso.

# %% 1 · LoRA desde cero sobre una capa lineal
import torch
import torch.nn as nn

class LoRALineal(nn.Module):
    def __init__(self, base, r, alfa):
        super().__init__()
        self.base = base
        for p in self.base.parameters():                # el peso original queda congelado
            p.requires_grad = False
        self.A = nn.Parameter(torch.randn(r, base.in_features) * 0.01)   # (r, k): al azar
        self.B = nn.Parameter(torch.zeros(base.out_features, r))         # (d, r): a cero
        self.escala = alfa / r

    def forward(self, x):
        return self.base(x) + self.escala * (x @ self.A.T @ self.B.T)   # W0·x + (α/r)·B·A·x

torch.manual_seed(0)
capa = nn.Linear(512, 512)
lora = LoRALineal(capa, r=4, alfa=8)
contar = lambda m, solo_entrenables: sum(p.numel() for p in m.parameters() if p.requires_grad or not solo_entrenables)
print('parámetros totales  :', contar(lora, False))
print('parámetros que se entrenan:', contar(lora, True))
x = torch.randn(3, 512)                                  # forma: (3, 512)
print('¿misma salida al empezar?', torch.allclose(capa(x), lora(x)))

# %% 2 · ¿Qué rango hace falta? Un cambio de rango 2
torch.manual_seed(2)
W0 = torch.randn(64, 64) / 8                             # el peso «preentrenado» (inventado)
cambio = torch.randn(64, 2) @ torch.randn(2, 64) / 8     # la tarea nueva pide un cambio de rango 2
X = torch.randn(2000, 64)                                # entradas de la tarea nueva
Y = X @ (W0 + cambio).T                                  # salidas correctas

def ajustar(r):
    torch.manual_seed(3)
    base = nn.Linear(64, 64, bias=False)
    base.weight.data = W0.clone()
    m = LoRALineal(base, r, alfa=r) if r else base       # r = 0: ajuste completo, sin LoRA
    opt = torch.optim.Adam([p for p in m.parameters() if p.requires_grad], lr=0.01)
    for _ in range(600):
        perdida = ((m(X) - Y) ** 2).mean()
        opt.zero_grad(); perdida.backward(); opt.step()
    return contar(m, True), perdida.item()

print(f'sin ajustar: error {((X @ W0.T - Y) ** 2).mean().item():.5f}')
for r in [1, 2, 4, 8, 0]:
    n, e = ajustar(r)
    print(f'{"completo" if r == 0 else f"LoRA r = {r}":>11}: {n:5d} parámetros entrenados | error {e:.5f}')

# %% 3 · Los datos: el Quijote y los apuntes del curso
import glob, re

with open('quijote.txt', encoding='utf-8') as f:
    quijote = f.read()
caracteres = sorted(set(quijote))
V = len(caracteres)
a_id = {c: i for i, c in enumerate(caracteres)}
codificar = lambda s: [a_id[c] for c in s if c in a_id]          # lo que no esté en el Quijote se salta
decodificar = lambda ids: ''.join(caracteres[i] for i in ids)

def prosa(ruta):                                          # solo los párrafos de texto de un .md del curso
    lineas, en_codigo = [], False
    for l in open(ruta, encoding='utf-8').read().split('\n'):
        if l.startswith('```'):
            en_codigo = not en_codigo
        elif not en_codigo and re.match(r'[A-ZÁÉÍÓÚÑ¿¡]', l) and not re.search(r'[$`|]', l):
            lineas.append(l)
    return '\n'.join(lineas)

apuntes = '\n'.join(prosa(r) for r in sorted(glob.glob('../md/0-*.md') + glob.glob('../md/1-*.md')))
q = torch.tensor(codificar(quijote))                      # forma: (2110705,)
a = torch.tensor(codificar(apuntes))
q_ent, q_val = q[:int(0.9 * len(q))], q[int(0.9 * len(q)):]
a_ent, a_val = a[:int(0.9 * len(a))], a[int(0.9 * len(a)):]
print('V =', V, '| Quijote:', len(q), 'caracteres | apuntes:', len(a))
print(repr(decodificar(a_ent[:150].tolist())))

# %% 4 · El GPT de ia-6.3.5, compacto, y su preentrenamiento
import math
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
        q_, k_, v_ = (t.view(B, T, self.h, d // self.h).transpose(1, 2) for t in self.qkv(self.ln1(x)).split(d, dim=2))
        y = F.scaled_dot_product_attention(q_, k_, v_, is_causal=True)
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
        return logits, F.cross_entropy(logits.reshape(B * T, -1), objetivos.reshape(B * T))

T, Bl = 64, 32
def lote(parte, g):
    i = torch.randint(len(parte) - T - 1, (Bl,), generator=g)
    return torch.stack([parte[j:j + T] for j in i]), torch.stack([parte[j + 1:j + T + 1] for j in i])

@torch.no_grad()
def perdida(modelo, parte, n=10):
    modelo.eval()
    g = torch.Generator().manual_seed(123)
    media = sum(modelo(*lote(parte, g))[1].item() for _ in range(n)) / n
    modelo.train()
    return media

def entrenar(modelo, parte, pasos, tasa, semilla, historia=None):
    g = torch.Generator().manual_seed(semilla)
    opt = torch.optim.AdamW([p for p in modelo.parameters() if p.requires_grad], lr=tasa, weight_decay=0.0)
    for paso in range(pasos + 1):
        if historia is not None and paso % 40 == 0:          # cada 40 pasos: las dos pérdidas de validación
            historia.append((paso, perdida(modelo, a_val), perdida(modelo, q_val)))
        if paso == pasos:
            break
        _, l = modelo(*lote(parte, g))
        opt.zero_grad(); l.backward()
        torch.nn.utils.clip_grad_norm_(modelo.parameters(), 1.0)
        opt.step()

torch.manual_seed(0)
base = GPT(V=V, T=T, d=128, h=4, L=4)
print(f'parámetros: {sum(p.numel() for p in base.parameters()):,d}')
entrenar(base, q_ent, pasos=600, tasa=3e-3, semilla=1)
print(f'base | Quijote (validación) {perdida(base, q_val):.3f} | apuntes (validación) {perdida(base, a_val):.3f}')

# %% 5 · Ajuste fino completo con los apuntes
import copy

completo = copy.deepcopy(base)
hist_completo = []
entrenar(completo, a_ent, pasos=200, tasa=1e-3, semilla=2, historia=hist_completo)
print(f'parámetros entrenados: {sum(p.numel() for p in completo.parameters()):,d}')
for paso, la, lq in hist_completo:
    print(f'paso {paso:3d} | apuntes {la:.3f} | Quijote {lq:.3f}')

# %% 6 · El mismo ajuste con LoRA y peft
from peft import LoraConfig, get_peft_model

print([n for n, m in base.named_modules() if isinstance(m, nn.Linear)][:5])
config = LoraConfig(r=8, lora_alpha=16, target_modules=r'.*\.(qkv|proy|mlp\.0|mlp\.2)')
torch.manual_seed(4)                                     # A se inicia al azar: semilla fija
con_lora = get_peft_model(copy.deepcopy(base), config)
con_lora.print_trainable_parameters()
hist_lora = []
entrenar(con_lora, a_ent, pasos=200, tasa=1e-3, semilla=2, historia=hist_lora)
for paso, la, lq in hist_lora:
    print(f'paso {paso:3d} | apuntes {la:.3f} | Quijote {lq:.3f}')

# %% 7 · Las curvas: aprender lo nuevo y olvidar lo viejo
import matplotlib.pyplot as plt

fig, ejes = plt.subplots(1, 2, figsize=(9, 3.4))
for hist, nombre in [(hist_completo, 'ajuste completo'), (hist_lora, 'LoRA r = 8')]:
    pasos_h, ap, qu = zip(*hist)
    ejes[0].plot(pasos_h, ap, marker='o', label=nombre)
    ejes[1].plot(pasos_h, qu, marker='o', label=nombre)
ejes[0].set_title('apuntes (lo nuevo): baja = aprende')
ejes[1].set_title('Quijote (lo viejo): sube = olvida')
for e in ejes:
    e.set_xlabel('paso del ajuste'); e.set_ylabel('pérdida de validación'); e.legend()
plt.tight_layout()
plt.show()
for hist, nombre in [(hist_completo, 'completo'), (hist_lora, 'LoRA')]:
    print(f'{nombre:8s}: apuntes {hist[0][1]:.3f} -> {hist[-1][1]:.3f} | Quijote {hist[0][2]:.3f} -> {hist[-1][2]:.3f}')

# %% 8 · El adaptador se apaga, se guarda aparte y se fusiona
with con_lora.disable_adapter():                          # sin el adaptador: el modelo base intacto
    print(f'LoRA apagado | Quijote {perdida(con_lora, q_val):.3f} (base: {perdida(base, q_val):.3f})')
print(f'LoRA encendido | Quijote {perdida(con_lora, q_val):.3f}')
n_lora = sum(p.numel() for n, p in con_lora.named_parameters() if 'lora_' in n)
print(f'adaptador: {n_lora:,d} números = {4 * n_lora / 1024:.0f} KB en float32 | '
      f'modelo entero: {4 * sum(p.numel() for p in base.parameters()) / 1024:.0f} KB')
fusionado = con_lora.merge_and_unload()                  # W = W0 + (α/r)·B·A, ya sin capas extra
print(type(fusionado).__name__, f'| apuntes {perdida(fusionado, a_val):.3f}')

# %% 9 · Un error frecuente: nombres de capa que no existen
config_mal = LoraConfig(r=8, target_modules=['q_proj'])   # un nombre de Qwen, no de nuestro GPT
try:
    get_peft_model(copy.deepcopy(base), config_mal)
except ValueError as e:
    print('ValueError:', e)

# %% 10 · El mismo ajuste sobre Qwen2.5-0.5B [sin-ejecutar]
from transformers import AutoModelForCausalLM, AutoTokenizer

nombre = 'Qwen/Qwen2.5-0.5B'
tok = AutoTokenizer.from_pretrained(nombre)
qwen = AutoModelForCausalLM.from_pretrained(nombre, dtype=torch.float32)
config_q = LoraConfig(r=8, lora_alpha=16, target_modules=['q_proj', 'v_proj'], task_type='CAUSAL_LM')
qwen = get_peft_model(qwen, config_q)
qwen.print_trainable_parameters()

opt = torch.optim.AdamW([p for p in qwen.parameters() if p.requires_grad], lr=2e-4)
trozos = [apuntes[i:i + 400] for i in range(0, 400 * 40, 400)]      # 40 trozos de los apuntes
qwen.train()
for paso, trozo in enumerate(trozos):
    lote_q = tok(trozo, return_tensors='pt')
    salida = qwen(**lote_q, labels=lote_q['input_ids'])           # transformers desplaza las etiquetas
    opt.zero_grad(); salida.loss.backward(); opt.step()
    if paso % 10 == 0:
        print(paso, round(salida.loss.item(), 3))
qwen.save_pretrained('lora-qwen-apuntes')                          # solo guarda el adaptador

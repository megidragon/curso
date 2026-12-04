# Clase ia-7.1.4 · Inferencia eficiente: modelos más ligeros y más rápidos
# Copia, compacto, el GPT de ia-6.3.5 con una caché de claves y valores, lo entrena unos pasos sobre
# el Quijote (contexto de 128 caracteres) y lo cuantiza a mano a 8 y 4 bits. Al final, una destilación
# diminuta. El último bloque repite lo esencial con Qwen2.5-0.5B-Instruct: ejecútalo en tu ordenador.

# %% 1 · Un GPT con caché de claves y valores
import math
import time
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

    def forward(self, x, cache=None):                        # x: (B, t, d) con t tokens nuevos
        B, t, d = x.shape
        q, k, v = (z.view(B, t, self.h, d // self.h).transpose(1, 2) for z in self.qkv(self.ln1(x)).split(d, dim=2))
        if cache is not None:
            if 'k' in cache:                                 # lo ya calculado no se recalcula: se añade
                k, v = torch.cat([cache['k'], k], dim=2), torch.cat([cache['v'], v], dim=2)
            cache['k'], cache['v'] = k, v                    # (B, h, tokens hasta ahora, d/h)
        y = F.scaled_dot_product_attention(q, k, v, is_causal=q.shape[2] > 1)   # un solo token nuevo: ve todo
        x = x + self.proy(y.transpose(1, 2).reshape(B, t, d))
        return x + self.mlp(self.ln2(x))

class GPT(nn.Module):
    def __init__(self, V, T, d, h, L):
        super().__init__()
        self.T = T
        self.tok, self.pos = nn.Embedding(V, d), nn.Embedding(T, d)
        self.bloques = nn.ModuleList([Bloque(d, h) for _ in range(L)])
        self.ln_f, self.cabeza = nn.LayerNorm(d), nn.Linear(d, V)
        for m in self.modules():
            if isinstance(m, (nn.Linear, nn.Embedding)):
                nn.init.normal_(m.weight, std=0.02)
            if isinstance(m, nn.Linear):
                nn.init.zeros_(m.bias)

    def forward(self, ids, caches=None, inicio=0):          # inicio: cuántos tokens hay ya en la caché
        x = self.tok(ids) + self.pos(torch.arange(inicio, inicio + ids.shape[1]))
        for i, bloque in enumerate(self.bloques):
            x = bloque(x, None if caches is None else caches[i])
        return self.cabeza(self.ln_f(x))                     # (B, t, V)

with open('quijote.txt', encoding='utf-8') as f:
    texto = f.read()
caracteres = sorted(set(texto))
a_id = {c: i for i, c in enumerate(caracteres)}
codificar = lambda s: [a_id[c] for c in s]
decodificar = lambda ids: ''.join(caracteres[i] for i in ids)
datos = torch.tensor(codificar(texto))
corte = int(0.9 * len(datos))
entreno, valida = datos[:corte], datos[corte:]
T, B = 128, 16

def obtener_lote(parte, g, B=B):
    inicio = torch.randint(len(parte) - T - 1, (B,), generator=g)
    return torch.stack([parte[i:i + T] for i in inicio]), torch.stack([parte[i + 1:i + T + 1] for i in inicio])

def perdida(modelo, x, y):
    return F.cross_entropy(modelo(x).reshape(-1, len(caracteres)), y.reshape(-1))

torch.manual_seed(0)
modelo = GPT(len(caracteres), T, d=128, h=4, L=4)
print(f'parámetros: {sum(p.numel() for p in modelo.parameters()):,d} | contexto: {T} caracteres')

# %% 2 · Entrenarlo unos pasos (el bucle de ia-6.3.5)
pasos = 400
opt = torch.optim.AdamW(modelo.parameters(), lr=3e-3, weight_decay=0.01)
cal = torch.optim.lr_scheduler.LambdaLR(opt, lambda p: (p + 1) / 50 if p < 50 else 0.1 + 0.45 * (1 + math.cos(math.pi * (p - 50) / (pasos - 50))))
g = torch.Generator().manual_seed(1)
for paso in range(pasos):
    l = perdida(modelo, *obtener_lote(entreno, g))
    opt.zero_grad()
    l.backward()
    torch.nn.utils.clip_grad_norm_(modelo.parameters(), 1.0)
    opt.step()
    cal.step()
modelo.eval()

@torch.no_grad()
def perdida_validacion(m, n_lotes=10):
    g = torch.Generator().manual_seed(123)
    return sum(perdida(m, *obtener_lote(valida, g)).item() for _ in range(n_lotes)) / n_lotes

print(f'pérdida de validación tras {pasos} pasos: {perdida_validacion(modelo):.3f}')

# %% 3 · Generar con y sin caché: ¿el mismo texto?
@torch.no_grad()
def generar_sin_cache(m, inicio, n):
    ids, procesados = torch.tensor([codificar(inicio)]), 0
    for _ in range(n):
        procesados += ids.shape[1]                           # en cada paso se procesa todo otra vez
        siguiente = m(ids)[:, -1].argmax(-1, keepdim=True)
        ids = torch.cat([ids, siguiente], dim=1)
    return decodificar(ids[0].tolist()), procesados

@torch.no_grad()
def generar_con_cache(m, inicio, n):
    ids = torch.tensor([codificar(inicio)])
    caches = [{} for _ in m.bloques]
    logits = m(ids, caches)                                  # primera pasada: el texto inicial entero
    procesados, salida = ids.shape[1], ids[0].tolist()
    for _ in range(n):
        siguiente = logits[:, -1].argmax(-1, keepdim=True)
        salida.append(siguiente.item())
        logits = m(siguiente, caches, inicio=len(salida) - 1)   # solo el token nuevo
        procesados += 1
    return decodificar(salida), procesados

inicio = 'En un lugar de la Mancha, de cuyo nombre'
a, n_sin = generar_sin_cache(modelo, inicio, 80)
b, n_con = generar_con_cache(modelo, inicio, 80)
print(a)
print('¿idénticos?', a == b)
print(f'posiciones procesadas: sin caché {n_sin} | con caché {n_con}')

# %% 4 · La aceleración medida [variable]
def tokens_por_segundo(funcion, m, repeticiones=3):
    t0 = time.perf_counter()
    for _ in range(repeticiones):
        funcion(m, inicio, 80)
    return 80 * repeticiones / (time.perf_counter() - t0)

v_sin, v_con = tokens_por_segundo(generar_sin_cache, modelo), tokens_por_segundo(generar_con_cache, modelo)
print(f'sin caché: {v_sin:.0f} tokens/s | con caché: {v_con:.0f} tokens/s | aceleración ×{v_con / v_sin:.1f}')

# %% 5 · Lo que ocupa la caché
def memoria_cache(capas, cabezas_kv, dim_cabeza, tokens, bytes_por_numero=2):
    return 2 * capas * cabezas_kv * dim_cabeza * tokens * bytes_por_numero      # claves y valores

print(f'GPT propio, 128 tokens, float32: {memoria_cache(4, 4, 32, 128, 4) / 1e3:.0f} kB')
print(f'Qwen2.5-0.5B, 32 768 tokens, bfloat16: {memoria_cache(24, 2, 64, 32768) / 1e9:.3f} GB')
print(f'el mismo sin compartir claves (14 cabezas): {memoria_cache(24, 14, 64, 32768) / 1e9:.3f} GB')

# %% 6 · Cuantizar a mano: de float32 a enteros
def cuantizar(W, bits=8, por_filas=True):
    qmax = 2 ** (bits - 1) - 1                                # 127 con 8 bits, 7 con 4 bits
    maximo = W.abs().amax(dim=-1, keepdim=True) if por_filas else W.abs().max()
    escala = maximo / qmax
    return torch.round(W / escala).clamp(-qmax, qmax).to(torch.int8), escala

v = torch.tensor([0.513, -1.2, 0.3, 2.54])
q, s = cuantizar(v, por_filas=False)
print('vector:', v.tolist(), '→ enteros:', q.tolist(), f'| escala {s.item():.4f}')
print('recuperado:', [round(x, 4) for x in (q.float() * s).tolist()])

W = modelo.bloques[0].mlp[0].weight.data                     # forma: (512, 128), pesos de verdad
for bits in [8, 4]:
    for por_filas in [False, True]:
        q, s = cuantizar(W, bits, por_filas)
        error = (q.float() * s - W).abs()
        print(f'{bits} bits, escala {"por fila " if por_filas else "única    "}: error medio {error.mean():.2e} | máximo {error.max():.2e} | relativo {error.mean() / W.abs().mean():.1%}')

# %% 7 · Un valor atípico lo estropea todo
torch.manual_seed(3)
fila = torch.randn(128) * 0.02                               # pesos pequeños, como los de una red
for atipico in [None, 2.0]:
    w = fila.clone()
    if atipico:
        w[7] = atipico                                       # un solo peso enorme
    q, s = cuantizar(w, 8, por_filas=False)
    print(f'atípico {atipico}: escala {s.item():.5f} | enteros distintos usados {q.unique().numel():3d} | error medio en los demás {(q.float() * s - w)[w.abs() < 1].abs().mean():.2e}')

# %% 8 · El GPT entero en 8 y en 4 bits
import copy

class LinealCuantizada(nn.Module):
    def __init__(self, lineal, bits):
        super().__init__()
        q, escala = cuantizar(lineal.weight.data, bits)
        self.register_buffer('q', q)                          # enteros (int8 en memoria)
        self.register_buffer('escala', escala)                # una escala por fila, en float32
        self.bias = None if lineal.bias is None else nn.Parameter(lineal.bias.data.clone())
        self.bits = bits

    def forward(self, x):
        return F.linear(x, self.q.to(x.dtype) * self.escala.to(x.dtype), self.bias)   # se recupera al usarla

def cuantizar_modelo(m, bits=8, saltar=()):
    for nombre, hijo in m.named_children():
        if isinstance(hijo, nn.Linear) and nombre not in saltar:
            setattr(m, nombre, LinealCuantizada(hijo, bits))
        else:
            cuantizar_modelo(hijo, bits, saltar)
    return m

def megabytes(m):
    total, vistos = 0, set()
    for mod in m.modules():
        for t in list(mod.parameters(recurse=False)) + list(mod.buffers(recurse=False)):
            if t.data_ptr() in vistos:                        # pesos compartidos: se cuentan una vez
                continue
            vistos.add(t.data_ptr())
            bits = mod.bits if isinstance(mod, LinealCuantizada) and t is mod.q else 8 * t.element_size()
            total += t.numel() * bits / 8                     # con 4 bits contamos lo que ocuparían empaquetados
    return total / 1e6

m8 = cuantizar_modelo(copy.deepcopy(modelo), 8)
m4 = cuantizar_modelo(copy.deepcopy(modelo), 4)
original, _ = generar_con_cache(modelo, inicio, 80)
for nombre, m in [('float32', modelo), ('8 bits', m8), ('4 bits', m4)]:
    texto_m, _ = generar_con_cache(m, inicio, 80)
    iguales = sum(c1 == c2 for c1, c2 in zip(texto_m, original)) - len(inicio)
    print(f'{nombre:8s} {megabytes(m):5.2f} MB | pérdida de validación {perdida_validacion(m):.4f} | caracteres generados iguales: {iguales}/80')
print(generar_con_cache(m4, inicio, 80)[0])

# %% 9 · ¿Y la velocidad? [variable]
for nombre, m in [('float32', modelo), ('8 bits', m8)]:
    print(f'{nombre:8s} {tokens_por_segundo(generar_con_cache, m):.0f} tokens/s')

# %% 10 · Destilación: un alumno pequeño aprende del maestro
def entrenar_alumno(temperatura=None, alfa=0.5, pasos=300):
    torch.manual_seed(0)
    alumno = GPT(len(caracteres), T, d=32, h=4, L=2)
    opt = torch.optim.AdamW(alumno.parameters(), lr=3e-3)
    g = torch.Generator().manual_seed(7)
    for _ in range(pasos):
        x, y = obtener_lote(entreno, g)
        logits = alumno(x).reshape(-1, len(caracteres))
        dura = F.cross_entropy(logits, y.reshape(-1))         # contra el carácter verdadero
        if temperatura is None:
            l = dura
        else:
            with torch.no_grad():
                maestro = modelo(x).reshape(-1, len(caracteres))
            blanda = F.kl_div(F.log_softmax(logits / temperatura, -1), F.softmax(maestro / temperatura, -1),
                              reduction='batchmean') * temperatura ** 2
            l = alfa * blanda + (1 - alfa) * dura
        opt.zero_grad()
        l.backward()
        opt.step()
    alumno.eval()
    return alumno

solo = entrenar_alumno()
destilado = entrenar_alumno(temperatura=2.0)
print(f'alumno: {sum(p.numel() for p in solo.parameters()):,d} parámetros (el maestro, {sum(p.numel() for p in modelo.parameters()):,d})')
print(f'pérdida de validación — maestro {perdida_validacion(modelo):.3f} | alumno solo {perdida_validacion(solo):.3f} | alumno destilado {perdida_validacion(destilado):.3f}')

# %% 11 · Lo mismo con Qwen2.5-0.5B-Instruct [sin-ejecutar]
from transformers import AutoTokenizer, AutoModelForCausalLM

nombre = 'Qwen/Qwen2.5-0.5B-Instruct'
tokenizador = AutoTokenizer.from_pretrained(nombre)
qwen = AutoModelForCausalLM.from_pretrained(nombre, dtype=torch.float32)
mensajes = [{'role': 'user', 'content': 'Explica en dos frases qué es la cuantización de un modelo.'}]
entradas = tokenizador.apply_chat_template(mensajes, add_generation_prompt=True, return_tensors='pt')   # diccionario

def probar(m, **opciones):
    t0 = time.perf_counter()
    salida = m.generate(**entradas, max_new_tokens=60, do_sample=False, **opciones)
    nuevos = salida[0, entradas['input_ids'].shape[1]:]
    return tokenizador.decode(nuevos, skip_special_tokens=True), len(nuevos) / (time.perf_counter() - t0)

for etiqueta, m, opciones in [('float32 con caché', qwen, {}), ('float32 sin caché', qwen, {'use_cache': False})]:
    respuesta, velocidad = probar(m, **opciones)
    print(f'{etiqueta}: {velocidad:.1f} tokens/s | {m.get_memory_footprint() / 1e9:.2f} GB\n   {respuesta}')

qwen8 = cuantizar_modelo(copy.deepcopy(qwen), 8, saltar=('lm_head',))   # lm_head comparte pesos con la tabla
respuesta, velocidad = probar(qwen8)
print(f'8 bits (a mano): {velocidad:.1f} tokens/s | {megabytes(qwen8) / 1e3:.2f} GB\n   {respuesta}')

# %% 12 · Un error frecuente: meter un número grande en un entero de 8 bits [error]
torch.tensor([200], dtype=torch.int8)

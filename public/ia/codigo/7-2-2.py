# Clase ia-7.2.2 · Del modelo base al asistente
# La plantilla de conversación de Qwen2.5 aplicada con transformers a un tokenizador propio y un ajuste
# de instrucciones pequeño de una copia compacta del GPT de ia-6.3.5, preentrenado aquí sobre el Quijote.

# %% 1 · La plantilla de conversación de Qwen2.5
# Copiada de tokenizer_config.json de Qwen/Qwen2.5-0.5B-Instruct: la rama que se usa cuando no hay
# herramientas (la rama con herramientas, que aquí se omite, se ve en ia-7.2.5).
import re

PLANTILLA = (
    "{%- if messages[0]['role'] == 'system' %}\n"
    "    {{- '<|im_start|>system\\n' + messages[0]['content'] + '<|im_end|>\\n' }}\n"
    "{%- else %}\n"
    "    {{- '<|im_start|>system\\nYou are Qwen, created by Alibaba Cloud. You are a helpful assistant.<|im_end|>\\n' }}\n"
    "{%- endif %}\n"
    "{%- for message in messages %}\n"
    "    {%- if (message.role == \"user\") or (message.role == \"system\" and not loop.first) or (message.role == \"assistant\" and not message.tool_calls) %}\n"
    "        {{- '<|im_start|>' + message.role + '\\n' + message.content + '<|im_end|>' + '\\n' }}\n"
    "    {%- endif %}\n"
    "{%- endfor %}\n"
    "{%- if add_generation_prompt %}\n"
    "    {{- '<|im_start|>assistant\\n' }}\n"
    "{%- endif %}\n"
)
print('líneas de la plantilla:', PLANTILLA.count('\n'))
print('marcas especiales que usa:', sorted(set(re.findall(r'<\|\w+\|>', PLANTILLA))))

# %% 2 · Un tokenizador propio con tokens especiales
from tokenizers import Tokenizer, models, decoders
from transformers import PreTrainedTokenizerFast

with open('quijote.txt', encoding='utf-8') as f:
    quijote = f.read()
caracteres = sorted(set(quijote))                         # un token por carácter, como en ia-6.3.5
nucleo = Tokenizer(models.BPE(vocab={c: i for i, c in enumerate(caracteres)}, merges=[]))
nucleo.decoder = decoders.Fuse()                          # al decodificar, pegar los tokens sin espacios
nucleo.add_special_tokens(['<|endoftext|>', '<|im_start|>', '<|im_end|>'])
tok = PreTrainedTokenizerFast(tokenizer_object=nucleo, eos_token='<|im_end|>',
                              pad_token='<|endoftext|>', chat_template=PLANTILLA)
V = len(tok)
FIN = tok.convert_tokens_to_ids('<|im_end|>')
print('V =', V, '| caracteres:', len(caracteres))
print({t: tok.convert_tokens_to_ids(t) for t in ['<|endoftext|>', '<|im_start|>', '<|im_end|>']})

# %% 3 · El texto exacto que recibe el modelo
pregunta = [{'role': 'user', 'content': 'Repite: molino'}]
print(tok.apply_chat_template(pregunta, tokenize=False))
print('=' * 30)
con_sistema = [{'role': 'system', 'content': 'Sé breve.'}] + pregunta
texto = tok.apply_chat_template(con_sistema, tokenize=False, add_generation_prompt=True)
print(texto)
print('=' * 30)
print(repr(texto))

# %% 4 · Los tokens: cada marca especial es un solo token
ids = tok(texto)['input_ids']
print(len(texto), 'caracteres ->', len(ids), 'tokens')
print(ids[:16])
print(tok.convert_ids_to_tokens(ids[:16]))

# %% 5 · El GPT de ia-6.3.5, compacto, preentrenado con el Quijote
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
        x = x + self.proy(F.scaled_dot_product_attention(q, k, v, is_causal=True).transpose(1, 2).reshape(B, T, d))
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

    def forward(self, ids, objetivos=None):               # objetivos = -100: posición que no cuenta
        B, T = ids.shape
        logits = self.cabeza(self.ln_f(self.bloques(self.tok(ids) + self.pos(torch.arange(T)))))
        if objetivos is None:
            return logits, None
        return logits, F.cross_entropy(logits.reshape(B * T, -1), objetivos.reshape(B * T), ignore_index=-100)

T = 80
datos = torch.tensor(tok(quijote)['input_ids'])          # forma: (2110705,)
torch.manual_seed(0)
modelo = GPT(V=V, T=T, d=128, h=4, L=4)
opt = torch.optim.AdamW(modelo.parameters(), lr=3e-3, weight_decay=0.0)
g = torch.Generator().manual_seed(1)
for paso in range(500):
    i = torch.randint(len(datos) - T - 1, (32,), generator=g)
    x = torch.stack([datos[j:j + T] for j in i]); y = torch.stack([datos[j + 1:j + T + 1] for j in i])
    _, perdida = modelo(x, y)
    opt.zero_grad(); perdida.backward(); torch.nn.utils.clip_grad_norm_(modelo.parameters(), 1.0); opt.step()
    if paso % 100 == 0 or paso == 499:
        print(f'paso {paso:3d} | pérdida {perdida.item():.3f}')

# %% 6 · Ejemplos de instrucción y respuesta (escritos para esta clase)
palabras = ('molino gigante caballo escudero lanza rocinante venta aldea camino castillo dama libro '
            'cura barbero sobrina ama yelmo bacia rebuzno oveja pastor carta duque isla gobierno '
            'jaula cueva barco puente noche luna sol agua pan vino queso olla capa espada escudo '
            'rey reina prado monte bosque hierba piedra rio mar cielo fuego viento lobo perro gato '
            'casa puerta mesa silla').split()
tareas = [('Repite: {}', lambda p: p),                     # tres tareas cuya respuesta se comprueba
          ('Escribe en mayúsculas: {}', lambda p: p.upper()),
          ('¿Cuál es la primera letra de {}?', lambda p: p[0])]
nombres = ['repetir', 'mayúsculas', 'primera letra']
def conversacion(plantilla, respuesta, p):
    return [{'role': 'system', 'content': 'Sé breve.'}, {'role': 'user', 'content': plantilla.format(p)},
            {'role': 'assistant', 'content': respuesta(p)}]
entreno = [conversacion(pl, r, p) for p in palabras[:45] for pl, r in tareas]
prueba = [conversacion(pl, r, p) for p in palabras[45:] for pl, r in tareas]
print(len(palabras), 'palabras |', len(entreno), 'ejemplos de entrenamiento |', len(prueba), 'de prueba')
print(tok.apply_chat_template(entreno[1], tokenize=False))

# %% 7 · Qué hace el modelo base con una conversación
@torch.no_grad()
def responder(modelo, mensajes, n=40):
    modelo.eval()
    texto = tok.apply_chat_template(mensajes, tokenize=False, add_generation_prompt=True)
    ids, nuevos = torch.tensor([tok(texto)['input_ids']]), []
    for _ in range(n):                                       # voraz: siempre el token más probable
        siguiente = modelo(ids[:, -T:])[0][0, -1].argmax().item()
        if siguiente == FIN:                                 # <|im_end|>: el asistente ha terminado
            return tok.decode(nuevos), True
        nuevos.append(siguiente)
        ids = torch.cat([ids, torch.tensor([[siguiente]])], dim=1)
    return tok.decode(nuevos), False

for c in [prueba[0], prueba[1], prueba[2]]:
    texto, paro = responder(modelo, c[:2])
    print(f'{c[1]["content"]!r} -> {texto!r} | ¿se detiene? {paro}')

# %% 8 · Preparar los ejemplos: solo cuenta la respuesta
def preparar(c):
    previo = tok(tok.apply_chat_template(c[:2], tokenize=False, add_generation_prompt=True))['input_ids']
    todo = tok(tok.apply_chat_template(c, tokenize=False))['input_ids']
    assert todo[:len(previo)] == previo                    # la conversación completa empieza igual
    x, y = todo[:-1], todo[1:]
    y = [-100] * (len(previo) - 1) + y[len(previo) - 1:]   # la instrucción no se puntúa
    return x, y

pares = [preparar(c) for c in entreno]
largo = max(len(x) for x, _ in pares)
PAD = tok.pad_token_id
X = torch.tensor([x + [PAD] * (largo - len(x)) for x, _ in pares])     # forma: (135, largo)
Y = torch.tensor([y + [-100] * (largo - len(y)) for _, y in pares])
print('forma de X:', tuple(X.shape), '| posiciones que puntúan:', int((Y != -100).sum()), 'de', Y.numel())
x0, y0 = pares[1]
print('se puntúa:', repr(tok.decode([t for t in y0 if t != -100])))

# %% 9 · El ajuste de instrucciones
import copy

asistente = copy.deepcopy(modelo)
opt = torch.optim.AdamW(asistente.parameters(), lr=1e-3, weight_decay=0.0)
g = torch.Generator().manual_seed(2)
asistente.train()
for paso in range(250):
    i = torch.randint(len(X), (32,), generator=g)
    _, perdida = asistente(X[i], Y[i])
    opt.zero_grad(); perdida.backward(); torch.nn.utils.clip_grad_norm_(asistente.parameters(), 1.0); opt.step()
    if paso % 50 == 0 or paso == 249:
        print(f'paso {paso:3d} | pérdida en las respuestas {perdida.item():.3f}')

# %% 10 · Antes y después, con palabras que no ha visto
for c in prueba[:3] + prueba[9:12]:
    texto, paro = responder(asistente, c[:2])
    print(f'{c[1]["content"]!r} -> {texto!r} | ¿se detiene? {paro} | esperado {c[2]["content"]!r}')

# %% 11 · La tabla: qué ha aprendido de verdad
import pandas as pd

filas = []
for nombre, m in [('base', modelo), ('asistente', asistente)]:
    for parte, convs in [('entrenamiento', entreno[:42]), ('prueba', prueba)]:   # 14 palabras de cada grupo
        for k in range(3):
            res = [responder(m, c[:2], n=16) + (c[2]['content'],) for c in convs[k::3]]
            filas.append({'modelo': nombre, 'palabras': parte, 'tarea': nombres[k],
                          'se detiene': sum(p for _, p, _ in res) / len(res),
                          'acierta': sum(t == e for t, _, e in res) / len(res)})
print(pd.DataFrame(filas).round(2).to_string(index=False))

# %% 12 · Un error frecuente: un tokenizador sin plantilla
sin_plantilla = PreTrainedTokenizerFast(tokenizer_object=nucleo)      # olvidamos chat_template
try:
    sin_plantilla.apply_chat_template(pregunta, tokenize=False)
except ValueError as e:
    print('ValueError:', str(e)[:118])

# %% 13 · La misma pregunta a Qwen2.5-0.5B y a Qwen2.5-0.5B-Instruct [sin-ejecutar]
from transformers import AutoModelForCausalLM, AutoTokenizer

mensajes = [{'role': 'user', 'content': '¿Cuál es la capital de Francia? Responde en una frase.'}]
for nombre in ['Qwen/Qwen2.5-0.5B', 'Qwen/Qwen2.5-0.5B-Instruct']:
    tok_q = AutoTokenizer.from_pretrained(nombre)
    qwen = AutoModelForCausalLM.from_pretrained(nombre, dtype=torch.float32)
    entrada = tok_q.apply_chat_template(mensajes, add_generation_prompt=True, return_tensors='pt')
    salida = qwen.generate(**entrada, max_new_tokens=60, do_sample=False)
    nuevos = salida[0, entrada['input_ids'].shape[1]:]
    print(f'=== {nombre} ===')
    print(tok_q.decode(nuevos, skip_special_tokens=False))
    print('--- y como texto suelto, sin plantilla ---')
    suelto = tok_q('¿Cuál es la capital de Francia?', return_tensors='pt')
    print(tok_q.decode(qwen.generate(**suelto, max_new_tokens=40, do_sample=False)[0]))

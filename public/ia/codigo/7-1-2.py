# Clase ia-7.1.2 · Preentrenamiento y familias de modelos
# Dos modelos diminutos sobre el Quijote, a nivel de palabras: uno que adivina palabras tapadas
# (como BERT, solo codificador) y otro que predice la siguiente (como GPT, solo decodificador).
# El bloque es el de ia-6.3.3, copiado compacto, con la máscara causal opcional.
# Los bloques [sin-ejecutar] descargan modelos de Hugging Face: ejecútalos en tu ordenador.

# %% 1 · El texto da sus propias etiquetas
import re
from collections import Counter
import torch
import torch.nn as nn
import torch.nn.functional as F

with open('quijote.txt', encoding='utf-8') as f:
    palabras = re.findall(r'\w+|[^\w\s]', f.read().lower())   # palabras y signos, en minúsculas
frecuentes = [p for p, _ in Counter(palabras).most_common(3000)]
vocab = ['<desconocida>', '<mask>'] + frecuentes                 # V = 3002
a_id = {p: i for i, p in enumerate(vocab)}
DESC, MASK = 0, 1
ids = torch.tensor([a_id.get(p, DESC) for p in palabras])        # forma: (n_palabras,)
print('palabras:', len(palabras), '| vocabulario:', len(vocab), f'| fuera del vocabulario: {(ids == DESC).float().mean():.1%}')

frase = 'en un lugar de la mancha'.split()
print('siguiente palabra :', [(' '.join(frase[:i]), frase[i]) for i in range(1, 4)])
print('palabra tapada    :', ' '.join(frase[:3] + ['<mask>'] + frase[4:]), '→', frase[3])

# %% 2 · Tapar el 15 % con la regla 80-10-10 de BERT
def enmascarar(x, generador, tasa=0.15):
    elegidas = torch.rand(x.shape, generator=generador) < tasa                 # posiciones a predecir
    objetivos = torch.where(elegidas, x, torch.full_like(x, -100))             # -100: no cuenta en la pérdida
    azar = torch.rand(x.shape, generator=generador)
    entrada = x.clone()
    entrada[elegidas & (azar < 0.8)] = MASK                                    # 80 %: <mask>
    al_azar = elegidas & (azar >= 0.8) & (azar < 0.9)                          # 10 %: palabra al azar
    entrada[al_azar] = torch.randint(2, len(vocab), (int(al_azar.sum()),), generator=generador)
    return entrada, objetivos                                                  # el 10 % restante, sin cambiar

g = torch.Generator().manual_seed(0)
x = ids[1000:1024]                                                             # 24 palabras del libro
entrada, objetivos = enmascarar(x, g)
print('original:', ' '.join(vocab[i] for i in x.tolist()))
print('entrada :', ' '.join(vocab[i] for i in entrada.tolist()))
print('predecir:', [vocab[i] for i in objetivos.tolist() if i != -100])

# %% 3 · Un codificador y un decodificador del mismo tamaño
class Bloque(nn.Module):
    def __init__(self, d, h, causal):
        super().__init__()
        self.h, self.causal = h, causal
        self.ln1, self.ln2 = nn.LayerNorm(d), nn.LayerNorm(d)
        self.qkv, self.proy = nn.Linear(d, 3 * d), nn.Linear(d, d)
        self.mlp = nn.Sequential(nn.Linear(d, 4 * d), nn.GELU(), nn.Linear(4 * d, d))

    def forward(self, x):
        B, T, d = x.shape
        q, k, v = (t.view(B, T, self.h, d // self.h).transpose(1, 2) for t in self.qkv(self.ln1(x)).split(d, dim=2))
        y = F.scaled_dot_product_attention(q, k, v, is_causal=self.causal)    # sin máscara: ve a los dos lados
        x = x + self.proy(y.transpose(1, 2).reshape(B, T, d))
        return x + self.mlp(self.ln2(x))

class Transformer(nn.Module):
    def __init__(self, V, T, d, h, L, causal):
        super().__init__()
        self.tok, self.pos = nn.Embedding(V, d), nn.Embedding(T, d)
        self.bloques = nn.Sequential(*[Bloque(d, h, causal) for _ in range(L)])
        self.ln_f, self.cabeza = nn.LayerNorm(d), nn.Linear(d, V)

    def forward(self, x):                                                      # x: (B, T)
        return self.cabeza(self.ln_f(self.bloques(self.tok(x) + self.pos(torch.arange(x.shape[1])))))

T, B = 24, 32
torch.manual_seed(0)
codificador = Transformer(len(vocab), T, d=64, h=4, L=2, causal=False)        # tipo BERT
torch.manual_seed(0)
decodificador = Transformer(len(vocab), T, d=64, h=4, L=2, causal=True)       # tipo GPT
print(f'parámetros de cada uno: {sum(p.numel() for p in codificador.parameters()):,d}')

# %% 4 · Preentrenar los dos con el mismo texto
corte = int(0.9 * len(ids))
entreno, valida = ids[:corte], ids[corte:]

def fragmentos(parte, generador, n=B, largo=T + 1):
    inicio = torch.randint(len(parte) - largo, (n,), generator=generador)
    return torch.stack([parte[i:i + largo] for i in inicio])                   # (n, T + 1)

def entrenar(modelo, tarea, pasos=500):
    opt = torch.optim.AdamW(modelo.parameters(), lr=2e-3)
    g = torch.Generator().manual_seed(1)
    for paso in range(pasos):
        trozo = fragmentos(entreno, g)
        if tarea == 'siguiente':
            entrada, objetivos = trozo[:, :-1], trozo[:, 1:]                   # desplazado una posición
        else:
            entrada, objetivos = enmascarar(trozo[:, :-1], g)                  # tapar el 15 %
        perdida = F.cross_entropy(modelo(entrada).reshape(-1, len(vocab)), objetivos.reshape(-1), ignore_index=-100)
        opt.zero_grad()
        perdida.backward()
        opt.step()
        if paso % 200 == 0 or paso == pasos - 1:
            print(f'{tarea:9s} paso {paso:3d}: pérdida {perdida.item():.3f}')

entrenar(decodificador, 'siguiente')
entrenar(codificador, 'huecos')

# %% 5 · Dos lados frente a uno, con simples conteos
from collections import defaultdict

por_izquierda, por_los_dos = defaultdict(Counter), defaultdict(Counter)
e = entreno.tolist()
for izq, w, der in zip(e, e[1:], e[2:]):                     # cada palabra con su vecina izquierda y derecha
    por_izquierda[izq][w] += 1
    por_los_dos[(izq, der)][w] += 1

def adivinar(tabla, clave):                                   # la palabra más vista en ese contexto
    return tabla[clave].most_common(1)[0][0] if tabla[clave] else -1

v = valida.tolist()
def aciertos(posiciones):
    izq = sum(adivinar(por_izquierda, v[i - 1]) == v[i] for i in posiciones) / len(posiciones)
    dos = sum(adivinar(por_los_dos, (v[i - 1], v[i + 1])) == v[i] for i in posiciones) / len(posiciones)
    return izq, dos

al_azar = torch.randint(1, len(v) - 1, (2000,), generator=torch.Generator().manual_seed(5)).tolist()
antes = [i for i in range(1, len(v) - 1) if v[i + 1] in (a_id['panza'], a_id['quijote'])]
for titulo, pos in [('2000 posiciones al azar', al_azar), (f'{len(antes)} palabras justo antes de «panza» o «quijote»', antes)]:
    izq, dos = aciertos(pos)
    print(f'{titulo}: solo la izquierda {izq:.3f} | izquierda y derecha {dos:.3f}')

# %% 6 · Los dos Transformers en la misma prueba
@torch.no_grad()
def comparar(n=1000, j=12):
    trozos = fragmentos(valida, torch.Generator().manual_seed(5), n=n, largo=T)        # (n, 24)
    verdad, tapados = trozos[:, j], trozos.clone()
    tapados[:, j] = MASK
    for nombre, logits in [('codificador (dos lados)', codificador(tapados)[:, j]),
                           ('decodificador (izquierda)', decodificador(trozos[:, :j])[:, -1])]:
        top5 = logits.topk(5, dim=-1).indices
        print(f'{nombre:26s} top-1 {(top5[:, 0] == verdad).float().mean():.3f} | top-5 {(top5 == verdad[:, None]).any(1).float().mean():.3f}')

codificador.eval(); decodificador.eval()
comparar()
por_paso = {'siguiente': B * T, 'huecos (15 %)': round(0.15 * B * T)}
print('palabras que corrigen al modelo en cada paso:', por_paso)

# %% 7 · Rellenar un hueco y continuar un texto
@torch.no_grad()
def rellenar(texto):
    x = torch.tensor([[a_id.get(p, MASK if p == '<mask>' else DESC) for p in texto.split()]])
    j = texto.split().index('<mask>')
    logits = codificador(x)[0, j]
    logits[DESC] = float('-inf')                                               # no proponer «desconocida»
    probs = logits.softmax(-1)
    return ', '.join(f'{vocab[i]} {probs[i]:.2f}' for i in probs.topk(5).indices.tolist())

@torch.no_grad()
def continuar(texto, n=12):
    x = [a_id.get(p, DESC) for p in texto.split()]
    for _ in range(n):                                                         # voraz: siempre la más probable
        logits = decodificador(torch.tensor([x[-T:]]))[0, -1]
        logits[DESC] = float('-inf')
        x.append(logits.argmax().item())
    return ' '.join(vocab[i] for i in x)

print('huecos   :', rellenar('dijo sancho a su <mask> , que estaba en la cama'))
print('huecos   :', rellenar('y así , se fue don quijote con su <mask> por el camino'))
print('siguiente:', continuar('en un lugar de la'))
print('siguiente:', continuar('dijo sancho'))

# %% 8 · Las tres familias en transformers, sin descargar nada
from transformers import BertConfig, BertForMaskedLM, GPT2Config, GPT2LMHeadModel, T5Config, T5ForConditionalGeneration

torch.manual_seed(0)
pequeno = dict(vocab_size=100)
bert = BertForMaskedLM(BertConfig(hidden_size=32, num_hidden_layers=2, num_attention_heads=2, intermediate_size=64, **pequeno))
gpt = GPT2LMHeadModel(GPT2Config(n_embd=32, n_layer=2, n_head=2, **pequeno))
t5 = T5ForConditionalGeneration(T5Config(d_model=32, d_ff=64, d_kv=16, num_layers=2, num_heads=2, decoder_start_token_id=0, **pequeno))

entrada = torch.tensor([[5, 17, 42, 8, 3, 61]])                                # 6 tokens inventados
salida_t5 = torch.tensor([[0, 9, 9, 23]])                                      # 4 tokens de salida
print('BERT :', tuple(bert(input_ids=entrada).logits.shape), '→ una distribución por cada posición de la entrada')
print('GPT-2:', tuple(gpt(input_ids=entrada).logits.shape), '→ una por posición: la de la siguiente palabra')
print('T5   :', tuple(t5(input_ids=entrada, decoder_input_ids=salida_t5).logits.shape), '→ una por posición de la salida')
for nombre, m in [('BERT', bert), ('GPT-2', gpt), ('T5', t5)]:
    print(f'{nombre:5s} capas: {[n for n, _ in m.named_children()]}')

# %% 9 · Rellenar huecos con DistilBERT multilingüe [sin-ejecutar]
from transformers import pipeline

huecos = pipeline('fill-mask', model='distilbert/distilbert-base-multilingual-cased', device='cpu')
for frase in ['En un lugar de la [MASK], de cuyo nombre no quiero acordarme.',
              'La capital de Francia es [MASK].',
              'Mañana voy a comprar pan a la [MASK].']:
    print(frase)
    for r in huecos(frase, top_k=5):                                           # las 5 más probables
        print(f"   {r['token_str']:>12s}  {r['score']:.3f}")

# %% 10 · Clasificar opiniones con un modelo ajustado [sin-ejecutar]
clasificador = pipeline('text-classification', model='lxyuan/distilbert-base-multilingual-cased-sentiments-student', device='cpu')
opiniones = ['El libro me ha encantado, lo volvería a leer mañana.',              # escritas para esta clase
             'La entrega llegó tarde y la caja estaba rota.',
             'El hotel está cerca de la estación.',
             'No está mal, pero esperaba bastante más por ese precio.']
for texto, puntos in zip(opiniones, clasificador(opiniones, top_k=None)):     # top_k=None: las tres etiquetas
    print(texto)
    print('   ', ', '.join(f"{p['label']} {p['score']:.2f}" for p in puntos))

# %% 11 · Continuar un texto con Qwen2.5-0.5B, con pipeline y a mano [sin-ejecutar]
from transformers import AutoTokenizer, AutoModelForCausalLM

generador = pipeline('text-generation', model='Qwen/Qwen2.5-0.5B', device='cpu')
print(generador('En un lugar de la Mancha', max_new_tokens=30, do_sample=False)[0]['generated_text'])

tokenizador = AutoTokenizer.from_pretrained('Qwen/Qwen2.5-0.5B')
modelo = AutoModelForCausalLM.from_pretrained('Qwen/Qwen2.5-0.5B')
entradas = tokenizador('En un lugar de la Mancha', return_tensors='pt')        # input_ids y attention_mask
print(entradas['input_ids'], tokenizador.convert_ids_to_tokens(entradas['input_ids'][0]))
with torch.no_grad():
    logits = modelo(**entradas).logits                                         # (1, n_tokens, 151936)
print(logits.shape, '→ más probable tras el texto:', repr(tokenizador.decode(logits[0, -1].argmax())))
salida = modelo.generate(**entradas, max_new_tokens=30, do_sample=False)       # voraz, como el pipeline
print(tokenizador.decode(salida[0], skip_special_tokens=True))

# %% 12 · Un error frecuente: una entrada más larga que las posiciones aprendidas [error]
decodificador(ids[:30][None])                                                  # 30 palabras, pero T = 24

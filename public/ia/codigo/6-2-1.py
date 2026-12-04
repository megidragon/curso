# Clase ia-6.2.1 · Un modelo de lenguaje con una red neuronal

# %% 1 · Los nombres de los municipios, limpios
import numpy as np

def limpiar(linea):
    nombres = []
    for parte in linea.split('/'):                   # 'Agurain/Salvatierra' -> dos nombres
        if ', ' in parte:                            # 'Coruña, A' -> 'a coruña'
            nombre, articulo = parte.split(', ', 1)
            parte = articulo + ('' if articulo.endswith("'") else ' ') + nombre
        nombres.append(parte.strip().lower())
    return nombres

lineas = open('municipios.txt', encoding='utf-8').read().split('\n')
nombres = sorted(set(n for l in lineas if l for n in limpiar(l)))
rng = np.random.default_rng(0)
rng.shuffle(nombres)
n_val = len(nombres) // 10
validacion, entreno = nombres[:n_val], nombres[n_val:]   # 10 % para medir, 90 % para aprender
letras = ['.'] + sorted(set(''.join(nombres)))           # '.' marca el principio y el final
indice = {c: i for i, c in enumerate(letras)}
V = len(letras)
print('nombres:', len(nombres), '· entrenamiento:', len(entreno), '· validación:', len(validacion))
print('ejemplos:', nombres[:6])
print('vocabulario:', V, 'símbolos ·', ''.join(letras))

# %% 2 · La referencia: el modelo de bigramas
def pares(lista):
    for n in lista:
        s = '.' + n + '.'
        for a, b in zip(s, s[1:]):
            yield indice[a], indice[b]

cuentas = np.ones((V, V))                            # suavizado de Laplace: empezamos en 1
for a, b in pares(entreno):
    cuentas[a, b] += 1
P_bigrama = cuentas / cuentas.sum(axis=1, keepdims=True)     # forma: (V, V), cada fila suma 1

def perplejidad_bigrama(lista):
    logp = [np.log(P_bigrama[a, b]) for a, b in pares(lista)]
    return np.exp(-np.mean(logp)), len(logp)

pp_bi, n_pred = perplejidad_bigrama(validacion)
print('predicciones en validación:', n_pred)
print(f'perplejidad del bigrama en validación: {pp_bi:.2f}')
print(f'como referencia, el azar uniforme tendría perplejidad {V}')

# %% 3 · Ejemplos de entrenamiento: tres letras -> la siguiente
import torch
from torch import nn

CONTEXTO = 3
def ejemplos(lista):
    X, Y = [], []
    for n in lista:
        ventana = [0] * CONTEXTO                     # empezamos con '...'
        for c in n + '.':
            X.append(ventana)
            Y.append(indice[c])
            ventana = ventana[1:] + [indice[c]]      # la ventana avanza una letra
    return torch.tensor(X), torch.tensor(Y)

X_ent, Y_ent = ejemplos(entreno)                     # formas: (N, 3) y (N,)
X_val, Y_val = ejemplos(validacion)
print('ejemplos de entrenamiento:', tuple(X_ent.shape), '· de validación:', tuple(X_val.shape))
for x, y in zip(X_ent[:7], Y_ent[:7]):
    print(' ', ''.join(letras[i] for i in x.tolist()), '->', letras[y.item()])

# %% 4 · El modelo de Bengio, pieza a pieza
torch.manual_seed(0)
M, H = 10, 128                                       # tamaño del embedding y de la capa oculta
C = torch.randn(V, M)                                # la tabla de embeddings: una fila por letra
W1, b1 = torch.randn(CONTEXTO * M, H) * 0.2, torch.zeros(H)
W2, b2 = torch.randn(H, V) * 0.01, torch.zeros(V)

x = X_ent[:4]                                        # cuatro contextos, forma: (4, 3)
e = C[x]                                             # forma: (4, 3, 10): buscar en la tabla
z = e.reshape(4, CONTEXTO * M)                       # forma: (4, 30): pegar los tres vectores
h = torch.tanh(z @ W1 + b1)                          # forma: (4, 128)
logits = h @ W2 + b2                                 # forma: (4, V)
p = torch.softmax(logits, dim=1)
print('formas:', tuple(e.shape), tuple(z.shape), tuple(h.shape), tuple(logits.shape))
print('cada fila de p suma:', p.sum(dim=1).tolist())
perdida = nn.functional.cross_entropy(logits, Y_ent[:4])
print(f'pérdida inicial {perdida.item():.4f} · ln(V) = {np.log(V):.4f}')

# %% 5 · El mismo modelo con nn.Module, y a entrenar
class ModeloBengio(nn.Module):
    def __init__(self, V, contexto, m, h):
        super().__init__()
        self.C = nn.Embedding(V, m)                  # tabla (V, m)
        self.oculta = nn.Linear(contexto * m, h)
        self.salida = nn.Linear(h, V)
    def forward(self, x):                            # x: forma (lote, contexto)
        z = self.C(x).flatten(1)                     # forma: (lote, contexto * m)
        return self.salida(torch.tanh(self.oculta(z)))   # logits, forma: (lote, V)

def entrenar(contexto_x, contexto_val, pasos=6000, m=M, h=H, semilla=0, ver=True):
    torch.manual_seed(semilla)
    modelo = ModeloBengio(V, contexto_x.shape[1], m, h)
    opt = torch.optim.Adam(modelo.parameters(), lr=0.01)
    g = torch.Generator().manual_seed(semilla)
    for paso in range(1, pasos + 1):
        if paso == pasos * 2 // 3:
            opt.param_groups[0]['lr'] = 0.002        # pasos más cortos al final
        idx = torch.randint(0, len(Y_ent), (256,), generator=g)
        perdida = nn.functional.cross_entropy(modelo(contexto_x[idx]), Y_ent[idx])
        opt.zero_grad()
        perdida.backward()
        opt.step()
        if ver and paso % 1500 == 0:
            with torch.no_grad():
                p_val = nn.functional.cross_entropy(modelo(contexto_val), Y_val).item()
            print(f'paso {paso:5d} · pérdida del lote {perdida.item():.3f} · validación {p_val:.3f}')
    return modelo

modelo = entrenar(X_ent, X_val)
print('parámetros:', sum(p.numel() for p in modelo.parameters()))

# %% 6 · Perplejidad: la red frente al bigrama
with torch.no_grad():
    ec_ent = nn.functional.cross_entropy(modelo(X_ent), Y_ent).item()
    ec_val = nn.functional.cross_entropy(modelo(X_val), Y_val).item()
print(f'entropía cruzada media · entrenamiento {ec_ent:.4f} · validación {ec_val:.4f}')
print(f'perplejidad de la red en validación: e^{ec_val:.4f} = {np.exp(ec_val):.2f}')
print(f'perplejidad del bigrama en validación: {pp_bi:.2f}')

# %% 7 · Pueblos inventados
def generar(modelo, n, semilla):
    g = torch.Generator().manual_seed(semilla)
    salida = []
    with torch.no_grad():
        for _ in range(n):
            ventana, nombre = [0] * CONTEXTO, ''
            while True:
                p = torch.softmax(modelo(torch.tensor([ventana])), dim=1)
                i = torch.multinomial(p[0], 1, generator=g).item()   # sortear la siguiente letra
                if i == 0 or len(nombre) > 40:
                    break
                nombre += letras[i]
                ventana = ventana[1:] + [i]
            salida.append(nombre)
    return salida

def generar_bigrama(n, semilla):
    r = np.random.default_rng(semilla)
    salida = []
    for _ in range(n):
        i, nombre = 0, ''
        while True:
            i = r.choice(V, p=P_bigrama[i])
            if i == 0:
                break
            nombre += letras[i]
        salida.append(nombre)
    return salida

todos = set(nombres)
red, bi = generar(modelo, 12, 1), generar_bigrama(12, 1)
print('red:     ', ', '.join(red))
print('bigrama: ', ', '.join(bi))
r200, b200 = generar(modelo, 200, 2), generar_bigrama(200, 2)
print('de 200 inventados, existen de verdad · red:', sum(n in todos for n in r200), '· bigrama:', sum(n in todos for n in b200))

# %% 8 · Los embeddings de las letras, en un plano
import matplotlib.pyplot as plt

E = modelo.C.weight.detach().numpy()                 # forma: (V, 10)
Ec = E - E.mean(axis=0)
_, _, Vt = np.linalg.svd(Ec, full_matrices=False)    # PCA: las dos direcciones de más varianza
P2 = Ec @ Vt[:2].T                                   # forma: (V, 2)
vocales = set('aeiouáéíóúàèìòùâêîôûäëïöü')
plt.figure(figsize=(7, 5))
for i, c in enumerate(letras):
    color = 'tab:red' if c in vocales else ('tab:gray' if not c.isalpha() else 'tab:blue')
    plt.scatter(P2[i, 0], P2[i, 1], s=0)
    plt.text(P2[i, 0], P2[i, 1], repr(c)[1:-1] if c != ' ' else '␣', color=color, fontsize=12, ha='center', va='center')
plt.xlabel('componente principal 1')
plt.ylabel('componente principal 2')
plt.title('Embeddings de las letras (rojo: vocales)')
plt.show()

def coseno(a, b):
    return E[indice[a]] @ E[indice[b]] / np.linalg.norm(E[indice[a]]) / np.linalg.norm(E[indice[b]])
print(f'coseno a-e {coseno("a", "e"):.2f} · a-o {coseno("a", "o"):.2f} · a-t {coseno("a", "t"):.2f} · a-r {coseno("a", "r"):.2f}')

# %% 9 · Contextos nunca vistos y contextos más largos
vistos = set(map(tuple, X_ent.tolist()))
nuevos = torch.tensor([tuple(x) not in vistos for x in X_val.tolist()])
print('contextos de validación nunca vistos al entrenar:', nuevos.sum().item(), 'de', len(nuevos))
with torch.no_grad():
    p_nuevos = torch.softmax(modelo(X_val[nuevos]), 1)[torch.arange(nuevos.sum()), Y_val[nuevos]]
print(f'probabilidad media que da la red a la letra correcta en ellos: {p_nuevos.mean():.3f}')
print(f'una tabla de 4-gramas con Laplace les daría a todas 1/V = {1 / V:.3f}')
for k in (1, 5):
    CONTEXTO = k
    Xk, _ = ejemplos(entreno)
    Xk_val, _ = ejemplos(validacion)
    mk = entrenar(Xk, Xk_val, ver=False)
    with torch.no_grad():
        ek = nn.functional.cross_entropy(mk(Xk_val), Y_val).item()
    print(f'contexto {k}: perplejidad en validación {np.exp(ek):.2f} · parámetros {sum(p.numel() for p in mk.parameters())} · tabla completa: {V ** (k + 1):.2e} casillas')
CONTEXTO = 3

# %% 10 · Un error frecuente: un índice fuera de la tabla
try:
    modelo(torch.tensor([[0, 5, V]]))                # V no existe: los índices van de 0 a V-1
except IndexError as error:
    print('IndexError:', error)
try:
    modelo(torch.tensor([[0.0, 5.0, 3.0]]))          # índices como números reales
except RuntimeError as error:
    print('RuntimeError:', str(error).split('\n')[0])

# Clase ia-3.2.4 · Codificador y decodificador: de una secuencia a otra

# %% 1 · Fechas escritas y su traducción
import datetime as dt
import numpy as np

MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio',
         'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']

def fechas(n, semilla):
    rng = np.random.default_rng(semilla)
    inicio = dt.date(1950, 1, 1).toordinal()
    fin = dt.date(2049, 12, 31).toordinal()
    pares = []
    for d in rng.integers(inicio, fin + 1, n):           # días al azar entre 1950 y 2049
        f = dt.date.fromordinal(int(d))
        pares.append((f'{f.day} de {MESES[f.month - 1]} de {f.year}', f.isoformat()))
    return pares

entreno, prueba = fechas(10000, 0), fechas(1000, 1)
for entrada, salida in entreno[:4]:
    print(f'{entrada:28s} -> {salida}')
largos = [len(e) for e, _ in entreno]
print('longitud de la entrada: de', min(largos), 'a', max(largos), 'caracteres · la salida siempre tiene', len(entreno[0][1]))

# %% 2 · De letras a números
import torch
from torch import nn

PAD, INI, FIN = '·', '<', '>'                            # relleno, inicio y fin
voc_ent = [PAD] + sorted(set(''.join(e for e, _ in entreno)))
voc_sal = [PAD, INI, FIN] + sorted(set(''.join(s for _, s in entreno)))
i_ent = {c: i for i, c in enumerate(voc_ent)}
i_sal = {c: i for i, c in enumerate(voc_sal)}
L_ENT = max(largos)                                      # 24

def codificar(pares):
    x = torch.tensor([[0] * (L_ENT - len(e)) + [i_ent[c] for c in e] for e, _ in pares])   # relleno a la izquierda
    y = torch.tensor([[i_sal[c] for c in s] + [i_sal[FIN]] for _, s in pares])             # la respuesta y el fin
    return x, y

x_ent, y_ent = codificar(entreno)                        # formas: (10000, 24) y (10000, 11)
x_pru, y_pru = codificar(prueba)                         # formas: (1000, 24) y (1000, 11)
print('vocabulario de entrada:', len(voc_ent), 'símbolos ·', ''.join(voc_ent))
print('vocabulario de salida:', len(voc_sal), 'símbolos ·', ''.join(voc_sal))
print('primera entrada codificada:', x_ent[0].tolist())
print('su respuesta codificada:   ', y_ent[0].tolist())

# %% 3 · El codificador: toda la frase en un vector
class Codificador(nn.Module):
    def __init__(self, n_voc, n_h):
        super().__init__()
        self.emb = nn.Embedding(n_voc, 16)               # cada símbolo, un vector de 16 números
        self.gru = nn.GRU(16, n_h, batch_first=True)
    def forward(self, x):                                # x: forma (lote, 24)
        _, h = self.gru(self.emb(x))                     # h: forma (1, lote, n_h)
        return h                                         # el resumen de toda la entrada

torch.manual_seed(0)
cod = Codificador(len(voc_ent), 64)
resumen = cod(x_ent[:5])
print('entrada:', tuple(x_ent[:5].shape), '-> resumen:', tuple(resumen.shape))
print('primeros números del resumen de la primera fecha:', np.round(resumen[0, 0, :6].detach().numpy(), 3))

# %% 4 · El decodificador: un símbolo cada vez
class Decodificador(nn.Module):
    def __init__(self, n_voc, n_h):
        super().__init__()
        self.emb = nn.Embedding(n_voc, 16)
        self.gru = nn.GRU(16, n_h, batch_first=True)
        self.salida = nn.Linear(n_h, n_voc)
    def forward(self, y_previo, h):                      # y_previo: forma (lote, pasos)
        estados, h = self.gru(self.emb(y_previo), h)     # empieza desde el resumen h
        return self.salida(estados), h                   # logits: forma (lote, pasos, n_voc)

def con_inicio(y):                                       # entrada del decodificador: <, y_1, ..., y_10
    ini = torch.full((len(y), 1), i_sal[INI])
    return torch.cat([ini, y[:, :-1]], dim=1)            # forma: (lote, 11)

dec = Decodificador(len(voc_sal), 64)
logits, _ = dec(con_inicio(y_ent[:5]), resumen)
print('entrada del decodificador:', con_inicio(y_ent[:1])[0].tolist())
print('lo que debe predecir:      ', y_ent[0].tolist())
print('forma de los logits:', tuple(logits.shape))

# %% 5 · Entrenar con la respuesta correcta anterior (teacher forcing)
def entrenar(x_datos, n_h, pasos, semilla=0, ver=True):
    torch.manual_seed(semilla)
    cod, dec = Codificador(len(voc_ent), n_h), Decodificador(len(voc_sal), n_h)
    opt = torch.optim.Adam(list(cod.parameters()) + list(dec.parameters()), lr=0.005)
    g = torch.Generator().manual_seed(semilla)
    for paso in range(1, pasos + 1):
        idx = torch.randint(0, len(x_datos), (128,), generator=g)
        x, y = x_datos[idx], y_ent[idx]
        logits, _ = dec(con_inicio(y), cod(x))           # el decodificador ve la respuesta buena anterior
        perdida = nn.functional.cross_entropy(logits.transpose(1, 2), y)
        opt.zero_grad()
        perdida.backward()
        nn.utils.clip_grad_norm_(list(cod.parameters()) + list(dec.parameters()), 1.0)
        opt.step()
        if ver and paso % 300 == 0:
            print(f'paso {paso:4d} · pérdida {perdida.item():.4f}')
    return cod, dec

cod, dec = entrenar(x_ent, 64, 1500)

# %% 6 · Generar paso a paso: ahora no hay respuesta que copiar
def traducir(cod, dec, x, max_pasos=12):
    with torch.no_grad():
        h = cod(x)
        previo = torch.full((len(x), 1), i_sal[INI])     # empezamos con <
        salida = []
        for _ in range(max_pasos):
            logits, h = dec(previo, h)                   # un paso
            previo = logits[:, -1].argmax(-1, keepdim=True)   # el símbolo más probable
            salida.append(previo)                        # y se lo damos como siguiente entrada
    return torch.cat(salida, dim=1)                      # forma: (lote, 12)

def a_texto(fila):
    texto = ''.join(voc_sal[i] for i in fila.tolist())
    return texto.split(FIN)[0]                           # cortamos en el símbolo de fin

ejemplos = ['3 de mayo de 2021', '25 de diciembre de 1999', '1 de enero de 2000']
pred = traducir(cod, dec, codificar([(e, '0000-00-00') for e in ejemplos])[0])
for e, p in zip(ejemplos, pred):
    print(f'{e:26s} -> {a_texto(p)}')

# %% 7 · El examen: 1000 fechas que no ha visto
def evaluar(cod, dec, x):
    textos = [a_texto(p) for p in traducir(cod, dec, x)]
    bien = np.array([t == s for t, (_, s) in zip(textos, prueba)])
    return textos, bien

textos, bien = evaluar(cod, dec, x_pru)
print(f'fechas exactas: {bien.sum()} de {len(bien)} ({bien.mean():.1%})')
for (e, s), t in [(p, t) for p, t, b in zip(prueba, textos, bien) if not b][:6]:
    print(f'  fallo: {e:28s} -> {t}  (era {s})')
def errores_por_posicion(textos):
    cuenta = np.zeros(10, dtype=int)
    for t, (_, s) in zip(textos, prueba):
        cuenta += np.array([a != b for a, b in zip((t + '??????????')[:10], s)])
    return cuenta
print('posición: ' + ' '.join(f'{c:>3s}' for c in 'AAAA-MM-DD'))
print('errores:  ' + ' '.join(f'{v:3d}' for v in errores_por_posicion(textos)))

# %% 8 · ¿Fallan más las fechas largas?
import matplotlib.pyplot as plt
largo = np.array([len(e) for e, _ in prueba])
for k in (17, 20, 24):
    print(f'{k} caracteres: {bien[largo == k].mean():.1%} exactas ({(largo == k).sum()} fechas)')
dia_corto = np.array([len(e.split()[0]) == 1 for e, _ in prueba])
print(f'días de una cifra: {bien[dia_corto].mean():.1%} exactas · de dos cifras: {bien[~dia_corto].mean():.1%}')
longitudes = sorted(set(largo))
plt.figure(figsize=(7, 3))
plt.plot(longitudes, [bien[largo == k].mean() for k in longitudes], 'o-', label='entrada en su orden')
plt.xlabel('longitud de la fecha escrita (caracteres)')
plt.ylabel('fechas exactas')
plt.ylim(0, 1.05)
plt.legend()
plt.show()

# %% 9 · El truco de leer la entrada al revés
entreno_al_reves = [(e[::-1], s) for e, s in entreno]
x_ent_rev, _ = codificar(entreno_al_reves)
x_pru_rev, _ = codificar([(e[::-1], s) for e, s in prueba])
print('así lee ahora el codificador:', entreno_al_reves[0][0])
cod_r, dec_r = entrenar(x_ent_rev, 64, 1500)
textos_r, bien_r = evaluar(cod_r, dec_r, x_pru_rev)
print(f'fechas exactas: {bien_r.sum()} de {len(bien_r)} ({bien_r.mean():.1%})')
print('errores:  ' + ' '.join(f'{v:3d}' for v in errores_por_posicion(textos_r)))

# %% 10 · Un error frecuente: el eje de las clases
logits, _ = dec(con_inicio(y_ent[:16]), cod(x_ent[:16]))  # forma: (16, 11, 14)
try:
    nn.functional.cross_entropy(logits, y_ent[:16])
except RuntimeError as error:
    print('RuntimeError:', error)
print('con transpose(1, 2):', round(nn.functional.cross_entropy(logits.transpose(1, 2), y_ent[:16]).item(), 4))

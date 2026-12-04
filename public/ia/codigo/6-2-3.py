# Clase ia-6.2.3 · La atención: mirar donde importa

# %% 1 · Una atención a mano, sobre tres posiciones
import numpy as np

h = np.array([[1.0, 0.0],                                # tres posiciones de la entrada
              [0.0, 1.0],                                # forma: (3, 2)
              [1.0, 1.0]])
s = np.array([1.0, 2.0])                                 # lo que busca el decodificador
puntos = h @ s                                           # una puntuación por posición, forma: (3,)
pesos = np.exp(puntos) / np.exp(puntos).sum()            # softmax: pesos que suman 1
contexto = pesos @ h                                     # media ponderada, forma: (2,)
print('puntuaciones:', puntos)
print('pesos:', pesos.round(3), '· suman', pesos.sum())
print('contexto:', contexto.round(3))

# %% 2 · El traductor de fechas de ia-3.2.4, en versión compacta
import datetime as dt
import torch
from torch import nn

MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio',
         'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']
def fechas(n, semilla):
    rng = np.random.default_rng(semilla)
    ini, fin = dt.date(1950, 1, 1).toordinal(), dt.date(2049, 12, 31).toordinal()
    return [(f'{f.day} de {MESES[f.month - 1]} de {f.year}', f.isoformat())
            for f in (dt.date.fromordinal(int(d)) for d in rng.integers(ini, fin + 1, n))]

entreno, prueba = fechas(10000, 0), fechas(1000, 1)
PAD, INI, FIN = '·', '<', '>'
voc_ent = [PAD] + sorted(set(''.join(e for e, _ in entreno)))
voc_sal = [PAD, INI, FIN] + sorted(set(''.join(s for _, s in entreno)))
i_ent, i_sal = {c: i for i, c in enumerate(voc_ent)}, {c: i for i, c in enumerate(voc_sal)}
L_ENT = max(len(e) for e, _ in entreno)                  # 24
def codificar(pares):
    x = torch.tensor([[0] * (L_ENT - len(e)) + [i_ent[c] for c in e] for e, _ in pares])
    y = torch.tensor([[i_sal[c] for c in s] + [i_sal[FIN]] for _, s in pares])
    return x, y
x_ent, y_ent = codificar(entreno)                        # formas: (10000, 24) y (10000, 11)
x_pru, y_pru = codificar(prueba)                         # formas: (1000, 24) y (1000, 11)
def con_inicio(y):
    return torch.cat([torch.full((len(y), 1), i_sal[INI]), y[:, :-1]], dim=1)
def a_texto(fila):
    return ''.join(voc_sal[i] for i in fila.tolist()).split(FIN)[0]
print(entreno[0], '->', x_ent[0].tolist()[-8:], '...')
print('entrada:', tuple(x_ent.shape), '· salida:', tuple(y_ent.shape))

# %% 3 · Sin atención: el resumen en un solo vector
class Codificador(nn.Module):
    def __init__(self, n_h):
        super().__init__()
        self.emb = nn.Embedding(len(voc_ent), 16)
        self.gru = nn.GRU(16, n_h, batch_first=True)
    def forward(self, x):
        estados, h = self.gru(self.emb(x))               # estados: (lote, 24, n_h) · h: (1, lote, n_h)
        return estados, h

class Decodificador(nn.Module):                          # el de ia-3.2.4: solo recibe h
    def __init__(self, n_h):
        super().__init__()
        self.emb = nn.Embedding(len(voc_sal), 16)
        self.gru = nn.GRU(16, n_h, batch_first=True)
        self.salida = nn.Linear(n_h, len(voc_sal))
    def forward(self, y_previo, estados, x, h):
        z, h = self.gru(self.emb(y_previo), h)
        return self.salida(z), h, None

def entrenar(Dec, n_h=64, pasos=1500, semilla=0):
    torch.manual_seed(semilla)
    cod, dec = Codificador(n_h), Dec(n_h)
    params = list(cod.parameters()) + list(dec.parameters())
    opt = torch.optim.Adam(params, lr=0.005)
    g = torch.Generator().manual_seed(semilla)
    for paso in range(1, pasos + 1):
        idx = torch.randint(0, len(x_ent), (128,), generator=g)
        estados, h = cod(x_ent[idx])
        logits, _, _ = dec(con_inicio(y_ent[idx]), estados, x_ent[idx], h)
        perdida = nn.functional.cross_entropy(logits.transpose(1, 2), y_ent[idx])
        opt.zero_grad()
        perdida.backward()
        nn.utils.clip_grad_norm_(params, 1.0)
        opt.step()
        if paso % 300 == 0:
            print(f'paso {paso:4d} · pérdida {perdida.item():.4f} · fechas exactas en prueba {exactas(cod, dec):.1%}')
    return cod, dec

def traducir(cod, dec, x, pasos=11):
    with torch.no_grad():
        estados, h = cod(x)
        previo, salida, mapas = torch.full((len(x), 1), i_sal[INI]), [], []
        for _ in range(pasos):
            logits, h, alfa = dec(previo, estados, x, h)
            previo = logits[:, -1].argmax(-1, keepdim=True)
            salida.append(previo)
            mapas.append(alfa)
    return torch.cat(salida, dim=1), mapas

def exactas(cod, dec):
    pred, _ = traducir(cod, dec, x_pru)
    return np.mean([a_texto(p) == s for p, (_, s) in zip(pred, prueba)])

cod0, dec0 = entrenar(Decodificador)

# %% 4 · La capa de atención
class Atencion(nn.Module):
    def __init__(self, n_h):
        super().__init__()
        self.W = nn.Linear(n_h, n_h, bias=False)         # aprende qué buscar
    def forward(self, s, estados, x):                    # s: (lote, n_h) · estados: (lote, 24, n_h)
        puntos = torch.bmm(estados, self.W(s).unsqueeze(2)).squeeze(2)   # forma: (lote, 24)
        puntos = puntos.masked_fill(x == 0, float('-inf'))   # el relleno no cuenta
        alfa = torch.softmax(puntos, dim=1)              # pesos: cada fila suma 1
        contexto = torch.bmm(alfa.unsqueeze(1), estados).squeeze(1)      # forma: (lote, n_h)
        return contexto, alfa

torch.manual_seed(0)
cod_p, at = Codificador(64), Atencion(64)
estados, h = cod_p(x_ent[:5])
contexto, alfa = at(h[0], estados, x_ent[:5])
print('estados:', tuple(estados.shape), '· contexto:', tuple(contexto.shape), '· pesos:', tuple(alfa.shape))
print('suma de cada fila de pesos:', alfa.sum(1).detach().numpy().round(4))
print('pesos en el relleno de la primera fecha:', alfa[0, :4].detach().numpy())

# %% 5 · El decodificador con atención
class DecodificadorAtento(nn.Module):
    def __init__(self, n_h):
        super().__init__()
        self.emb = nn.Embedding(len(voc_sal), 16)
        self.atencion = Atencion(n_h)
        self.celda = nn.GRUCell(16 + n_h, n_h)           # recibe la letra anterior y el contexto
        self.salida = nn.Linear(2 * n_h, len(voc_sal))
    def forward(self, y_previo, estados, x, h):
        s, logits, mapas = h[0], [], []
        for t in range(y_previo.shape[1]):               # un paso de salida cada vez
            contexto, alfa = self.atencion(s, estados, x)    # mirar la entrada entera
            s = self.celda(torch.cat([self.emb(y_previo[:, t]), contexto], 1), s)
            logits.append(self.salida(torch.cat([s, contexto], 1)))
            mapas.append(alfa)
        return torch.stack(logits, 1), s.unsqueeze(0), torch.stack(mapas, 1)

cod1, dec1 = entrenar(DecodificadorAtento)

# %% 6 · El examen: con y sin atención
def errores_por_posicion(cod, dec):
    pred, _ = traducir(cod, dec, x_pru)
    cuenta = np.zeros(10, dtype=int)
    for p, (_, s) in zip(pred, prueba):
        cuenta += np.array([a != b for a, b in zip((a_texto(p) + '?' * 10)[:10], s)])
    return cuenta
print(f'sin atención: {exactas(cod0, dec0):.1%} · con atención: {exactas(cod1, dec1):.1%}')
print('posición:      ' + ' '.join(f'{c:>3s}' for c in 'AAAA-MM-DD'))
print('sin atención:  ' + ' '.join(f'{v:3d}' for v in errores_por_posicion(cod0, dec0)))
print('con atención:  ' + ' '.join(f'{v:3d}' for v in errores_por_posicion(cod1, dec1)))
print('parámetros · sin:', sum(p.numel() for m in (cod0, dec0) for p in m.parameters()),
      '· con:', sum(p.numel() for m in (cod1, dec1) for p in m.parameters()))

# %% 7 · El mapa de atención de una fecha
import matplotlib.pyplot as plt

def mapa(texto):
    x, _ = codificar([(texto, '0000-00-00')])
    pred, mapas = traducir(cod1, dec1, x)
    salida = a_texto(pred[0])
    alfa = torch.cat(mapas, 1)[0, :len(salida) + 1, L_ENT - len(texto):]   # sin el relleno
    return salida, alfa.numpy()

salida, alfa = mapa('25 de diciembre de 1999')
print('25 de diciembre de 1999 ->', salida)
plt.figure(figsize=(8, 4))
plt.imshow(alfa, cmap='Blues', vmin=0, vmax=1)
plt.xticks(range(len('25 de diciembre de 1999')), list('25 de diciembre de 1999'))
plt.yticks(range(len(salida) + 1), list(salida) + ['fin'])
plt.xlabel('entrada (lo que mira)')
plt.ylabel('salida (lo que escribe)')
plt.colorbar(label='peso de atención')
plt.show()

# %% 8 · ¿Mira el día, el mes y el año cuando toca?
_, mapas = traducir(cod1, dec1, x_pru)
A = torch.cat(mapas, 1).numpy()                          # forma: (1000, 11, 24)
masa = np.zeros((4, 3))                                  # filas: año, mes y las dos cifras del día
for k, (e, _) in enumerate(prueba):
    dia, _, mes, _, anio = e.split(' ')
    r = L_ENT - len(e)                                   # dónde empieza la fecha tras el relleno
    trozos = [(r + len(e) - 4, r + len(e)),              # el año: las 4 últimas letras
              (r + len(dia) + 4, r + len(dia) + 4 + len(mes)),   # el mes, tras «d de »
              (r, r + len(dia))]                         # el día: lo primero
    for fila, cols in enumerate([range(0, 4), range(5, 7), [8], [9]]):
        for j, (a, b) in enumerate(trozos):
            masa[fila, j] += A[k, list(cols), a:b].sum() / len(cols) / len(prueba)
print('                  mira el año · mira el mes · mira el día')
for nombre, fila in zip(['escribe el año', 'escribe el mes', 'día, 1.ª cifra', 'día, 2.ª cifra'], masa):
    print(f'{nombre:16s}  ' + ' '.join(f'{v:13.2f}' for v in fila))

# %% 9 · Un error frecuente: la softmax en el eje equivocado
puntos = torch.randn(2, 24)                              # dos fechas, 24 posiciones
mal = torch.softmax(puntos, dim=0)                       # normaliza entre fechas, no entre posiciones
bien = torch.softmax(puntos, dim=1)
print('suma por fila · mal:', mal.sum(1).numpy().round(3), '· bien:', bien.sum(1).numpy().round(3))
try:
    torch.bmm(bien, torch.randn(2, 24, 64))              # falta unsqueeze(1): bien es (2, 24)
except RuntimeError as error:
    print('RuntimeError:', error)

# Clase ia-3.5.1 · Redes neuronales de grafos

# %% 1 · El club de kárate como matriz de adyacencia
import networkx as nx
import numpy as np

G = nx.karate_club_graph()                     # el grafo de Zachary, incluido en networkx
n = G.number_of_nodes()
print('nodos:', n, '· aristas:', G.number_of_edges())

A = nx.to_numpy_array(G, weight=None)          # 1 si hay arista, 0 si no; forma: (34, 34)
print('forma de A:', A.shape, '· simétrica:', np.array_equal(A, A.T))
grado = A.sum(axis=1)                          # vecinos de cada nodo; forma: (34,)
print('grado del nodo 0:', int(grado[0]), '· del nodo 33:', int(grado[33]))

club = [G.nodes[i]['club'] for i in range(n)]  # el bando que eligió cada miembro
y = np.array([0 if c == 'Mr. Hi' else 1 for c in club])   # forma: (34,)
print('Mr. Hi:', int((y == 0).sum()), '· Officer:', int((y == 1).sum()))

# %% 2 · Dibujar el grafo
import matplotlib.pyplot as plt

pos = nx.spring_layout(G, seed=3)              # posiciones para dibujar (semilla fija)
colores = ['tab:blue' if c == 0 else 'tab:orange' for c in y]
plt.figure(figsize=(7, 5))
nx.draw_networkx_edges(G, pos, alpha=0.3)
nx.draw_networkx_nodes(G, pos, node_color=colores, node_size=260)
nx.draw_networkx_labels(G, pos, font_size=8)
plt.title('Club de kárate: azul = Mr. Hi, naranja = Officer')
plt.axis('off')
plt.show()

# %% 3 · Una ronda de paso de mensajes a mano
# Grafo diminuto: 0-1, 0-2, 1-2, 2-3 (inventado para el ejemplo)
A4 = np.array([[0, 1, 1, 0],
               [1, 0, 1, 0],
               [1, 1, 0, 1],
               [0, 0, 1, 0]], dtype=float)     # forma: (4, 4)
H4 = np.array([[1.0], [0.0], [0.0], [4.0]])    # un número por nodo; forma: (4, 1)

A4t = A4 + np.eye(4)                           # cada nodo también se escucha a sí mismo
d = A4t.sum(axis=1)                            # grados con el bucle propio: [3, 3, 4, 2]
D_inv_raiz = np.diag(1 / np.sqrt(d))           # forma: (4, 4)
A4n = D_inv_raiz @ A4t @ D_inv_raiz            # adyacencia normalizada
print('grados:', d)
print('A normalizada:\n', A4n.round(3))
print('mensajes recibidos:', (A4n @ H4).ravel().round(3))

# %% 4 · Una capa de convolución de grafos en PyTorch
import torch
import torch.nn as nn

def normalizar(A):
    """Devuelve D^-1/2 (A + I) D^-1/2 como tensor."""
    At = torch.tensor(A, dtype=torch.float32) + torch.eye(len(A))
    d_raiz = At.sum(dim=1).pow(-0.5)           # 1/raíz del grado; forma: (n,)
    return d_raiz[:, None] * At * d_raiz[None, :]

class CapaGCN(nn.Module):
    def __init__(self, entrada, salida):
        super().__init__()
        self.lineal = nn.Linear(entrada, salida, bias=False)   # la matriz W
    def forward(self, A_norm, H):
        return A_norm @ self.lineal(H)          # mezclar vecinos de H·W

torch.manual_seed(0)
A_norm = normalizar(A)                          # forma: (34, 34)
X = torch.eye(n)                                # sin datos de los nodos: cada uno, su «carné»
capa = CapaGCN(n, 4)
print('salida de la capa:', capa(A_norm, X).shape)
print('parámetros:', sum(p.numel() for p in capa.parameters()))

# %% 5 · Clasificar a los miembros con solo dos etiquetas
class GCN(nn.Module):
    def __init__(self, entrada, oculta, clases):
        super().__init__()
        self.c1 = CapaGCN(entrada, oculta)
        self.c2 = CapaGCN(oculta, 2)            # 2 números por nodo: los podremos dibujar
        self.salida = nn.Linear(2, clases)
    def forward(self, A_norm, H):
        H = torch.tanh(self.c1(A_norm, H))
        Z = torch.tanh(self.c2(A_norm, H))      # el «embedding» de cada nodo; forma: (34, 2)
        return self.salida(Z), Z

etiq = torch.tensor(y)                          # forma: (34,)
conocidos = torch.tensor([0, 33])               # solo sabemos el bando del instructor y del presidente
resto = torch.tensor([i for i in range(n) if i not in (0, 33)])

torch.manual_seed(0)
modelo = GCN(n, 8, 2)
opt = torch.optim.Adam(modelo.parameters(), lr=0.02)
for epoca in range(201):
    logits, Z = modelo(A_norm, X)
    perdida = nn.functional.cross_entropy(logits[conocidos], etiq[conocidos])
    opt.zero_grad(); perdida.backward(); opt.step()
    if epoca % 50 == 0:
        acierto = (logits[resto].argmax(1) == etiq[resto]).float().mean()
        print(f'época {epoca:3d} · pérdida {perdida.item():.3f} · acierto en los otros 32: {acierto:.3f}')
fallos = [i for i in range(n) if logits[i].argmax() != etiq[i]]
print('nodos mal clasificados:', fallos)

# %% 6 · La misma red sin mirar el grafo
torch.manual_seed(0)
sin_grafo = GCN(n, 8, 2)
opt = torch.optim.Adam(sin_grafo.parameters(), lr=0.02)
identidad = torch.eye(n)                        # «grafo» sin aristas: cada nodo solo se ve a sí mismo
for epoca in range(201):
    logits, _ = sin_grafo(identidad, X)
    perdida = nn.functional.cross_entropy(logits[conocidos], etiq[conocidos])
    opt.zero_grad(); perdida.backward(); opt.step()
acierto = (logits[resto].argmax(1) == etiq[resto]).float().mean()
print(f'sin grafo · pérdida {perdida.item():.3f} · acierto en los otros 32: {acierto:.3f}')

# %% 7 · Propagar las dos etiquetas sin entrenar nada
h = np.zeros(n)                                 # forma: (34,)
h[0], h[33] = 1.0, -1.0                         # +1 = Mr. Hi, -1 = Officer
An = A_norm.numpy()
for k in range(1, 6):
    h = An @ h                                  # una ronda de paso de mensajes
    sin_decidir = int((h[resto] == 0).sum())    # nodos a los que aún no llegó nada
    pred = np.where(h > 0, 0, 1)
    bien = (pred == y) & (h != 0)               # los «sin decidir» cuentan como fallo
    acierto = bien[resto].mean()
    print(f'rondas {k} · sin decidir {sin_decidir} · acierto en los otros 32: {acierto:.3f}')
print('fallos con 5 rondas:', [int(i) for i in resto if not bien[i]])

# %% 8 · Dibujar los embeddings aprendidos
with torch.no_grad():
    _, Z = modelo(A_norm, X)                    # forma: (34, 2)
Z = Z.numpy()
plt.figure(figsize=(6, 5))
plt.scatter(Z[:, 0], Z[:, 1], c=colores, s=70, edgecolors='k')
for i in (0, 33, 2, 8):                          # los conocidos y los dos fallos
    plt.annotate(str(i), Z[i], fontsize=11, xytext=(6, 6), textcoords='offset points')
plt.xlabel('componente 1 del embedding')
plt.ylabel('componente 2 del embedding')
plt.title('Cada punto es un miembro, coloreado por su bando real')
plt.show()

# %% 9 · Multiplicar en el orden equivocado [error]
H = capa.lineal(X)                              # forma: (34, 4)
print((H @ A_norm).shape)                       # debería ser A_norm @ H

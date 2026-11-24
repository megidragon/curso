# Clase ia-3.1.3 · Redes muy profundas: VGG, ResNet y las conexiones residuales

# %% 1 · Un bloque residual
import numpy as np
import torch
from torch import nn
import torch.nn.functional as F

class Bloque(nn.Module):
    def __init__(self, entrada, salida, paso=1, residual=True, normalizar=True):
        super().__init__()
        self.residual = residual
        norma = nn.BatchNorm2d if normalizar else (lambda c: nn.Identity())
        self.conv1 = nn.Conv2d(entrada, salida, 3, stride=paso, padding=1)
        self.norma1 = norma(salida)
        self.conv2 = nn.Conv2d(salida, salida, 3, padding=1)
        self.norma2 = norma(salida)
        if paso == 1 and entrada == salida:
            self.atajo = nn.Identity()                 # el atajo no hace nada: copia x
        else:                                          # si cambia la forma, un filtro 1×1 la ajusta
            self.atajo = nn.Conv2d(entrada, salida, 1, stride=paso)

    def forward(self, x):
        f = self.norma2(self.conv2(F.relu(self.norma1(self.conv1(x)))))   # F(x): la corrección
        if self.residual:
            f = f + self.atajo(x)                      # la suma de la conexión residual
        return F.relu(f)

torch.manual_seed(0)
b = Bloque(16, 16)
x = torch.rand(2, 16, 8, 8)                            # forma: (2, 16, 8, 8), valores positivos
print('entrada', tuple(x.shape), '-> salida', tuple(b(x).shape))
with torch.no_grad():
    b.norma2.weight.zero_()                            # la última normalización multiplica por 0
    b.norma2.bias.zero_()                              # y no suma nada: F(x) = 0
print('con F(x) = 0, ¿salida = entrada?', torch.allclose(b(x), x))
print('bloque que reduce:', tuple(Bloque(16, 32, paso=2)(x).shape))

# %% 2 · Una red entera: plana o residual
def red(bloques_por_etapa=3, residual=True, normalizar=True, anchos=(8, 16, 32)):
    capas = [nn.Conv2d(3, anchos[0], 3, padding=1),
             nn.BatchNorm2d(anchos[0]) if normalizar else nn.Identity(), nn.ReLU()]
    entrada = anchos[0]
    for etapa, salida in enumerate(anchos):
        for i in range(bloques_por_etapa):
            paso = 2 if (i == 0 and etapa > 0) else 1  # al empezar cada etapa, el lado se reduce a la mitad
            capas.append(Bloque(entrada, salida, paso, residual, normalizar))
            entrada = salida
    capas += [nn.AdaptiveAvgPool2d(1), nn.Flatten(), nn.Linear(entrada, 10)]
    return nn.Sequential(*capas)

def capas_con_pesos(modelo):                           # convoluciones de 3×3 y capas densas
    return sum((isinstance(m, nn.Conv2d) and m.kernel_size == (3, 3)) or isinstance(m, nn.Linear)
               for m in modelo.modules())

torch.manual_seed(0)
plana, residual = red(residual=False), red(residual=True)
print('capas con pesos (sin contar los atajos 1×1):', capas_con_pesos(plana))
print('parámetros · plana:', sum(p.numel() for p in plana.parameters()),
      '· residual:', sum(p.numel() for p in residual.parameters()))

# %% 3 · ¿Llega el gradiente a la primera capa?
cifar = np.load('cifar10.npz')
x_ent = torch.from_numpy(cifar['x_entreno']).float().permute(0, 3, 1, 2) / 255   # forma: (5000, 3, 32, 32)
y_ent = torch.from_numpy(cifar['y_entreno']).long()
x_pru = torch.from_numpy(cifar['x_prueba']).float().permute(0, 3, 1, 2) / 255    # forma: (1000, 3, 32, 32)
y_pru = torch.from_numpy(cifar['y_prueba']).long()
media, desv = x_ent.mean(dim=(0, 2, 3), keepdim=True), x_ent.std(dim=(0, 2, 3), keepdim=True)
x_ent, x_pru = (x_ent - media) / desv, (x_pru - media) / desv   # cada canal con media 0 y desviación 1

def gradiente_primera_capa(modelo):
    modelo.zero_grad()
    F.cross_entropy(modelo(x_ent[:100]), y_ent[:100]).backward()
    return modelo[0].weight.grad.norm().item()

print('norma del gradiente en la primera capa, sin normalización por lotes:')
for n in [1, 3, 9]:
    torch.manual_seed(0)
    p = gradiente_primera_capa(red(n, residual=False, normalizar=False))
    torch.manual_seed(0)
    r = gradiente_primera_capa(red(n, residual=True, normalizar=False))
    print(f'  {6 * n + 2:2d} capas · plana {p:.1e} · residual {r:.1e}')

# %% 4 · Entrenar las dos redes de veinte capas
def entrenar(modelo, epocas, semilla=0):
    g = torch.Generator().manual_seed(semilla)
    opt = torch.optim.Adam(modelo.parameters(), lr=1e-3)
    historia = []
    for epoca in range(epocas):
        modelo.train()
        orden, total = torch.randperm(len(y_ent), generator=g), 0.0
        for i in range(0, len(y_ent), 100):            # lotes de 100
            idx = orden[i:i + 100]
            opt.zero_grad()
            perdida = F.cross_entropy(modelo(x_ent[idx]), y_ent[idx])
            perdida.backward()
            opt.step()
            total += perdida.item() * len(idx)
        modelo.eval()
        with torch.no_grad():
            acierto = (modelo(x_pru).argmax(dim=1) == y_pru).float().mean().item()
        historia.append((total / len(y_ent), acierto))
    return historia

torch.manual_seed(0)
h_plana = entrenar(red(3, residual=False), epocas=6)
torch.manual_seed(0)
h_res = entrenar(red(3, residual=True), epocas=6)
for e in range(6):
    print(f'época {e + 1} · pérdida de entreno: plana {h_plana[e][0]:.2f}, residual {h_res[e][0]:.2f}'
          f' · acierto en prueba: plana {h_plana[e][1]:.2f}, residual {h_res[e][1]:.2f}')

# %% 5 · Las curvas, lado a lado
import matplotlib.pyplot as plt

fig, (a1, a2) = plt.subplots(1, 2, figsize=(10, 3.6))
epocas = range(1, 7)
a1.plot(epocas, [h[0] for h in h_plana], 'o-', label='plana, 20 capas')
a1.plot(epocas, [h[0] for h in h_res], 's-', label='residual, 20 capas')
a1.set_xlabel('época'); a1.set_ylabel('pérdida de entrenamiento'); a1.legend()
a2.plot(epocas, [h[1] for h in h_plana], 'o-', label='plana')
a2.plot(epocas, [h[1] for h in h_res], 's-', label='residual')
a2.set_xlabel('época'); a2.set_ylabel('acierto en prueba'); a2.legend()
plt.tight_layout()
plt.show()

# %% 6 · Sin normalización por lotes
torch.manual_seed(0)
h_plana_sn = entrenar(red(3, residual=False, normalizar=False), epocas=4)
torch.manual_seed(0)
h_res_sn = entrenar(red(3, residual=True, normalizar=False), epocas=4)
print('pérdida de entreno, plana:   ', [round(h[0], 3) for h in h_plana_sn])
print('pérdida de entreno, residual:', [round(h[0], 3) for h in h_res_sn])
print('acierto final · plana', round(h_plana_sn[-1][1], 2), '· residual', round(h_res_sn[-1][1], 2))
print('ln(10) =', round(float(np.log(10)), 4))

# %% 7 · VGG-16 y ResNet-18, solo la arquitectura
from torchvision import models

for nombre, constructor in [('VGG-16', models.vgg16), ('ResNet-18', models.resnet18)]:
    m = constructor(weights=None)                      # sin pesos entrenados: no descarga nada
    print(f'{nombre:9s} {sum(p.numel() for p in m.parameters()):>12,d} parámetros')

# %% 8 · El atajo necesita la misma forma
f_x = torch.rand(1, 32, 16, 16)                        # salida del bloque: 32 canales de 16×16
x = torch.rand(1, 16, 32, 32)                          # entrada: 16 canales de 32×32
try:
    f_x + x
except RuntimeError as error:
    print('RuntimeError:', error)
ajuste = nn.Conv2d(16, 32, kernel_size=1, stride=2)    # el arreglo: un filtro 1×1 con paso 2
print('con el atajo 1×1:', tuple((f_x + ajuste(x)).shape))

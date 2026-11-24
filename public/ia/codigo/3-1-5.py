# Clase ia-3.1.5 · Más allá de clasificar: detectar y segmentar

# %% 1 · La intersección sobre la unión, a mano
def iou(a, b):                                        # cajas como (x1, y1, x2, y2)
    ancho = max(0, min(a[2], b[2]) - max(a[0], b[0]))   # solape en horizontal
    alto = max(0, min(a[3], b[3]) - max(a[1], b[1]))    # solape en vertical
    inter = ancho * alto
    area_a = (a[2] - a[0]) * (a[3] - a[1])
    area_b = (b[2] - b[0]) * (b[3] - b[1])
    return inter / (area_a + area_b - inter)           # la unión no cuenta dos veces el solape

real = (2, 2, 6, 6)                                   # la caja correcta: 4×4
predicha = (3, 3, 7, 7)                               # la del detector, desplazada 1 en cada eje
print('IoU:', round(iou(real, predicha), 4))
print('idéntica:', iou(real, real), '· separada:', iou(real, (10, 10, 12, 12)),
      '· dentro:', iou(real, (3, 3, 5, 5)))

# %% 2 · Lo mismo con torchvision
import torch
from torchvision.ops import box_iou

cajas_a = torch.tensor([real], dtype=torch.float)                     # forma: (1, 4)
cajas_b = torch.tensor([predicha, real, (10, 10, 12, 12)], dtype=torch.float)   # forma: (3, 4)
print(box_iou(cajas_a, cajas_b))                      # forma: (1, 3): cada par a-b

# %% 3 · Un detector preentrenado
import numpy as np
from skimage import data
from torchvision.models import detection

pesos_det = detection.SSDLite320_MobileNet_V3_Large_Weights.COCO_V1
detector = detection.ssdlite320_mobilenet_v3_large(weights=pesos_det)   # 13.4 MB la primera vez
detector.eval()
categorias = pesos_det.meta['categories']
print('categorías de COCO:', len(categorias), '· por ejemplo:', categorias[1:9])

def detectar(imagen, umbral=0.5):                     # imagen: uint8 (alto, ancho, 3)
    x = torch.from_numpy(imagen).permute(2, 0, 1).float() / 255   # (3, alto, ancho), valores en [0, 1]
    with torch.no_grad():
        salida = detector([x])[0]                     # una lista de imágenes -> una lista de resultados
    quedan = salida['scores'] > umbral
    return salida['boxes'][quedan], salida['labels'][quedan], salida['scores'][quedan]

astronauta = data.astronaut()                         # forma: (512, 512, 3)
cajas, etiquetas, puntos = detectar(astronauta)
for c, e, p in zip(cajas, etiquetas, puntos):
    print(f'{categorias[e]:10s} confianza {p:.2f} · caja {[round(v) for v in c.tolist()]}')

# %% 4 · Dibujar las cajas
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle

fotos = {'astronaut()': astronauta, 'coffee()': data.coffee(), 'chelsea()': data.chelsea()}
fig, ejes = plt.subplots(1, 3, figsize=(13, 4.2))
for eje, (nombre, img) in zip(ejes, fotos.items()):
    eje.imshow(img)
    for c, e, p in zip(*detectar(img)):
        x1, y1, x2, y2 = c.tolist()
        eje.add_patch(Rectangle((x1, y1), x2 - x1, y2 - y1, fill=False, color='yellow', linewidth=2))
        eje.text(x1, y1 - 5, f'{categorias[e]} {p:.2f}', color='black', backgroundcolor='yellow', fontsize=8)
    eje.set_title(nombre, fontsize=9)
    eje.axis('off')
plt.show()

# %% 5 · Muchas cajas para el mismo objeto: supresión de no máximos
from torchvision.ops import nms

candidatas = torch.tensor([[100, 100, 200, 220],      # cuatro cajas sobre el mismo objeto…
                           [105, 95, 205, 215],
                           [95, 110, 190, 225],
                           [110, 105, 210, 230],
                           [300, 50, 380, 150]],      # …y una sobre otro
                          dtype=torch.float)
confianzas = torch.tensor([0.90, 0.85, 0.80, 0.60, 0.75])
print('IoU de la mejor con las demás:', box_iou(candidatas[:1], candidatas).round(decimals=2))
print('se quedan las cajas:', nms(candidatas, confianzas, iou_threshold=0.5).tolist())

# %% 6 · Un segmentador preentrenado
from torch import nn
from torchvision.models import segmentation

pesos_seg = segmentation.LRASPP_MobileNet_V3_Large_Weights.COCO_WITH_VOC_LABELS_V1
segmentador = segmentation.lraspp_mobilenet_v3_large(weights=pesos_seg)   # 12.5 MB la primera vez
segmentador.eval()
clases = pesos_seg.meta['categories']
print('clases:', len(clases), clases[:6], '…')

preparar = pesos_seg.transforms()                     # el preprocesado de la documentación
x = preparar(torch.from_numpy(astronauta).permute(2, 0, 1)).unsqueeze(0)   # forma: (1, 3, 520, 520)
with torch.no_grad():
    puntuaciones = segmentador(x)['out']              # forma: (1, 21, 520, 520): una por clase y píxel
print('forma de la salida:', tuple(puntuaciones.shape))
puntuaciones = nn.functional.interpolate(puntuaciones, size=(512, 512), mode='bilinear')   # al tamaño de la foto
mapa = puntuaciones[0].argmax(dim=0)                  # forma: (512, 512): la clase ganadora de cada píxel
for k in mapa.unique().tolist():
    print(f'  {clases[k]:12s} {(mapa == k).float().mean().item():.1%} de los píxeles')

# %% 7 · La máscara sobre la foto
persona = (mapa == clases.index('person')).numpy()   # forma: (512, 512), True donde hay persona
fig, ejes = plt.subplots(1, 2, figsize=(9, 4.5))
ejes[0].imshow(astronauta); ejes[0].set_title('foto', fontsize=9)
ejes[1].imshow(astronauta); ejes[1].imshow(np.where(persona, 1.0, np.nan), alpha=0.5, cmap='autumn')
ejes[1].set_title('píxeles clasificados como «person»', fontsize=9)
for eje in ejes:
    eje.axis('off')
plt.show()

# %% 8 · ¿Coinciden el detector y el segmentador?
filas, cols = np.nonzero(persona)
caja_mascara = (cols.min(), filas.min(), cols.max() + 1, filas.max() + 1)   # la caja que encierra la máscara
caja_detector = cajas[etiquetas == categorias.index('person')][0].tolist()
print('caja de la máscara: ', [round(v) for v in caja_mascara])
print('caja del detector:  ', [round(v) for v in caja_detector])
print('IoU entre las dos:', round(iou(caja_mascara, caja_detector), 3))

# %% 9 · El esqueleto de una U-Net
class MiniUNet(nn.Module):
    def __init__(self, clases=2):
        super().__init__()
        bloque = lambda e, s: nn.Sequential(nn.Conv2d(e, s, 3, padding=1), nn.ReLU(), nn.Conv2d(s, s, 3, padding=1), nn.ReLU())
        self.baja1, self.baja2, self.fondo = bloque(3, 16), bloque(16, 32), bloque(32, 64)
        self.reducir = nn.MaxPool2d(2)
        self.ampliar = nn.Upsample(scale_factor=2)    # duplica alto y ancho
        self.sube2, self.sube1 = bloque(64 + 32, 32), bloque(32 + 16, 16)
        self.salida = nn.Conv2d(16, clases, 1)        # una puntuación por clase en cada píxel

    def forward(self, x):
        a = self.baja1(x)                                         # se guarda para el puente
        b = self.baja2(self.reducir(a))                           # se guarda para el puente
        c = self.fondo(self.reducir(b))
        d = self.sube2(torch.cat([self.ampliar(c), b], dim=1))    # puente: se pegan los canales
        e = self.sube1(torch.cat([self.ampliar(d), a], dim=1))
        for nombre, t in zip(['baja1', 'baja2', 'fondo', 'sube2', 'sube1'], [a, b, c, d, e]):
            print(f'{nombre:6s} {tuple(t.shape)}')
        return self.salida(e)

torch.manual_seed(0)
print('salida', tuple(MiniUNet()(torch.rand(1, 3, 64, 64)).shape))

# %% 10 · Dos errores típicos
try:
    detector(torch.from_numpy(astronauta))            # la foto tal cual: (512, 512, 3) y en uint8
except Exception as error:
    print(type(error).__name__ + ':', error)
caja_xywh = (2, 2, 4, 4)                              # (x, y, ancho, alto): ¡otro formato!
print('IoU tomando (x, y, ancho, alto) por (x1, y1, x2, y2):', round(iou(caja_xywh, predicha), 4))

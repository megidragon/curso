# Clase ia-2.4.1 · Tensores y derivación automática

# %% 1 · Del array al tensor
import numpy as np
import torch

t = torch.tensor([[1.0, 2.0, 3.0],
                  [4.0, 5.0, 6.0]])     # forma: (2, 3)
print(t)
print('forma:', t.shape, '· tipo:', t.dtype, '· dispositivo:', t.device)
print('suma de cada columna:', t.sum(dim=0))       # forma: (3,)
print('media de todo:', t.mean().item())           # .item() saca el número de Python
v = torch.tensor([1.0, 0.0, -1.0])                 # forma: (3,)
print('producto matriz por vector:', t @ v)        # forma: (2,)
print('lo mismo en NumPy:', np.array(t.tolist()) @ np.array([1.0, 0.0, -1.0]))

# %% 2 · El puente con NumPy
a = np.array([1.0, 2.0, 3.0])                      # forma: (3,)
compartido = torch.from_numpy(a)                   # comparte la memoria con a
copia = torch.tensor(a)                            # hace una copia aparte
a[0] = 100.0                                       # cambiamos el array original
print('from_numpy:', compartido)
print('tensor    :', copia)
de_vuelta = copia.numpy()                          # de tensor a array (sin copiar)
print(type(de_vuelta), de_vuelta)
print('entero por defecto:', torch.tensor([1, 2]).dtype, '· real por defecto:', torch.tensor([1.0]).dtype)

# %% 3 · El grafo de ia-2.2.1, sin derivar a mano
a = torch.tensor(2.0, requires_grad=True)
b = torch.tensor(-3.0, requires_grad=True)
c = torch.tensor(10.0, requires_grad=True)
e = a * b                                          # primer nodo: -6
d = e + c                                          # segundo nodo: 4
f = d ** 2                                         # salida: 16
print('f =', f.item(), '· f recuerda su origen:', f.grad_fn.name())
f.backward()                                       # recorre el grafo hacia atrás
print('df/da =', a.grad.item(), ' df/db =', b.grad.item(), ' df/dc =', c.grad.item())
# la regla de la cadena a mano: df/dd = 2·d, y d depende de a a través de a·b
dd = 2 * (2.0 * -3.0 + 10.0)
print('a mano:  ', dd * -3.0, '        ', dd * 2.0, '        ', dd * 1.0)

# %% 4 · Los gradientes se acumulan
a.grad.zero_()                                     # empezamos desde cero
for vuelta in range(1, 4):
    f = (a * b + c) ** 2                           # mismo cálculo, grafo nuevo
    f.backward()
    print(f'vuelta {vuelta}: a.grad = {a.grad.item()}')
a.grad.zero_()                                     # ponemos el gradiente a cero
f = (a * b + c) ** 2
f.backward()
print('tras poner a cero y repetir:', a.grad.item())

# %% 5 · Los pisos de ia-1.1.2, sin escribir ninguna derivada
rng = np.random.default_rng(0)                     # la misma semilla que en ia-1.1.2
n = 50
metros = np.round(rng.uniform(40, 120, n))         # forma: (50,)
precio = np.round(1.8 * metros + 30 + rng.normal(0, 15, n), 1)  # forma: (50,)
x = torch.tensor(metros / 100)                     # forma: (50,); float64, como NumPy
y = torch.tensor(precio)                           # forma: (50,)

w = torch.tensor(0.0, dtype=torch.float64, requires_grad=True)
b = torch.tensor(0.0, dtype=torch.float64, requires_grad=True)
tasa, historial = 0.5, []
for epoca in range(1000):
    perdida = torch.mean((w * x + b - y) ** 2)     # error cuadrático medio
    historial.append(perdida.item())
    perdida.backward()                             # PyTorch calcula d/dw y d/db
    with torch.no_grad():                          # la actualización no se apunta en el grafo
        w -= tasa * w.grad
        b -= tasa * b.grad
    w.grad.zero_()                                 # imprescindible: si no, se acumulan
    b.grad.zero_()
print(f'w = {w.item():.4f}, b = {b.item():.4f}, pérdida final = {historial[-1]:.2f}')
w_exacta, b_exacta = np.polyfit(metros, precio, 1)
print(f'mínimos cuadrados: {w_exacta * 100:.4f}, {b_exacta:.4f}')

# %% 6 · La curva de pérdida
import matplotlib.pyplot as plt

plt.plot(historial)
plt.yscale('log')
plt.xlabel('época')
plt.ylabel('pérdida (ECM)')
plt.title('Regresión de los pisos con derivación automática')
plt.show()

# %% 7 · Olvidar poner los gradientes a cero
w = torch.tensor(0.0, dtype=torch.float64, requires_grad=True)
b = torch.tensor(0.0, dtype=torch.float64, requires_grad=True)
for epoca in range(1, 1001):
    perdida = torch.mean((w * x + b - y) ** 2)
    perdida.backward()
    with torch.no_grad():
        w -= tasa * w.grad
        b -= tasa * b.grad
    # aquí faltan las dos líneas .grad.zero_()
    if epoca in (1, 2, 3, 10, 100, 1000):
        print(f'época {epoca:2d}: pérdida = {perdida.item():.4g}')

# %% 8 · Apagar el registro con torch.no_grad
w = torch.tensor(1.8, requires_grad=True)
z = w * 3
print('fuera de no_grad:', z.requires_grad, z.grad_fn.name())
with torch.no_grad():
    z = w * 3
print('dentro de no_grad:', z.requires_grad, z.grad_fn)
print('con detach():', (w * 3).detach().requires_grad)

# %% 9 · Pasar a NumPy un tensor que guarda su historia [error]
w = torch.tensor([1.0, 2.0], requires_grad=True)
print((w * 2).numpy())

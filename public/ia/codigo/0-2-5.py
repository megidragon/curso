# Clase ia-0.2.5 · Probabilidad y estadística mínimas

# %% 1 · Mil tiradas de un dado
import numpy as np
import matplotlib.pyplot as plt

rng = np.random.default_rng(0)          # generador de azar con semilla 0: siempre los mismos números
tiradas = rng.integers(1, 7, size=1000) # enteros de 1 a 6 (el 7 no se incluye); forma: (1000,)
print('primeras 10 tiradas:', tiradas[:10])
for cara in range(1, 7):
    proporcion = np.mean(tiradas == cara)   # fracción de tiradas que valen «cara»
    print('cara', cara, '-> proporción', round(proporcion, 3))
print('1/6 =', round(1 / 6, 3))

# %% 2 · La proporción de seises se estabiliza
es_seis = (tiradas == 6)                 # True/False por tirada; forma: (1000,)
acumulada = np.cumsum(es_seis) / np.arange(1, 1001)   # proporción tras 1, 2, …, 1000 tiradas
for n in [10, 100, 1000]:
    print('tras', n, 'tiradas:', round(acumulada[n - 1], 3))

plt.plot(np.arange(1, 1001), acumulada, label='proporción de seises')
plt.axhline(1 / 6, color='red', linestyle='--', label='1/6')
plt.xscale('log')
plt.xlabel('número de tiradas')
plt.ylabel('proporción')
plt.legend()
plt.show()

# %% 3 · El test médico con el teorema de Bayes
p_enf = 0.001                            # 1 de cada 1000 personas está enferma (ejemplo inventado)
sensibilidad = 0.99                      # P(positivo | enfermo)
especificidad = 0.99                     # P(negativo | sano)

p_pos_si_enf = sensibilidad
p_pos_si_sano = 1 - especificidad        # falsos positivos: 1 %
p_pos = p_pos_si_enf * p_enf + p_pos_si_sano * (1 - p_enf)   # P(positivo) total
p_enf_si_pos = p_pos_si_enf * p_enf / p_pos                  # Bayes
print('P(positivo) =', round(p_pos, 5))
print('P(enfermo | positivo) =', round(p_enf_si_pos, 4))

# %% 4 · El mismo test, simulado con un millón de personas
n = 1_000_000
enfermo = rng.random(n) < p_enf          # True con probabilidad 0.001; forma: (1000000,)
azar = rng.random(n)
positivo = np.where(enfermo, azar < sensibilidad, azar < p_pos_si_sano)
print('enfermos:', enfermo.sum(), '  positivos:', positivo.sum())
print('positivos que están enfermos:', (positivo & enfermo).sum())
print('proporción de enfermos entre los positivos:', round((positivo & enfermo).sum() / positivo.sum(), 4))

# %% 5 · Media, varianza y desviación típica: a mano y con NumPy
grupo_a = np.array([5, 5, 6, 6, 7, 7])   # notas inventadas de dos grupos
grupo_b = np.array([1, 3, 6, 6, 9, 11])

media_a = np.sum(grupo_a) / len(grupo_a)
var_a = np.sum((grupo_a - media_a) ** 2) / len(grupo_a)   # media de los cuadrados de las desviaciones
print('A a mano: media', media_a, ' varianza', round(var_a, 4), ' desviación', round(np.sqrt(var_a), 4))
print('A NumPy:  media', np.mean(grupo_a), ' varianza', round(np.var(grupo_a), 4), ' desviación', round(np.std(grupo_a), 4))
print('B NumPy:  media', np.mean(grupo_b), ' varianza', round(np.var(grupo_b), 4), ' desviación', round(np.std(grupo_b), 4))

# %% 6 · Alturas como campana: muestrear de una normal
alturas = rng.normal(loc=170, scale=7, size=10_000)   # 10 000 alturas inventadas, en cm; forma: (10000,)
m, s = alturas.mean(), alturas.std()
print('media de la muestra:', round(m, 2), ' desviación:', round(s, 2))
print('fracción a menos de 1 desviación de la media:', round(np.mean(np.abs(alturas - m) < s), 4))
print('fracción a menos de 2 desviaciones:', round(np.mean(np.abs(alturas - m) < 2 * s), 4))

x = np.linspace(140, 200, 300)
campana = np.exp(-(x - 170) ** 2 / (2 * 7 ** 2)) / np.sqrt(2 * np.pi * 7 ** 2)
plt.hist(alturas, bins=40, density=True, alpha=0.6, label='10 000 alturas simuladas')
plt.plot(x, campana, 'r', label='normal, μ = 170, σ = 7')
plt.xlabel('altura (cm)')
plt.ylabel('densidad')
plt.legend()
plt.show()

# %% 7 · Muestras pequeñas y grandes
for tam in [10, 100, 1000, 100_000]:
    muestra = rng.normal(170, 7, size=tam)
    print(f'muestra de {tam:>6}: media = {muestra.mean():7.2f}   desviación = {muestra.std():5.2f}')

# %% 8 · Una desviación típica negativa [error]
print(rng.normal(170, -7, size=3))

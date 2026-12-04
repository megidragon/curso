# Clase ia-4.1.1 · La evolución como método de búsqueda
# Todo el código de la clase, en bloques. Los bloques comparten variables.

# %% 1 · El problema: una frase, un alfabeto y una aptitud
import numpy as np

ALFABETO = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ '      # 27 letras y el espacio: 28 símbolos
OBJETIVO = 'PROBAR VARIAR ELEGIR'               # la frase que queremos obtener
L = len(OBJETIVO)

def aptitud(frase):
    # cuántas posiciones coinciden con el objetivo (de 0 a L)
    return sum(1 for a, b in zip(frase, OBJETIVO) if a == b)

rng = np.random.default_rng(0)
def al_azar():
    return ''.join(rng.choice(list(ALFABETO), size=L))

x = al_azar()
print('símbolos:', len(ALFABETO), '| longitud:', L)
print('una frase al azar:', repr(x), '-> aptitud', aptitud(x))
print('el objetivo:      ', repr(OBJETIVO), '-> aptitud', aptitud(OBJETIVO))

# %% 2 · Cuántos intentos haría falta por puro azar
A = len(ALFABETO)
p_letra = 1 / A                       # acertar un símbolo concreto
p_frase = p_letra ** L                # acertar los 20 a la vez
print('p(acertar una letra)  =', round(p_letra, 4))
print('p(acertar la frase)   =', f'{p_frase:.2e}')
print('intentos esperados    =', f'{A**L:.2e}')
segundos = A**L / 1e9                 # a mil millones de intentos por segundo
print('años a 1e9 intentos/s =', f'{segundos / (3600 * 24 * 365):.1e}')

# %% 3 · La evolución en veinte líneas
def mutar(frase, tasa):
    # cada letra se cambia por una al azar con probabilidad «tasa»
    return ''.join(rng.choice(list(ALFABETO)) if rng.random() < tasa else c
                   for c in frase)

def evolucionar(n_copias=100, tasa=0.05, max_gen=1000, ver=True):
    padre = al_azar()
    historia = [aptitud(padre)]                      # mejor aptitud por generación
    gen = 0
    while aptitud(padre) < L and gen < max_gen:
        gen += 1
        hijos = [mutar(padre, tasa) for _ in range(n_copias)]   # variación
        mejor = max(hijos + [padre], key=aptitud)                # selección
        padre = mejor                                            # herencia
        historia.append(aptitud(padre))
        if ver and (gen % 10 == 0 or aptitud(padre) == L):
            print(f'gen {gen:3d}  {padre}  aptitud {aptitud(padre)}')
    return padre, gen, historia

rng = np.random.default_rng(1)
final, generaciones, hist_evo = evolucionar()
print('generaciones:', generaciones, '| frases evaluadas:', generaciones * 100)

# %% 4 · La curva de la mejor aptitud
import matplotlib.pyplot as plt

plt.figure(figsize=(6.4, 3.6))
plt.plot(hist_evo, marker='.', markersize=4)
plt.axhline(L, color='gray', linestyle='--', label='aptitud máxima (20)')
plt.xlabel('generación')
plt.ylabel('mejor aptitud')
plt.title('La frase evoluciona')
plt.legend()
plt.show()

# %% 5 · Búsqueda aleatoria y escalada de colina, con el mismo presupuesto
presupuesto = generaciones * 100                  # tantas evaluaciones como la evolución

def busqueda_aleatoria(n_eval):
    mejor, curva = 0, []
    for _ in range(n_eval):
        mejor = max(mejor, aptitud(al_azar()))    # cada intento empieza de cero
        curva.append(mejor)
    return curva

def escalada(n_eval):
    actual = al_azar()
    curva = []
    for _ in range(n_eval):
        candidato = list(actual)
        i = rng.integers(L)                       # cambiamos UNA letra al azar
        candidato[i] = rng.choice(list(ALFABETO))
        candidato = ''.join(candidato)
        if aptitud(candidato) >= aptitud(actual): # nos quedamos si no empeora
            actual = candidato
        curva.append(aptitud(actual))
    return curva

rng = np.random.default_rng(2)
curva_azar = busqueda_aleatoria(presupuesto)
curva_esc = escalada(presupuesto)
print('presupuesto:', presupuesto, 'evaluaciones')
print('búsqueda aleatoria, mejor aptitud:', curva_azar[-1])
print('escalada de colina, mejor aptitud:', curva_esc[-1],
      '| la alcanza en la evaluación', curva_esc.index(max(curva_esc)) + 1)

# %% 6 · Las tres curvas juntas, por número de evaluaciones
evals_evo = np.arange(len(hist_evo)) * 100        # la generación g ha gastado g*100
plt.figure(figsize=(6.4, 3.6))
plt.plot(evals_evo, hist_evo, label='evolución (100 copias)')
plt.plot(np.arange(1, presupuesto + 1), curva_esc, label='escalada de colina')
plt.plot(np.arange(1, presupuesto + 1), curva_azar, label='búsqueda aleatoria')
plt.xlabel('frases evaluadas')
plt.ylabel('mejor aptitud')
plt.legend()
plt.show()

# %% 7 · Exploración frente a explotación: la tasa de mutación
for tasa in [0.005, 0.02, 0.05, 0.2, 0.5]:
    gens = []
    for semilla in range(5):                      # cinco repeticiones por tasa
        rng = np.random.default_rng(100 + semilla)
        _, g, h = evolucionar(tasa=tasa, max_gen=400, ver=False)
        gens.append(g if h[-1] == L else None)
    resueltas = [g for g in gens if g is not None]
    media = round(np.mean(resueltas)) if resueltas else '-'
    print(f'tasa {tasa:5}: resueltas {len(resueltas)}/5, generaciones medias {media}')

# %% 8 · Un error frecuente: las cadenas no se pueden modificar [error]
frase = al_azar()
frase[3] = 'X'                                    # cambiar una letra «en su sitio»

# Clase ia-0.1.2 · Python esencial: listas, bucles, condiciones y funciones
# Todo el código de la clase, dividido en bloques. Los bloques comparten variables: cópialos en orden.

# %% 1 · Una lista de notas
notas = [7.5, 4.0, 9.0, 6.5, 3.5, 8.0]   # las notas de seis alumnos (datos inventados)
print(notas)
print(len(notas))          # cuántos elementos hay
print(notas[0])            # el primero: las posiciones empiezan en 0
print(notas[-1])           # el último
print(notas[1:3])          # un trozo: posiciones 1 y 2 (la 3 no entra)
notas.append(5.0)          # añadimos una nota al final
print(notas)

# %% 2 · Repetir con for: la nota media
suma = 0
for nota in notas:          # «nota» toma cada valor de la lista, uno tras otro
    suma = suma + nota      # esta línea, sangrada, se repite para cada nota
media = suma / len(notas)   # sin sangría: se ejecuta una sola vez, al acabar
print('Suma:', suma)
print('Media:', media)
print('Media redondeada:', round(media, 2))

# %% 3 · Decidir con if: aprobado o suspenso
for nota in notas:
    if nota >= 5:                       # ¿la nota llega al 5?
        print(nota, '-> aprobado')
    else:                               # si no llega
        print(nota, '-> suspenso')

# %% 4 · Tres caminos con elif
nota = 9.0
if nota < 5:
    print('suspenso')
elif nota < 7:          # solo se mira si la condición anterior fue falsa
    print('aprobado')
elif nota < 9:
    print('notable')
else:
    print('sobresaliente')

# %% 5 · Empaquetar pasos en una función
def clasificar(nota, umbral=5):
    """Devuelve 'aprobado' si la nota llega al umbral y 'suspenso' si no."""
    if nota >= umbral:
        return 'aprobado'
    return 'suspenso'

print(clasificar(7.5))            # umbral por defecto: 5
print(clasificar(4.0))
print(clasificar(6.5, umbral=7))  # con un umbral más exigente

# %% 6 · Una función que calcula la media
def media_de(valores):
    """Suma los valores y divide entre cuántos hay."""
    total = 0
    for v in valores:
        total = total + v
    return total / len(valores)

print(media_de(notas))
print(media_de([10, 20, 30]))

# %% 7 · Diccionarios: un nombre para cada dato
alumnos = {'Ana': 7.5, 'Luis': 4.0, 'Marta': 9.0}   # clave: valor
print(alumnos['Marta'])            # buscar por clave
alumnos['Pablo'] = 6.5             # añadir una pareja nueva
print(len(alumnos))
print('Luis' in alumnos, 'Eva' in alumnos)          # ¿está esta clave?
print(alumnos.get('Eva', 'sin nota'))               # buscar sin riesgo
for nombre, nota in alumnos.items():                # recorrer las parejas
    print(nombre, nota, clasificar(nota))

# %% 8 · Contar palabras de un texto
texto = """Los datos son la materia prima de la inteligencia artificial.
Un modelo aprende de los datos que le damos: si los datos son malos,
el modelo aprende mal. Por eso, antes de entrenar, miramos los datos."""
palabras = texto.lower().split()          # minúsculas y trocear por espacios
print(len(palabras), 'palabras')
cuenta = {}                               # diccionario vacío: palabra -> veces
for p in palabras:
    p = p.strip('.,:;')                   # quitar signos pegados a la palabra
    cuenta[p] = cuenta.get(p, 0) + 1      # si no estaba, empieza en 0
print(cuenta['datos'], cuenta['modelo'], cuenta['aprende'])

# %% 9 · Las palabras más frecuentes
ordenadas = sorted(cuenta, key=cuenta.get, reverse=True)   # de más a menos veces
print(ordenadas[:5])                      # las cinco primeras
for palabra in ordenadas[:5]:
    print(palabra, cuenta[palabra])

# %% 10 · Comprensión de listas
aprobadas = [n for n in notas if n >= 5]               # filtrar
dobles = [2 * n for n in [1, 2, 3]]                    # transformar
celsius = [0, 25, 37, 100]
fahrenheit = [1.8 * c + 32 for c in celsius]           # convertir de golpe
print(aprobadas)
print(dobles)
print(fahrenheit)

# %% 11 · Importar bibliotecas
import math                         # la biblioteca de matemáticas de Python
from statistics import mean         # traemos solo una función
import statistics as st             # un apodo más corto

print(math.sqrt(16))                # raíz cuadrada
print(math.pi)
print(mean(notas), st.median(notas))

# %% 12 · Error: una clave que no existe [error]
print(alumnos['Eva'])

# %% 13 · Error: falta la sangría [error]
for nota in notas:
print(nota)

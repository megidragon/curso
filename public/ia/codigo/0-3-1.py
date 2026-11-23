# Clase ia-0.3.1 · Qué es (y qué no es) la inteligencia artificial
# Un filtro de spam escrito con reglas frente a uno que aprende contando palabras.
# Todos los correos son ejemplos inventados para la clase.

# %% 1 · Los correos de ejemplo
# Cada correo es una pareja (texto, etiqueta). La etiqueta la pone una persona.
correos = [
    ("gana un premio gratis hoy", "spam"),
    ("oferta gratis solo hoy compra ya", "spam"),
    ("has ganado un premio reclama tu dinero", "spam"),
    ("dinero facil desde casa oferta", "spam"),
    ("reunion de equipo el lunes a las diez", "normal"),
    ("te envio las notas de la clase", "normal"),
    ("la cena es gratis si traes postre", "normal"),
    ("el lunes revisamos el informe del equipo", "normal"),
]
print(len(correos), "correos;", sum(1 for t, e in correos if e == "spam"), "son spam")

# %% 2 · El filtro de reglas
# Una persona escribe a mano las palabras sospechosas.
SOSPECHOSAS = ["gratis", "premio", "oferta"]

def filtro_reglas(texto):
    palabras = texto.split()                 # "gana un premio" -> ["gana", "un", "premio"]
    for p in SOSPECHOSAS:
        if p in palabras:                    # basta una palabra sospechosa
            return "spam"
    return "normal"

for texto, etiqueta in correos:
    print(f"{filtro_reglas(texto):6}  (real: {etiqueta:6})  {texto}")

# %% 3 · Un filtro que aprende contando palabras
# En lugar de escribir reglas, contamos cuántas veces sale cada palabra
# en los correos spam y en los normales. Eso es todo su «aprendizaje».
def aprender(ejemplos):
    cuenta = {"spam": {}, "normal": {}}      # dos diccionarios de recuentos
    for texto, etiqueta in ejemplos:
        for p in texto.split():
            cuenta[etiqueta][p] = cuenta[etiqueta].get(p, 0) + 1
    return cuenta

cuenta = aprender(correos)
for p in ["gratis", "premio", "lunes", "dinero"]:
    print(p, "-> spam:", cuenta["spam"].get(p, 0), " normal:", cuenta["normal"].get(p, 0))

# %% 4 · Clasificar con lo aprendido
# Puntuación = (veces en spam) - (veces en normal), sumada sobre las palabras del correo.
# Si la puntuación es mayor que 0, el correo se parece más a los spam.
def puntuacion(texto, cuenta):
    total = 0
    for p in texto.split():
        total += cuenta["spam"].get(p, 0) - cuenta["normal"].get(p, 0)
    return total

def filtro_aprendido(texto, cuenta):
    return "spam" if puntuacion(texto, cuenta) > 0 else "normal"

for texto, etiqueta in correos:
    print(f"{puntuacion(texto, cuenta):3}  {filtro_aprendido(texto, cuenta):6}  (real: {etiqueta})")

# %% 5 · Llegan correos nuevos
# Los spammers cambian sus palabras; y algún correo normal usa palabras «sospechosas».
nuevos = [
    ("consigue dinero facil reclama ya", "spam"),
    ("regalo exclusivo para ti", "spam"),
    ("el premio de la clase es el lunes", "normal"),
    ("oferta de trabajo para el equipo", "normal"),
]
aciertos_reglas = 0
aciertos_aprendido = 0
for texto, etiqueta in nuevos:
    r = filtro_reglas(texto)
    a = filtro_aprendido(texto, cuenta)
    aciertos_reglas += (r == etiqueta)
    aciertos_aprendido += (a == etiqueta)
    print(f"reglas: {r:6}  aprendido: {a:6}  real: {etiqueta:6}  {texto}")
print("aciertos de 4 -> reglas:", aciertos_reglas, " aprendido:", aciertos_aprendido)

# %% 6 · Reentrenar: añadir ejemplos en vez de reescribir reglas
# Alguien etiqueta los correos nuevos y el filtro vuelve a contar. No se toca su código.
mas_ejemplos = [
    ("regalo exclusivo solo hoy", "spam"),
    ("el lunes hay clase y despues reunion", "normal"),
]
cuenta2 = aprender(correos + mas_ejemplos)
for texto, etiqueta in nuevos:
    print(f"{puntuacion(texto, cuenta2):3}  {filtro_aprendido(texto, cuenta2):6}  (real: {etiqueta})")

# %% 7 · Contar palabras con scikit-learn
# CountVectorizer hace el mismo recuento: una fila por correo, una columna por palabra.
from sklearn.feature_extraction.text import CountVectorizer
import numpy as np

textos = [t for t, e in correos]
es_spam = np.array([e == "spam" for t, e in correos])    # forma: (8,)
cv = CountVectorizer()
X = cv.fit_transform(textos).toarray()                    # forma: (8, número de palabras)
print(X.shape)
vocab = list(cv.get_feature_names_out())
for p in ["gratis", "premio", "lunes"]:
    col = vocab.index(p)
    print(p, "-> spam:", X[es_spam, col].sum(), " normal:", X[~es_spam, col].sum())

# %% 8 · Pedir una palabra que no se ha visto [error]
print(cuenta["spam"]["regalo"])          # con corchetes, una clave que no existe falla

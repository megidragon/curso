# Clase ia-7.2.3 · Diseñar instrucciones (prompts)
# Las facturas, la batería de casos y las respuestas de ejemplo son inventadas para esta clase.
# Las respuestas de ejemplo están escritas a mano para probar el validador: no son salidas de un modelo.

# %% 1 · Una factura inventada y lo que queremos sacar de ella
factura = """FACTURA N.º F-2025-0042
Papelería La Mancha S.L. · Calle Mayor 3, Argamasilla
Fecha: 14/03/2025
2 cajas de folios ........ 100,00 €
IVA (21 %) ............... 21,00 €
TOTAL .................... 121,00 €"""
esperado = {'emisor': 'Papelería La Mancha S.L.', 'numero': 'F-2025-0042',
            'fecha': '2025-03-14', 'total': 121.0, 'moneda': 'EUR'}
print(factura)
print(esperado)

# %% 2 · La batería de casos
casos = [
    (factura, esperado, 'ninguna'),
    ('Ferretería Rocinante, factura 7781, emitida el 2 de enero de 2025. Importe total, IVA incluido: 1.250,40 euros.',
     {'emisor': 'Ferretería Rocinante', 'numero': '7781', 'fecha': '2025-01-02', 'total': 1250.4, 'moneda': 'EUR'},
     'fecha en palabras, miles con punto'),
    ('Taller El Molino · N.º A-15 · 30-06-2024 · Base 80,00 € · IVA 21 % 16,80 € · Total 96,80 €',
     {'emisor': 'Taller El Molino', 'numero': 'A-15', 'fecha': '2024-06-30', 'total': 96.8, 'moneda': 'EUR'},
     'tres importes'),
    ('Imprenta Barataria\nFactura B-9\nFecha: 15/01/2025\nVencimiento: 15/02/2025\nTotal: 300.00 USD',
     {'emisor': 'Imprenta Barataria', 'numero': 'B-9', 'fecha': '2025-01-15', 'total': 300.0, 'moneda': 'USD'},
     'dos fechas, dólares'),
]
import pandas as pd
print(pd.DataFrame([{**e, 'trampa': t} for _, e, t in casos]).to_string(index=False))

# %% 3 · Cinco versiones de la instrucción, de vaga a precisa
REGLAS = ('Responde solo con un objeto JSON con estas claves: "emisor" (texto), "numero" (texto), '
          '"fecha" (AAAA-MM-DD), "total" (número con punto decimal, sin símbolo) y "moneda" (código de '
          'tres letras, como EUR). Si hay varias fechas, usa la de emisión. Si hay varios importes, usa el '
          'total final.')
EJEMPLO = ('Ejemplo:\nFactura: Bodega Toboso, n.º 12, 1 de mayo de 2024, total 18,50 €\n'
           '{"emisor": "Bodega Toboso", "numero": "12", "fecha": "2024-05-01", "total": 18.5, "moneda": "EUR"}')
variantes = {
    'v1 vaga': lambda t: f'Dime los datos de esta factura:\n{t}',
    'v2 objetivo': lambda t: f'Extrae de esta factura el emisor, el número, la fecha, el total y la moneda. Responde en JSON.\n{t}',
    'v3 reglas': lambda t: f'Eres un extractor de datos de facturas. {REGLAS} No escribas nada más.\nFactura:\n{t}',
    'v4 ejemplo': lambda t: f'Eres un extractor de datos de facturas. {REGLAS} No escribas nada más.\n{EJEMPLO}\nFactura:\n{t}',
    'v5 pasos': lambda t: (f'Eres un extractor de datos de facturas. {REGLAS}\n{EJEMPLO}\nPrimero razona paso a paso '
                           f'en pocas líneas; después escribe el JSON entre <json> y </json>.\nFactura:\n{t}'),
}
for nombre, v in variantes.items():
    print(f'{nombre:12s} {len(v(factura)):4d} caracteres')

# %% 4 · Leer JSON con Python, y cuándo falla
import json

print(json.loads('{"total": 121.0, "moneda": "EUR", "pagada": false, "nota": null}'))
for texto in ['{"total": 121,00}', 'Aquí tienes: {"total": 121.0}', "{'total': 121.0}"]:
    try:
        json.loads(texto)
    except json.JSONDecodeError as e:
        print(f'{texto!r:34} -> {e.msg} (carácter {e.pos})')

# %% 5 · El validador de formato
import re
from datetime import date

CLAVES = ['emisor', 'numero', 'fecha', 'total', 'moneda']

def fecha_valida(f):
    if not re.fullmatch(r'\d{4}-\d{2}-\d{2}', str(f)):
        return False
    try:
        date.fromisoformat(f)                       # además, que la fecha exista
        return True
    except ValueError:
        return False

def validar(datos):
    """Comprueba la forma de un dict ya leído; devuelve la lista de problemas (vacía si está bien)."""
    if not isinstance(datos, dict):
        return ['no es un objeto JSON']
    problemas = [f'falta «{c}»' for c in CLAVES if c not in datos]
    problemas += [f'sobra «{c}»' for c in datos if c not in CLAVES]
    if not isinstance(datos.get('emisor', ''), str) or not isinstance(datos.get('numero', ''), str):
        problemas.append('emisor y número deben ser texto')
    if 'fecha' in datos and not fecha_valida(datos['fecha']):
        problemas.append(f'fecha {datos["fecha"]!r} no es AAAA-MM-DD o no existe')
    t = datos.get('total')
    if t is not None and (isinstance(t, bool) or not isinstance(t, (int, float))):
        problemas.append(f'total {t!r} no es un número')
    if 'moneda' in datos and not re.fullmatch(r'[A-Z]{3}', str(datos['moneda'])):
        problemas.append(f'moneda {datos["moneda"]!r} no son tres letras mayúsculas')
    return problemas

print(validar(esperado))
print(validar({'emisor': 'Papelería La Mancha S.L.', 'número': 'F-2025-0042', 'fecha': '14/03/2025',
               'total': '121,00 €', 'moneda': '€'}))
print(validar({'emisor': 'X', 'numero': '1', 'fecha': '2025-02-30', 'total': 5, 'moneda': 'EUR'}))

# %% 6 · Leer la respuesta: estricto y tolerante
def leer_estricto(respuesta):
    try:
        return json.loads(respuesta)
    except json.JSONDecodeError:
        return None

def leer_tolerante(respuesta):
    m = re.search(r'<json>(.*?)</json>', respuesta, re.S)           # 1) entre etiquetas, si las hay
    trozo = m.group(1) if m else respuesta
    trozo = re.sub(r'^```(json)?|```$', '', trozo.strip()).strip()   # 2) sin vallas de Markdown
    i, j = trozo.find('{'), trozo.rfind('}')                         # 3) del primer { al último }
    return leer_estricto(trozo[i:j + 1]) if i >= 0 and j > i else None

def comparar(datos, esperado):
    """Cuántos de los cinco campos coinciden con lo esperado."""
    bien = 0
    for c in CLAVES:
        v, e = datos.get(c), esperado[c]
        bien += (abs(v - e) < 0.005) if c == 'total' and isinstance(v, (int, float)) else v == e
    return bien

r = '```json\n{"emisor": "Taller El Molino", "numero": "A-15", "fecha": "2024-06-30", "total": 80.0, "moneda": "EUR"}\n```'
print('estricto :', leer_estricto(r))
print('tolerante:', leer_tolerante(r))
print('campos correctos:', comparar(leer_tolerante(r), casos[2][1]), 'de 5')

# %% 7 · Respuestas de ejemplo, escritas a mano (no son de un modelo)
J = lambda e, n, f, t, m='EUR': json.dumps({'emisor': e, 'numero': n, 'fecha': f, 'total': t, 'moneda': m}, ensure_ascii=False)
respuestas = {
    'v1 vaga': ['Es una factura de Papelería La Mancha por 121 euros.',
                'La emite Ferretería Rocinante el 2 de enero de 2025 y son 1.250,40 euros.',
                'Factura A-15 del Taller El Molino, total 96,80 €.',
                'Imprenta Barataria, factura B-9 de 300 dólares.'],
    'v2 objetivo': ['```json\n{"emisor": "Papelería La Mancha S.L.", "número": "F-2025-0042", "fecha": "14/03/2025", "total": "121,00 €"}\n```',
                    '{"emisor": "Ferretería Rocinante", "numero": "7781", "fecha": "2 de enero de 2025", "total": 1250.4, "moneda": "euros"}',
                    'Claro: {"emisor": "Taller El Molino", "numero": "A-15", "fecha": "30-06-2024", "total": 96.8, "moneda": "EUR"}',
                    J('Imprenta Barataria', 'B-9', '2025-01-15', 300.0, 'USD')],
    'v3 reglas': [J('Papelería La Mancha S.L.', 'F-2025-0042', '2025-03-14', 121.0),
                  J('Ferretería Rocinante', '7781', '2025-01-02', 1.2504),
                  J('Taller El Molino', 'A-15', '2024-06-30', 80.0),
                  J('Imprenta Barataria', 'B-9', '2025-02-15', 300.0, 'USD')],
    'v4 ejemplo': [J('Papelería La Mancha S.L.', 'F-2025-0042', '2025-03-14', 121.0),
                   J('Ferretería Rocinante', '7781', '2025-01-02', 1250.4),
                   J('Taller El Molino', 'A-15', '2024-06-30', 96.8),
                   J('Imprenta Barataria', 'B-9', '2025-02-15', 300.0, 'USD')],
    'v5 pasos': ['Hay una sola fecha y el total final es 121,00 €.\n<json>' + J('Papelería La Mancha S.L.', 'F-2025-0042', '2025-03-14', 121.0) + '</json>',
                 'El importe 1.250,40 usa el punto para los miles: 1250.4.\n<json>' + J('Ferretería Rocinante', '7781', '2025-01-02', 1250.4) + '</json>',
                 'Base 80, IVA 16,80; el total final es 96,80.\n<json>' + J('Taller El Molino', 'A-15', '2024-06-30', 96.8) + '</json>',
                 'La emisión es el 15/01; el 15/02 es el vencimiento.\n<json>' + J('Imprenta Barataria', 'B-9', '2025-01-15', 300.0, 'USD') + '</json>'],
}
print(respuestas['v2 objetivo'][0])
print(respuestas['v5 pasos'][3])

# %% 8 · La tabla: cada versión frente a la batería
def evaluar(respuestas):
    filas = []
    for nombre, lista in respuestas.items():
        estricto = tolerante = formato = perfectos = campos = 0
        for resp, (_, esp, _) in zip(lista, casos):
            estricto += leer_estricto(resp) is not None
            datos = leer_tolerante(resp)
            if datos is not None:
                tolerante += 1
                formato += not validar(datos)
                n = comparar(datos, esp)
                campos += n
                perfectos += n == 5
        filas.append({'versión': nombre, 'JSON estricto': estricto, 'JSON tolerante': tolerante,
                      'formato válido': formato, 'campos bien (de 20)': campos, 'casos perfectos': perfectos})
    return pd.DataFrame(filas)

print(evaluar(respuestas).to_string(index=False))

# %% 9 · Qué falla, caso a caso
for nombre in ['v2 objetivo', 'v3 reglas']:
    for k, (resp, (_, esp, trampa)) in enumerate(zip(respuestas[nombre], casos)):
        datos = leer_tolerante(resp)
        if datos is None:
            print(f'{nombre} · caso {k + 1}: no se puede leer')
            continue
        mal = [c for c in CLAVES if comparar({**esp, c: datos.get(c)}, esp) < 5]
        print(f'{nombre} · caso {k + 1} ({trampa}): {len(validar(datos))} problemas de formato | campos mal {mal}')

# %% 10 · Las cinco versiones con Qwen2.5-0.5B-Instruct [sin-ejecutar]
import torch
from transformers import AutoModelForCausalLM, AutoTokenizer

nombre_modelo = 'Qwen/Qwen2.5-0.5B-Instruct'
tok = AutoTokenizer.from_pretrained(nombre_modelo)
modelo = AutoModelForCausalLM.from_pretrained(nombre_modelo, dtype=torch.float32)

def preguntar(instruccion):
    entrada = tok.apply_chat_template([{'role': 'user', 'content': instruccion}],
                                      add_generation_prompt=True, return_tensors='pt')
    salida = modelo.generate(**entrada, max_new_tokens=200, do_sample=False)   # voraz: repetible
    return tok.decode(salida[0, entrada['input_ids'].shape[1]:], skip_special_tokens=True)

respuestas_qwen = {nombre: [preguntar(v(texto)) for texto, _, _ in casos] for nombre, v in variantes.items()}
print(respuestas_qwen['v3 reglas'][2])
print(evaluar(respuestas_qwen).to_string(index=False))

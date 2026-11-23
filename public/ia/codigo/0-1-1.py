# Clase ia-0.1.1 · Tu laboratorio: instalar Python y ejecutar tu primer programa
# Todo el código de la clase, dividido en bloques. Cópialo en un archivo .py y ejecútalo con: python 0-1-1.py

# %% 1 · Python como calculadora
print(2 + 3)          # suma
print(7 * 6)          # multiplicación
print(17 / 3)         # división: siempre da un número con decimales
print(17 // 3)        # división entera: se queda con la parte entera
print(17 % 3)         # resto de la división
print(2 ** 10)        # potencia: 2 elevado a 10
print((50 - 5 * 6) / 4)   # los paréntesis mandan, como en papel

# %% 2 · Variables: cajas con nombre
ancho = 20            # guardamos 20 en una caja llamada «ancho»
alto = 5 * 9          # Python calcula 5 * 9 y guarda 45 en «alto»
area = ancho * alto   # usamos las cajas como si fueran números
print(area)
ancho = 30            # una caja se puede rellenar de nuevo
print(ancho, alto, area)   # «area» no cambia sola: se calculó antes

# %% 3 · Números y textos
nombre = 'Ada'                 # un texto va entre comillas
edad = 36                      # un número entero, sin comillas
altura = 1.65                  # un número con decimales: punto, no coma
print(nombre, 'tiene', edad, 'años y mide', altura, 'm')
print(type(nombre), type(edad), type(altura))
print('3' + '4', 3 + 4)        # dos textos se pegan; dos números se suman

# %% 4 · De Celsius a Fahrenheit
celsius = 25                   # temperatura de partida, en grados Celsius
fahrenheit = 1.8 * celsius + 32
print(celsius, '°C son', fahrenheit, '°F')

celsius = 100                  # el agua hierve
print(celsius, '°C son', 1.8 * celsius + 32, '°F')

celsius = 0                    # el agua se congela
print(celsius, '°C son', 1.8 * celsius + 32, '°F')

# %% 5 · Un programa completo, con comentarios
# Convierte la temperatura del cuerpo humano a Fahrenheit.
celsius = 37                         # dato de entrada
fahrenheit = 1.8 * celsius + 32      # la fórmula de conversión
print(fahrenheit)                    # lo que calcula el ordenador
print(round(fahrenheit, 1))          # redondeado a 1 decimal

# %% 6 · Error 1: un nombre mal escrito [error]
temperatura = 25
print(1.8 * temperatrua + 32)        # falta una letra en el nombre

# %% 7 · Error 2: mezclar texto y número [error]
edad = '36'                          # entre comillas: es un texto, no un número
print(edad + 1)

# %% 8 · El arreglo del error 2
edad = '36'
print(int(edad) + 1)                 # int() convierte el texto '36' en el número 36
print(edad + '1')                    # o bien pegamos dos textos

# %% 9 · Error 3: un paréntesis sin cerrar [error]
print(1.8 * (25 + 32)

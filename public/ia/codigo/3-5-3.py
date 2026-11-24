# Clase ia-3.5.3 · Redes de impulsos y computación neuromórfica

# %% 1 · Una neurona de integración y disparo con fugas
import numpy as np
import matplotlib.pyplot as plt

# Valores elegidos para el ejemplo (milivoltios, milisegundos, megaohmios, nanoamperios)
tau = 10.0          # constante de tiempo de la membrana (ms)
V_reposo = -65.0    # voltaje en reposo (mV)
V_umbral = -50.0    # al llegar aquí, la neurona dispara (mV)
V_reinicio = -65.0  # tras disparar, vuelve aquí (mV)
R = 10.0            # resistencia de la membrana (MΩ): R·I sale en mV
t_ref = 2.0         # periodo refractario: tiempo sin poder disparar (ms)
dt = 0.1            # paso de tiempo de la simulación (ms)

def simular(I, duracion=200.0):
    n = int(duracion / dt)
    V = np.full(n, V_reposo)                     # voltaje en cada instante; forma: (n,)
    disparos, espera = [], 0.0
    for k in range(n - 1):
        if espera > 0:                           # periodo refractario: no integra
            espera -= dt; V[k + 1] = V_reinicio; continue
        dV = (-(V[k] - V_reposo) + R * I) / tau  # fuga hacia el reposo + empuje de la corriente
        V[k + 1] = V[k] + dt * dV
        if V[k + 1] >= V_umbral:                 # ¡disparo!
            disparos.append(round((k + 1) * dt, 1))
            V[k + 1] = V_reinicio; espera = t_ref
    return V, np.array(disparos)

V, disparos = simular(I=2.0)
print('impulsos en 200 ms:', len(disparos))
print('primeros instantes (ms):', disparos[:4])
print('intervalo entre impulsos (ms):', np.diff(disparos)[:3])

# %% 2 · Dibujar el voltaje
t = np.arange(len(V)) * dt                       # forma: (2000,)
V_dibujo = V.copy()
V_dibujo[(disparos / dt).astype(int)] = 0.0      # dibujamos cada impulso como una aguja hasta 0 mV
plt.figure(figsize=(8, 3.2))
plt.plot(t, V_dibujo, lw=1)
plt.axhline(V_umbral, color='red', ls='--', label='umbral')
plt.xlabel('tiempo (ms)'); plt.ylabel('voltaje (mV)')
plt.xlim(0, 100); plt.legend(loc='lower right')
plt.show()

# %% 3 · Frecuencia de disparo según la corriente
corrientes = np.arange(0.0, 5.01, 0.25)          # forma: (21,)
f_sim = np.array([len(simular(I, 1000.0)[1]) for I in corrientes])   # impulsos en 1 s = Hz

def f_teoria(I):
    if R * I <= V_umbral - V_reposo:             # no llega al umbral: no dispara nunca
        return 0.0
    T_subida = tau * np.log(R * I / (R * I - (V_umbral - V_reposo)))
    return 1000.0 / (t_ref + T_subida)           # 1000 ms en un segundo

for I in [1.0, 1.5, 1.75, 2.0, 3.0, 5.0]:
    k = int(round(I / 0.25))
    print(f'I = {I:4.2f} nA · simulada {f_sim[k]:3d} Hz · fórmula {f_teoria(I):6.1f} Hz')

plt.figure(figsize=(6, 3.5))
plt.plot(corrientes, f_sim, 'o', label='simulación')
plt.plot(corrientes, [f_teoria(I) for I in corrientes], '-', label='fórmula')
plt.xlabel('corriente (nA)'); plt.ylabel('frecuencia (impulsos/s)'); plt.legend()
plt.show()

# %% 4 · Codificar con el momento del primer impulso
for I in [1.6, 2.0, 3.0, 5.0]:
    _, d = simular(I, 100.0)
    print(f'I = {I:.1f} nA · primer impulso a los {d[0]:5.1f} ms')

# %% 5 · Una población de 50 neuronas con ruido
rng = np.random.default_rng(0)
n_neuronas, pasos = 50, 2000                     # 2000 pasos de 0.1 ms = 200 ms
I_media = np.linspace(1.0, 3.0, n_neuronas)      # cada neurona recibe una corriente media distinta
V = np.full(n_neuronas, V_reposo)                # forma: (50,)
espera = np.zeros(n_neuronas)
trenes = [[] for _ in range(n_neuronas)]
for k in range(pasos):
    I = I_media + 1.5 * rng.standard_normal(n_neuronas)   # corriente con ruido; forma: (50,)
    activa = espera <= 0
    V[activa] += dt * (-(V[activa] - V_reposo) + R * I[activa]) / tau
    espera[~activa] -= dt
    dispara = V >= V_umbral
    for i in np.flatnonzero(dispara):
        trenes[i].append(k * dt)
    V[dispara] = V_reinicio; espera[dispara] = t_ref
total = sum(len(tr) for tr in trenes)
print('impulsos de toda la población:', total)
print('neuronas que no dispararon nunca:', sum(len(tr) == 0 for tr in trenes))

plt.figure(figsize=(8, 3.8))
plt.eventplot(trenes, linelengths=0.8, linewidths=1)
plt.xlabel('tiempo (ms)'); plt.ylabel('neurona (más corriente arriba)')
plt.show()

# %% 6 · Cuánto trabajo ahorran los impulsos
salidas = 100                                    # supongamos que cada neurona conecta con 100
densa = n_neuronas * salidas * pasos             # red clásica: cada conexión se calcula en cada paso
por_eventos = total * salidas                    # chip de eventos: solo se envía algo cuando hay impulso
print('operaciones, red densa paso a paso:', densa)
print('operaciones, solo con eventos:', por_eventos)
print(f'proporción: {por_eventos / densa:.4f}')

# %% 7 · Aprender según quién dispara antes
A_mas, A_menos, tau_stdp = 0.010, 0.012, 20.0    # valores inventados para el ejemplo
def stdp(dif):                                   # dif = t_post - t_pre (ms)
    return np.where(dif > 0, A_mas * np.exp(-dif / tau_stdp), -A_menos * np.exp(dif / tau_stdp))

for dif in [5.0, 20.0, -5.0, -20.0]:
    print(f't_post - t_pre = {dif:+5.1f} ms · cambio del peso {float(stdp(dif)):+.4f}')

w_antes, w_despues = 0.5, 0.5
for repeticion in range(60):                     # 60 parejas de impulsos
    w_antes = np.clip(w_antes + stdp(5.0), 0, 1)       # la entrada llega 5 ms ANTES de la salida
    w_despues = np.clip(w_despues + stdp(-5.0), 0, 1)  # la entrada llega 5 ms DESPUÉS
                                                 # np.clip mantiene el peso entre 0 y 1
print(f'tras 60 parejas · causa antes: {float(w_antes):.3f} · causa después: {float(w_despues):.3f}')

difs = np.linspace(-80, 80, 401)
plt.figure(figsize=(6, 3.2))
plt.plot(difs, stdp(difs)); plt.axhline(0, color='gray', lw=0.8); plt.axvline(0, color='gray', lw=0.8)
plt.xlabel('t_post - t_pre (ms)'); plt.ylabel('cambio del peso')
plt.show()

# %% 8 · Recorrer un paso de más [error]
n = 100
V = np.full(n, V_reposo)
for k in range(n):                               # el último k + 1 se sale del array
    V[k + 1] = V[k] + dt * (-(V[k] - V_reposo) + R * 2.0) / tau
print(V[-1])

# Clase ia-7.3.3 · Audio y voz
# El audio de esta clase es sintético: dos vocales fabricadas sumando armónicos y reforzando
# dos formantes con los valores de la tabla «Centro formántico de las vocales» de Wikipedia
# (artículo «Formante»). No es la voz de nadie. Al final, Whisper transcribe un WAV que
# grabes tú (bloques [sin-ejecutar]).

# %% 1 · El sonido es una lista de números
import numpy as np
import matplotlib.pyplot as plt

fs = 16000                                     # muestras por segundo (la frecuencia de Whisper)
t = np.arange(fs) / fs                         # un segundo de instantes, forma: (16000,)
la = 0.5 * np.sin(2 * np.pi * 440 * t)         # un tono de 440 Hz (la nota la)
print('muestras en un segundo:', la.shape[0])
print('primeras 6 muestras:', la[:6].round(4))
print('un periodo dura 1/440 s =', round(1000 / 440, 3), 'ms =', round(fs / 440, 1), 'muestras')

plt.figure(figsize=(7, 2.6))
plt.plot(1000 * t[:80], la[:80], '-', lw=1, color='gray')
plt.plot(1000 * t[:80], la[:80], 'o', ms=3)
plt.xlabel('tiempo (ms)'); plt.ylabel('presión (relativa)'); plt.title('5 ms de un la de 440 Hz: 80 números')
plt.show()

# %% 2 · Fabricar dos vocales y guardarlas en un WAV
from scipy.io import wavfile

FORMANTES = {'a': (1000, 1400), 'e': (500, 2300), 'i': (320, 3200), 'o': (500, 1000), 'u': (320, 800)}

def vocal(letra, f0=120.0, dur=0.5, ancho=80.0, escala=1.0, rng=None):
    F1, F2 = (escala * f for f in FORMANTES[letra])
    t = np.arange(int(dur * fs)) / fs
    x = np.zeros_like(t)
    for k in range(1, int(7000 / f0)):          # armónicos: f0, 2·f0, 3·f0… hasta 7000 Hz
        f = k * f0
        A = 1 / (1 + ((f - F1) / ancho) ** 2) + 0.7 / (1 + ((f - F2) / ancho) ** 2) + 0.01
        fase = 0.0 if rng is None else rng.uniform(0, 2 * np.pi)
        x += A * np.sin(2 * np.pi * f * t + fase)
    rampa = np.minimum(1, np.minimum(t, t[-1] - t) / 0.02)   # 20 ms de subida y bajada, sin chasquidos
    return x * rampa

silencio = np.zeros(int(0.15 * fs))
audio = np.concatenate([silencio, vocal('a'), silencio, vocal('i'), silencio])
audio = 0.8 * audio / np.abs(audio).max()                    # entre -0.8 y 0.8
wavfile.write('7-3-3-vocales.wav', fs, (audio * 32767).astype(np.int16))

frecuencia, datos = wavfile.read('7-3-3-vocales.wav')
print('frecuencia de muestreo:', frecuencia, '· tipo:', datos.dtype, '· forma:', datos.shape)
print('duración:', len(datos) / frecuencia, 's · valores entre', datos.min(), 'y', datos.max())
x = datos.astype(np.float32) / 32768                         # de vuelta a números entre -1 y 1

# %% 3 · La forma de onda
tt = np.arange(len(x)) / fs
fig, ejes = plt.subplots(1, 3, figsize=(11, 2.8), gridspec_kw={'width_ratios': [2, 1, 1]})
ejes[0].plot(tt, x, lw=0.5); ejes[0].set_title('«a» e «i» completas'); ejes[0].set_xlabel('tiempo (s)')
for eje, ini, nombre in [(ejes[1], 0.35, 'a'), (ejes[2], 1.0, 'i')]:
    tramo = slice(int(ini * fs), int((ini + 0.025) * fs))     # 25 ms
    eje.plot(1000 * (tt[tramo] - ini), x[tramo], lw=0.8)
    eje.set_title(f'25 ms de la «{nombre}»'); eje.set_xlabel('ms')
plt.show()
print('la «a» empieza en', 0.15, 's y la «i» en', round(0.15 + 0.5 + 0.15, 2), 's')

# %% 4 · La transformada discreta de Fourier, a mano
def dft(x):                                     # X_k = Σ_n x_n · e^(-2πi·k·n/N)
    N = len(x)
    n = np.arange(N)
    k = n.reshape(-1, 1)
    return np.exp(-2j * np.pi * k * n / N) @ x  # forma: (N,)

trozo_a = x[int(0.35 * fs): int(0.35 * fs) + 400]            # 400 muestras = 25 ms de la «a»
X = dft(trozo_a)
print('¿igual que np.fft.fft?', np.allclose(X, np.fft.fft(trozo_a)))
print('resolución: 16000 / 400 =', fs / 400, 'Hz por casilla')
magnitud = np.abs(np.fft.rfft(trozo_a))                      # solo las frecuencias de 0 a 8000 Hz: 201 casillas
frecs = np.fft.rfftfreq(400, 1 / fs)
picos = np.argsort(magnitud)[::-1][:6]
print('las 6 casillas más fuertes (Hz):', sorted(frecs[picos].astype(int).tolist()))

# %% 5 · El espectro de una ventana de cada vocal
ventana = np.hanning(400)                       # suaviza los bordes del trozo
fig, eje = plt.subplots(figsize=(8, 3.2))
for ini, nombre in [(0.35, 'a'), (1.0, 'i')]:
    trozo = x[int(ini * fs): int(ini * fs) + 400] * ventana
    eje.plot(frecs, 20 * np.log10(np.abs(np.fft.rfft(trozo)) + 1e-6), label=f'«{nombre}»')
for nombre, (F1, F2) in [('a', FORMANTES['a']), ('i', FORMANTES['i'])]:
    eje.axvline(F1, ls=':', color='C0' if nombre == 'a' else 'C1'); eje.axvline(F2, ls=':', color='C0' if nombre == 'a' else 'C1')
eje.set_xlabel('frecuencia (Hz)'); eje.set_ylabel('magnitud (dB)'); eje.set_xlim(0, 4500); eje.legend()
eje.set_title('Espectro de 25 ms: picos en los armónicos; las líneas de puntos, los formantes')
plt.show()

# %% 6 · El espectrograma, a mano
def espectrograma(x, n=400, salto=160):
    ventana = np.hanning(n)
    tramas = [x[i:i + n] * ventana for i in range(0, len(x) - n + 1, salto)]
    return np.abs(np.fft.rfft(np.array(tramas), axis=1)).T   # forma: (frecuencias, tramas)

S = espectrograma(x)
print('espectrograma:', S.shape, '· 201 frecuencias de', frecs[1] - frecs[0], 'Hz y', S.shape[1], 'tramas de 10 ms')
plt.figure(figsize=(9, 3.4))
plt.imshow(20 * np.log10(S + 1e-6), origin='lower', aspect='auto', cmap='magma', vmin=-40,
           extent=(0, len(x) / fs, 0, fs / 2))
plt.colorbar(label='dB'); plt.xlabel('tiempo (s)'); plt.ylabel('frecuencia (Hz)')
plt.title('Espectrograma de «a» … «i»')
plt.show()

# %% 7 · Lo mismo con SciPy
from scipy import signal

f_sp, t_sp, S_sp = signal.spectrogram(x, fs=fs, window=np.hanning(400), nperseg=400, noverlap=240,
                                      detrend=False, mode='magnitude', scaling='spectrum')
print('SciPy:', S_sp.shape, '· nuestro:', S.shape)
fuertes = S[:, 50] > 0.01 * S[:, 50].max()                     # trama 50 (0.5 s, dentro de la «a»)
factor = S_sp[fuertes, 50] / S[fuertes, 50]
print('cociente SciPy / nuestro:', factor.min().round(6), '…', factor.max().round(6))
print('1 / suma de la ventana =', round(1 / np.hanning(400).sum(), 6))

# %% 8 · La escala mel y su banco de filtros
def hz_a_mel(f):
    return 1127.01048 * np.log(1 + f / 700)

def mel_a_hz(m):
    return 700 * (np.exp(m / 1127.01048) - 1)

for f in [100, 500, 1000, 2000, 4000, 8000]:
    print(f'{f:5d} Hz -> {hz_a_mel(f):7.1f} mel')

def banco_mel(n_filtros=80, n_fft=400, fmax=8000):
    bordes = mel_a_hz(np.linspace(0, hz_a_mel(fmax), n_filtros + 2))   # equiespaciados en mel
    f = np.fft.rfftfreq(n_fft, 1 / fs)                                  # las 201 frecuencias
    M = np.zeros((n_filtros, len(f)))
    for j in range(n_filtros):
        izq, centro, der = bordes[j], bordes[j + 1], bordes[j + 2]
        M[j] = np.clip(np.minimum((f - izq) / (centro - izq), (der - f) / (der - centro)), 0, None)
    return M                                                            # forma: (80, 201)

M = banco_mel()
print('banco de filtros:', M.shape, '· anchura del filtro 5:', int((M[5] > 0).sum()), 'casillas · del 75:', int((M[75] > 0).sum()))
plt.figure(figsize=(8, 2.6))
for j in range(0, 80, 4):
    plt.plot(frecs, M[j], lw=0.8)
plt.xlabel('frecuencia (Hz)'); plt.title('20 de los 80 filtros triangulares de la escala mel')
plt.show()

# %% 9 · El espectrograma mel logarítmico
mel = np.log10(np.maximum(M @ S ** 2, 1e-10))                  # (80, 201) @ (201, tramas) -> (80, tramas)
print('espectrograma mel:', mel.shape, '· de', S.shape[0], 'filas a', mel.shape[0])
plt.figure(figsize=(9, 3.2))
plt.imshow(mel, origin='lower', aspect='auto', cmap='magma', vmin=mel.max() - 6, extent=(0, len(x) / fs, 0, 80))
plt.colorbar(label='log10 de la energía'); plt.xlabel('tiempo (s)'); plt.ylabel('filtro mel (0 = graves)')
plt.title('Espectrograma mel logarítmico de «a» … «i»')
plt.show()

# %% 10 · Así prepara Whisper la entrada
from transformers import WhisperFeatureExtractor

extractor = WhisperFeatureExtractor()           # valores por defecto: 80 filtros, 16 kHz, n_fft 400, salto 160
entrada = extractor(x, sampling_rate=16000, return_tensors='np')
feats = entrada['input_features']
print('input_features:', feats.shape, '· 3000 tramas de 10 ms = 30 s')
print(f'valores entre {feats.min():.3f} y {feats.max():.3f}')
sonido = (len(x) - 400) // 160 + 1
print('tramas con nuestro audio:', sonido, '· el resto es relleno de silencio hasta los 30 s')
plt.figure(figsize=(9, 3.2))
plt.imshow(feats[0][:, :200], origin='lower', aspect='auto', cmap='magma')
plt.colorbar(); plt.xlabel('trama (10 ms)'); plt.ylabel('filtro mel')
plt.title('Los 2 primeros segundos de lo que recibe el codificador de Whisper')
plt.show()

# %% 11 · Un reconocedor de vocales en miniatura
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import confusion_matrix

def rasgos(x):                                  # la media en el tiempo del espectrograma mel logarítmico
    return np.log10(np.maximum(M @ espectrograma(x) ** 2, 1e-10)).mean(axis=1)   # forma: (80,)

rng = np.random.default_rng(0)
letras = list('aeiou')
X_v, y_v = [], []
for rep in range(120):                          # 120 versiones de cada vocal: otra voz, otros formantes
    for c, letra in enumerate(letras):
        v = vocal(letra, f0=rng.uniform(90, 250), dur=0.3, escala=rng.uniform(0.9, 1.1), rng=rng)
        v = v / np.abs(v).max() + 0.02 * rng.standard_normal(len(v))       # algo de ruido
        X_v.append(rasgos(v)); y_v.append(c)
X_v, y_v = np.array(X_v), np.array(y_v)          # forma: (600, 80)
clasif = LogisticRegression(max_iter=2000).fit(X_v[:500], y_v[:500])
print('acierto con 100 vocales nuevas:', clasif.score(X_v[500:], y_v[500:]))
print(confusion_matrix(y_v[500:], clasif.predict(X_v[500:])))
a_del_wav, i_del_wav = x[int(0.2 * fs):int(0.6 * fs)], x[int(0.85 * fs):int(1.25 * fs)]
print('las vocales del WAV:', [letras[k] for k in clasif.predict([rasgos(a_del_wav), rasgos(i_del_wav)])])

# %% 12 · Medir una transcripción: la tasa de error de palabras
def wer(referencia, hipotesis):                 # distancia de edición entre listas de palabras / N
    r, h = referencia.split(), hipotesis.split()
    D = np.zeros((len(r) + 1, len(h) + 1), dtype=int)
    D[:, 0], D[0, :] = np.arange(len(r) + 1), np.arange(len(h) + 1)
    for i in range(1, len(r) + 1):
        for j in range(1, len(h) + 1):
            cambio = 0 if r[i - 1] == h[j - 1] else 1
            D[i, j] = min(D[i - 1, j] + 1,      # borrado
                          D[i, j - 1] + 1,      # inserción
                          D[i - 1, j - 1] + cambio)   # sustitución (o acierto)
    return D[-1, -1] / len(r)

ref = 'en un lugar de la mancha de cuyo nombre no quiero acordarme'
for hip in ['en un lugar de la mancha de cuyo nombre no quiero acordarme',
            'en un lugar de lamancha de cuyo nombre no quiero acordarme',
            'en un lugar de la mancha de cuyo hombre no quiero acordar me',
            'un lugar de la mancha']:
    print(f'WER = {wer(ref, hip):.3f} · «{hip}»')

# %% 13 · Un error típico: otra frecuencia de muestreo
try:
    extractor(np.zeros(44100), sampling_rate=44100)
except ValueError as error:
    print('ValueError:', error)

# %% 14 · Transcribir tu propia grabación con Whisper [sin-ejecutar]
import numpy as np
from scipy.io import wavfile
from scipy.signal import resample_poly
from transformers import WhisperProcessor, WhisperForConditionalGeneration

procesador = WhisperProcessor.from_pretrained('openai/whisper-base')                 # unos 290 MB de pesos
modelo = WhisperForConditionalGeneration.from_pretrained('openai/whisper-base')

fs_tuyo, voz = wavfile.read('mi_voz.wav')       # el archivo que has grabado (en la carpeta de trabajo)
if voz.ndim == 2:
    voz = voz.mean(axis=1)                      # estéreo -> mono
if np.issubdtype(voz.dtype, np.integer):
    voz = voz / np.iinfo(voz.dtype).max         # enteros -> números entre -1 y 1
voz = resample_poly(voz, 16000, fs_tuyo).astype(np.float32)   # a 16 000 muestras por segundo
print('duración:', round(len(voz) / 16000, 1), 's')

entrada = procesador(voz, sampling_rate=16000, return_tensors='pt')
ids = modelo.generate(entrada.input_features, language='spanish', task='transcribe')
print(procesador.batch_decode(ids, skip_special_tokens=True)[0])

# %% 15 · Lo mismo con pipeline, y tus dos vocales [sin-ejecutar]
from transformers import pipeline

reconocedor = pipeline('automatic-speech-recognition', model='openai/whisper-base')
print(reconocedor({'raw': voz, 'sampling_rate': 16000}, generate_kwargs={'language': 'spanish', 'task': 'transcribe'}))

fs_v, vocales = wavfile.read('7-3-3-vocales.wav')   # el audio sintético de esta clase
print(reconocedor({'raw': (vocales / 32768).astype(np.float32), 'sampling_rate': fs_v}, generate_kwargs={'language': 'spanish'}))

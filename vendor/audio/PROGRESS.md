# KeebLab · Seguimiento de audio

Rama `fix/key-audio-profiles` desde `15e7748` (PR #3). Sin despliegue. Los archivos generados se consolidan en la última tanda. Para probar cualquier punto intermedio, ejecutar `npm ci` y `npm run build` antes de abrir la aplicación.

## 1 · Teclas grandes y retornos

- El banco local usa 5 para Enter, 6 para Espacio y 7 para Retroceso. ANSI e ISO comparten la toma de Enter y modelan de forma distinta el cuerpo y el apoyo. El probador usa su propia distribución. Shift y el bloque numérico parten de tomas normales. Si falta retorno se modela, sin repetir la pulsación. Se acortaron ataques con transitorios secundarios en Green, Apex y Lavender.
- Fuentes utilizadas: [créditos y licencias del banco](README.md), [asignación de ranuras](pack.cjs) y [originales](sources/). Sin audio de YouTube. Se conserva la pulsación personal sin colorear.
- Chrome y Playwright, HTML autónomo, 48 kHz. 78 presets y 194 switches por separado × 8 tipos de tecla × 2 fases = 4352 buffers. Todos finitos, con señal y sin recorte. Para cada par, RMS de retorno inferior. La prueba [audio.js](../../tests/audio.js) cambia temporalmente las muestras de Enter y comprueba su aislamiento, también al soltar. Se ejecuta desde [qa.py](../../tests/qa.py).
- Siguiente paso: comparar perfiles con el mismo 5075B Plus, V3 Cream Yellow Pro y PBT. Antes del cambio Cherry y XDA producen la misma señal.

## 2 · Perfiles de keycaps

[Cherry-XDA-SA.wav](Cherry-XDA-SA.wav) · WAV mono, 48 kHz, sin compresor ni variación aleatoria de velocidad. Simulación del Akko 5075B Plus Black & Silver con V3 Cream Yellow Pro, PBT, toma 0. La base es el banco Cream de Thomas Lai, kbsim ([MIT](LICENSE.txt)), no una grabación de ese Akko. En cada bloque suenan dos pulsaciones normales, Espacio, Enter ANSI, Enter ISO y Retroceso. Intervalo de 430 ms y liberación tras 166 ms.

| Inicio | Perfil | RMS al bajar | T95 al bajar | RMS al soltar | T95 al soltar |
|---|---|---:|---:|---:|---:|
| 0 s | Cherry | 0,02957 | 8,77 ms | 0,01139 | 8,75 ms |
| 3 s | XDA | 0,02957 | 12,29 ms | 0,01139 | 16,19 ms |
| 6 s | SA | 0,02957 | 15,60 ms | 0,01139 | 18,19 ms |

T95 mide el tiempo hasta acumular el 95 % de la energía del buffer de una tecla normal. RMS lineal sobre 210 ms. Igualar la energía facilita comparar timbres, aunque no garantiza idéntica sonoridad percibida. Son valores de la simulación. Cuatro modos amortiguados responden a la toma original sin cambiar su velocidad.

- Chrome y Playwright, HTML autónomo. Los 11 perfiles producen señales distintas en ambas fases. La regresión mide T95, nivel y cruces por cero de la respuesta impulsional del trío. Repetidos los 4352 buffers, sin valores inválidos ni retornos más fuertes.
- Siguiente paso: verificar vídeos por modelo y switch, enlazar el Akko indicado y separar la procedencia de la preescucha de la referencia externa.

## 3 · Referencias y distribuciones

- [Inventario](REFERENCES.md) con 23 vídeos únicos, diez modelos y cuatro comparaciones por switch. Los 14 enlaces de la aplicación figuran en el inventario. Separados los parámetros acústicos y los enlaces. Las fuentes se han cotejado por metadatos y capítulos. No se han importado muestras externas nuevas.
- Compilación con Node 26.14.0 y esbuild 0.28.2. Regenerados `index.html` y `dist/`. La compilación previa al cambio reproducía el HTML original de main byte a byte.
- Chrome con Playwright para Node. Pasan las regresiones de audio y los 4352 buffers tanto en archivo único como en la distribución dividida. Verificadas las pulsaciones y liberaciones reales del probador en ANSI e ISO, la detección de repetición, la vista 3D en español ISO e inglés ANSI, la carga y borrado de la muestra privada, el montaje y la vista móvil emulada. El WAV vuelve a generarse con PCM idéntico.
- Limitaciones: el navegador bloqueó HTTP en localhost. Se entregaron los recursos de dist mediante rutas de Playwright, comparando los gzip descomprimidos con los originales. Playwright para Python no estaba instalado. Se ejecutó la nueva prueba JavaScript directamente y se comprobó la sintaxis de qa.py, sin ejecutar las suites completas de Python ni GitHub Actions.
- Siguiente tanda: buscar el 3068B Plus Black & Gold con V3 Cream Yellow Pro y el AL71 con Crystal White en otro montaje. Seguir por AULA F75 / F75 Max y Wooting 60HE / 80HE. Comprobar generación de switch, distribución y modificaciones. Antes de integrar, ejecutar las suites completas de smoke y qa en los dos formatos y hacer escucha comparada con niveles igualados. Mantener los vídeos fuera del banco salvo licencia documentada.

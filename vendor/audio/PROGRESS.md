# KeebLab · Seguimiento de audio

Rama `fix/key-audio-profiles` desde `15e7748` (PR #3). Sin despliegue. Los archivos generados se consolidan en la última tanda. Para probar cualquier punto intermedio, ejecutar `npm ci` y `npm run build` antes de abrir la aplicación.

## 1 · Teclas grandes y retornos

- El banco local usa 5 para Enter, 6 para Espacio y 7 para Retroceso. ANSI e ISO comparten la toma de Enter y modelan de forma distinta el cuerpo y el apoyo. El probador usa su propia distribución. Shift y el bloque numérico parten de tomas normales. Si falta retorno se modela, sin repetir la pulsación. Se acortaron ataques con transitorios secundarios en Green, Apex y Lavender.
- Fuentes utilizadas: [créditos y licencias del banco](README.md), [asignación de ranuras](pack.cjs) y [originales](sources/). Sin audio de YouTube. Se conserva la pulsación personal sin colorear.
- Chrome y Playwright, HTML autónomo, 48 kHz. 78 presets y 194 switches por separado × 8 tipos de tecla × 2 fases = 4352 buffers. Todos finitos, con señal y sin recorte. Para cada par, RMS de retorno inferior. La prueba [audio.js](../../tests/audio.js) cambia temporalmente las muestras de Enter y comprueba su aislamiento, también al soltar. Se ejecuta desde [qa.py](../../tests/qa.py).
- Siguiente paso: comparar perfiles con el mismo 5075B Plus, V3 Cream Yellow Pro y PBT. Antes del cambio Cherry y XDA producen la misma señal.

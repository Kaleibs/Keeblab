# Revisión de realismo · 21 de diciembre de 2026

Base 34d9a5a de feat/stock-keycaps, un commit por delante de main c6ee8fe. Se trabajó en una copia limpia de las fuentes, dependencias de compilación y pruebas. El HTML reconstruido coincide byte a byte con el original antes de las modificaciones.

## 1. Correcciones

Se reprodujo que al poner las leyendas en el frontal el dibujo de Windows pasaba a ser el texto «win» en 2D y desaparecía en 3D. Ahora ambas vistas usan la misma ruta vectorial. Se evita también que pudding o jelly anulen la resina de las artesanas. Regresión de iconos en tests/models.js, cuatro teclas de Logitech. Pasaron models.js, audio.js y fidelity.js en Chromium con WebGL por software. Siguiente paso: ajustar perfiles y márgenes de serie. Reconstruir con node build.mjs al terminar las tandas.

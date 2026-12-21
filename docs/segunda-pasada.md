# Segunda revisión de fábrica · 21 de diciembre de 2026

Se partió de 5e00b7f, nueve commits por delante de main (c6ee8fe), tras comprobar las 12 ramas. Las copias anteriores de Windows quedan fuera de este clon. La compilación previa no produjo diferencias.

## Tanda 1. Regresiones

En la combinación de fuentes inicial se reprodujeron tres problemas. Las pantallas desplazaban las filas físicas del IQUNIX EZ80 y el Logitech PRO X2 RAPID, tanto en ANSI como en ISO. La rueda del segundo sobresalía 0,05 unidades del área prevista. En audio, la posición horizontal de F9 en BlackWidow V4 75 % y Halo75 V2 dependía del teclado anterior (0,59375 en lugar de 0,640625). La caché distinguía solo algunos modelos.

Se excluyen los dispositivos al calcular la fila de una tecla, se centra la rueda dentro del borde y se indexa la caché por modelo y distribución. Repetición sin incidencias. Pasaron tests/models.js, tests/audio.js y tests/fidelity.js en Chromium 160 sobre Windows. Las pruebas incluyen las 137 configuraciones en ANSI e ISO. No hacen falta fuentes externas para reproducir estas regresiones.

Siguiente paso a partir de este punto. Revisar cotas, filas y grupos de navegación contra las fichas de cada versión, luego recompilar y validar las dos salidas.

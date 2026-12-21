# Segunda revisión de fábrica · 21 de diciembre de 2026

Se partió de 5e00b7f, nueve commits por delante de main (c6ee8fe), tras comprobar las 12 ramas. Las copias anteriores de Windows quedan fuera de este clon. La compilación previa no produjo diferencias.

## Tanda 1. Regresiones

En la combinación de fuentes inicial se reprodujeron tres problemas. Las pantallas desplazaban las filas físicas del IQUNIX EZ80 y el Logitech PRO X2 RAPID, tanto en ANSI como en ISO. La rueda del segundo sobresalía 0,05 unidades del área prevista. En audio, la posición horizontal de F9 en BlackWidow V4 75 % y Halo75 V2 dependía del teclado anterior (0,59375 en lugar de 0,640625). La caché distinguía solo algunos modelos.

Se excluyen los dispositivos al calcular la fila de una tecla, se centra la rueda dentro del borde y se indexa la caché por modelo y distribución. Repetición sin incidencias. Pasaron tests/models.js, tests/audio.js y tests/fidelity.js en Chromium 160 sobre Windows. Las pruebas incluyen las 137 configuraciones en ANSI e ISO. No hacen falta fuentes externas para reproducir estas regresiones.

Siguiente paso a partir de este punto. Revisar cotas, filas y grupos de navegación contra las fichas de cada versión, luego recompilar y validar las dos salidas.

## Tanda 2 · Distribuciones y acabados de serie

[Inventario](stock.md) y [referencias por modelo](referencias2.md). Se amplían las cotas de 21 a 75 modelos. Otros 10 conservan ajustes previos y 33 usan la plantilla. Se incorporan Silver para AL71, White/Orange para EG75 y Purple/Blue para Ajazz. La geometría de fila usa los perfiles del motor. Por ejemplo, Cherry aproxima SS2 de Leopold. Los radios, alturas y leyendas secundarias siguen pendientes de medición por variante.

Se ajustan navegación y modificadores en AL66, AL68, AL71, B75 Pro Max, Keychron V1, Q2, K2, K8, Evo75, EG75, 80HE y K1/Pro, entre otros. Se revisan los controles de BlackWidow V4 75 % y el recuento en GMMK 2 y 3. La prueba detectó un Supr duplicado en EG75, corregido antes de guardar. Pasan models, audio y fidelity en Chromium con 140 variantes, 28 artisan y 197 switches.

El siguiente paso es comprobar en cámara cercana las paredes pudding y el relieve de las artisan.

## Tanda 3 · Materiales en primer plano

La pared pudding difunde el color en función de la distancia al LED y de la altura local, con un labio inferior más opaco. La estimación usa un LED por tecla y el material existente, sin pases de refracción. Las líneas de las artisan siguen las capas de esmalte. Luna, Estrella y Sakura incorporan piedras facetadas con aro solo en estudio. Se evita crear una tercera textura sin uso en calidad ligera.

Chromium con SwiftShader, sin errores WebGL. Pasaron 10 casos en tests/stock-render.py entre archivo local y dist por HTTP, ES y EN, escritorio y emulación iPhone 13. Dos mezclan pudding y artisan. Los recuentos en estudio de las capturas pudding son 108 llamadas con RGB y 107 sin RGB. Son comprobaciones del render, no una medida de FPS en GPU física.

| AL71 Silver | EG75 White / Orange |
|---|---|
| ![AL71](al71-pass2.jpg) | ![EG75](eg75-pass2.jpg) |
| Pudding encendido | Pudding apagado |
| ![RGB](pudding-pass2.jpg) | ![Sin RGB](off-pass2.jpg) |

![Luna, Sakura y Gatito](art-pass2.jpg)

Siguiente paso pendiente en este corte. Contrastar las señales de ataque y retorno con el banco de muestras y comprobar las dos compilaciones.

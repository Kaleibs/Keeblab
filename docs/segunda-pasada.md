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

## Tanda 4 · Pulsación y retorno

[Escucha A/B con créditos y tiempos](../vendor/audio/README.md#controlled-ab-2026-12-21) y [seis switches en el mismo montaje](../vendor/audio/Studio-ASA.wav). Se preserva la envolvente de la toma en la mezcla paralela y el último contacto de retornos breves. En ABS se recupera también la vía directa de los ataques a 44,1 kHz de Red, Brown y Blue. El retorno del U4 lleva más amortiguación que el U4T. Se detectó una inversión del contenido en agudos entre seco y lubricado de fábrica en la prueba de teclado y se ajustó el filtro.

Se usó el 5075B Plus simulado, perfil ASA, misma zona y toma, 24 kHz. Las 56 comparaciones aíslan letra, espacio, Enter ANSI y retroceso, por separado al bajar y subir. Black, Brown y Blue con PBT y ABS, Red solo con ABS. Medianas de la distancia absoluta al banco, antes y después. Se mide la duración entre el 5 % y el 95 % de energía y el centroide espectral ponderado por potencia.

| Material | Evento | Diferencia de duración (ms) | Diferencia de centroide (Hz) |
|---|---|---|---|
| PBT | Pulsar | 4,21 → 3,73 | 890 → 804 |
| PBT | Soltar | 1,19 → 0,93 | 1594 → 1408 |
| ABS | Pulsar | 4,33 → 2,16 | 1021 → 640 |
| ABS | Soltar | 1,50 → 0,83 | 1553 → 1329 |

Estos resultados miden la coloración del procesado. No validan el sonido de una unidad física concreta. Los 140 montajes pasaron 1.400 pruebas de señal incluyendo Enter ISO y ANSI. Los seis segmentos de Studio-ASA quedaron a −29,97 dBFS RMS en la ventana activa, con pico inferior a 0,84.

Para el roce durante la bajada se consultó el pico a mitad de recorrido de RTINGS en [Oil King](https://www.rtings.com/keyboard-switch/reviews/gateron/oil-king), [U4 62 g](https://www.rtings.com/keyboard-switch/reviews/gazzew/boba-u4-62g), [U4T 62 g](https://www.rtings.com/keyboard-switch/reviews/gazzew/boba-u4t-62g), [Box Jade](https://www.rtings.com/keyboard-switch/reviews/kailh/box-jade), [Cream Yellow Pro](https://www.rtings.com/keyboard-switch/reviews/akko/v3-cream-yellow-pro) y [MX Clear](https://www.rtings.com/keyboard-switch/reviews/cherry/mx-clear). El peso y la revisión pueden variar. El dato solo orienta una componente débil de fricción. No se asigna al golpe de fondo ni al retorno. [Vídeo del Akko](https://www.youtube.com/watch?v=n8gcLIyMNUQ) como enlace externo. Ninguna extracción de vídeo. Las simulaciones de Oil King, U4, U4T, Jade y Cream Yellow parten de muestras de otros switches, identificadas en los créditos.

Siguiente paso de este corte. Verificar de nuevo las salidas y conseguir pares de grabaciones con autorización explícita, preferiblemente en la misma carcasa y posición de micrófono.

## Tanda 5 · Bordes estrechos

Se amplía el ajuste a 85 carcasas. Se han añadido Razer Huntsman Mini, Wooting 60HE, Logitech G PRO X 60, RK61, GXT 865 Asta, Corsair K70 MAX, Redragon K552 y K556, Akko MOD68 HE y Gungnyr TKL Pro. [Cotas y enlaces](referencias2.md). En K552, K556 y Gungnyr se ha reducido el hueco entre filas conservando el paso de tecla. La distancia entre bloques es una estimación. La prueba geométrica en el G PRO X 60 exige un borde mínimo que deja 290,9 mm para una referencia de 290 mm. Para el Wooting se usó como aproximación la revisión 60HE+, para el K556 la V2 y para el K552 la Rainbow. En RK61 hay más de una revisión. Hay 23 plantillas y 10 ajustes previos sin recalibrar. Para los RS8, algunas fichas indican un ancho que no admite las 87 teclas con el paso actual. Se mantiene la plantilla hasta verificarlo.

La prueba acústica rápida de tests/acoustics.py volvió a pasar después de corregir el filtro. Se probó la salida del AudioWorklet en 3D con 30 switches, cuatro parejas, ratón y teclado. En el siguiente corte hay que repetir las pruebas de render con los nuevos modelos estrechos, compilar y verificar los archivos gzip.

## Comprobación final de b6ab860

El árbol descargado de GitHub coincide byte por byte con el ensayado. Dos ejecuciones de node build.mjs generan los mismos archivos. Los seis gzip se descomprimen a sus originales. Pasaron tests/models.js, tests/audio.js, tests/fidelity.js y los 14 casos de tests/stock-render.py. Se comprobó el cambio 2D → 3D y el contexto WebGL de cada caso.

| Entorno Chromium | Idioma | Modelos probados |
|---|---|---|
| Escritorio | ES | BlackWidow V4 75 %, 3068B Plus, Evo75, Gungnyr TKL Pro |
| Escritorio | EN | 5075B Plus, AL71, K552 Kumara |
| Móvil emulado | ES | RS7 V3, EG75, G PRO X 60 |
| Móvil emulado | EN | Halo75 V2, AL80, AL68, K556 Devarajas |

Para reproducir, ejecutar desde la raíz con Python en UTF-8, Playwright, Chromium y NumPy. CHROMIUM_EXECUTABLE permite elegir el navegador en los dos scripts stock. La comprobación de sonido en vivo empleó la función run de tests/acoustics.py con quick=True y calidad ligera.

- node build.mjs
- python tests/stock-render.py
- python tests/stock-audio.py
- python tests/acoustics.py index.html --quick

Para retomar, empezar por las filas Plantilla de [stock.md](stock.md), verificar la vista superior del Newskill y distinguir los RS8 Air y Neo. Contrastar las leyendas secundarias y perfiles por fila con tomas laterales del SKU exacto. Medir tiempos de cuadro en móvil real y una GPU antigua. Sustituir solo con permiso los bancos de familia por pares de pulsación y retorno del modelo correspondiente. Mantener la rama separada de main y sin despliegue.

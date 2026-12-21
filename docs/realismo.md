# Revisión de realismo · 21 de diciembre de 2026

Base 34d9a5a de feat/stock-keycaps, un commit por delante de main c6ee8fe. Se trabajó en una copia limpia de las fuentes, dependencias de compilación y pruebas. El HTML reconstruido coincide byte a byte con el original antes de las modificaciones.

## 1. Correcciones

Se reprodujo que al poner las leyendas en el frontal el dibujo de Windows pasaba a ser el texto «win» en 2D y desaparecía en 3D. Ahora ambas vistas usan la misma ruta vectorial. Se evita también que pudding o jelly anulen la resina de las artesanas. Regresión de iconos en tests/models.js, cuatro teclas de Logitech. Pasaron models.js, audio.js y fidelity.js en Chromium con WebGL por software. Siguiente paso: ajustar perfiles y márgenes de serie. Reconstruir con node build.mjs al terminar las tandas.

## 2. Perfiles de fábrica y carcasas

[Inventario generado de los 118 premontados y 137 variantes](stock.md). Las pruebas recorren ANSI e ISO, comprueban los vértices, colores y leyendas, la recuperación de los ajustes y las dimensiones exteriores de los ocho modelos siguientes. No se verificó individualmente el aspecto de las 137 combinaciones con fotografías. Las alturas de fila, inclinaciones, colores, radios, división de bloques, posición de mandos, puertos y fondos siguen siendo representaciones aproximadas.

- Akko [5075B Plus Black & Silver](https://akkogear.eu/products/black-silver-5075b-plus-mechanical-keyboard), ASA, 335 × 146. Se estima la distribución de 82 teclas y rueda. [Guía de perfiles](https://en.akkogear.com/blog-ultimate-guide-to-keycap-profiles/). Alturas ASA estimadas con cuatro filas y cuenco esférico.
- Akko 3068B Plus Black & Gold. [ISO europea en Cherry](https://akkogear.eu/products/black-gold-3068b-plus-iso-mechanical-keyboard) y [edición global en ASA](https://en.akkogear.com/product/blackgold-3068b-mechanical-keyboard/). Se comparten 316 × 107. La variante global se representa en ANSI. El switch se puede cambiar.
- Yunzii [AL80](https://www.yunzii.com/products/yunzii-al80-qmk-via-aluminum-lcd-mechanical-keyboard), [B75 Pro](https://www.yunzii.com/products/yunzii-b75-pro-mechanical-keyboard) y [AL66](https://www.yunzii.com/products/yunzii-al66-mechanical-keyboard). Perfil Cherry, PBT y 80, 82 y 66 teclas respectivamente. Se unifica el tamaño con el del fabricante.
- Keychron [Q1 HE](https://www.keychron.com/products/keychron-q1-he-qmk-wireless-custom-keyboard) y [Q1 Pro](https://www.keychron.com/products/keychron-q1-pro-qmk-via-wireless-custom-mechanical-keyboard), OSA y KSA, 327,5 × 145, ángulo de 5,2°. 81 teclas ANSI con mando. Se aproximan los biseles y la altura del marco.
- [AULA F75](https://epomaker.com/products/epomaker-aula-f75). 80 teclas, carcasa de 322,7 × 143,2 y posición baja de 5°. Se conserva la combinación Glacier Blue de la app.

Las medidas son en milímetros. El recuento excluye pantalla y rueda. En otras configuraciones se conserva la plantilla cuando no hay medidas o al cambiar el formato. Siguiente paso: materiales de las teclas de doble inyección, modificadores transparentes y artesanas.

## 3. Materiales

Las pudding usan una sola pared con altura normalizada respecto a la fila. El hombro opaco y el difusor lechoso se separan por altura y el RGB pierde intensidad en los dos extremos. Se mantiene una pasada para la pared y otra para la tapa. El efecto es una aproximación de dispersión y no simula el transporte óptico completo. Referencias de [HyperX](https://row.hyperx.com/es/products/hyperx-pudding-keycaps-abs-full-key-set) y [ATK RS7 V3](https://www.atk.store/products/atk-rs7-v3-aluminum-hall-effect-keyboard). Los modificadores del RS7 V3 usan PC tintado, con excepción de la barra y los reemplazos individuales. El RS7 Turbo usa naranja de partida.

Las 28 artesanas de relieve llevan capas de esmalte biseladas sobre una base de resina y trazos más finos. Estudio añade cantos metálicos. Ligero reduce la subdivisión, el número de capas transparentes y la complejidad del material. Se conservan las ilustraciones y fotos personalizadas. Se verificaron posiciones y normales de las 28 mallas. En Chromium pasaron models.js, audio.js y fidelity.js.

Capturas del visor en Estudio: [Akko](akko-asa.jpg), [Yunzii](yunzii-al80.jpg), [pudding](pudding.jpg) y [artesanas](resin.jpg). Siguiente paso: medir el recorte de los retornos y comprobar las dos distribuciones.

## 4. Otros dos premontados y catálogo

- [Royal Kludge R75](https://rkgamingstore.com/collections/75-keyboards/products/r75-75-wired-gaming-keyboard). Variante de cable con 81 teclas, rueda, perfil MDA y cotas 323,1 × 142 convertidas desde pulgadas. Aplicado también a Clay Green, sin confirmar el perfil de cada tirada.
- [MelGeek Real81](https://www.melgeek.com/products/melgeek-real81-gaming-keyboard). 81 teclas, perfil OEM, acabado translúcido e impresión aproximada. La carcasa sigue siendo genérica.

En conjunto se ajustaron nueve pares de cotas exteriores y nueve distribuciones de fábrica, con ocho modelos en común. [Índice de referencias](contraste.md). El inventario se regeneró desde el editor con las 137 configuraciones. El siguiente paso de modelado es cotejar las fotos de las variantes exactas, empezando por los modelos que siguen usando plantilla, y documentar las leyendas secundarias según país. No se asignaron perfiles por coincidencias parciales en los buscadores.

## 5. Pulsación y liberación

- Se corrigió el recorte de Retroceso en Black Ink. El golpe empezaba a los 38,29 ms y el retorno se cortaba a los 34 ms. El nuevo comienzo queda a 3 ms y conserva el 93,60 % de la energía del clip. Se ajustan 41 entradas con fundido corto cuando la energía previa es baja y se amplía la ventana si hace falta. Se protege la grabación personal.
- La liberación recuerda la toma de cada tecla, incluso con varias pulsadas. El comparador mantiene también el índice elegido para cada letra. Cuando falta un retorno se sintetiza el tope superior. Se diferencian los clics de funda y de barra. Espacio, Enter y Retroceso tienen posiciones separadas en el banco. Enter ANSI e ISO comparten la fuente y simulan masas y resonancias distintas.
- Para Akko V3 Cream Yellow Pro se usaron descripciones y mediciones de [RTINGS](https://www.rtings.com/keyboard-switch/reviews/akko/v3-cream-yellow-pro) y [Milktooth](https://milktooth.com/products/cream-yellow-pro). El [vídeo de referencia](https://www.youtube.com/watch?v=n8gcLIyMNUQ) es externo. No se extrajo audio ni se midió una forma de onda del vídeo. Para [MX Clear](https://www.rtings.com/keyboard-switch/reviews/cherry/mx-clear) se tomó como orientación la zona de 1965 Hz y el fondo de 88 gf. Ecualización, tiempos y mezcla siguen siendo estimaciones.
- [Escuchar seis switches con el mismo volumen RMS](../vendor/audio/Studio-ASA.wav). [Orden, licencia y método](../vendor/audio/README.md). No se añadieron grabaciones de terceros. Los cinco primeros son aproximaciones a partir de otras familias y el último usa muestras MX Black PBT con montaje simulado.
- Comparación con 24 eventos de MX Black, Brown y Blue en PBT. Cuatro teclas por switch, pulsación y retorno por separado. El material y la tecla de la muestra deben coincidir para mezclar una parte de la señal original con la respuesta procesada, conservando la energía. Frente a la versión intermedia sin esta mezcla, la mediana de la desviación absoluta del centroide espectral respecto al banco pasó de 1232 a 890 Hz al pulsar y de 2578 a 1594 Hz al soltar. [Antes](../vendor/audio/before-mix.csv) y [después](../vendor/audio/stock-comparison.csv). La distancia al banco mide cuánto modifica la señal el motor. Falta comparar con grabaciones autorizadas del montaje exacto.
- En la ronda de pulsaciones en 3D pasaron 30 switches y cuatro parejas en modo rápido, incluidos ratón y teclado. Se midió en la salida de la aplicación antes de añadir la mezcla paralela. En el diagnóstico de los búferes finales pasaron las comprobaciones acústicas de materiales, espumas, posición, teclas y timbre. Siguiente paso: repetir en un dispositivo físico, validar con tomas independientes de cada montaje y comprobar la latencia.

## 6. Compilación y pruebas de la rama

Se regeneraron index.html y dist/ con `node build.mjs`. Las seis copias gzip coinciden con sus originales al descomprimirlas. No se ha desplegado. En Chromium con WebGL por software, `python tests/stock-render.py` abrió cada configuración en 2D y después en 3D, verificó teclado, lienzo, número de teclas, dibujo, estado de WebGL y carga de muestras. El modo móvil usa la emulación de iPhone 13 en Chromium.

| Salida | Vista | Modelo | Teclas | Resultado |
|---|---|---|---:|---|
| dist/ | Móvil ES | ATK RS7 V3 | 85 | OK |
| dist/ | Escritorio EN | Akko 5075B Plus | 82 | OK |
| index.html | Móvil EN | Yunzii AL80 | 80 | OK |
| index.html | Escritorio ES | Akko 3068B Plus | 69 | OK |

Pasaron también tests/models.js, tests/audio.js y tests/fidelity.js sobre la versión distribuida. Se recorre la geometría de 137 variantes en ambas distribuciones y 28 artesanas de relieve. Se comprueba que las 197 opciones de switch producen pulsación y liberación finitas, audibles y distintas entre sí para cada switch. No se han certificado los 197 timbres individualmente. Quedan por validar el rendimiento en GPU antiguas, Safari y teléfonos físicos.

De 118 premontados, nueve aplican las nuevas medidas, diez tienen tratamiento previo de carcasa y 99 conservan dimensiones de plantilla. En la tanda siguiente conviene resolver primero las discrepancias entre medidas y distribución en los compactos, como HyperX Alloy Origins 60 y Corsair K65 RGB Mini, y separar las variantes con reposamuñecas. Mantener la rama independiente.

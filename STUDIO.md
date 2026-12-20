# KeebLab · avances del 19 de diciembre de 2026

Rama feat/board-fidelity-studio sobre b3141af. Para retomar, ejecutar node build.mjs desde la raíz y servir dist. Los artefactos se actualizan al cierre.

[Captura del Rainy 75 Pro en Estudio](docs/rainy-studio.jpg) · [Comparador acústico](docs/listening.jpg)

## 1. Geometría y catálogo

Rainy 75 Standard y Pro tienen distribución ANSI propia, flechas separadas, puentes de aluminio, inclinación de 7° y huella de 317,5 × 139,7 mm. La cara inferior es una aproximación visual. El cambio manual a ISO es una adaptación. PP tiene identidad propia en el selector y en el modelo acústico del Standard y Neo75. Los coeficientes son estimaciones.

- [Ficha de Wobkey](https://wiki.wobkey.com/en/Products/Rainy-75/Specs) y fichas de catálogo SPECS.
- [Referencias de audio](vendor/audio/REFERENCES.md) para AULA, Wooting y Akko. El 3068B Plus enlaza a la toma ISO DE de HN Keyboard Acoustics con V3 Cream Yellow Pro. El color Black & Gold queda sin confirmar. La anterior referencia con Jelly Black se conserva únicamente para contrastar variantes.
- Chrome local, HTML autónomo. Pasan tests/fidelity.js, tests/models.js y tests/audio.js. Comprobadas las vistas superior e inferior del Rainy y los enlaces del panel.
- Siguiente paso de geometría pendiente. Contrastar la trasera y los recortes de puertos con fotografías acotadas y ampliar plantillas a otras familias.

## 2. Estudio

Contraluz independiente, preset Catálogo, acabado direccional en superficies metálicas y oclusión aproximada en la falda de las teclas. Técnicas procedimentales sobre el shader existente, sin postprocesado adicional en Ligero. En móvil se puede arrastrar la cabecera o pulsar ↕.

Chrome local, WebGL por software. Verificados Rainy Pro con 81 teclas en Estudio y contraluz 196 %, dist en español, panel móvil en inglés con dos alturas y cierre. Próximo paso pendiente. Comparar iluminación con una foto controlada de la misma unidad y medir rendimiento en GPU física.

## 3. Grabaciones

Se añadieron 36 recortes PBT de Cherry MX Black, Brown y Blue procedentes de Mechvibes. [Procedencia, licencia y conversión](vendor/audio/README.md). Cada switch tiene ocho ataques y cuatro retornos. En Chrome con dist se comprobó el banco, el aislamiento de Enter, la diferencia entre ataque y retorno y los niveles por tecla. Pasan audio.js, fidelity.js y models.js. Las referencias de YouTube son externas. Próximo paso pendiente. Conseguir grabaciones autorizadas de montajes concretos de Yunzii, Akko y Razer.

## 4. Compatibilidad física

La ficha contrasta la familia del switch y de la PCB, formato, estabilizadores y tipo de conexión según PRESETS, KITS y SPECS. Permite cotejar tres anchos de keycap. Las dudas sobre ISO, polaridad, anclajes y variantes se muestran como advertencias. Verificación local con 162 entradas sin conflictos de serie y casos incompatibles inducidos. Probados móvil EN y escritorio ES con barras de 7u y 6,25u. Siguiente paso pendiente. Añadir matrices de PCB por revisión y dimensiones de sets documentadas.

## 5. Comparador acústico

Comparar teclados → Sonido. Elige dos configuraciones o la misma en ambos lados. Cambia el perfil de cada una sin modificar el editor. A, S, D, Espacio, Enter y Retroceso se reproducen con los mismos intervalos y un retorno a 102 ms. Se iguala la energía RMS de la secuencia completa atenuando el lado con más energía. La ganancia conserva la relación entre ataque y retorno. El resultado representa una simulación sin calibración en dB SPL.

Pruebas con Chrome, dist ES y autónomo EN en móvil emulado. Verificados reproducción individual y secuencial, parada, cierre e intercambio. tests/fidelity.js comprueba igualdad RMS con Cherry frente a XDA y SA sobre Rainy Standard, diferencias de señal, determinismo y picos. Fuentes en vendor/audio/README.md. Próximo paso pendiente. Escucha ciega con grabaciones autorizadas de la misma unidad y micro a distancia fija.

### Control de nivel y duración

Señal simulada de una letra en Akko 5075B Plus con V3 Cream Yellow Pro, con el perfil como única variable. Se midió keyBuffer en OfflineAudioContext a 48 kHz, toma 0, zona 1, antes de panorama, compresión y ajuste A/B. El T95 es el tiempo hasta acumular el 95 % de la energía del evento, no la longitud del archivo.

| Perfil | RMS de pulsación | T95 de pulsación | RMS de retorno | T95 de retorno |
| --- | ---: | ---: | ---: | ---: |
| Cherry | −32,30 dBFS | 7,94 ms | −41,31 dBFS | 7,65 ms |
| XDA | −32,30 dBFS | 9,44 ms | −41,31 dBFS | 10,75 ms |
| SA | −32,30 dBFS | 17,17 ms | −41,31 dBFS | 15,56 ms |

La [referencia del 5075B Plus](https://www.youtube.com/watch?v=n8gcLIyMNUQ) es para escucha externa. Los números de la tabla proceden exclusivamente del motor local.

### Verificación de la distribución

Artefactos regenerados en 2446fa3. Los seis gzip se descomprimieron y coincidieron byte por byte con sus archivos fuente. Pasó la navegación en 2D y 3D de tests/qa.py en los cuatro casos ES/EN y escritorio/móvil emulado. Entorno Windows, Chrome con SwiftShader. En esta sesión se usó una tubería local para el bucle de eventos de Python y se probó dist con rutas de Playwright a archivos locales. Sin despliegue.

### Cierre de la tanda

tests/qa.py index.html terminó con código 0, incluida la regresión acústica completa por pulsaciones 3D con 68 switches, 12 parejas, teclado y ratón. La validación de catálogo recorrió 162 entradas, 160 modelos de base (72 aproximados) y 197 switches. Durante la ejecución se terminó de ajustar el desplazamiento del comparador móvil y el intercambio de perfiles. Se repitió la prueba específica de A/B con los archivos finales en dist y en el HTML autónomo. La suite completa de Python no se ejecutó sobre dist.

Para la siguiente tanda, priorizar las geometrías de base aún aproximadas y contrastar el Rainy con una unidad física. Mantener el audio de vídeo como enlace hasta tener una autorización verificable.

## 20 de diciembre · referencias y retornos

Rama feat/switch-evidence-and-studio desde 23b99e5. [Índice de fuentes por switch](vendor/audio/SWITCHES.md). Nuevos recortes y atribución en [audio](vendor/audio/README.md). En Chrome pasaron las pruebas del catálogo, fidelidad y audio, incluida la comprobación de ataque y retorno de los 197 switches. El siguiente paso acústico es cotejar las simulaciones con nuevas grabaciones cedidas para redistribución, empezando por los siete modelos sin vídeo seleccionado. Ejecutar node build.mjs para reconstruir ambos paquetes.

## 20 de diciembre · catálogo

Ocho modelos nuevos con bases aproximadas. [Datos y enlaces de fabricante](src/boards-2026.js). Redragon PENUMBRA K687 HE y NOVA K709 HE, Razer BlackWidow V4 Tenkeyless HyperSpeed y Huntsman V3 Pro Low-profile TKL 8KHz, Logitech PRO X2 RAPID y G515 RAPID TKL, Yunzii AL75 Pro y Akko Bun Wonderland 5075 V5. Los precios y los parámetros de audio son orientativos. En el K709 se representa el POM de la tabla de especificaciones y se avisa de la contradicción con el texto comercial. La referencia de Akko es sólo del V3 Piano Pro. Usamos perfiles geométricos aproximados para MOG y perfil bajo.

Pasaron audio.js, fidelity.js y models.js en Chrome con dist. Verificados recuentos documentados, ausencia de solapamientos ANSI, compatibilidad de serie y recuperación por enlace. Próximo paso pendiente. Verificar los controles multimedia y pesos inferiores con medidas de unidades físicas y contrastar el material de la variante del K709.

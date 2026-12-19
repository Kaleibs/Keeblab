# KeebLab · avances del 19 de diciembre de 2026

Rama feat/board-fidelity-studio sobre b3141af. Para retomar, ejecutar node build.mjs desde la raíz y servir dist. Los artefactos se actualizan al cierre.

## 1. Geometría y catálogo

Rainy 75 Standard y Pro tienen distribución ANSI propia, flechas separadas, puentes de aluminio, inclinación de 7° y huella de 317,5 × 139,7 mm. La cara inferior es una aproximación visual. El cambio manual a ISO es una adaptación. PP tiene identidad propia en el selector y en el modelo acústico del Standard y Neo75. Los coeficientes son estimaciones.

- [Ficha de Wobkey](https://wiki.wobkey.com/en/Products/Rainy-75/Specs) y fichas de catálogo SPECS.
- [Referencias de audio](vendor/audio/REFERENCES.md) para AULA, Wooting y Akko. La referencia de 3068B Plus corresponde a otra variante. No atribuirle el switch Jelly Black sin verificarlo.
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

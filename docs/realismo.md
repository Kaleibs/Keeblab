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

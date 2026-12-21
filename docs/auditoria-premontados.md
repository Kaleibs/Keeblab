# Auditoría de premontados

- [Inventario generado de todos los modelos y variantes](stock-verificacion.md). Cada fila distingue el color y el switch que carga el editor, la distribución, el tamaño del render y la referencia disponible. No se atribuye al fabricante lo que sólo se ha comprobado en el editor.
- La auditoría ejecuta las funciones reales de la app para cargar los presets, revisar identidades de teclas, compatibilidad del tipo de switch y equivalencia al guardar y volver a abrir. Los casos de regresión revisan la selección de variantes en el asistente, el estado «de serie» en el comparador, la pantalla de un teclado que no está activo y layouts específicos de ATK, Yunzii y Attack Shark.
- Los SKU seleccionados de la tienda del fabricante no equivalen a su inventario histórico ni a la disponibilidad en España. Los tonos heredan las limitaciones de las fotos de producto y del material que puede dibujar el motor. No se usa un switch distinto cuando las variantes auténticas comparten el mismo.
- La [tabla anterior](stock.md) se conserva como foto de la pasada previa, no como inventario actual.

## Discrepancias que no se han certificado

| Modelo / familia | Qué queda abierto |
|---|---|
| Krom Kasic | [425 × 135 × 45 mm oficiales](https://kromgaming.com/teclados/kasic). Se cargan las 105 posiciones ISO-ES y el switch rojo. El paso de la plantilla no entra en ese ancho; no se ha forzado la escala de la carcasa para hacerla cuadrar. |
| Corsair K100 RGB | Se han modelado las seis teclas G del [manual ANSI de Corsair](https://assets.corsair.com/image/upload/corsairmedia/sys_master/productcontent/49_001877_AB_NA_K100_RGB_Optical_Mechanical_QSG.pdf#page=2) y separado [OPX y MX Speed](https://help.corsair.com/hc/en-us/articles/360050111132-Product-information-K100-RGB-Gaming-Keyboard). Las teclas G son visibles y pulsables en la vista, no ejecutan macros; la rueda iCUE y el passthrough no están modelados con precisión. |
| SteelSeries Apex Pro TKL 2023 | [64 teclas OmniPoint](https://support.steelseries.com/hc/en-us/articles/9644740151181-Does-the-Apex-Pro-TKL-2023-Wired-Wireless-feature-OmniPoint-Switches); las demás tienen switches rojos fijos. El audio sigue sin separar ambas zonas. |
| Wooting 80HE | Se corrigió el switch al L60 V2. Los acabados translúcidos y de zinc tienen materiales y geometría diferentes, no se han añadido como meros recolores ABS. |
| Yunzii AL80 | Se contrastaron las combinaciones de venta. La forma y ocupación real de la pantalla necesita otra pasada; la foto cenital y el recuento publicado no coinciden de forma inequívoca. |
| Razer BlackWidow V4 75% Phantom | La familia Phantom usa acabado translúcido y cuerpo distinto. Las opciones modeladas son las originales negra y blanca; no se da por equivalente la Phantom. |
| GravaStar Mercury K1 Pro | [Interstellar Silver](https://www.gravastar.com/products/mercury-k1-pro-silver), [Ghost Silver](https://www.gravastar.com/products/mercury-k1-pro-ghost-silver) y [Cyberpunk](https://www.gravastar.com/products/mercury-k1-pro-cyberpunk) comparten Speedy Mint, no las keycaps: PBT de doble inyección, policarbonato translúcido esmerilado y PBT pudding respectivamente. Las cotas publicadas de fondo difieren (178,6 frente a 187,6 mm); no se ha escalado por igual el interior y el exoesqueleto ni añadido los acabados pendientes como recolores. |
| Rainy 75 | WOBKEY lista [Electro Yellow Pro con JWK WOB](https://www.wobkey.com/products/rainy75?variant=45450044539115), [Electro Purple Pro con Kailh Cocoa](https://www.wobkey.com/products/rainy75?variant=45523411239147) y una [Pro Black Nordic ISO separada](https://www.wobkey.com/products/wobkey-rainy75-pro-black-swedish-iso). Quedan por contrastar keycaps y contrapesos de cada SKU antes de añadirlos al render. |
| MOD68 HE, ATK 68 V2 y varios ATK | Separar las versiones exactas antes de ampliar; el distribuidor puede cambiar placa, leyendas y switch con el mismo nombre comercial. No se mezclan las variantes ISO-DE/Nordic con ISO-ES. |
| Resto de modelos con fuentes incompletas | Verificación de funcionamiento disponible. La ficha de un modelo no demuestra todos sus colores, switches o revisiones de fábrica. |

Quedan sin prueba física el color, la geometría fina, el sonido real, Safari en un iPhone y el rendimiento en una GPU antigua.

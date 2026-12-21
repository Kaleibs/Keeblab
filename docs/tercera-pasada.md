# Tercera pasada · 21 de diciembre de 2026

## 1. Grabaciones por tecla y evento

Base b63d965. Antes del cambio, una toma estéreo solo en el canal derecho se rechazaba y el audio de una letra se reproducía idéntico en Espacio, Enter ANSI, Enter ISO y Retroceso. Se conserva el canal con mayor pico y se distinguen los diez eventos. La antigua clave de almacenamiento se mantiene para la pulsación normal. Las tomas que faltan siguen la ruta de audio incluida. El límite es de 200 ms por golpe y las muestras personales no se suben ni se distribuyen.

Prueba reproducible con python tests/recordings.py. Usa dos señales sintéticas creadas en memoria. Pasó en Chromium en español a 390 px y en inglés a 1360 px con recarga, borrado independiente, aislamiento entre teclados y reproducción en el motor. También pasaron models, audio y fidelity. No se han importado grabaciones de terceros. Los [créditos y licencias](../vendor/audio/README.md) siguen vigentes.

Siguiente paso en este corte. Comprobar la geometría del QL75 y del 5075 V5 TMR, contrastar las carcasas pendientes y regenerar ambas distribuciones.

## 2. Geometría y materiales

| [Yunzii QL75](https://www.yunzii.com/es/collections/new-keyboards/products/yunzii-ql75-retro-typewriter-qmk-via-mechanical-keyboard) | [Akko 5075 V5 TMR](https://en.akkogear.com/product/5075-v5-tmr-magnetic-switch-keyboard/) |
|---|---|
| ![QL75](ql75.jpg) | ![5075 V5 TMR](tmr.jpg) |
| ![Teclas redondas y modificadores alargados](round.jpg) | ![Textura y leyendas frontales](fiber.jpg) |

En el QL75 se reserva la banda trasera para la ranura de apoyo, la palanca y los rodillos. La profundidad del cuerpo y el ancho proceden de la ficha. La altura del soporte, la curva de la palanca y el radio de las teclas se estiman a partir de la [vista superior](https://shopee.co.id/YUNZII-QL75-QL-75-Retro-Typewriter-QMK-VIA-Mechanical-Keyboard-i.1234230364.43022247360). El modelo utiliza ABS oscuro, cara curva y leyenda centrada. La posición ISO de Enter conserva la geometría en L. Las ruedas y palanca son decorativas. Para la variante de fábrica se toma la fila superior compacta y se apaga el RGB inicial para mostrar el contraste.

La [variante negra del Akko](https://akkogear.eu/products/5075-v5-tmr-magnetic-keyboard) lleva 82 teclas ANSI y rueda. Se aproxima PC y ABS con el material ABS. En estudio las fibras se dibujan en la textura de leyendas que ya usaba cada tecla. La placa de aluminio y el montaje gasket se reflejan en la simulación. Se ha conservado la referencia externa de sonido. En el [M1 V5 HE](https://www.monsgeek.com/keyboard/m1-v5-he-magnetic-switch-keyboard/) la posición de la rueda y la columna comparten esta aproximación, con teclas transparentes.

[Inventario actualizado](stock.md) y [fuentes de medidas](referencias2.md). El nuevo ajuste de la abertura evita ampliar la carcasa en las dos versiones del MK80, Tempest K20 Beast y Logitech G PRO X 60. Se elimina la excepción de 0,9 mm para el Logitech. Se comprueba que la placa queda dentro del perímetro y se compara con las cotas, también en los demás modelos ajustados.

Se incorporan además las dos versiones Serike V2, ATK 68 V2, PMO Wave 75 Pro, ATK RS6 V2 y Attack Shark X68 HE. Para ATK 68 se usa como referencia la edición de 312 mm, otras revisiones cambian de tamaño. Para RS6 V2 se tomó como aproximación la [familia RS6](https://www.atk.store/en-jp/blogs/news/built-with-aspas-atk-rs6-hall-effect-keyboard-live-now-with-exclusive-gifts). La medida del PMO es comercial y el [recuento de teclas](https://mechanicalkeyboards.com/products/PMOKEY-Wave-75-Pro-Aluminum-Wireless-Keyboard) se comprobó aparte. La [revisión posterior de Serike V2 y grabaciones](regresion-serike-grabaciones.md) separa las teclas visibles en las fotos oficiales del recuento publicado. Las leyendas seleccionables en el editor pueden diferir del país de venta.

Quedan 11 plantillas. Gamakay LK75, Krom Kasic, GravaStar Mercury K1 Pro, ATK Edge 75 HE, ATK RS6+, ATK RS7 V3, ATK RS7 Turbo, ATK RS8 Air, ATK RS8 Neo, ATK Hex 80 V2, Attack Shark X85. Otros diez modelos mantienen el ajuste de versiones previas. Antes de aplicar las cotas del Mercury hay que separar el armazón exterior del cuerpo. Para Kasic la anchura publicada es inferior a la de la matriz a paso de 19,05 mm.

Próximo paso tras las pruebas de geometría, sonido y fidelidad. Verificar los dos formatos de distribución y la interfaz de grabaciones en español e inglés.

## 3. Verificación y punto de continuación

La compilación de eb97ded generó index.html y dist/. Se repitió node build.mjs y se compararon todos los archivos. La segunda ejecución dio los mismos bytes y los seis gzip coinciden con sus originales.

En Chromium y SwiftShader pasaron 18 casos de tests/stock-render.py entre español e inglés, móvil emulado y escritorio, pasando del editor 2D a 3D en archivo local o HTTP. Incluyen QL75, MK80, 5075 V5 TMR y M1 V5 HE. Pasaron las comprobaciones de 140 variantes, 197 switches y 28 diseños con relieve. En tests/stock-audio.py se comprobaron 1.400 señales y los dos WAV y las tablas se regeneraron sin cambios. En tests/recordings.py se importaron y borraron muestras de prueba en ambos idiomas.

Para reproducir estas pruebas se necesita Node con las dependencias del proyecto, Python con Playwright, Chromium y NumPy. Se puede seleccionar el navegador mediante CHROMIUM_EXECUTABLE.

Siguiente tanda recomendada. Contrastar el esqueleto exterior del Mercury K1 Pro y la anchura del Kasic. Verificar los ATK por revisión antes de aplicar medidas. Revisar la distribución ISO de Newskill. Pendiente medir el rendimiento en una GPU antigua y un móvil físico y obtener pares de pulsación y retorno con autorización para redistribuirlos.

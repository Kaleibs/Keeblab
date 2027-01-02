# Magger y Luminkey

Datos reunidos el 2027-01-02. Todo el catálogo está en `src/boards-luminkey.js`; los detalles de la tapa, en `luminkeyDeck()`, y las bases, en los diseños `mag68`, `mag68p`, `lk60`, `lk65` y `lk75` de `src/bases.js`. Los colores se han leído sobre las fotos cenitales de la marca y son aproximados.

| Modelo | Switch de serie | Acabados | Precio de partida | Fuente |
|---|---|---|---|---|
| Magger68 Ultra | Gateron Magnetic Jade Pro, 36 gf, 3,5 mm | Ano-Black, Ano-Champagne Gold, E-Cold White | 179 € | [MaxGaming](https://www.maxgaming.com/en/gaming-keyboard/magger68-ultra-e-milky), [Luminkey](https://www.luminkey.com/products/magger68-ultra-he-magnetic-gaming-keyboard) |
| Magger68 Plus | Gateron Magnetic White Max, 30 gf, 4,1 mm | Ano-Champagne Gold, Ano-Black, E-Cold White | 121 € | [Luminkey](https://www.luminkey.com/products/magger68-plus-he-magnetic-keyboard), coffeekeys.eu |
| Magger68 Professional | Gateron Magnetic Jade Pro | Ano-Champagne Gold, Ano-Black, E-Milky White | 105 $ | [Luminkey](https://www.luminkey.com/products/magger68-professional-he-magnetic-keyboard), [Divinikey](https://divinikey.com/products/luminkey-magger68-he-keyboard) |
| Magger68 Performance | Gateron Magnetic White Pro, 30 gf, 4,1 mm | Ano-Black, E-Milky White, Ano-Champagne Gold | 95 $ | [Luminkey](https://www.luminkey.com/products/magger68-performance-he-magnetic-keyboard) |
| Magger60 Ultra | Luminkey Magger, 36 gf, 3,5 mm | Ano-Black, Ano-Gold, E-Cold White | 159,90 € | [MaxGaming](https://www.maxgaming.com/en/gaming-keyboard/luminkey-magger60-ultra-anodized-black) |
| Luminkey60 Pro | Luminkey Astral, 45 gf, 2,0 / 3,5 mm | Coffee Brown, Retro Gray-White, Meteor Gray, Dark Flash Black | 134 $ | [Divinikey](https://divinikey.com/products/luminkey60-pro-keyboard), [Luminkey](https://www.luminkey.com/products/luminkey60-pro-60-hot-swappable-custom-mechanical-keyboard) |
| Luminkey65 | Luminkey Astral; Sylva en los acabados antiguos | Moonlight Silver, E-Creamy White, Ano-Red, E-Creamy White & Red Fox, Ano-Black, Anodized Violet, E-Cool White | 179 $ | [Divinikey](https://divinikey.com/collections/fully-built-keyboards/products/luminkey65-65-keyboard), [Apos](https://apos.audio/products/luminkey65) |
| Luminkey75 V2 | Luminkey Astral | Warm Orange-White, Carbon Black, Aurora Silver, Dead Space Grey; Ink Green y Warm Orange-White en QMK/VIA | 158 $ (QMK/VIA, 166 $) | [Divinikey](https://divinikey.com/products/luminkey75-v2-keyboard) |

Los precios en dólares se pasan a euros × 1,143 (cambio del BCE del 31/12/2026 más 21 % de IVA), igual que en precios-2027-01.md.

## Keycaps

- PBT sublimado de perfil Cherry en todos, con teclas sueltas de PC transparente en los Magger: Esc y flechas en los Magger68 dorado (rojo), negro (incoloro) y crema (naranja); A, S, D, W y el marco del Enter en el Magger60, HE y Ultra. El Magger68 blanco no lleva ninguna.
- En `keyOv` llevan `jel:1`. En 2D las dibuja `drawClearKey()` (app.js) y en 3D `clearCap()` (keycaps.js): dos pasadas que filtran lo de detrás con el color del plástico, la superficie con sus reflejos y el grabado opaco encima. Debajo va el switch completo del modelo, y sus estabilizadores, solo en esas posiciones: `mountMechanisms(…,"clear")` en mechanics.js; `userData.at` traduce la tecla a su sitio en cada malla. La tecla tiene paredes de 1,5 mm y un poste de 5,5 mm que abraza la cruz del vástago.
- `mk` es el grabado pequeño de una tecla: `bat` (batería del Magger68 dorado), `up`, `down`, `left`, `right` (chevrón y triángulo; centrado si la tecla es una flecha sin texto, abajo a la derecha si lleva «Up», «Left»…), `box`, `wb` y `solo`.
- El color de la W y del Enter está visto en foto en E-Yellow, E-Cold White y Ano-Black. En Dead Space Grey, Moonlight Silver y Ano-Gold se mantiene el rojo que ya tenía el modelo.
- Los dibujos de Esc, Retroceso y Enter del Luminkey60 Pro y del Red Fox son versiones simplificadas. Los iconos pequeños de las esquinas no se reproducen.

## Dudas abiertas

- **Magger60 Ultra y Magger60 HE son el mismo teclado**: las fotos oficiales del HE llevan «Magger Ultra» grabado y las fichas coinciden. Se guarda como entrada aparte porque las tiendas europeas lo venden con ese nombre.
- Luminkey65: batería y peso sin publicar. No hay foto confirmada de las keycaps del Ano-Black; se usan las grises y azules de los acabados actuales. Fuerza y recorrido del Sylva sin datos.
- Luminkey75 V2: la batería figura como 4400 mAh en Divinikey y 4000 mAh en la web de la marca.
- Colores exactos del vástago y la carcasa de los switches White Max, White Pro, Astral y Sylva, aproximados.
- Timbre estimado por construcción en todos (`r:0` en `board-voices.js`): no hay grabaciones medidas.

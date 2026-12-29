# Carcasas y acabados

**Carcasa** muestra los acabados del modelo cargado. Seleccionar uno conserva los switches, el layout y el pack. Las combinaciones completas de fábrica siguen en **Build**. Los colores son muestras aproximadas. El listado incluye ediciones anteriores y acabados vendidos por separado, sin comprobar stock ni garantizar que cada combinación se venda montada.

Este inventario representa la variante inicial de cada entrada. La columna de medidas compara la anchura y el fondo de la malla con las cotas guardadas en KeebLab. «Ficha» indica coincidencia con esas cotas a 0,01 mm. «Est.» indica que falta alguna medida o que no encaja en el layout de la aplicación. La altura, el pulido, los radios, el dibujo de la base y las posiciones exactas del conector y los apoyos siguen siendo aproximaciones. El acabado puede aparecer en varios modelos. Las 237 entradas incluyen kits y premontados que comparten chasis, además de una PCB sin carcasa de serie.

El visor combina la distribución de teclas, la sección transversal de la familia, las cotas y la base de cada modelo. El Magger conserva su propio perfil. Las formas especiales como el Halo, el Evo y el Mercury conservan sus curvas y elementos específicos. Con **Base personalizada** se puede volver al diseño genérico.

## Detalles contrastados

- [Nut65, medidas y acabados](https://weikav.com/product/weikav-nut65/), [fotos de frontal, trasera y placa](https://lumekeebs.com/products/weikav-nut65-wireless-mechanical-keyboard-barebone) y [puerto y apoyos](https://www.hlplanet.com/weikav-nut65-in-depth-review/). La inclinación del Nut65 y el Nut75 se estima a partir de las alturas. El efecto de la barra frontal representa el color RGB elegido.
- [Rainy 75 Pro](https://www.wobkey.com/pages/ign) y [Lemokey P1 Pro](https://www.reddit.com/r/MechanicalKeyboards/comments/1g65l37) con conector trasero centrado. La versión Standard del Rainy comparte esa estimación.
- [Wooting 60HE](https://www.hlplanet.com/wooting-compability-guide/) con conector desplazado hacia Esc. La distancia al borde es orientativa.
- [Tofu60 3.0](https://kbdfans.com/blogs/news/tofu60-3-0-vs-tofu65-3-0) usa la envolvente del modelo de 60 % en las dos configuraciones de PCB.

## Compactos HE

Los 28 montajes incluyen combinaciones de acabados, teclas y switches. El selector sirve para simularlos y no acredita que estén todos a la venta. Las imágenes de producto sirven de referencia para modelar las piezas. La aplicación funciona sin descargarlas.

| Modelo | Detalles usados en la reproducción | Límites |
|---|---|---|
| [QK60 HE](https://www.qwertykeys.com/products/qk60he) | 61 teclas, Fn a la derecha, placa trasera, detalles de color y teclas translúcidas | Se mantienen los cuatro colores históricos del catálogo. La versión Pearl White lleva acentos WASD. |
| [BH65](https://nuphy.com/products/bh65) | 68 teclas, luz lateral, carcasa oscura, leyendas menta y teclas violetas | La posición del [USB-C](https://green-keys.info/wp-content/uploads/2025/08/P1091401.jpg) y la sección del apoyo se estiman con fotos. |
| [Kafka HE](https://typface.com/pages/kafka) | 67 teclas, frontal de arce o nogal, lastre de latón, puerto central y ABS | Se representa el [Geon Raw HE de 40 g](https://divinikey.com/products/typface-kafka-he-switches-reference-only). La altura frontal efectiva se usa como referencia visual. |
| [Hummingbird68](https://clickclack.io/pages/hummingbird68-documents) | 68 teclas, laterales biselados, grabado, apoyos y switches Elven Blink | El tamaño se extrapola de la vista cenital con un paso de 19,05 mm. Click Clack desaconseja desmontar el teclado. |

## Switches y estabilizadores

- Las vistas 2D y 3D comparten la orientación del LED y los acabados aproximados. Los perfiles del [FUN60 Pro](https://monsgeek.eu/products/fun60-pro-hall-effect-magnetic-keyboard) y el [FUN60 Ultra](https://monsgeek.eu/es/products/fun60-ultra-tmr-he-magnetic-keyboard) corresponden a HE. La versión Ultra TMR tiene otra orientación.
- [Geon Raptor MX](https://geon.works/products/raptor-switch) y [Raptor MX Extreme](https://geon.works/products/raptor-mx-extreme-gaming-switch) tienen registros distintos. El segundo usa una tapa translúcida rojiza. El [Raw HE](https://geon.works/products/geon-raw-he-switch) utiliza una guía alrededor de la cruz.
- Los tonos de los Lekker se basan en [L45](https://wooting.io/product/lekker-switch-l45-v2) y [L60](https://wooting.io/product/lekker-switch-l60-v2). Los colores de estabilizadores representan una sola opción de cada familia. La simulación no acredita compatibilidad.

## Comprobación

Ejecutar también `FULL_CATALOG=1 python tests/compact-profiles.py` para comprobar el buscador, las 28 variantes, las posiciones de mecanismos, el guardado y la restauración.

En la vista 2D del Nut65 con switches, el árbol SVG pasó de 1.124 a 484 elementos con la misma configuración. Cada tecla referencia el mismo dibujo y conserva la interacción individual. El recuento mide nodos del documento, sin estimar FPS, consumo de GPU o créditos de IA.


Con Chromium instalado en Playwright, ejecutar `FULL_CATALOG=1 python tests/collection.py`. Se comprueban la selección y restauración de acabados, las alternativas y los límites de la malla 3D tras construir cada modelo. Una prueba de geometría no demuestra por sí sola la fidelidad respecto al producto real.

## Teclados

| Modelo | Ancho × fondo (mm) | Cotas | Acabados | Sección | Referencias |
|---|---:|---|---:|---|---|
| Yunzii AL80 | 314.45 × 137.70 | Ficha | 3 | yun | [Modelo](https://www.yunzii.com/products/yunzii-al80-qmk-via-aluminum-lcd-mechanical-keyboard) |
| Yunzii B75 Pro | 334.40 × 143.60 | Ficha | 4 | soft | [Modelo](https://www.yunzii.com/products/yunzii-b75-pro-mechanical-keyboard) |
| Glorious GMMK Pro | 332.00 × 134.80 | Ficha | 3 | gmmk | [Modelo](https://www.gloriousgaming.com/pages/guide-gmmkpro) · [Acabados](https://gloriousgaming.com/en-de/products/glorious-gmmk-pro-75-barebone-black) |
| Glorious GMMK 2 65% | 313.00 × 105.00 | Ficha | 3 | alloy | [Modelo](https://www.gloriousgaming.com/en-eu/pages/guide-gmmk2-65) |
| Akko 5075B Plus | 335.00 × 146.00 | Ficha | 1 | soft | [Modelo](https://akkogear.eu/products/black-silver-5075b-plus-mechanical-keyboard) |
| Akko 3068B Plus | 316.00 × 107.00 | Ficha | 1 | soft | [Modelo](https://akkogear.eu/products/black-gold-3068b-plus-iso-mechanical-keyboard) |
| Corsair K70 RGB PRO | 444.00 × 166.00 | Ficha | 1 | float | [Modelo](https://d.otto.de/files/e0c4d4af-0cfa-5e0c-b405-9bb21d18091b.pdf#page=3) |
| Corsair K65 RGB MINI | 294.00 × 105.00 | Ficha | 2 | float | [Modelo](https://boulanger.scene7.com/is/content/Boulanger/0840006639787_f_0#page=3) |
| Corsair K65 PLUS | 320.00 × 136.00 | Ficha | 1 | resin | [Modelo](https://www.tomshardware.com/peripherals/gaming-keyboards/corsair-k65-plus-wireless-keyboard-review) |
| Razer BlackWidow V4 75% | 321.00 × 155.50 | Ficha | 2 | alloy | [Modelo](https://dl.razerzone.com/master-guides/RazerSynapse3/BLACKWIDOWV475-00000677-en.pdf#page=7) |
| Razer BlackWidow V3 | 450.70 × 154.80 | Ficha | 2 | float | [Modelo](https://dl.razerzone.com/master-guides/RazerSynapse3/BLACKWIDOWV3-00000590-en.pdf#page=6) |
| Razer Huntsman Mini | 293.30 × 103.30 | Ficha | 2 | float | [Modelo](https://pc.watch.impress.co.jp/docs/topic/feature/1438162.html) |
| Logitech G PRO X TKL | 352.00 × 150.00 | Ficha | 3 | resin | [Modelo](https://device.report/m/cbc4063525d6cd9adcbdbbecd5c39641bfc16c35b6acfa08f78ea0fa3eb461e1.pdf#page=2) |
| Logitech G512 | 445.00 × 132.00 | Ficha | 1 | float | [Modelo](https://support.logi.com/hc/hu/articles/360023463013-G512-Carbon-Mechanical-Gaming-Keyboard-Technical-Specifications) |
| Mars Gaming MK80 | 348.00 × 119.00 | Ficha | 1 | float | [Modelo](https://marsgaming.eu/es/teclados/teclado-gaming-mecanico-mk80) |
| Mars Gaming MK80 Blanco | 348.00 × 119.00 | Ficha | 1 | float | [Modelo](https://marsgaming.eu/es/teclados/teclado-gaming-mecanico-mk80) |
| Newskill Serike V2 TKL | 355.00 × 126.00 | Ficha | 2 | alloy | [Modelo](https://newskillgaming.com/products/serike-v2-tkl) |
| Newskill Serike V2 Ivory | 444.00 × 138.00 | Ficha | 1 | alloy | [Modelo](https://newskillgaming.com/products/serike-v2) |
| Redragon K552 Kumara | 354.00 × 124.00 | Ficha | 1 | float | [Modelo](https://manual.cr/redragon/kumara-k552-2-sp/especificaciones) |
| Redragon K617 Fizz | 295.70 × 105.60 | Ficha | 2 | resin | [Modelo](https://itrg.pl/certyfikaty/REDRAGON/K617-RGB%20Manual%20PL.pdf#page=2) · [Acabados](https://redragonshop.com/products/small-mechanical-keyboard) |
| Redragon K556 Devarajas | 435.00 × 124.00 | Ficha | 1 | float | [Modelo](https://www.microcenter.com/product/705353/redragon-redragon-k556v2-rgb-bn-sw) |
| Keychron Q1 Pro | 327.50 × 145.00 | Ficha | 3 | keyQ | [Modelo](https://www.keychron.com/products/keychron-q1-pro-qmk-via-wireless-custom-mechanical-keyboard) |
| Ajazz AK820 Pro | 327.00 × 136.00 | Ficha | 2 | soft | [Modelo](https://ajazzstore.com/products/ajazz-ak820-pro?variant=42723205677109) |
| Keychron K2 | 313.00 × 123.00 | Ficha | 1 | resin | [Modelo](https://www.keychron.com/products/keychron-k2-hot-swappable-wireless-mechanical-keyboard) |
| Keychron K8 | 355.00 × 123.00 | Ficha | 1 | resin | [Modelo](https://www.keychron.com/products/keychron-k8-tenkeyless-wireless-mechanical-keyboard) |
| Keychron K6 | 313.00 × 104.00 | Ficha | 1 | resin | [Modelo](https://www.keychron.com/products/keychron-k6-wireless-mechanical-keyboard?variant=31441093361753) |
| Keychron V1 (con rueda) | 328.45 × 148.72 | Ficha | 3 | resin | [Modelo](https://kopek.jp/wp-content/uploads/2026/07/V1manual-JP.pdf#page=25) |
| Keychron Q2 | 327.50 × 121.00 | Ficha | 4 | keyQ | [Modelo](https://keychronsupport.zendesk.com/hc/en-us/articles/8887393171351-Keychron-Q2-User-Manual) |
| Ducky One 3 Mini | 310.00 × 110.00 | Ficha | 2 | classic | [Modelo](https://assets.mmsrg.com/ada/166325/c1/-/-/ASSET_MMS_189683037#page=25) |
| Ducky One 3 SF | 335.00 × 110.00 | Ficha | 2 | classic | [Modelo](https://img.globaldata.pt/downloads/Ducky%20One3%20SF%20-%20ES.pdf#page=3) |
| Ducky One 3 TKL | 370.00 × 140.00 | Ficha | 2 | classic | [Modelo](https://gadget418.info/wp-content/uploads/one_3_one_3_tkl_manual.pdf#page=23) |
| Ducky One 3 | 450.00 × 140.00 | Ficha | 2 | classic | [Modelo](https://ducky.global/products/one-3-matcha) |
| HyperX Alloy Origins 60 | 296.00 × 105.50 | Ficha | 2 | float | [Modelo](https://hyperx.com/collections/ngenuity/products/hyperx-alloy-origins-60-mechanical-gaming-keyboard) |
| HyperX Alloy Origins Core | 360.00 × 132.50 | Ficha | 1 | float | [Modelo](https://media.kingston.com/support/downloads/Alloy_Origins_Core_user_manual.pdf#page=6) |
| SteelSeries Apex Pro TKL | 355.44 × 139.26 | Ficha | 1 | float | [Modelo](https://device.report/m/79a675b601e69ac4090fc2a48a69afc690d2f6dff1683debaf49e98022159456.pdf#page=1) |
| Wooting 60HE | 302.00 × 116.00 | Ficha | 1 | compact | [Modelo](https://wooting.io/wooting-60he) |
| Wooting 80HE | 346.00 × 142.00 | Ficha | 4 | resin | [Modelo](https://wooting.io/wooting-80he?tab=reviews) · [Acabados](https://wooting.io/post/wooting-80he-vs-80he-and-what-actually-changed) |
| ASUS ROG Azoth | 326.00 × 136.00 | Ficha | 2 | alloy | [Modelo](https://rog.asus.com/keyboards/keyboards/compact/rog-azoth-model/spec/) · [Acabados](https://rog.asus.com/es/keyboards/keyboards/compact/rog-azoth-model/spec/) |
| Epomaker TH80 Pro | 328.00 × 142.00 | Ficha | 1 | resin | [Modelo](https://www.thephonograph.net/epomaker-th80-pro-review/) |
| Epomaker RT100 | 397.00 × 147.00 | Ficha | 1 | soft | [Modelo](https://www.manualslib.com/manual/3057498/Epomaker-Rt100.html) |
| AULA F75 | 322.70 × 143.20 | Ficha | 8 | soft | [Modelo](https://epomaker.com/products/epomaker-aula-f75) |
| MonsGeek FUN60 Pro | 293.00 × 102.50 | Ficha | 2 | mons | [Modelo](https://device.report/m/9bd25f3550aafb655922f82c7c97ad5a1697392bb1a0a123bf17963da55ddb97.pdf#page=24) |
| MonsGeek FUN60 Ultra | 293.00 × 102.50 | Ficha | 1 | mons | [Modelo](https://file.akkogear.com/2025_Akko_Catalog.pdf#page=16) |
| Gamakay TK75 Pro | 318.00 × 140.00 | Ficha | 3 | alloy | [Modelo](https://www.youtube.com/watch?v=zm90bIdtX6g) |
| Gamakay LK75 | 351.42 × 147.96 | Est. | 1 | soft | — |
| Royal Kludge R75 | 323.09 × 141.99 | Ficha | 2 | soft | [Modelo](https://rkgamingstore.com/collections/75-keyboards/products/r75-75-wired-gaming-keyboard) |
| AULA F75 Max | 327.69 × 143.17 | Ficha | 2 | soft | [Modelo](https://www.aulastar.com/uploads/soft/20250611/1-250611111S4c8.pdf#page=3) |
| Royal Kludge RK61 | 292.00 × 102.00 | Ficha | 2 | float | [Modelo](https://rkgamingstore.com/products/wireless-60-mechanical-gaming-keyboard-hot-swappable-red-switch) · [Acabados](https://rkgamingstore.com/products/rk61-60-percent-keyboard) |
| Royal Kludge RK84 | 315.00 × 125.00 | Ficha | 3 | resin | [Modelo](https://rkgamingstore.com/collections/rk84/products/rk84-wired-mechanical-keyboard) |
| Logitech G PRO X 60 | 290.00 × 103.00 | Ficha | 3 | compact | [Modelo](https://support.logi.com/hc/en-ca/articles/21908428998935-Specification-Logitech-G-PRO-X-60-Lightspeed-Gaming-Keyboard-Tactile) |
| Corsair K100 RGB | 470.00 × 166.00 | Ficha | 1 | float | [Modelo](https://www.corsair.com/us/en/p/keyboards/ch-912a01a-na/k100-rgb-optical-mechanical-gaming-keyboard-corsair-opx-switch-black-ch-912a01a-na) |
| Razer Huntsman V3 Pro TKL | 363.00 × 139.00 | Ficha | 2 | float | [Modelo](https://dl.razerzone.com/master-guides/RazerSynapse3/HUNTSMANV3PROTENKEYLESS-00000679-es.pdf#page=7) |
| Glorious GMMK 3 Pro 75% | 338.00 × 152.00 | Ficha | 2 | gmmk | [Modelo](https://www.gloriousgaming.com/en-eu/pages/guide-gmmk-3-pro) · [Acabados](https://www.gloriousgaming.com/en-eu/products/gmmk-3-pro-prebuilt-keyboard?variant=44256500842671) |
| Leopold FC900R | 440.00 × 140.00 | Ficha | 1 | classic | [Modelo](https://watchmono.com/blog-entry-4841.html) |
| Leopold FC750R | 360.00 × 140.00 | Ficha | 1 | classic | [Modelo](https://www.harum.io/products/leopold-fc750r-tenkeyless-mechanical-keyboard-black-axis) |
| Varmilo VA87M | 356.00 × 134.00 | Ficha | 1 | classic | [Modelo](https://kivxlee.blogspot.com/2016/03/varmilo-va87m.html) |
| Krom Kasic | 437.85 × 133.81 | Est. | 1 | float | [Modelo](https://kromgaming.com/teclados/kasic) |
| Tempest K20 Beast | 310.00 × 101.00 | Ficha | 1 | float | [Modelo](https://www.pccomponentes.com/tempest-k20-beast-teclado-mecanico-gaming-rgb-tkl-negro) |
| Trust GXT 865 Asta | 444.00 × 133.00 | Ficha | 1 | float | [Modelo](https://dezlwerqy1h00.cloudfront.net/Media/Datasheets/22631-Trust%20Gaming-GXT%20865%20Asta-Datasheet_en.pdf#page=2) |
| Keychron Q1 HE | 327.50 × 145.00 | Ficha | 2 | keyQ | [Modelo](https://www.keychron.com/products/keychron-q1-he-qmk-wireless-custom-keyboard) |
| MonsGeek M1W V3 | 333.00 × 146.00 | Ficha | 1 | mons | [Modelo](https://file.akkogear.com/2025_Akko_Catalog.pdf#page=15) |
| Corsair K70 MAX | 442.00 × 166.00 | Ficha | 1 | float | [Modelo](https://www.corsair.com/ww/cf/explorer/gamer/keyboards/corsair-k70-max-everything-you-need-to-kno/) |
| Ajazz AK680 MAX | 324.19 × 115.44 | Ficha | 1 | resin | [Modelo](https://device.report/m/d8b27a2b324ca702fa1d0bd3eac7a048324d85de9bf964d56fae20983775b919.pdf#page=1) |
| NuPhy Halo75 V2 | 320.00 × 135.00 | Ficha | 6 | soft | [Modelo](https://pay.nuphy.com/products/halo75-v2-qmk-via-wireless-custom-mechanical-keyboard) |
| Razer Huntsman V3 Pro Mini | 298.00 × 114.00 | Ficha | 2 | compact | [Modelo](https://dl.razerzone.com/master-guides/RazerSynapse3/HUNTSMANV3PROMINI-00000688-en.pdf#page=6) |
| Yunzii AL71 (68%) | 350.00 × 115.00 | Ficha | 8 | yun | [Modelo](https://web.archive.org/web/20261013105326/https://www.yunzii.com/products/yunzii-al71-mechanical-keyboard) · [Acabados](https://www.yunzii.com/zh/collections/all-products/products/yunzii-al71-mechanical-keyboard) |
| Newskill Gungnyr TKL Pro | 356.00 × 128.00 | Ficha | 1 | resin | [Modelo](https://www.newhomepc.net/gaming/teclados/teclado-gaming-newskill-gungnyr-tkl-pro-optomecanico-gateron-rojo-rgb-espan) |
| GravaStar Mercury K1 Pro | 325.41 × 141.96 | Est. | 4 | contour | — |
| GravaStar Mercury K1 | 343.00 × 156.00 | Ficha | 3 | contour | [Modelo](https://www.gravastar.com/products/mercury-k1-gradient-white) |
| ATK 68 V2 | 312.00 × 104.00 | Ficha | 2 | compact | [Modelo](https://www.gdm.or.jp/pressrelease/2025/0410/582640) |
| ATK RS6 Ultra | 318.00 × 112.00 | Ficha | 1 | compact | [Modelo](https://manuals.plus/asin/B0FNW4G3PH.pdf#page=6) |
| ATK Edge 75 HE | 325.95 × 142.50 | Est. | 2 | compact | [Modelo](https://www.atk.store/en-fr/products/atk-edge-75-he-esports-magnetic-keyboard) · [Acabados](https://www.atk.store/products/atk-edge-75-he-esports-magnetic-keyboard) |
| 8BitDo Retro Mechanical Keyboard | 376.60 × 169.60 | Ficha | 2 | classic | [Modelo](https://www.8bitdo.com/retro-mechanical-keyboard/) |
| 8BitDo Retro 108 | 458.70 × 169.70 | Ficha | 2 | classic | [Modelo](https://www.8bitdo.com/retro-108-mechanical-keyboard/) |
| Qwertykeys Evo80 | 357.00 × 136.40 | Ficha | 3 | contour | [Modelo](https://www.ozokeyboards.com/es/products/evoworks-evo80-80-tkl-mechanical-keyboard-uk-de-iso) |
| Evoworks Evo75 | 323.35 × 143.42 | Ficha | 11 | contour | [Modelo](https://www.qwertykeys.com/en-gb/products/evo75) |
| IQUNIX EZ80 | 369.00 × 150.00 | Ficha | 2 | contour | [Modelo](https://iqunix.com/products/iqunix-ez80-he?variant=49968718250290) |
| IQUNIX ZX75 | 346.00 × 151.00 | Ficha | 1 | contour | [Modelo](https://wap.zol.com.cn/1424/1423307/param.html) |
| Yunzii AL66 | 322.00 × 113.00 | Ficha | 4 | yun | [Modelo](https://web.archive.org/web/20260123170939/https://www.yunzii.com/products/yunzii-al66-mechanical-keyboard) · [Acabados](https://www.parkablogs.com/drupal10/content/review-yunzii-al66-cnc-aluminium-wireless-mechanical-keyboard) |
| MelGeek Viva63 HE | 330.00 × 115.00 | Ficha | 1 | resin | [Modelo](https://www.melgeek.com/en-eu/products/viva63-he-gaming-keyboard?country=LV&currency=EUR&variant=67738115277054) |
| ATK RS6+ | 324.69 × 117.43 | Est. | 1 | compact | [Modelo](https://www.atk.store/nl/products/atk-rs6-plus-series-aluminum-magnetic-switch-keyboard) |
| Qwertykeys QK60 HE | 297.90 × 120.90 | Ficha | 4 | qk | [Modelo](https://lethal.gg/es/collections/keyboards/products/qk60-he-keyboard) |
| Womier SK75 TMR | 321.00 × 140.00 | Ficha | 3 | alloy | [Modelo](https://womierkeyboard.com/collections/womier-keyboard/products/womier-sk75-tmr-magnetic-keyboard) |
| PMO Wave 75 Pro | 319.00 × 136.00 | Ficha | 1 | alloy | [Modelo](https://phimco.net/compare/pmo-wave75-vs-pmo-wave75-pro) |
| Luminkey Luminkey80 MK II | 359.00 × 136.00 | Ficha | 5 | alloy | [Modelo](https://keybay.tech/products/preorder-luminkey80-mk-ii-trimode-keyboard-kit?variant=54512666968339) · [Acabados](https://keybay.tech/products/preorder-luminkey80-mk-ii-trimode-keyboard-kit) |
| Yunzii Wood68 | 325.40 × 116.40 | Ficha | 1 | timber | [Modelo](https://www.techpowerup.com/348502/yunzii-launches-wood-68-and-wood-84-wireless-mechanical-keyboards) |
| IQUNIX EC75 | 318.50 × 136.00 | Ficha | 1 | contour | [Modelo](https://iqunix.com/ja/products/iqunix-ec75-hall-effect-gaming-keyboard) |
| MelGeek Real81 | 330.00 × 140.00 | Ficha | 1 | resin | [Modelo](https://www.melgeek.com/es/products/melgeek-real81-gaming-keyboard) |
| Weikav EG75 | 316.40 × 136.30 | Ficha | 8 | nut | [Modelo](https://weikav.com/product/weikav-eg75-he/) · [Acabados](https://www.ozokeyboards.com/products/weikav-eg75-magnetic-switch-mechanical-keyboard) |
| Yunzii AL68 | 319.00 × 114.00 | Ficha | 2 | yun | [Modelo](https://ae01.alicdn.com/kf/Sf4d4a63d05e7483a9e6976dbcc2f80f7v.pdf#page=2) |
| Akko MOD68 HE | 315.70 × 105.20 | Ficha | 1 | compact | [Modelo](https://maxesport.gg/products/akko-mod68-he-ansi-us-misty-black-and-brown-astroaim) |
| Akko 5075 V5 TMR | 328.80 × 141.50 | Ficha | 1 | resin | [Modelo](https://en.akkogear.com/product/5075-v5-tmr-magnetic-switch-keyboard/) |
| ATK RS7 V3 | 324.69 × 141.24 | Est. | 4 | compact | [Modelo](https://www.atk.store/products/atk-rs7-v3-aluminum-hall-effect-keyboard) |
| ATK RS7 Turbo | 324.69 × 141.24 | Est. | 4 | compact | [Modelo](https://www.atk.store/products/atk-rs7-turbo-semi-aluminum-esports-hall-effect-keyboard) |
| MonsGeek M1 V5 HE | 333.00 × 146.00 | Ficha | 3 | mons | [Modelo](https://www.monsgeek.com/keyboard/m1-v5-he-magnetic-switch-keyboard/) |
| MonsGeek M3 V5 HE | 366.00 × 146.00 | Ficha | 3 | mons | [Modelo](https://www.thockking.com/collections/all/products/monsgeek-m3-v5-he-80-mechanical-keyboard) |
| Glorious GMMK 3 HE 75% | 338.00 × 152.00 | Ficha | 3 | resin | [Modelo](https://www.gloriousgaming.com/en-eu/pages/guide-gmmk3-he) · [Acabados](https://www.gloriousgaming.com/en-fr/products/gmmk-3-he-prebuilt-keyboard) |
| Glorious GMMK 3 Pro HE 75% | 338.00 × 152.00 | Ficha | 3 | gmmk | [Modelo](https://www.gloriousgaming.com/pages/guide-gmmk3-pro-he) · [Acabados](https://www.gloriousgaming.com/products/gmmk-3-pro-he-barebones-keyboard) |
| Qwertykeys QK100 Mk2 | 415.05 × 130.81 | Ficha | 5 | neo | [Modelo](https://monacokeys.de/en/products/qk100-mk2-prebuilt-fullsize-mechanical-aluminium-keyboard) |
| Qwertykeys Neo75 | 317.40 × 133.80 | Ficha | 7 | neo | [Modelo](https://www.qwertykeys.com/collections/70-75-keyboard/products/neo75-custom-mechanical-keyboard) |
| Wobkey Rainy 75 Standard | 317.50 × 139.70 | Ficha | 6 | contour | [Modelo](https://wiki.wobkey.com/en/Products/Rainy-75/Specs) · [Acabados](https://www.wobkey.com/products/rainy75) |
| Wobkey Rainy 75 Pro | 317.50 × 139.70 | Ficha | 10 | contour | [Modelo](https://wiki.wobkey.com/en/Products/Rainy-75/Specs) · [Acabados](https://www.wobkey.com/products/rainy75) |
| Yunzii B75 Pro Max | 334.40 × 143.60 | Ficha | 4 | soft | [Modelo](https://m.media-amazon.com/images/I/B1xGhg0MniL.pdf#page=2) |
| Yunzii QL75 | 328.10 × 214.50 | Ficha | 2 | soft | [Modelo](https://www.yunzii.com/es/collections/new-keyboards/products/yunzii-ql75-retro-typewriter-qmk-via-mechanical-keyboard) |
| ATK RS8 Air | 367.55 × 146.00 | Est. | 1 | compact | [Modelo](https://www.techpowerup.com/354303/atk-reveals-affordable-rs8-air-he-and-neo-mechanical-aluminium-gaming-keyboards) |
| ATK RS8 Neo | 367.55 × 146.00 | Est. | 1 | compact | [Modelo](https://www.techpowerup.com/354303/atk-reveals-affordable-rs8-air-he-and-neo-mechanical-aluminium-gaming-keyboards) |
| ATK Hex 80 V2 | 367.55 × 146.00 | Est. | 1 | compact | [Modelo](https://www.techpowerup.com/355229/atk-reveals-hex-80-v2-hall-effect-gaming-keyboard-in-collaboration-with-qwertykeys) |
| ATK RS6 V2 | 318.00 × 112.00 | Ficha | 4 | compact | [Modelo](https://www.atk.store/en-jp/blogs/news/built-with-aspas-atk-rs6-hall-effect-keyboard-live-now-with-exclusive-gifts) · [Acabados](https://www.atk.store/products/atk-rs6-v2-aluminum-hall-effect-gaming-keyboard) |
| Attack Shark X85 | 329.03 × 145.58 | Est. | 2 | soft | [Modelo](https://attackshark.com/products/attack-shark-x85) |
| Attack Shark X68 HE | 325.00 × 118.00 | Ficha | 5 | compact | [Modelo](https://attackshark.com/products/attack-shark-x68-he-rapid-trigger-keyboard-magnetic-switch) |
| Redragon PENUMBRA K687 HE | 334.00 × 140.00 | Ficha | 1 | alloy | [Modelo](https://redragonshop.com/products/penumbra-k687-he) |
| Redragon NOVA K709 HE | 336.00 × 119.10 | Ficha | 1 | resin | [Modelo](https://redragonshop.com/products/nova-k709-he-rapid-trigger-gaming-keyboard) |
| Razer BlackWidow V4 Tenkeyless HyperSpeed | 363.00 × 153.60 | Ficha | 1 | resin | [Modelo](https://mysupport.razer.com/app/answers/detail/a_id/15142/~/razer-blackwidow-v4-tenkeyless-hyperspeed-%7C-rz03-0548-support-%26-faqs) |
| Razer Huntsman V3 Pro Low-profile TKL 8KHz | 356.68 × 133.61 | Est. | 1 | thin | [Modelo](https://www.razer.com/newsroom/product-news/huntsman-v3-pro-low-profile-tenkeyless-8khz) |
| Logitech PRO X2 RAPID | 363.20 × 143.01 | Ficha | 2 | resin | [Modelo](https://support.logi.com/hc/es/articles/42543842856855-Specification-PRO-X2-RAPID) · [Acabados](https://www.logitechg.com/en-us/shop/p/pro-x2-rapid.920-014092) |
| Logitech G515 RAPID TKL | 354.75 × 146.00 | Ficha | 1 | thin | [Modelo](https://support.logi.com/hc/es/articles/33771224804375-Especificaciones-de-G515-RAPID) |
| Yunzii AL75 Pro | 314.50 × 137.70 | Ficha | 3 | yun | [Modelo](https://www.yunzii.com/products/yunzii-al75-pro-cnc-aluminum-wireless-mechanical-keyboard) |
| Akko Bun Wonderland 5075 V5 | 328.80 × 141.50 | Ficha | 1 | resin | [Modelo](https://en.akkogear.com/product/bun-wonderland-5075-v5-mechanical-keyboard/) |
| Wobkey Crush 80 | 355.00 × 138.00 | Ficha | 4 | alloy | [Modelo](https://wiki.wobkey.com/en/Products/Crush-80) |
| Wobkey Zen 65 | 315.00 × 112.00 | Ficha | 2 | contour | [Modelo](https://wiki.wobkey.com/en/Products/ZEN-65/Overview) |
| MCHOSE GX87 | 358.00 × 139.00 | Ficha | 4 | alloy | [Modelo](https://www.mchose.store/products/mchose-gx87-aluminum-custom-mechanical-keyboard) |
| MCHOSE Ace 68 Turbo | 324.00 × 119.00 | Ficha | 5 | compact | [Modelo](https://www.mchose.store/products/mchose-ace-68-turbo-full-aluminum-esports-hall-effect-keyboard) |
| Lemokey P1 Pro | 322.00 × 140.00 | Ficha | 4 | keyQ | [Modelo](https://www.keychron.com/products/lemokey-p1-qmk-via-custom-gaming-keyboard) |
| Lemokey L3 | 401.00 × 137.00 | Ficha | 3 | keyQ | [Modelo](https://www.keychron.com/products/lemokey-l3-qmk-via-wireless-custom-mechanical-keyboard) |
| Keychron K3 Max | 306.00 × 116.00 | Ficha | 2 | thin | [Modelo](https://www.keychron.com/products/keychron-k3-max-qmk-via-wireless-custom-mechanical-keyboard) |
| Keychron K10 Max | 447.37 × 139.82 | Ficha | 2 | resin | [Modelo](https://www.keychron.com/products/keychron-k10-max-qmk-wireless-mechanical-keyboard) |
| Keychron C3 Pro 8K | 364.50 × 129.30 | Ficha | 1 | resin | [Modelo](https://www.keychron.com/products/keychron-c3-pro-8k-qmk-wired-custom-mechanical-keyboard) |
| Keychron Q65 Max | 360.70 × 119.40 | Ficha | 2 | keyQ | [Modelo](https://www.keychron.com/products/keychron-q65-max-qmk-via-wireless-custom-mechanical-keyboard) |
| Keychron Q3 HE | 365.00 × 137.00 | Ficha | 2 | keyQ | [Modelo](https://www.keychron.com/collections/keychron-he-keyboards/products/keychron-q3-he-qmk-wireless-custom-keyboard) |
| Shortcut Studio Bridge75 | 315.00 × 135.00 | Ficha | 2 | contour | [Modelo](https://divinikey.com/products/shortcut-studio-bridge75-keyboard) |
| NuPhy Air60 V2 | 297.30 × 107.20 | Ficha | 3 | thin | [Modelo](https://nuphy.com/products/air60-v2) |
| NuPhy Air75 V3 | 318.90 × 128.90 | Ficha | 2 | thin | [Modelo](https://pay.nuphy.com/products/nuphy-air75-v3-page) |
| NuPhy Halo65 V2 | 318.00 × 114.50 | Ficha | 7 | soft | [Modelo](https://pay.nuphy.com/products/nuphy-halo65-v2) |
| NuPhy Kick75 | 332.70 × 143.30 | Ficha | 1 | soft | [Modelo](https://nuphy.com/products/kick75) |
| Lofree Flow 2 84 | 341.20 × 126.00 | Ficha | 2 | thin | [Modelo](https://www.lofree.co/products/flow-2-84-low-profile-mechanical-keyboard) |
| Lofree Block 98 | 387.00 × 165.00 | Ficha | 1 | soft | [Modelo](https://www.lofree.co/products/lofree-block-wireless-mechanical-keyboard-1) |
| HHKB Professional HYBRID Type-S | 294.00 × 120.00 | Ficha | 3 | classic | [Modelo](https://hhkeyboard.us/hhkb/pro-hybrid-type-s) |
| HHKB Studio | 308.00 × 132.00 | Ficha | 2 | classic | [Modelo](https://happyhackingkb.com/manual/studio/ug-us/en/ug/topic/specification.html) |
| Realforce R4 TKL | 366.00 × 146.50 | Ficha | 2 | classic | [Modelo](https://mechanicalkeyboards.com/products/topre-realforce-r4-tkl-wireless-keyboard) |
| Realforce GX1 TKL | 365.00 × 143.10 | Ficha | 1 | classic | [Modelo](https://www.realforce.co.jp/en/products/series_gaming_gx1.html) |
| Realforce RC1 | 295.00 × 130.00 | Ficha | 2 | classic | [Modelo](https://realforce.co.jp/en/products/C1HK11/) |
| Filco Majestouch 3 TKL | 359.00 × 137.00 | Ficha | 2 | classic | [Modelo](https://www.openshop.com.hk/product/23038) |
| Vortex Model M SSK | 385.00 × 162.00 | Ficha | 1 | classic | [Modelo](https://keeb-finder.com/keyboards/vortex-model-m-ssk-wk-tkl-hotswap-bluetooth-and-wireless-2-4-ghz) |
| Ducky One X Mini Wireless | 308.00 × 124.00 | Ficha | 2 | classic | [Modelo](https://ducky.global/products/one-x-mini-wireless) |
| Varmilo Minilo VXT81 | 325.80 × 143.50 | Ficha | 2 | classic | [Modelo](https://market.o.kg/en/bishkek/periferija/%D0%BA%D0%BB%D0%B0%D0%B2%D0%B8%D0%B0%D1%82%D1%83%D1%80%D1%8B-60971/product/403e2e06-a5ed-49bc-9071-6ca2c4384df7/klaviatura-varmilo-minilo-vxt81-eucalyptus?is_default_variation=1220593) |
| Luminkey Luminkey75 V2 | 332.40 × 142.00 | Ficha | 4 | alloy | [Modelo](https://divinikey.com/products/luminkey75-v2-keyboard) |
| AULA F99 | 390.63 × 146.78 | Ficha | 6 | soft | [Modelo](https://epomaker.com/products/epomaker-aula-f99) |
| AULA F87 Pro | 365.00 × 139.00 | Ficha | 4 | soft | [Modelo](https://epomaker.com/products/epomaker-aula-f87-pro) |
| Epomaker RT82 | 326.70 × 143.20 | Ficha | 1 | soft | [Modelo](https://epomaker.com/blogs/via-json/epomaker-rt82-json) |
| Epomaker Galaxy70 | 350.60 × 140.90 | Ficha | 2 | alloy | [Modelo](https://epomaker.com/blogs/software/epomaker-galaxy70-driver) |
| Epomaker HE75 V2 TMR | 324.00 × 138.00 | Ficha | 2 | soft | [Modelo](https://epomaker.com/products/epomaker-he75-v2-tmr) |
| Epomaker TH40 | 258.00 × 97.00 | Ficha | 2 | soft | [Modelo](https://epomaker.com/blogs/via-json/epomaker-th40-json) |
| Royal Kludge S98 | 409.00 × 139.70 | Ficha | 5 | soft | [Modelo](https://rkgamingstore.com/products/s98-wireless-mechanical-keyboard) |
| Royal Kludge M75 | 328.00 × 139.00 | Ficha | 2 | soft | [Modelo](https://rkgamingstore.com/products/m75-wireless-gaming-keyboard) |
| Royal Kludge R65 | 332.00 × 117.00 | Ficha | 2 | soft | [Modelo](https://rkgamingstore.com/products/r65-wired-gaming-mechanical-keyboard) |
| Womier SK80 | 325.00 × 135.00 | Ficha | 4 | soft | [Modelo](https://manuals.plus/ae/1005007647373822) · [Acabados](https://womierkeyboard.com/products/womier-s-k80) |
| Qwertykeys Neo65 Sonic HE+ | 310.35 × 107.80 | Ficha | 6 | neo | [Modelo](https://www.qwertykeys.com/products/neo65-sonic-he-hall-effect-custom-keyboard) |
| Luminkey Magger60 HE | 291.00 × 110.00 | Ficha | 6 | mag | [Modelo](https://www.luminkey.com/products/magger60-he-magnetic-gaming-keyboard) |
| Razer Reclusa X Mini 65% | 311.00 × 102.00 | Ficha | 1 | compact | [Modelo](https://www.techradar.com/computing/keyboards/razer-reclusa-x-mini-65-percent) |
| NuPhyX BH65 | 321.50 × 114.80 | Ficha | 1 | bh | [Modelo](https://nuphy.com/products/bh65) |
| Typface Kafka HE | 313.90 × 111.90 | Ficha | 3 | kafka | [Modelo](https://typface.com/pages/kafka) |
| Click Clack × Kochi Hummingbird68 | 340.00 × 119.40 | Est. | 6 | bird | [Modelo](https://clickclack.io/products/click-clack-x-kochi-hummingbird68-magnetic-switch-mechanical-keyboard-kit) |

## Kits y carcasas

| Modelo | Ancho × fondo (mm) | Cotas | Acabados | Sección | Referencias |
|---|---:|---|---:|---|---|
| Zuoya GMK67 (V2 VIA) | 325.00 × 114.00 | Ficha | 6 | soft | [Modelo](https://www.boyikeyboard.com/download/UserManual/GMK67-AL65-User-Manual.pdf#page=1) |
| Zuoya GMK81 | 326.65 × 143.20 | Est. | 2 | soft | [Modelo](https://www.thockking.com/products/gmk81-75-tri-mode-wireless-mechanical-keyboard-lcd) |
| Zuoya GMK87 | 365.00 × 147.00 | Ficha | 4 | soft | [Modelo](https://www.rumahkeyboard.com/product/mechanical-keyboard-gmk87-tkl-85-south-rgb-tft-display-via/) |
| Weikav Nut65 | 314.00 × 113.00 | Ficha | 9 | nut | [Modelo](https://weikav.com/product/weikav-nut65/) |
| Weikav Lucky65 V3 | 326.00 × 115.00 | Ficha | 7 | nut | [Modelo](https://web.archive.org/web/20260701135739/https://www.ozokeyboards.com/products/weikav-lucky65-v3-65-wireless-mechanical-keyboard) |
| Weikav Nut75 | 314.80 × 136.80 | Ficha | 4 | nut | [Modelo](https://weikav.com/product/weikav-nut75/) |
| MonsGeek M1 V5 VIA | 335.00 × 146.00 | Ficha | 2 | mons | [Modelo](https://akkogear.eu/products/monsgeek-m1-v5-via-diy-kit) |
| MonsGeek M1W V3 | 335.00 × 146.00 | Ficha | 3 | mons | [Modelo](https://file.akkogear.com/2025_Akko_Catalog.pdf#page=15) |
| MonsGeek M3W | 366.00 × 146.00 | Ficha | 3 | mons | [Modelo](https://monsgeek.eu/products/monsgeek-m3w-diy-kit) |
| MonsGeek M5W | 448.81 × 146.30 | Est. | 2 | mons | [Modelo](https://monsgeek.eu/products/monsgeek-m5w-keyboard-diy-kit) |
| MonsGeek M7W | 345.00 × 121.00 | Ficha | 3 | mons | [Modelo](https://shop.line.me/%40keypro/product/1005201748) |
| Akko MOD007 V3 | 333.00 × 141.00 | Ficha | 2 | alloy | [Modelo](https://pccasegear.com/products/65610/akko-mod007-v3-via-hot-swappable-barebone-keyboard-white) |
| Leobog Hi75 | 330.00 × 135.00 | Ficha | 4 | alloy | [Modelo](https://web.archive.org/web/20260613050500/https://www.thockking.com/products/leobog-hi75-wireless-75-mechanical-keyboard) |
| KiiBOOM Phantom 81 V2 | 330.00 × 150.00 | Ficha | 3 | resin | [Modelo](https://downloads.kiiboom.com/wp-content/uploads/2022/10/kiiboom81-manual.pdf#page=1) |
| KiiBOOM Loop65 | 322.00 × 114.00 | Ficha | 2 | alloy | [Modelo](https://kbd.news/KiiBOOM-LOOP65-review-2653.html) |
| Epomaker TH80 Pro | 328.00 × 142.00 | Est. | 1 | resin | [Modelo](https://web.archive.org/web/20250501000737/https://epomaker.com/products/epomaker-th80-kit) |
| Feker IK75 Pro | 330.00 × 138.00 | Ficha | 2 | soft | [Modelo](https://www.uikobo.com/products/feker-ik75-v3-3-mode-wireless-75-gasket-mechanical-keyboard-kit-hot-swappable-switch-lighting-effects-rgb-led-type-c-2-4g-bt) |
| CIDOO V65 V2 | 320.00 × 119.00 | Ficha | 4 | alloy | [Modelo](https://jlitebn.com/products/cidoo-v65-v2-barebones-blue) |
| KBDfans Tofu65 2.0 | 313.70 × 115.70 | Ficha | 24 | tofu | [Modelo](https://kbdfans.com/products/tofu65-2-0) |
| KBDfans KBD67 Lite R4 | 315.50 × 110.00 | Ficha | 12 | soft | [Modelo](https://www.blibli.com/p/kbdfans-kbd67-lite-r4-abs-plastic-case-mechanical-keyboard-diy-kit/is--GOG-60026-02038-00003) · [Acabados](https://kbdfans.com/products/kbd67lite) |
| KBDfans KBD75 V3.1 | 324.81 × 141.36 | Est. | 6 | tofu | [Modelo](https://mechanicalkeyboards.com/products/kbdfans-kbd75-v31-grey-barebones-75-diy-keyboard-kit) |
| KBDfans Tiger Lite | 358.00 × 134.00 | Ficha | 8 | soft | [Modelo](https://web.archive.org/web/20240809210527/https://kbdfans.com/products/kbdfans-tiger-lite-keyboard-kit) · [Acabados](https://divinikey.com/products/kbdfans-tiger-lite-tkl-keyboard-kit) |
| Keychron Q1 Max (Barebone) | 327.50 × 145.00 | Ficha | 3 | keyQ | [Modelo](https://www.keychron.com/collections/custom-keyboards/products/keychron-q1-max-qmk-via-wireless-custom-mechanical-keyboard) |
| Keychron Q2 Pro (Barebone) | 327.50 × 121.00 | Ficha | 3 | keyQ | [Modelo](https://www.keychron.com/products/keychron-q2-pro-qmk-via-wireless-custom-mechanical-keyboard-iso-layout-collection) |
| Keychron V1 Max (Barebone) | 328.50 × 148.70 | Ficha | 1 | soft | [Modelo](https://www.keychron.com/collections/75-layout-keyboards/products/keychron-v1-max-qmk-via-wireless-custom-mechanical-keyboard) |
| Keychron Q3 Pro (Barebone) | 365.10 × 137.00 | Ficha | 4 | keyQ | [Modelo](https://keychron.com.es/en/products/keychron-q3-pro-qmk-via-wireless-custom-mechanical-keyboard) |
| Glorious GMMK Pro (Barebone 75%) | 332.00 × 134.80 | Ficha | 2 | gmmk | [Modelo](https://gloriousgaming.com/en-de/products/glorious-gmmk-pro-75-barebone-black) |
| Glorious GMMK 3 Pro (Barebones 75%) | 338.00 × 152.00 | Ficha | 2 | gmmk | [Modelo](https://gloriousgaming.com/products/gmmk-3-pro-barebones-keyboard) |
| Wuque Studio Zoom65 V3 | 324.40 × 117.90 | Ficha | 8 | zoom | [Modelo](https://keebsforall.com/products/zoom65-v3-by-meletrix) |
| Wuque Studio Zoom75 TIGA | 325.63 × 142.18 | Est. | 14 | zoom | [Modelo](https://cannonkeys.com/products/zoom75-tiga-keyboard) |
| Qwertykeys QK65 v2 | 325.33 × 118.07 | Est. | 8 | neo | [Modelo](https://web.archive.org/web/20251121133718/https://www.qwertykeys.com/products/qk65-v2) |
| Qwertykeys QK75N | 325.33 × 141.88 | Est. | 6 | neo | [Modelo](https://web.archive.org/web/20251124193317/https://www.qwertykeys.com/products/qk75n) |
| Qwertykeys Neo65 Core Plus | 312.70 × 110.70 | Ficha | 12 | neo | [Modelo](https://divinikey.com/products/qwertykeys-neo65-core-plus-keyboard) |
| Qwertykeys Neo80 | 359.50 × 141.70 | Ficha | 11 | neo | [Modelo](https://divinikey.com/products/qwertykeys-neo80-case) |
| Mode Designs Sonnet | 315.00 × 143.00 | Ficha | 5 | contour | [Modelo](https://modedesigns.com/pages/sonnet) |
| Mode Designs Envoy | 317.00 × 112.00 | Ficha | 5 | contour | [Modelo](https://green-keys.info/en/keyboard/mode-design-envoy) |
| CannonKeys Bakeneko65 CNC | 325.41 × 118.15 | Est. | 5 | contour | [Modelo](https://cannonkeys.com/products/bakeneko65-cnc) |
| KBDfans Tofu60 2.0 | 294.70 × 115.70 | Ficha | 23 | tofu | [Modelo](https://kbdfans.com/products/tofu60-2-0) |
| KBDfans Tofu60 Redux (solo carcasa) | 294.80 × 109.30 | Ficha | 25 | tofu | [Modelo](https://kbdfans.com/products/tofu60-redux-case) |
| KBDfans Tofu60 Redux V2 (solo carcasa) | 294.80 × 112.26 | Ficha | 37 | tofu | [Modelo](https://kbdfans.com/products/tofu60-redux-v2-keyboard-case) |
| KBDfans Tofu60 3.0 | 292.70 × 112.27 | Ficha | 13 | tofu | [Modelo](https://kbdfans.com/blogs/news/tofu60-3-0-vs-tofu65-3-0) · [Acabados](https://kbdfans.com/products/tofu60-3-0) |
| Wuque Studio Zoom98 | 430.41 × 142.18 | Est. | 18 | zoom | [Modelo](https://cannonkeys.com/products/zoom98-keyboard) |
| Keychron Q5 Max (Barebone, knob) | 408.00 × 145.00 | Ficha | 2 | keyQ | [Modelo](https://www.keychron.com/products/keychron-q5-max-qmk-via-wireless-custom-mechanical-keyboard) |
| Keychron Q6 Max (Barebone, knob) | 446.00 × 137.00 | Ficha | 2 | keyQ | [Modelo](https://www.keychron.com/products/keychron-q6-max-qmk-via-wireless-custom-mechanical-keyboard) |
| KPrepublic BM40 RGB Hotswap (PCB ortolineal) | 248.15 × 98.04 | Est. | 1 | pcb | [Modelo](https://kprepublic.com/collections/bm40/products/bm40-rgb-40-hot-swap-custom-mechanical-keyboard-pcb-qmk-underglow-type-c-planck) |
| Leobog Hi8 | 322.00 × 130.00 | Ficha | 2 | alloy | [Modelo](https://www.whatgeek.com/es/collections/keyboards-for-pc-mac/products/leobog-hi8-wireless-rgb-aluminum-diy-kit) |
| MonsGeek M2 (QMK) | 391.00 × 146.00 | Ficha | 3 | mons | [Modelo](https://www.monsgeek.com/product/m2/) |
| Qwertykeys Neo60 Core | 292.90 × 108.80 | Ficha | 8 | neo | [Modelo](https://divinikey.com/collections/keyboards/products/qwertykeys-neo60-core-keyboard) |
| Chilkey ND75 | 325.29 × 141.84 | Est. | 4 | alloy | [Modelo](https://chilkey.com/products/nd75) |
| Wuque Studio Zoom TKL Dyna | 356.50 × 139.00 | Ficha | 8 | zoom | [Modelo](https://divinikey.com/products/meletrix-zoom-dyna-tkl-keyboard-eggplant-purple) |
| Qwertykeys QK80 MK2 | 362.00 × 137.00 | Ficha | 6 | neo | [Modelo](https://www.qwertykeys.com/products/qk80-mk2) |
| Qwertykeys QK65 MK3 | 345.30 × 120.60 | Ficha | 7 | neo | [Modelo](https://web.archive.org/web/20260417081535/https://www.qwertykeys.com/products/qk-65mk3) · [Acabados](https://unikeyboards.com/products/qwertykeys-qk65-mk3-custom-mechanical-keyboard) |
| Aiglatson Studio Vella 60 PE | 306.36 × 118.15 | Est. | 1 | contour | [Modelo](https://prototypist.net/products/in-stock-vella-he-60-custom-keyboard-kit) |
| Qwertykeys Neo65 | 310.35 × 107.80 | Est. | 4 | neo | [Modelo](https://www.qwertykeys.com/products/neo65-1) |
| KBDfans Venom60 HE · Tofu60 Redux V2 | 294.80 × 112.26 | Ficha | 37 | tofu | [Modelo](https://kbdfans.com/products/tofu60-redux-v2-keyboard-case) |
| KBDfans HE · Tofu60 3.0 | 292.70 × 112.27 | Ficha | 13 | tofu | [Modelo](https://kbdfans.com/blogs/news/tofu60-3-0-vs-tofu65-3-0) · [Acabados](https://kbdfans.com/products/tofu60-3-0) |
| Wooting Alumaze60 | 305.00 × 107.00 | Ficha | 6 | compact | [Modelo](https://wooting.io/product/alumaze60) |
| Geon F1-8X V2 | 368.27 × 141.96 | Est. | 12 | contour | [Modelo](https://divinikey.com/products/geon-f1-8x-v2-barebone-keyboard-kit) |
| KBDfans Tofu TKL R2 | 356.24 × 138.81 | Ficha | 27 | tofu | [Modelo](https://kbdfans.com/collections/diy-kit/products/tofu-tkl-r2) · [Acabados](https://divinikey.com/products/kbdfans-tofu-tkl-keyboard) |
| KBDfans Athena75 | 314.02 × 138.54 | Ficha | 19 | tofu | [Modelo](https://www.kbd.fans/products/ready-to-use-athena-75-with-pbtfans-thermal) · [Acabados](https://divinikey.com/products/kbdfans-athena75-keyboard) |
| KBDfans Agar | 297.00 × 123.00 | Est. | 14 | tofu | [Modelo](https://divinikey.com/products/kbdfans-agar-keyboard) |
| MM Studio Class65 V3 | 367.84 × 118.67 | Est. | 5 | classic | [Modelo](https://divinikey.com/products/mm-studio-class65-v3-keyboard) |
| Wind Studio Wind X80 | 364.60 × 140.00 | Ficha | 8 | contour | [Modelo](https://www.mmorpg.com/hardware-reviews/wind-studio-wind-x80-review-2000132544) |
| Wind Studio Z75 | 334.94 × 141.96 | Est. | 6 | contour | [Modelo](https://divinikey.com/products/wind-studio-z75-keyboard-kit) |
| Chaosera Heracles 80 | 368.27 × 146.72 | Est. | 6 | contour | [Modelo](https://divinikey.com/products/chaosera-heracles-80-tkl-keyboard) |
| Swagkeys Eave65 Plus | 320.00 × 115.00 | Est. | 3 | resin | [Modelo](https://divinikey.com/products/swagkeys-eave65-plus-keyboard) |
| Qwertykeys Neo98 | 398.40 × 133.80 | Est. | 9 | neo | [Modelo](https://divinikey.com/products/qwertykeys-neo98-keyboard) |
| Qwertykeys Neo70 | 356.50 × 107.80 | Est. | 9 | neo | [Modelo](https://divinikey.com/products/qwertykeys-neo70-case) |
| Wuque Studio Ikki68 Aurora R2 | 353.32 × 119.39 | Est. | 5 | soft | [Modelo](https://cannonkeys.com/products/ikki68-aurora-r2-keyboard) |
| Meletrix Zoom75 | 323.60 × 145.78 | Ficha | 17 | zoom | [Modelo](https://meletrix.com/products/2u-color-lcd-modular) · [Acabados](https://cannonkeys.com/products/zoom75) |
| Meletrix Zoom65 V2.5 | 325.00 × 119.00 | Ficha | 15 | zoom | [Modelo](https://www.reddit.com/r/MechanicalKeyboards/comments/197b3ab) · [Acabados](https://cannonkeys.com/products/zoom65-v25) |
| CannonKeys Satisfaction75 R2 | 336.84 × 146.72 | Est. | 5 | contour | [Modelo](https://cannonkeys.com/products/reference-satisfaction-75-keyboard-round-2-extras) |
| CannonKeys Savage65 | 324.65 × 117.39 | Est. | 10 | contour | [Modelo](https://cannonkeys.com/products/savage65) |
| Smith + Rune Iron165 R2 | 325.41 × 118.15 | Est. | 2 | contour | [Modelo](https://cannonkeys.com/products/iron165-r2-keyboard) |
| Sensy Seal80 | 356.20 × 137.20 | Est. | 13 | alloy | [Modelo](https://divinikey.com/products/sensy-seal-tkl-keyboard) |

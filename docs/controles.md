# Pantallas, ruedas y botones

Qué lleva cada teclado, dónde y con qué forma, y de dónde sale el dato. Las fotos se han consultado para medir posiciones; no se incluye ninguna en el proyecto.

El sitio de cada pieza está en `buildLayout` y `measuredLayout` (`src/app.js`), la forma y el acabado en la tabla `CONTROLS` (`src/controls.js`) y la geometría en `src/controls3d.js`. El 2D y el 3D leen los mismos datos.

## Reglas generales

- La pantalla va hundida en un hueco de la carcasa, con cristal, borde negro y zona activa más pequeña que el cristal. En los kits con módulo lleva su propio marco.
- La rueda sale de un asiento circular. En carcasas de metal toma el anodizado de la carcasa; en las de plástico es una pieza metálica aparte.
- Los rodillos asoman por una ranura. Las teclas multimedia de los teclados de gaming son botones bajos con su icono.
- Entre los bloques de teclas la carcasa se cierra con su mismo material.
- Un modelo sin dato propio usa la rueda o la pantalla general, en el sitio de su plantilla.

## Colocados según una foto

| Modelo | Qué se ve | Fuente |
|---|---|---|
| Yunzii AL80 | 79 teclas. Pantalla vertical entre Av Pág y →, rueda en la esquina, luz junto a ← | [yunzii.com](https://www.yunzii.com/products/yunzii-al80-qmk-via-aluminum-lcd-mechanical-keyboard) |
| Yunzii B75 Pro Max | Pantalla y rueda sobre el mismo cristal negro, columna de luces junto a Supr | [yunzii.com](https://www.yunzii.com/products/yunzii-b75-pro-max-mechanical-keyboard) |
| AULA F75 Max | Pantalla y rueda en un cristal común | Fotos de tienda |
| Gamakay LK75 | 83 teclas. Rueda de dos filas con pantalla redonda y navegación de dos columnas | keeb-finder.com |
| MelGeek Viva63 HE | Columna derecha con rueda, dos botones y OLED vertical | [melgeek.com](https://www.melgeek.com/en-eu/products/viva63-he-gaming-keyboard), keeb-finder.com |
| Qwertykeys QK100 Mk2 | 100 teclas. Módulo central con pantalla y matriz de puntos, franja táctil sobre el numérico, sin rueda | [keeb-finder.com](https://keeb-finder.com/keyboards/qwertykeys-qk100-mk2-keyboard), divinikey.com |
| Razer Huntsman V3 Pro TKL y Low-profile | 84 teclas. Dos botones redondos y dial asomado al canto, testigos bajo la navegación | tomshardware.com, vídeos de análisis |
| Zuoya GMK81 | 79 teclas. Pantalla en la esquina, sin rueda | whatgeek.com, thekapco.com |
| Zuoya GMK87 | Placa plateada con pantalla y rueda, tecla F13 | whatgeek.com |
| Chilkey ND75 | Pantalla vertical entre Av Pág y →, sin rueda | [keebsforall.com](https://keebsforall.com/products/pre-order-chilkey-nd75-keyboard) |
| Weikav Nut75 | Ruedecita y barra de luz junto a ↑ | lumekeebs.com |
| Qwertykeys QK75N | Módulo magnético con pantalla y rueda | prototypist.net |
| Qwertykeys QK65 MK3 | Módulo derecho con pantalla vertical, tres botones y matriz de puntos | mechanicalkeyboards.com, notebookcheck.net |
| Qwertykeys QK80 MK2 | 84 teclas. Insert, Inicio y Re Pág en la fila F; pantalla y matriz debajo de Supr, Fin y Av Pág | [qwertykeys.com](https://qwertykeys.com/products/qk80-mk2) |
| Wuque Zoom65 V3 | Pantalla de una tecla en la esquina | keeb-finder.com |
| Wuque Zoom75 TIGA | Pantalla en la esquina y rodillo horizontal sobre → | mechanicalkeyboards.com, cannonkeys.com |
| Wuque Zoom98 | 103 teclas. Pantalla sobre una navegación de dos columnas; la rueda es un módulo opcional | prototypist.net, cannonkeys.com |
| Wuque Zoom TKL Dyna | Cristal con pantalla y rueda estriada, tecla F13 | keeb-finder.com, deskhero.ca |

También se comprobó con foto que el sitio que ya tenían era correcto en Ajazz AK820 Pro, AULA F75, Keychron Q1, Q3, Q5 y Q6 Max, Zuoya GMK67, Glorious GMMK Pro, MonsGeek M1W, Attack Shark X85, Yunzii AL66 y AL68, Razer BlackWidow V4 75%, IQUNIX EZ80 y GravaStar Mercury K1.

## Teclados y bases de la comunidad

Están en `src/boards-community.js`: la distribución en `COMMUNITY_LAYOUTS` y los datos en `addCommunityBoards` y `addCommunityKits`. Los sitios se midieron sobre fotos cenitales o archivos de VIA.

| Modelo | Qué se ve | Fuente |
|---|---|---|
| Wobkey Crush 80, MCHOSE GX87 y Wind X80 | 88 teclas con F13. Testigo o chapa en la tapa, bajo Av Pág | wiki.wobkey.com, mchose.store, divinikey.com |
| Lemokey L3 | 91 teclas. Rueda y cuatro teclas de macro en la columna izquierda; barra negra con testigos sobre las flechas | keychron.com y archivo de VIA |
| Keychron Q65 Max | 72 teclas. Rueda y M2 a M5 a la izquierda | keychron.com |
| Keychron Q3 HE | 87 teclas. Rueda entre F12 e Impr Pant | keychron.com |
| AULA F87 Pro | Barra de luz entre navegación y flechas | epomaker.com |
| AULA F99 | 99 teclas. El 0 del numérico mide 1u y las flechas ocupan su hueco | epomaker.com |
| Wobkey Zen 65 y Iron165 R2 | 67 teclas. Chapa metálica en la esquina | wiki.wobkey.com, cannonkeys.com |
| NuPhy Air75 V3 y Kick75 | 83 y 80 teclas. Rueda de color en la esquina | nuphy.com, rtings.com |
| Lofree Flow 2 84 | Franja lisa a la derecha. La tira táctil va en el canto y no se dibuja | lofree.co |
| Lofree Block 98 | 98 teclas. Dos ruedas naranjas en la banda trasera y pulsador junto a Esc | lofree.co |
| HHKB Studio | 60 teclas. Palanca entre G, H y B y tres botones bajo el espacio | happyhackingkb.com |
| HHKB Type-S y KBDfans Agar | 60 teclas con distribución HHKB. Esquinas inferiores tapadas | hhkeyboard.us, divinikey.com |
| Epomaker RT82 | 80 teclas. Pantalla en la esquina, sin rueda | epomaker.com |
| Epomaker Galaxy70 | 82 teclas. Navegación en dos columnas, rueda en la esquina y línea de luz | epomaker.com |
| Epomaker HE75 V2 TMR | 79 teclas contadas en la foto. Rueda sobre cristal negro | epomaker.com |
| Epomaker TH40 | 44 teclas. Espacio partido en 2,25u y 2,75u. No tiene Esc | epomaker.com |
| Royal Kludge S98 | 98 teclas. Pantalla y rueda sobre el numérico, testigos junto a Esc | rkgamingstore.com |
| Royal Kludge M75 | 81 teclas. Rueda arriba y OLED sobre → | rkgamingstore.com |
| Royal Kludge R65 y Zoom65 V2.5 | 66 teclas. Rueda en la esquina | rkgamingstore.com, cannonkeys.com |
| Womier SK80 | 81 teclas. Pantalla ancha en la esquina y testigos en columna | womierkeyboard.com |
| Luminkey75 V2 | 81 teclas. Rodillo horizontal en la esquina, sobre el brazo del color de acento de cada acabado. Más en [luminkey.md](luminkey.md) | divinikey.com |
| KBDfans Athena75 | 80 teclas. Pantalla cuadrada con marco dorado, tecla en la esquina y pulsador sobre → | divinikey.com |
| MM Studio Class65 V3 | 71 teclas. F1 a F5 en columna a la izquierda | divinikey.com |
| Wind Studio Z75 | 81 teclas contadas en la foto. Indicador luminoso sobre → | divinikey.com |
| Qwertykeys Neo98 y Neo70 | 101 y 71 teclas | Archivos de VIA de qwertykeys.com |
| Ikki68 Aurora R2 | 69 teclas contadas en la foto. Chapa entre navegación y flechas | cannonkeys.com |
| Meletrix Zoom75 | 79 teclas con el módulo de pantalla. También hay módulo de rueda, de dos teclas y de chapa | Archivo de VIA, cannonkeys.com |
| CannonKeys Satisfaction75 R2 | 81 teclas. OLED en la esquina y rueda de latón debajo | cannonkeys.com |

## Forma tomada de análisis escritos

| Modelo | Detalle | Fuente |
|---|---|---|
| ASUS ROG Azoth | OLED de 2" y mando de tres posiciones | pcgamer.com, techpowerup.com |
| Logitech PRO X2 RAPID | OLED, botón y rodillo en columna | techradar.com |
| SteelSeries Apex Pro TKL | OLED, rodillo metálico y tecla de reproducción debajo | trustedreviews.com |
| Corsair K70 y K100 | Teclas multimedia, rodillo y, en el K100, rueda de control | corsair.com, tomshardware.com |

## Dudas y aproximaciones

- **QK65 v2:** la ficha habla de pantalla y tira de luz, pero en las fotos frontales no se ve. No se dibuja.
- **QK75N:** no consta en qué lado del módulo va la rueda. Se dibuja a la derecha.
- **QK65 MK3:** las dos ruedas del canto trasero no se dibujan.
- **Gamakay LK75:** el ancho publicado (327,3 mm) es menor que el que ocupan sus teclas. Se usan los márgenes generales.
- **Zoom TKL Dyna y QK80 MK2:** la foto muestra una fila inferior con espacio de 7u. Se mantiene la fila ANSI normal, que cambia el recuento. Del Dyna se publican 87 teclas y se dibujan 85.
- **Zoom98:** el recuento de 103 sale de contar las teclas de la foto; el 98 del nombre es el formato.
- **Sin foto comprobada:** Epomaker RT100 y TH80 Pro, Leobog Hi75, Gamakay TK75 Pro, KiiBOOM Loop65 y Phantom 81, CIDOO V65 V2, Feker IK75 Pro, Akko MOD007, IQUNIX ZX75 y Royal Kludge R75. Conservan la posición de su plantilla.
- El contenido de las pantallas y los dibujos de las matrices son propios de KeebLab, no los del fabricante.
- **Sin medidas exteriores publicadas:** Realforce RC1 (falta el fondo), Filco Majestouch 3, Varmilo VXT81, Womier SK80, Keychron Q3 HE y 13 de las 18 bases. Usan los márgenes generales de su tamaño.
- **Womier SK80:** los juegos Kanagawa se dibujan con colores lisos, sin la ilustración.
- **Sensy Seal80:** se vende con espacio de 7u. Se dibuja la fila ANSI normal.

# KeebLab — configurador de teclados custom

**Español** · [English](README.md)

Web para diseñar teclados custom en 2D y 3D: teclados de marca y kits barebone con sus datos reales, switches, stabs, packs de keycaps, artisans, precios aproximados en euros, asistente por presupuesto y probador de teclado.

El build saca dos versiones de la misma web:
- **`dist/`** para el servidor: un `index.html` ligero y los recursos aparte en `assets/` (app, estilos y three.js). El editor en español carga unos 209 KB comprimidos más la fuente monoespaciada si se utiliza. Las fotos del asistente suman 32 KB cuando lo abres. Three.js y las mallas (185 KB) se cargan al entrar en 3D. Las muestras de sonido (160 KB comprimidos) y la fuente japonesa (13 KB) se descargan al usarlas. En las visitas siguientes el navegador solo pregunta por el `index.html` y el resto lo saca de su caché.
- **`index.html`** en la raíz: todo en un solo archivo (three.js incluido), para abrirlo con doble clic en el PC sin servidor.

No depende de internet para nada: tipografías e iconos van incluidos en la propia web.

La web está en **español e inglés**: arriba a la izquierda (en el móvil, arriba a la derecha) hay un selector **ES / EN**. La primera vez elige según el idioma del navegador y luego recuerda tu elección. También se puede forzar con `?lang=en` o `?lang=es` en la URL.

<p align="center"><img src="docs/screenshots/app-3d.png" alt="KeebLab en 3D: AULA F75 Max blanco con keycaps estilo Night Sakura" width="900"></p>

## Acabados en 3D

Activa **Sonido** en la barra 3D o en el probador de teclado. También puedes pulsar **Escuchar** en la ficha de un switch. La preferencia se guarda en el dispositivo.

Las pulsaciones de los Cherry MX Red, Brown y Blue usan 33 muestras de Mechvibes con teclas ABS, distribuidas por Clacketier 0.1.0 bajo [licencia MIT](vendor/audio/LICENSE.txt). Los demás modelos se aproximan a partir de estas muestras. El retorno se simula en todos los casos. Si el banco no se puede cargar, el navegador sintetiza los dos impactos.

En [keeblab-switches.mp3](docs/keeblab-switches.mp3) se oyen, en orden, MX Red, MX Brown, MX Blue, Oil King, Box Jade y MX Silent Red. Cada bloque contiene cuatro letras y la barra espaciadora.

En 3D, al cambiar de set, las teclas bajan en diagonal y se asientan sobre los switches. En la vista sin teclas, se monta solo el componente sustituido, ya sea el conjunto de switches o los estabilizadores. La preferencia de movimiento reducido del sistema desactiva estas animaciones.

En **Comparar → Ver los dos en 3D**, pulsa **A** o **B** para elegir qué teclado recibe las pulsaciones físicas. Al tocar una tecla sobre el modelo, se selecciona ese teclado. Puedes alternar keycaps y switches, ampliar un detalle y exportar los dos modelos en un PNG.

En el visor, elige **Estudio** para ver el grano del material, los reflejos de los LED entre las teclas y sombras más definidas. Si el giro va a tirones, prueba **Ligero**. **Calidad auto** elige Ligero en pantallas con puntero táctil principal y en equipos que indican 4 GB de memoria o menos. La preferencia se guarda en el navegador y puedes cambiarla sin alterar el diseño compartido.

![Glorious GMMK Pro con GMK Night Sakura en el visor de KeebLab](docs/screenshots/studio-3d.png)

En **3D → Switches → Detalle** verás el mecanismo de una tecla larga. Pulsa el switch o el estabilizador para ver el recorrido. Con **Encuadrar** vuelves al teclado completo. En móvil, el icono de lupa abre el detalle y el botón de tres puntos reúne las herramientas. Las piezas son aproximaciones visuales y no reproducen las cotas exactas de cada fabricante.

En **3D → Base** se muestra la cara inferior del modelo seleccionado. Cambiar el peso o su acabado activa la base personalizada. Puedes recuperar la de serie desde **Carcasa → Detalles realistas**. La [lista de referencias](docs/undersides.md) señala las 38 entradas que carecen de una vista clara de esa revisión. Los grabados y las proporciones son orientativos.

| Evo80 | Neo60 Core |
|---|---|
| ![Contrapeso dividido](docs/screenshots/evo80-base.png) | ![Peso y tapa orbital](docs/screenshots/studio-base.png) |

| Glorious Fox | Cherry MX Red |
|---|---|
| ![Carcasa transparente](docs/screenshots/studio-switches.png) | ![Carcasa opaca](docs/screenshots/mx-red.png) |

## Capturas

<p align="center"><img src="docs/screenshots/comparador.jpg" alt="Comparador: siluetas a escala estilo EloShapes y ficha con precio, comodidad y funciones" width="900"><br><sub>Comparador de teclados</sub></p>

<p align="center"><img src="docs/screenshots/disenos.jpg" alt="Carcasas en 3D: Evo80 con filete convexo y LED frontal, Halo75 V2 con base translúcida y barra de luz, ATK Edge 75 con chaflán diamantado y 8BitDo Retro con diales" width="900"><br><sub>Evo80 · NuPhy Halo75 V2 · ATK Edge 75 HE · 8BitDo Retro</sub></p>

| Montaje animado en 3D | Switches y stabs de cerca |
|---|---|
| <img src="docs/screenshots/montaje.gif" alt="Montaje: carcasa vacía, switches fila a fila y keycaps cayendo" width="440"> | <img src="docs/screenshots/switches-stabs.png" alt="Switches MX y stab de barra espaciadora en 3D" width="440"> |
| **Vista 2D** | **Personalizador de colores** |
| <img src="docs/screenshots/app-2d.png" alt="Editor en 2D" width="440"> | <img src="docs/screenshots/colores.png" alt="Colores a mano con contraste WCAG y paletas" width="440"> |
| **Asistente por presupuesto** | **Probador de teclado** |
| <img src="docs/screenshots/asistente.png" alt="Recomendaciones del asistente con motivos" width="440"> | <img src="docs/screenshots/probador.png" alt="Probador tecla a tecla" width="440"> |
| **Dónde comprar** | **Móvil** |
| <img src="docs/screenshots/comprar.png" alt="Búsquedas en Amazon.es y AliExpress de cada pieza" width="440"> | <img src="docs/screenshots/movil.png" alt="Interfaz de móvil" width="220"> |

## Usarlo en el PC
Descarga `index.html` (el de la raíz, de un solo archivo) y ábrelo con doble clic. Listo.

## Montarlo en ZimaOS
1. Con la app **Files** de ZimaOS crea la carpeta `/DATA/AppData/keeblab` y sube ahí **el contenido** de `dist/`: el `index.html`, el `index.html.gz` y la carpeta `assets` entera (que quede `/DATA/AppData/keeblab/index.html` y `/DATA/AppData/keeblab/assets/…`, no `/DATA/AppData/keeblab/dist/…`).
2. En el dashboard: **App Store → "+" (arriba a la derecha) → Install a customized app → Import** y pega el contenido de `docker-compose.yml`.
3. Instalar. Queda en `http://IP-DEL-ZIMA:1707`.

Si el puerto 1707 está ocupado, cambia el número de la izquierda en `ports`.

**Si ya lo tenías instalado** con la versión de un solo archivo: borra el `index.html` viejo, sube el contenido de `dist/` y cambia el compose por el nuevo. Si tu ZimaOS deja editar el YAML de la app, pega ahí el `docker-compose.yml` nuevo; si no, desinstala la app KeebLab y vuelve a importarlo como en el paso 2 (la web está en tu carpeta, no dentro del contenedor, así que no se pierde nada). Con el compose antiguo también funciona, pero sin la caché larga de `assets/` ni los `.gz` ya preparados.

**Para actualizar la web**: borra la carpeta `assets` y el `index.html` viejos, sube los nuevos y recarga. No hace falta reiniciar el contenedor. Si se te olvida borrar `assets`, no pasa nada: los archivos viejos se quedan ahí sin usarse.

Qué hace el nginx del compose:
- Manda los `.gz` que ya trae el build (comprimidos al máximo, sin gastar CPU del Zima). Si no están, comprime al vuelo.
- Los archivos de `assets/` llevan un trozo del hash de su contenido en el nombre (`app.7794b772fd.js`), así que el navegador los guarda un año sin volver a preguntar: cuando cambian, cambia el nombre.
- El `index.html` se revalida en cada visita: si no ha cambiado responde al momento con un 304 y, si hay versión nueva, la ves enseguida.

La versión cargada se ve arriba a la izquierda, debajo de "KeebLab". El `index.html` de un solo archivo también funciona en el servidor, por si lo prefieres.

## Estructura del repositorio
```
src/index.html     estructura de la página (marcas /*@...*/ donde se inyecta el resto)
src/styles.css     estilos
src/geometry.js    geometría y materiales de carga bajo demanda
src/mechanics.js   switches, estabilizadores y cámara de detalle
src/studio.js      materiales, iluminación y controles del visor
src/*.webp         capturas del visor para el asistente
src/bases.js       perfiles y detalles de las bases de serie
src/audio.js       sonido local de los switches mediante Web Audio
src/app.js         lógica principal (datos, 2D, 3D, asistente, probador…)
src/i18n.js        selector de idioma y traducción al inglés de la interfaz
src/i18n-en.json   diccionario español → inglés (admite plantillas con {})
vendor/            three.js r147 y sus extras OrbitControls, RoomEnvironment y SVGLoader (MIT)
vendor/fonts/      tipografías Geist, Geist Mono y Bricolage Grotesque recortadas a latín (OFL, ver README.txt)
build.mjs          minifica con esbuild y genera las dos versiones
dist/              la web para el servidor: index.html + assets/ (con sus .gz): es lo que se sube al ZimaOS
index.html         la web en un solo archivo, para usarla en el PC sin servidor
tests/smoke.py     pruebas de humo con Playwright
docker-compose.yml nginx para ZimaOS
```

## Desarrollo
```bash
npm install          # solo instala esbuild
npm run build        # genera dist/ e index.html minificados
npm run build:dev    # sin minificar, para depurar
python3 tests/smoke.py              # pruebas de la versión de un solo archivo
python3 tests/smoke.py dist/index.html   # y de la de varios archivos (necesita: pip install playwright && playwright install chromium)
```
Añadiendo `?debug` a la URL se activa la comprobación de shaders de three.js (más lenta).

## Rendimiento
- three.js y sus extras solo se compilan al abrir el 3D. En `dist/` además van en un archivo aparte que ni se descarga hasta entonces (mientras llega, el 3D muestra «Cargando el 3D…»; si falla la conexión, avisa y sigue en 2D). En el `index.html` de un solo archivo van incrustados como texto.
- En `dist/` los recursos tienen nombre por contenido y caché de un año: al volver a entrar solo se revalida el `index.html` (8 KB con gzip).
- En 3D no se redibuja el teclado 2D oculto; arrastrar colores o deslizadores agrupa los cambios en un render por fotograma.
- La escena 3D anterior se libera después de dibujar la nueva, así los shaders se reutilizan en vez de recompilarse en cada cambio; la sombra de la placa y la de contacto se cachean.
- Resolución adaptativa: si la gráfica no llega mientras giras la cámara, baja la resolución y la recupera al soltar.
- Las tipografías van incluidas (recortadas a latín y a los pesos que se usan, ~62 KB en total) y se cargan sin bloquear el primer pintado; en `dist/` se precargan y quedan en caché un año.
- El fondo con degradado y grano va en una capa fija detrás de todo (antes era una capa con mezcla encima de la página, que obligaba a repintar la pantalla entera en cada fotograma del 3D).

## Traducciones
El español es el idioma de origen: todos los textos se escriben en español en `src/app.js` y `src/index.html`. En inglés, `src/i18n.js` traduce la página al vuelo con el diccionario `src/i18n-en.json`:
- Cada clave es el texto en español y su valor, el texto en inglés. Las claves pueden llevar `{}` para las partes que cambian (nombres, precios, números): `"{} teclas": "{} keys"`. En el valor se puede usar `{1}`, `{2}`… para cambiar el orden.
- Si un texto no está tal cual, se prueba frase a frase y por trozos separados por ` · `, ` — `, ` + `, `: `… Lo que no tiene traducción se queda en español.
- No se traducen las leyendas del teclado (el idioma de las leyendas es un ajuste aparte del build) ni lo que va dentro de `data-noi18n`.
- En `dist/` el diccionario va en un archivo aparte (`assets/en.*.js`, ~49 KB con gzip) que solo se descarga en inglés; en el `index.html` de un solo archivo va incrustado.

Para añadir o corregir una traducción, edita `src/i18n-en.json` y vuelve a hacer `npm run build`.

## Qué hace
- **v42 · inglés**: la web y el README están también en inglés, con selector ES / EN (se recuerda en el navegador y el build se mantiene al cambiar). En inglés las fechas y los decimales van en formato inglés y el teclado nuevo empieza en ANSI con leyendas US.
- **v41 · pulido visual y sin internet**: tipografías nuevas incluidas en la web (Geist para la interfaz y las leyendas, Bricolage Grotesque para títulos y Geist Mono para las etiquetas), así que se ve igual con o sin conexión y ya no se llama a ningún servidor externo. Los emojis de la barra, la navegación del móvil y los botones pasan a iconos SVG (Lucide) que se ven igual en Windows, Mac, Android e iPhone. Cifras tabulares en precios, acordeón abierto marcado con una barra de color, icono de giro automático que gira. Los PNG exportados usan la misma letra que la web y los textos largos de la ficha (precio, sensación…) bajan de línea en vez de pisarse.
- **v40.1**: en el comparador, los selectores A/B y las pestañas se quedan siempre visibles arriba (solo se desplaza el contenido). En «Tamaño» hay una leyenda de colores y cada cota lleva el nombre de su teclado.
- **Novedades v40 · comparador de teclados** (botón ⚖ Comparar de la barra superior):
  - **Qué se puede comparar**: tu build actual, tus builds guardados, cualquiera de los 78 teclados de serie o de los 50 kits, mezclados como quieras.
  - **Tamaño a escala real, estilo EloShapes**:
    - Siluetas superpuestas en planta, perfil y frontal sobre una cuadrícula de 10 mm, con las medidas de cada uno.
    - Se pueden alinear al centro o por la esquina delantera.
    - Se usan las medidas de la ficha cuando las hay; si no, las estimadas con el modelo 3D, y se indica cuál es cuál.
  - **Ficha lado a lado**:
    - Precio, layout, medidas, peso, altura e inclinación, montaje, switches y tecnología (mecánico, magnético u óptico).
    - Hot-swap (3 o 5 pines, magnético o soldado), firmware y software (QMK/VIA o app propia), si se configura desde el navegador, conexión, polling, batería y RGB.
    - Resumen de funciones con ✓/✕ y fuentes enlazadas. Lo mejor de cada fila sale en verde.
  - **Comodidad estimada** (sobre 10): tiene en cuenta la altura a la que escribes (tapa delante + keycap de la fila de abajo), la inclinación real, el montaje, la fuerza del switch y el reposamuñecas. Cada punto que suma o resta se explica.
  - **Los dos en 3D**: uno al lado del otro a la misma escala, con los frontales alineados y una raya de su color delante de cada uno.
  - **Fichas técnicas de los 78 teclados de serie**, sacadas de fichas oficiales y reseñas o de los datos generales de cada marca. Lo que no se ha podido confirmar sale como «sin datos».
  - Corregido el texto del precio del ATK Edge 75 HE, que seguía diciendo 270 €.
- **Novedades v39**:
  - **Luz de estudio para los reflejos**: el entorno genérico se sustituye por un estudio de foto con una ventana grande encima, tiras laterales (una cálida y otra fría), contraluz y relleno frontal. Los chaflanes, la rueda y las keycaps reciben brillos alargados como en las fotos de producto.
  - **Aluminio anodizado** con la capa de óxido sellada (brillo suave encima del metal): las carcasas oscuras ya no se quedan planas.
  - **Oclusión ambiental horneada** en la carcasa: se oscurece donde toca la mesa y en el fondo del hueco de las teclas.
  - **GravaStar Mercury rehechos**: nervios en relieve fundidos con los laterales y el frontal (antes parecían cables sueltos) y patas en garra más robustas, con articulación pulida y punta apoyada en la mesa.
  - **NuPhy Halo75 V2** con sus medidas reales: 21,1 mm de alto delante, 32,8 mm detrás y 134,9 mm de fondo (unos 5° de inclinación).
  - **Rendimiento**: la base translúcida del diseño Halo ya no usa transmisión (evita una pasada de render extra) y en móviles la nitidez se limita a 2×.
  - Revisados en 3D y 2D los 78 teclados y los 50 kits, sin errores.
- **Novedades v38**:
  - **Carcasas modeladas por perfil**: el contorno se barre siguiendo el perfil lateral real, con canto inferior achaflanado, pared, junta entre carcasa superior e inferior, chaflán o filete arriba y bisel en el hueco de las teclas. Las aristas quedan vivas donde las tiene una carcasa mecanizada.
  - **Diseños de carcasa** (selector «Diseño de la carcasa», también para tu propio teclado):
    - Dos piezas con junta (Keychron Q, GMMK Pro, ATK Edge 75).
    - Evo80: filete convexo, filete cóncavo entre las dos piezas, tira LED frontal, acento espejo con LEDs entre la navegación y las flechas, y trasera de las baterías en otro color.
    - Evo75: marco superior elevado.
    - Halo: tapa de aluminio y base translúcida con la barra de luz (NuPhy Halo75 V2).
    - Exoesqueleto con nervios pulidos y patas traseras articuladas (GravaStar Mercury K1 Pro y K1). Es una aproximación a partir de las descripciones de las reseñas.
    - Consola retro con diales de modo y volumen, botones y LED rojo de encendido (8BitDo).
    - Raíles laterales con ventanas mecanizadas y tapa aparte para la fila F (IQUNIX EZ80).
  - **Chaflán pulido (diamantado)** en el selector de bordes y **color de la base o pieza trasera**.
  - **Carga del 3D**: las texturas de las leyendas se reutilizan entre reconstrucciones. Cambiar el color o la carcasa pasa de ~100 ms a ~15–30 ms. Las leyendas que no están en pantalla liberan la memoria de la GPU y se arregla una fuga de las texturas de leyendas iluminadas.
  - **En móviles o equipos con ≤ 4 GB**, sombras y leyendas en resolución más ligera.
  - **Encuadre** más ajustado al teclado y precio del ATK Edge 75 HE corregido (161,95 € en la tienda europea de ATK).
- **Novedades v37**: la web se publica en varios archivos (`dist/`) para el servidor, con caché larga, `.gz` precomprimidos y three.js bajo demanda; se mantiene la versión de un solo archivo para el PC. Ver «Montarlo en ZimaOS».
- **Novedades v36**:
  - **11 teclados montados nuevos** (78 en total): GravaStar Mercury K1 Pro y Mercury K1, ATK 68 V2, ATK RS6 Ultra y ATK Edge 75 HE, 8BitDo Retro Mechanical Keyboard y Retro 108, Qwertykeys Evo80, Evoworks Evo75, IQUNIX EZ80 y ZX75.
  - **Carcasas sueltas tipo Tofu** (50 kits): Tofu60 Redux V2 y Tofu60 3.0, y desglose en las Tofu60/65 2.0. En estas fichas sale un aviso de **solo carcasa**: la PCB y la placa se compran aparte, y el precio total ya las suma (carcasa + PCB + placa), también en la lista de compra.
  - **19 switches nuevos** (194 en total): Gateron Optical Red, Yellow, Silver, White, Black, Brown y Blue (KS-15; solo para PCB ópticas, el asistente y el aleatorio no los ponen en PCB MX); Akko Creamy Yellow, Creamy Purple, Piano y Crystal Silver U1; Gateron Baby Raccoon 2.0, Plus, Snowy Yellow, Snowy Pink y Snowy Silver, Magnetic Jade Silent, Magnetic Jade Attraction y Black Lotus HE. Precios de 25 switches revisados en tiendas de la UE.
  - **Precio real de los GMK**: cada set GMK muestra su precio original (en tienda si sigue a la venta o, si fue group buy, el de reventa aproximado según Milktooth) y entre paréntesis lo que cuesta un clon PBT en AliExpress. La ficha y el total lo muestran con ambas opciones.
  - **Mesa en 3D**: los fondos «Escritorio madera», «Escritorio nogal oscuro», «Mármol blanco», «Alfombrilla negra», «Verde mesa» y «Estudio claro» ponen una superficie real bajo el teclado (textura procedural, recibe la sombra y se difumina con el fondo).
  - **Teclados 100%**: el hueco sobre el numpad ya no queda vacío: lleva el panel de LEDs (Bloq Num, Bloq Mayús, Bloq Despl) en 2D y en 3D.
- **Novedades v35**:
  - **36 switches nuevos** (175 en total): Akko V3 Creamy Purple Pro, V3 Lavender Purple Pro, V3 Matcha Green Pro, V3 Cream Black Pro, V3 Silver Pro, Cream Yellow/Blue Pro V5, Rosewood, Mirror y Botany; HMX YG Macchiato, Macchiato V2, Ash, Blossom, Toast, Dirty Pink, Sogurt V2, Blue Star, Butter Silent Tactile y Lulu Silent; Durock Ice King (lineal y táctil), Mocha Silk, Mocha Chocolate, POM Piano, Sea Glass, Daybreak y Sunflower (POM T1); y los más vendidos de 2026: Keygeek Y2X y Blue Cheese V2, Huano Sakura V2, Cherry Nixie, Gateron Smoothie, Mint Smoothie y Grape Smoothie, Outemu Cream Yellow Pro. Specs de las fichas de kbd.news y tiendas oficiales.
  - **Dónde comprar**: la ficha lista cada pieza del build (teclado o kit, switches, keycaps, stabs) con botones de búsqueda en Amazon.es y AliExpress; también en la tarjeta de cada kit y en el switch elegido. Son búsquedas, no enlaces de afiliado.
  - **Personalizador de colores nuevo**: vista previa con teclas de muestra, códigos hex editables, contraste WCAG de cada leyenda con arreglo de un clic (mantiene el tono), intercambiar alfas/mods, invertir, deshacer, cuentagotas (Chrome/Edge), colores recientes y generador de paletas desde un color (monocromo, complementario, análogo, tríada, complementario dividido, pastel, oscuro y retro) o al azar.
  - **Switches y stabs remodelados**: carcasa MX con falda recta y tejado en chaflán, ventanas de los cierres laterales, ventana esmerilada del LED, stem de cantos redondeados con la cruz MX a medida real (4 mm, brazos de 1,17/1,31 mm) y muelle de 7 espiras en carcasas transparentes. Stabs con carcasa de tamaño real, slider en el eje de la tecla con su cruz, alambre en U con curvas suaves que pasa por detrás y, en los atornillados, por debajo de la placa.
  - **Animaciones**: cada switch cae como una pieza y hace "clic" al encajar; las keycaps bajan algo ladeadas y se asientan con un vaivén; el montaje ya no se corta si la escena se reconstruye a mitad. En 3D puedes **pulsar teclas** con un clic o escribiendo con tu teclado real: baja el recorrido del switch elegido y vuelve con rebote (con el stem, el muelle y los sliders de los stabs).
  - **Recomendaciones**: el asistente puntúa color (carcasa y keycaps), aprovechamiento del presupuesto, tacto, switches más vendidos y comprobados y calidad del kit (gasket, aluminio), mira también los colores de serie de cada teclado, evita repetir marca y explica por qué recomienda cada opción. En la build propia elige un pack de keycaps concreto con precio que combine con la carcasa. El **modo aleatorio** ahora monta builds con sentido: pack → carcasa que combine (o un kit real del catálogo en su mejor color) → switch popular con el tallo a juego → perfil, acentos y material con pesos realistas.
- **Presentación y movimiento (v31)**: tipografías Satoshi y Clash Display de Fontshare (se cargan desde su CDN; sin internet usa las del sistema), panel y barra con efecto cristal, ficha con etiquetas finas sobre filetes y grano sutil de fondo. Animaciones con curvas de easings.net: entrada escalonada de la página, acordeones que se abren suaves, teclas que caen en su sitio al cambiar de teclado o pack (en 2D en cascada y en 3D bajando sobre los switches con un pequeño rebote), cámara 3D con easeOutExpo, asistente y avisos con easeOutBack. Si el sistema tiene activado «reducir movimiento», se desactivan.
- **Montaje animado en 3D (v33)**: al cambiar de teclado (de marca, kit, tamaño, build aleatorio o asistente) se ve primero la carcasa vacía, luego los switches y stabs colocándose fila a fila (1–3 s según el tamaño) y después las keycaps igual. Al cambiar solo las keycaps (pack, perfil, material, leyendas, idioma, kana, acentos…) o al pasar de la vista Switches a Keycaps, se ven las keycaps nuevas poniéndose sobre los switches. La primera vez que abres el 3D también se monta.
- **Transiciones sin saltos (v32)**: cualquier cambio en 3D se funde con el fotograma anterior en vez de cambiar de golpe; en 2D el dibujo anterior se desvanece sobre el nuevo y la altura cambia suave; la primera vez que abres el 3D la cámara entra girando. **Más realismo en todos los teclados**: los switches se ven entre keycap y keycap, la placa tiene sombras de contacto suaves bajo cada tecla y junto a las paredes, el teclado tiene una sombra ceñida sobre la mesa y los cantos de la carcasa son más suaves.
- **Probador de teclado** (botón ⌨ Probar teclado, o directamente `http://IP:1707/?probar`): enchufa tu teclado y pulsa cada tecla. Se ve cuáles funcionan (verde), cuáles faltan, las que hacen **doble pulsación** (chatter, en naranja), cuántas teclas lee a la vez (rollover) y un registro con el código de cada tecla y cuánto tiempo estuvo pulsada. Elige tamaño, ISO/ANSI e idioma para que coincida con el tuyo; Fn sale como no detectable y la rueda se marca si manda volumen.
- **Asistente** (sale la primera vez y con el botón 🧭 Asistente): "¿Qué quieres hacer hoy?" → mirar una build pre-hecha o hacer la tuya; luego presupuesto, colores y táctil/lineal, y prepara el teclado (o te da 3 opciones) sin pasarse del presupuesto. En la build propia suma kit + switches + stabs + keycaps aproximadas.
- Tamaños: 100%, TKL, 75%, 65%, 60%, 40%, **65/75%/TKL/96% + rueda**, **75% + pantalla** (estilo Ajazz AK820 Pro / Yunzii AL80) y **98% + pantalla**, con rueda metálica. La pantalla puede mostrar reloj, el nombre del build, una imagen tuya o ir apagada · ISO/ANSI · leyendas en español o inglés (UK en ISO, US en ANSI) · **subleyenda japonesa** (hiragana en posición JIS, como los kits Gaijin/Hiragana de GMK Red Samurai): latín + kana o solo kana, en 2D y 3D, con una fuente japonesa incluida (subset de Noto Sans CJK JP, licencia OFL) y color propio para el kana (p. ej. rojo).
- Carcasa: material/acabado + 16 colores o uno personalizado.
- 175 switches para montar (incluye MMD Vivian V2, Wuque WS Morandi, Keygeek Y2, Gateron Baby Kangaroo 2.0, Gateron x Sillyworks Type R, TTC Silent Frozen V2, Akko Penguin Silent, Gateron Magnetic Jade Pro y TTC KOM POM) con filtro por tipo, marca y buscador; 167 contrastados (✓). Los switches propietarios de marcas comerciales (Razer, Logitech, Corsair, SteelSeries…) ya no salen en la lista: solo vienen montados en su teclado. **Compatibilidad**: cada teclado tiene su PCB (MX mecánico, magnético Hall effect, óptico propietario o EC) y solo deja elegir switches que funcionan en él. Botón **🔊 Sonido** para oír cada switch en YouTube.
- **Stabs**: atornillados al PCB (screw-in), clip-in o de placa, con explicación de cada tipo y cuántos lleva el layout (2u y barra espaciadora). En la vista Switches se ven los tornillos o el anclaje a la placa.
- **Teclados de marca**: 67 modelos de serie (incluye MonsGeek FUN60 Pro y FUN60 Ultra magnéticos, Gamakay TK75 Pro y LK75 y Royal Kludge R75, todos hot-swap) (Krom, Tempest, Trust, MonsGeek, NuPhy, Yunzii, Glorious, Akko, Corsair, Razer, Logitech, Mars Gaming, Newskill, Redragon, Keychron, Ajazz, Ducky, HyperX, SteelSeries, Wooting, ASUS ROG, Epomaker, AULA, Royal Kludge, Leopold, Varmilo) para cargar y modificar. Los que se venden en varios colores lo enseñan con **Color de serie** (p. ej. AULA F75 Max en negro side-printed, blanco side-printed, Glacier Blue o blanco y azul). Cada uno carga sus keycaps de serie (colores, teclas de acento como la Esc naranja de Keychron o el Enter rojo de NuPhy, PBT/ABS, leyendas retroiluminadas o impresas, perfil) y lo característico de la carcasa: teclas flotantes, multimedia con rueda, luces laterales, reposamuñecas, tipo de luz (arcoíris, por filas, de un color o sin luz). Colores aproximados a partir de fichas oficiales, tiendas y reviews.
- **Kits (barebones)**: 48 kits (47 contrastados; el BM40 se vende solo como PCB) con todos sus datos (layout, material y acabado, colores, montaje, placas, PCB, conexión y batería, firmware, ángulo y peso, stabs, espumas y precio aproximado, con enlaces a las fuentes): Weikav Nut65/Lucky65/Nut75, Leobog Hi8, MonsGeek M2, Qwertykeys Neo60/QK80 MK2, Chilkey ND75, Wuque Zoom TKL Dyna, Zuoya GMK67/GMK81/GMK87, MonsGeek M1 V5/M1W/M3W/M5W/M7W, Akko MOD007, Leobog Hi75, KiiBOOM, Epomaker, Feker, CIDOO, KBDfans (Tofu65/Tofu60/KBD67 Lite/KBD75/Tiger Lite), Keychron (Q1 Max, Q2 Pro, Q3 Pro, V1 Max, Q5 Max, Q6 Max), GMMK Pro/3 Pro, Wuque Zoom65/Zoom75/Zoom98, Qwertykeys QK65/QK75N/Neo65/Neo80, Mode Sonnet/Envoy, Bakeneko65 y BM40. "Montar este kit" cambia carcasa, layout, color y stabs y mantiene tus switches y keycaps.
- **Precios en euros** (nov. 2026, IVA incluido, tiendas de España/UE; "~" = estimado por serie): precio por switch y por el total que necesita el layout, teclados de marca, kits y juegos de stabs. La ficha calcula el **precio aproximado del build sin keycaps** (kit + switches + stabs si el kit no los trae, o el precio del teclado de serie).
- **Modelos de stabs** con precio medio: Durock V2, TX AP (screw-in y clip-in), C³ Equalz V3, Owlab V3, WS V3.1, Gateron Ink, GMK, Zeal V2, Akko, Cherry clip-in y plate-mount, Everglide Panda V3, Gateron plate-mount V2.
- **Pantallas en su sitio**: debajo de la rueda (Yunzii AL80), del tamaño de una tecla junto a las flechas (Ajazz AK820 Pro), rueda + pantalla (ROG Azoth), del tamaño de una tecla (AULA F75 Max), tele aparte encima (Epomaker RT100), TKL con pantalla (Apex Pro TKL, GMK87, QK80 MK2…).
- **Interfaz para móvil**: se activa sola en móviles (pantalla estrecha o táctil pequeña, también en horizontal). Barra inferior con Marcas, Kits, Teclado, Carcasa, Switches, Keycaps y Artisans; cada una abre un panel deslizable desde abajo (se cierra con × o deslizando hacia abajo) y el teclado queda a la vista arriba para ver los cambios al momento y pintar teclas con el dedo.
- **Se adapta a cualquier pantalla**: móvil, tablet, 1080p, 1440p (2560×1440) y 4K; el 3D se renderiza hasta a 2,5× de resolución (con tope para que vaya fluido) y el PNG 3D se exporta a muy alta resolución (hasta ~36 Mpx).
- **Detalles realistas** (Carcasa → Detalles realistas): placa/badge (posición, acabado y texto propio), puerto USB-C, interruptores traseros, peso trasero (barra, placa, placa grande o cristal; espejo, cepillado, PVD o del color de la carcasa), LEDs de estado, bordes, altura frontal y ángulo reales. Los teclados de marca y los kits los cargan cuando están documentados. Los logos de marca no se reproducen.
- **Archivos .keeblab**: guarda el build en un archivo (con tus fotos de artisans y pantalla) y ábrelo o arrástralo a la web para compartirlo.
- **RGB** opcional en arcoíris, por filas o de un color; con carcasa de acrílico o policarbonato se ven por dentro los switches, la placa, el PCB y la tira LED.
- **Detalles de carcasa**: teclas flotantes (sin marco, con los switches a la vista), teclas multimedia con rueda de volumen, tiras de luz laterales y reposamuñecas.
- **Leyendas**: en esquina, arriba centradas (estilo gaming), centradas o impresas en la cara frontal de la tecla (también en 3D); impresas o retroiluminadas (toman el color del LED). Keycaps PBT (mate) o ABS (con brillo).
- **Packs estilo AliExpress** (44): **Carbon Purple** (morado oscuro, mods morado claro, Esc/Intro/flechas/espacio crema), **TAPTEMPO negro** (leyendas blancas, kana en rojo, Esc/Intro/flechas/espacio blancos), **MoonLight** (crema, morado y rosa, con F1–F4 y F9–F12 claras), degradados (atardecer, océano, aurora, sakura, fuego, lavanda… y uno con los colores que tú elijas), pudding, gelatina/cristal translúcidas, MOA pastel tipo "casita de caramelo", morado y verde estilo mecha, neón y noche cyberpunk, perla blanca/negra tipo skin, telaraña, galaxia, ola japonesa, pétalos de sakura, camuflaje, vaporwave, circuito, café, matcha… con precio orientativo de AliExpress. Diseños propios inspirados en esos estilos, sin logos ni personajes.
- **Degradado y estampado** a mano: 2 o 3 colores en horizontal, vertical, diagonal o desde el centro, y 10 estampados (telaraña, mármol, glitch, circuito, estrellas, olas, sakura, camuflaje, rejilla, rayas) con su color e intensidad. Material de keycap PBT, ABS, **pudding** o **gelatina**, y perfil **MOA**.
- Packs de keycaps: 25 estilo GMK (Night Sakura con sus dibujos impresos: Fuji en Retroceso y rama de sakura en Intro, Olivia, Botanical, Laser, 8008, 9009, Bento, Samurai, Dracula…, colores aproximados), los básicos y **Mis packs** (los tuyos, guardados en el navegador).
- **Pack desde foto**: subes o pegas (Ctrl+V) la foto de un set (AliExpress, Amazon…), haces clic en los colores y se guarda como pack.
- **Artisans**: 19 diseños de 1u (ángel, demonio, hada y dragón con alas, corazón, corazones, calavera gótica, murciélago, luna, cruz, rosa, gatito, slime, fantasmita, estrella, seta, sakura, rayo, patita) que se ponen en la tecla que quieras con el pincel, y 9 largos para barra espaciadora, shifts, Enter o Retroceso (alas de ángel, alas de dragón, katana, rama de sakura, ola japonesa, luna y montañas, ciudad neón, bambú y koi). En 3D salen esculpidos en resina: cada pieza apoya en la tecla (nada flota), siguen la inclinación de la fila y el dish, los trazos (bigotes, nervios de las alas, bocas) son cordones en relieve, los brillos van barnizados encima, los huecos (ojos de la calavera) van pintados, y los artisans largos se giran solos en teclas verticales (Enter ISO, + del numérico). También puedes subir la foto de un artisan tuyo (esa se queda en tu navegador, no viaja en el enlace).
- **Artisans de resina** (como los de AliExpress): la keycap entera es de resina transparente y el diseño va encapsulado dentro, a media altura, esculpido en relieve redondeado (no recortes planos), sobre nubes de resina de color con purpurina. El **color de la resina** se elige por artisan (p. ej. la katana en amarillo, verde o rojo) y se aplica también a los que ya has puesto. Las fotos tuyas siguen saliendo impresas encima.
- **Switches y stabs fieles**: carcasa MX de 14 mm con chaflán, ranura del stem, ventana del LED, pestañas laterales y stem + cruz a la altura real; en carcasas transparentes se ve el muelle. Stabs tipo Cherry con su carcasa, slider con cruz a la altura del stem, alambre doblado en U y hueco en la placa (los de placa llevan pestañas).
- **Pincel de keycaps sueltas**: pinta teclas concretas con su color o leyenda propia, en 2D o en 3D. Se guardan en el pack y viajan en el enlace.
- **Perfiles con medidas reales** por fila (Cherry, OEM, SA, MT3, KAT, XDA, DSA; OSA, KSA y MDA aproximados): altura, inclinación y dish cilíndrico o esférico, con vista lateral en el panel.
- Keycaps: 12 temas básicos, colores a mano (alfas, mods, acento + leyendas), perfil (Cherry, OEM, OSA, KSA, MDA, SA, MT3, KAT, XDA, DSA), Esc/Enter/flechas/espacio en acento.
- Vista **Switches**: enseña la placa con los switches y stabs.
- **Modo 3D** (botón 2D/3D): se encuadra solo para que el teclado quepa entero en cualquier pantalla (también al cambiar el tamaño de la ventana, cargar un teclado o poner el reposamuñecas; si has girado o hecho zoom, respeta tu vista) y el botón **⤢ Encuadrar** lo recoloca entero. Solo redibuja cuando algo cambia (no gasta GPU en reposo). gira el teclado con el ratón o el dedo, zoom con la rueda o pellizco, clic derecho para moverlo. Botones de vista Frontal, Lateral, Cenital y 3/4, y giro automático. Las keycaps salen con su altura y escultura por filas según el perfil (canto superior suavizado y dish con más detalle), leyendas y estampados en alta resolución (nítidos aunque acerques la cámara), la carcasa con la inclinación típica y el material (metal, translúcido, madera…). "Exportar PNG" en 3D guarda la vista actual con la ficha. Usa three.js (MIT), incluido dentro del propio HTML, así que sigue funcionando sin internet.
- **Copiar enlace**: la URL lleva el build completo, quien la abra ve exactamente lo mismo.
- **Exportar PNG** con la ficha técnica debajo · modo **Presentar** · builds guardados.

Nota: los enlaces con la IP local solo funcionan dentro de tu red, salvo que expongas el servidor (Tailscale, Cloudflare Tunnel…).
Fuerzas y recorridos de switches son orientativos: cada fabricante mide distinto (actuación vs. fondo).

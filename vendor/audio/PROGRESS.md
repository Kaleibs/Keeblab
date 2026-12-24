# KeebLab · Seguimiento de audio

Rama `fix/key-audio-profiles` desde `15e7748` (PR #3). Sin despliegue. Los archivos generados se consolidan en la última tanda. Para probar cualquier punto intermedio, ejecutar `npm ci` y `npm run build` antes de abrir la aplicación.

## 1 · Teclas grandes y retornos

- El banco local usa 5 para Enter, 6 para Espacio y 7 para Retroceso. ANSI e ISO comparten la toma de Enter y modelan de forma distinta el cuerpo y el apoyo. El probador usa su propia distribución. Shift y el bloque numérico parten de tomas normales. Si falta retorno se modela, sin repetir la pulsación. Se acortaron ataques con transitorios secundarios en Green, Apex y Lavender.
- Fuentes utilizadas: [créditos y licencias del banco](README.md), [asignación de ranuras](pack.cjs) y [originales](sources/). Sin audio de YouTube. Se conserva la pulsación personal sin colorear.
- Chrome y Playwright, HTML autónomo, 48 kHz. 78 presets y 194 switches por separado × 8 tipos de tecla × 2 fases = 4352 buffers. Todos finitos, con señal y sin recorte. Para cada par, RMS de retorno inferior. La prueba [audio.js](../../tests/audio.js) cambia temporalmente las muestras de Enter y comprueba su aislamiento, también al soltar. Se ejecuta desde [qa.py](../../tests/qa.py).
- Siguiente paso: comparar perfiles con el mismo 5075B Plus, V3 Cream Yellow Pro y PBT. Antes del cambio Cherry y XDA producen la misma señal.

## 2 · Perfiles de keycaps

[Cherry-XDA-SA.wav](Cherry-XDA-SA.wav) · WAV mono, 48 kHz, sin compresor ni variación aleatoria de velocidad. Simulación del Akko 5075B Plus Black & Silver con V3 Cream Yellow Pro, PBT, toma 0. La base es el banco Cream de Thomas Lai, kbsim ([MIT](LICENSE.txt)), no una grabación de ese Akko. En cada bloque suenan dos pulsaciones normales, Espacio, Enter ANSI, Enter ISO y Retroceso. Intervalo de 430 ms y liberación tras 166 ms.

| Inicio | Perfil | RMS al bajar | T95 al bajar | RMS al soltar | T95 al soltar |
|---|---|---:|---:|---:|---:|
| 0 s | Cherry | 0,02957 | 8,77 ms | 0,01139 | 8,75 ms |
| 3 s | XDA | 0,02957 | 12,29 ms | 0,01139 | 16,19 ms |
| 6 s | SA | 0,02957 | 15,60 ms | 0,01139 | 18,19 ms |

T95 mide el tiempo hasta acumular el 95 % de la energía del buffer de una tecla normal. RMS lineal sobre 210 ms. Igualar la energía facilita comparar timbres, aunque no garantiza idéntica sonoridad percibida. Son valores de la simulación. Cuatro modos amortiguados responden a la toma original sin cambiar su velocidad.

- Chrome y Playwright, HTML autónomo. Los 11 perfiles producen señales distintas en ambas fases. La regresión mide T95, nivel y cruces por cero de la respuesta impulsional del trío. Repetidos los 4352 buffers, sin valores inválidos ni retornos más fuertes.
- Siguiente paso: verificar vídeos por modelo y switch, enlazar el Akko indicado y separar la procedencia de la preescucha de la referencia externa.

## 3 · Referencias y distribuciones

- [Inventario](REFERENCES.md) con 23 vídeos únicos, diez modelos y cuatro comparaciones por switch. Los 14 enlaces de la aplicación figuran en el inventario. Separados los parámetros acústicos y los enlaces. Las fuentes se han cotejado por metadatos y capítulos. No se han importado muestras externas nuevas.
- Compilación con Node 26.14.0 y esbuild 0.28.2. Regenerados `index.html` y `dist/`. La compilación previa al cambio reproducía el HTML original de main byte a byte.
- Chrome con Playwright para Node. Pasan las regresiones de audio y los 4352 buffers tanto en archivo único como en la distribución dividida. Verificadas las pulsaciones y liberaciones reales del probador en ANSI e ISO, la detección de repetición, la vista 3D en español ISO e inglés ANSI, la carga y borrado de la muestra privada, el montaje y la vista móvil emulada. El WAV vuelve a generarse con PCM idéntico.
- Limitaciones: el navegador bloqueó HTTP en localhost. Se entregaron los recursos de dist mediante rutas de Playwright, comparando los gzip descomprimidos con los originales. Playwright para Python no estaba instalado. Se ejecutó la nueva prueba JavaScript directamente y se comprobó la sintaxis de qa.py, sin ejecutar las suites completas de Python ni GitHub Actions.
- Siguiente tanda: buscar el 3068B Plus Black & Gold con V3 Cream Yellow Pro y el AL71 con Crystal White en otro montaje. Seguir por AULA F75 / F75 Max y Wooting 60HE / 80HE. Comprobar generación de switch, distribución y modificaciones. Antes de integrar, ejecutar las suites completas de smoke y qa en los dos formatos y hacer escucha comparada con niveles igualados. Mantener los vídeos fuera del banco salvo licencia documentada.

## 4 · Motor acústico v2

Rama `feat/acoustic-engine-v2` desde `040cdd7` (main tras la PR #4). Sin despliegue ni fusión. Catálogo verificado: 78 presets, 194 switches, kits y 128 entradas 3D.

### Qué cambia

- **Construcción por teclado.** `BOARD_BUILD` asigna a los 78 presets placa, montaje, espumas y lubricación de estabilizadores. Doce están contrastados con fichas y análisis ([REFERENCES.md](REFERENCES.md#tanda-4--fabricantes-prioritarios-y-construcción)); el resto se estima por clase de producto y la interfaz lo dice. Los kits usan su propia ficha, que manda sobre una estimación (TH80 Pro y M1W V3 existen como kit y como montado). Nuevo panel *Acústica del montaje* para cambiar placa, montaje, espumas, lubricación de switches y de estabilizadores; se guarda en el enlace y vuelve a serie al cambiar de modelo.
- **Tablas físicas.** Placa (rigidez, amortiguación, modo de flexión, agudos, graves), montaje (aislamiento, sensibilidad a la posición, cavidad), carcasa (cavidad según material y tamaño) y espumas (0–3). Las espumas absorben la cola de la toma solo después del último golpe fuerte, para no comerse el tope que llega tras el clic o el bulto.
- **Switch.** Material de carcasa (nylon, PC, POM, UHMW) y tallo en caja (Kailh Box; caja parcial en V3 Cream Yellow/Blue Pro); Cherry MX y MX2A pasan a nylon PA66; "Clear" solo suena agudo con carcasa transparente. El remuestreo se limita a ±6 %: dos switches que comparten toma se distinguen en el espectro, no solo en el tono. Lubricación ninguna/fábrica/a mano (roce, pings del muelle, retorno). Una grabación del propio switch no se recolorea con su carcasa.
- **Posición.** Borde, zona media y centro cambian la cavidad (sobre todo en tray mount); en directo, panorama estéreo discreto por columna.
- **Teclas grandes.** Masa y cuerpo según el ancho, realce bajo 380 Hz proporcional a la superficie frente a la tecla grabada en la toma (+4,5 dB por doble; Enter ISO +1,3 dB sobre ANSI, Shift de 2,5u +5,9 dB sobre la toma de 1u), contactos del cable y rebotes si el estabilizador va seco; lubricado, el traqueteo grabado se atenúa.
- **Ataques.** Los contactos sintéticos se alinean con el inicio medido de cada toma (antes llegaban unos 10 ms tarde: doble ataque). Variación por toma de ±6 % de nivel y ±0,15 ms. Compresor maestro más suave (umbral −10 dB, 6:1) y límite de pico 0,92 por buffer.

### Switches

- **Materiales contrastados (27):** tabla `SW_MAT` con tapa, base y tallo ([fuentes](REFERENCES.md#tanda-5--materiales-de-los-switches)). La tapa pesa más en el chasquido (agudos) y la base en el tope (graves).
- **Corregidos:** el color del material se mide respecto al switch grabado en la toma (un Gateron Black sobre la toma del MX Black solo suma la diferencia PC/nylon frente a nylon/nylon); si el material no consta, no se corrige. "Cream" ya no oscurece los Akko V3 Cream (tapa de PC): el tono cremoso queda para POM o materiales sin dato. Cherry MX/MX2A pasan a nylon PA66; las tapas transparentes pasan de "todo PC" a PC sobre nylon (Gateron, Kailh Box, Akko CS...); "Clear" ya no aclara el MX Clear de nylon; tallo en caja para Kailh Box y en caja parcial para V3 Cream Yellow/Blue Pro.
- **Sin dato:** se deducen de la carcasa (transparente, lechosa) o quedan neutros; la lista está en REFERENCES.md.

### Pruebas

- **Todas las pruebas de sonido pulsan teclas en la vista 3D.** [tests/keyrig.py](../../tests/keyrig.py) abre la aplicación, pasa a 3D, activa el sonido con su botón y Playwright baja y suelta teclas como un teclado físico (o hace clic con el ratón en la keycap); la tecla se hunde con su animación y [keyrig.js](../../tests/keyrig.js) graba la salida real de audio (compresor y panorama incluidos) con un AudioWorklet, que no pierde muestras aunque el 3D ocupe el hilo principal. Ninguna prueba acústica llama al generador.
- [tests/acoustics.py](../../tests/acoustics.py), desde [qa.py](../../tests/qa.py) (completa en `index.html`, rápida en `dist/`): orden de placas acero > aluminio > FR4 > PC > POM; espumas; tray frente a gasket; G (centro) frente a ` (borde); madera frente a acrílico; ABS frente a aluminio; keycap ABS frente a PBT; lubricación del switch (pulsación y retorno); traqueteo de estabilizadores seco/lubricado en Espacio, Enter, Retroceso y Shift; espacio más grave y largo; Enter ISO con más cuerpo grave que ANSI en 5075B Plus, BlackWidow V3, Q1 Pro y 60HE; medianas de nivel por tipo de switch; parejas con la misma toma que no difieren solo en el tono; variación entre pulsaciones repetidas; clic de ratón equivalente a la tecla. Más los datos de construcción (presets, kits, enlace, caché).
- [tests/render_comparisons.py](../../tests/render_comparisons.py) graba tecleando en 3D [Cherry-XDA-SA.wav](Cherry-XDA-SA.wav) y las [comparativas](comparativas/README.md) de carcasas, switches, teclas grandes antes/después y escritura continua.
- El rig espera a que el reloj de audio avance al ritmo real antes de pulsar (tras reconstruir la escena, el 3D por software o una carga externa dejan sin CPU al hilo de audio y pegan pulsación y retorno), detecta el retorno como un nuevo ataque (13 dB sobre 3 ms antes, a menos de 50 dB del golpe) aunque la cola siga sonando y, en un clic, espera a que la tecla suba y comprueba qué tecla pulsó.
- Se mantiene el control de integridad heredado de `qa.py` y [audio.js](../../tests/audio.js) (todos los buffers finitos, sin recorte, retornos más suaves): no es una escucha, sino una revisión de datos imposible de hacer pulsando 4352 combinaciones.
- Al pasar a pulsaciones reales fallaron tres comprobaciones, y se corrigió el motor, no la prueba: el Enter ISO del 60HE (modo de cuerpo de 0,70 a 0,62, más grave), la lubricación de fábrica (ahora amortigua un poco los agudos, 0,35 dB, frente a 0,9 a mano) la pareja MX Clear / V3 Cream Blue Pro (ver "Cream" arriba), el clic de ratón (ahora se compara con una tecla mantenida los mismos 102 ms y se comprueba qué tecla pulsó) y la pareja MX Black / Gateron Black (el color de la carcasa se calcula respecto al switch grabado y va en un estante propio a 2 kHz, donde resuena la carcasa del switch).
- La ABS frente a aluminio falló al pulsar de verdad en el 5075B Plus: con gasket y espumas completas la cavidad apenas suena. Se añadió el color de las paredes de la carcasa (plástico y madera vibran; el metal apenas), en lugar de rebajar la prueba.

### Limitaciones y siguiente tarea

- Sigue sin haber grabaciones propias de la mayoría de switches: 33 tomas Cherry reales y 14 paquetes del banco; el resto se deriva de la toma más próxima con su material, tipo, recorrido y fuerza.
- Materiales sin fuente para unos 30 switches (lista en REFERENCES.md, Tanda 5); la construcción de 66 presets es estimada.
- La ponderación A no es sonoridad percibida: el clic de un clicky se mide con la columna RMS A.
- **Siguiente:** tanda 7 (fabricantes restantes), materiales pendientes y escucha de las comparativas contra las referencias documentadas.

## 5 · Grabaciones reales con licencia, indicador y modelos nuevos (tanda 6, 2026-12-19)

### Qué cambia

- **Indicador de procedencia.** El panel del switch, la lista de switches (etiquetas «🎙 grabado» y «🎙 familia») y la acústica 3D dicen si suena la grabación de ese switch, la de una versión hermana o una aproximación, y de qué grabación parte. Recuento en el catálogo de 195 switches: 10 reales, 6 de familia y 179 aproximados (más el Reaper de serie del AULA, que suena con su grabación real).
- **Grabaciones con licencia.** Tres paquetes nuevos de [button-sounds](https://github.com/joshwcomeau/button-sounds) de Josh Comeau (MIT): Reaper en un Leobog Hi75, Raspberry en un NuPhy Halo75 V2 y «Silent Pink» en un UHK 60 v2. Todos con pulsación y retorno; el Halo75 incluye además un Shift estabilizado, que se usa para Enter y Retroceso. Desde ahora suenan con su grabación real el AULA F75 / F75 Max (Reaper de serie), el nuevo switch Leobog Reaper y el NuPhy Raspberry. Kailh Box Silent Pink sale como familia, porque la fuente no dice el fabricante.
- **Fuentes revisadas y descartadas.** Casi todos los paquetes comunitarios de Mechvibes marcados como CC0, MIT o CC BY están recortados de sound tests de YouTube cuyos autores no los licenciaron, así que no se usan. YouTube sigue siendo solo una referencia de escucha enlazada; se añaden el AL66 y el Wood68.
- **Modelos nuevos.**
  - 10 teclados montados: Yunzii AL66, MelGeek Viva63 HE, ATK RS6+, Qwertykeys QK60 HE, Womier SK75 TMR, PMO Wave 75 Pro, Luminkey80 MK II, Yunzii Wood68, IQUNIX EC75 y MelGeek Real81.
  - 2 kits: Qwertykeys QK65 MK3 y Aiglatson Studio Vella 60 PE.
  - Cada modelo tiene su construcción acústica, base 3D aproximada, fuentes en REFERENCES.md y textos en inglés.
  - Los Tofu ya estaban: Tofu60 2.0, Tofu60 3.0, Redux V2 y Tofu65 2.0.
  - El «Weikav EG76» no existe en ninguna fuente: era el EG75, añadido en la tanda 7.

### Pruebas

- Banco: los 14 paquetes anteriores no cambian (comprobado byte a byte). Rehacer el banco desde el JSON da un archivo idéntico. La cabecera ocupa menos de 10000 bytes.
- Pulsaciones reales en la vista 3D, ANSI (RMS de 70 ms al bajar / al soltar):

| Montaje | Tecla A | Espacio | Retorno |
|---|---:|---:|---:|
| F75 con Reaper | −30,1 dB | — | −36,1 dB |
| Halo75 V2 con Raspberry | −29,2 dB | −26,6 dB | −32,2 dB (Espacio) |
| 5075B Plus con Box Silent Pink | −36,7 dB | — | −48,2 dB (Espacio) |

  Pico máximo 0,76, sin recorte. El silencioso queda unos 7 dB por debajo de los lineales.
- smoke en index.html y dist: OK. qa completa sobre dd7592a: index.html pasa entera, con la acústica completa por pulsaciones 3D (67 switches, 12 parejas, ratón y teclado) y SwiftShader con la CPU descargada. dist pasa entera con la acústica rápida (31 switches, 4 parejas).

### Limitaciones y siguiente tarea

- El Reaper y el Raspberry suenan con su propio montaje grabado y la carcasa simulada encima. En otro teclado, el carácter del Hi75 o del Halo75 se nota algo.
- La placa o el montaje de Womier SK75 TMR, Luminkey80 MK II, Yunzii Wood68 e IQUNIX EC75 son estimados (marcados «e» en `BOARD_BUILD`). La columna de control del Viva63 se aproxima con la distribución 60%.
- Con SwiftShader y la CPU cargada por otros programas, el reloj de audio baja a unas 0,64 veces el tiempo real y el rig 3D se para con «el reloj de audio no avanza al ritmo real». Pasa igual en f6666ad, así que no es una regresión. Con la CPU libre llega a 1,0× y la batería pasa sin tocar las pruebas.
- **Siguiente:** buscar más grabaciones con licencia (sobre todo de magnéticos y Akko), grabaciones propias con licencia del autor, y escuchar las comparativas contra las referencias.

## 6 · Más teclados de serie, switches, estabilizadores, GMK 2026 y fallos de la web (tanda 7, 2026-12-19)

### Qué cambia

- 12 teclados de serie nuevos, cada uno con su construcción acústica (`BOARD_BUILD`), base 3D aproximada, ficha para el comparador y traducción: Weikav EG75 (el «EG76» de la tanda anterior), Yunzii AL68, Akko MOD68 HE, Akko 5075 V5 TMR, ATK RS7 V3, ATK RS7 Turbo, MonsGeek M1 V5 HE, MonsGeek M3 V5 HE, Glorious GMMK 3 HE 75%, Glorious GMMK 3 Pro HE 75%, Qwertykeys QK100 Mk2 y Qwertykeys Neo75. Catálogo: 100 de serie, 52 kits.
- Comparador: los 10 teclados de la tanda 6 y los 12 nuevos ya tienen ficha (`SPECS`: medidas, peso, conexión, hot-swap, polling, batería, montaje), solo con datos publicados. Antes salían casi vacíos.
- Switches: Yunzii Milk y Hejin Xue Ren magnético (197 en total). Estabilizadores: Durock V3, TYPEPLUS × YIKB y Gateron Silver (17 en total).
- GMK: CYL Ramune, CYL Orange Alert y CYL Chocolatier 2 (28 sets). Aún no tienen precio de tienda ni clon: la ficha dice «sin clon conocido» y el asistente de presupuesto no los propone, en vez de inventarse un precio.

### Fallos corregidos

- En inglés, el comparador mostraba en español los grupos «De serie · Marca» y «Ahora»: el traductor no miraba el atributo `label` de `<optgroup>`. Ahora sí (también en los otros desplegables con grupos).
- «KBDfans Tofu60 Redux V2 (solo carcasa) (solo carcasa)»: la etiqueta se repetía en el comparador y en el selector de kits.
- En inglés quedaban sin traducir los motivos negativos de «Comodidad» (el signo «−» tapaba la frase), las notas entre paréntesis del comparador (p. ej. «5 pines salvo las teclas 1 y 2»), la leyenda «(alto total N mm)» de la vista de tamaño y «reventa / nuevo en tienda» en las fichas de los GMK.
- Repaso automático: los 152 teclados y kits pasan por el comparador (fichas y vista de tamaño) en inglés sin restos de español, sin NaN ni valores vacíos, y sin medidas reales que choquen con el dibujo 3D. La única excepción es el GravaStar K1 Pro (415 mm), que es correcta porque la ficha cuenta las patas traseras.

### Pruebas

- `npm ci` y `npm run build`: lo generado coincide byte a byte con lo que se sube.
- smoke en index.html y dist: OK.
- qa completa en las dos compilaciones, con SwiftShader: index.html pasa entera, con la acústica completa por pulsaciones 3D (68 switches, 12 parejas, ratón y teclado); dist pasa entera con la acústica rápida (30 switches, 4 parejas). El catálogo 3D tiene 152 entradas, 150 modelos y 197 switches.
- Repaso del comparador en inglés y español con los 152 teclados y kits: sin errores de JavaScript ni restos sin traducir.

### Limitaciones y siguiente tarea

- La placa o el montaje de casi todos los modelos nuevos son estimados (marcados «e» en `BOARD_BUILD`): las marcas no los publican.
- No se añaden barebones de GMMK 3 Pro HE ni de MonsGeek M1 V5 HE, porque no hay precio de kit sin switches. Tampoco los GMK Gonzales, TA Neo, Masterpiece R2 y Arcade, porque no hay colores fiables.
- Los switches nuevos no tienen grabación propia y suenan aproximados.
- **Siguiente:** precios de los GMK 2026 cuando salgan a la venta y sus clones, barebones con precio publicado, y más grabaciones con licencia.

## 7 · Más teclados de aluminio tipo Evo, Yunzii, ATK y Attack Shark (tanda 8, 2026-12-19)

### Qué cambia

- 10 teclados de serie nuevos, con construcción acústica, base 3D aproximada, ficha del comparador y traducción: Wobkey Rainy 75 Standard y Pro (la alternativa económica de aluminio al Evo75), Yunzii B75 Pro Max y QL75, ATK RS8 Air, RS8 Neo, Hex 80 V2 (el TKL hecho con Qwertykeys) y RS6 V2, y Attack Shark X85 y X68 HE. Catálogo: 110 de serie, 52 kits.

### Pruebas

- `npm ci` y `npm run build`: lo generado coincide byte a byte con lo que se sube.
- smoke en index.html y dist: OK.
- qa completa en las dos compilaciones, con SwiftShader: index.html pasa entera con la acústica completa por pulsaciones 3D (68 switches, 12 parejas, ratón y teclado); dist pasa entera con la acústica rápida (30 switches, 4 parejas). El catálogo 3D tiene 162 entradas, 160 modelos y 197 switches.
- Repaso en el navegador de los 10 nuevos: en el editor y en el comparador (fichas y vista de tamaño), en inglés, sin errores ni restos sin traducir. El fondo real del QL75 no coincide con el dibujo porque incluye el soporte de tableta.

### Limitaciones y siguiente tarea

- Los switches de serie nuevos (HMX Violet, Kailh Cocoa, Yunzii Candy y Cocoa Cream V2, ATK Lucid Blade, Ice Steed y Halo, OwLab Ti, White Jade) no tienen ficha propia en el catálogo de switches ni grabación: suenan aproximados por su tipo.
- **Siguiente:** fichas completas de esos switches cuando haya datos fiables (fuerza, recorrido y materiales), y los modelos descartados cuando las marcas publiquen sus especificaciones.

## 8 · Keycaps de serie de marca y teclados corregidos (tanda 9, 2026-12-20)

### Qué cambia

- Nuevo campo `ks` (set de keycaps de serie) en los teclados de marca, con su tipografía, mayúsculas, rótulos propios e iconos vectoriales: Windows, menú, retroceso, Enter y la raya de la barra espaciadora. Se aplica igual en 2D y en 3D. Al elegir otro pack de keycaps se quitan la tipografía y las teclas especiales de serie (marcadas con `stock`). Las fuentes de marca no se distribuyen: los rótulos cuadrados de los teclados gaming se aproximan con Geist Mono, que ya venía incluida.
- Teclas metálicas (`metal` en `keyOv`): material de aluminio en 3D y leyenda grabada sin luz.
- Placa del logotipo iluminada en verde (`bs: "lightg"`).
- Tapa de la fila F de otro color (`look.fc`).
- Dos posiciones nuevas de pantalla en los TKL: `arrows` (empotrada sobre las flechas) y `col` (columna derecha con OLED y rodillo).
- Logitech: G PRO X TKL, G512, G PRO X 60, PRO X2 RAPID y G515 RAPID TKL llevan sus rótulos de serie: mayúsculas cuadradas centradas arriba, iconos de Windows y menú, flechas en retroceso y Enter, y la raya en el espacio.
  - El PRO X2 RAPID lleva el Esc de aluminio con la G. Su distribución ahora es la real de 84 teclas: Impr Pant y Bloq Despl sin Pausa, bloque de navegación de dos columnas y la columna derecha con la pantalla OLED y el rodillo.
  - La G de la tecla y la del canto del G PRO X TKL es una letra dibujada con la tipografía de la web, no el logotipo oficial.
- Razer: los siete modelos llevan rótulos en mayúsculas cuadradas. El BlackWidow V3 lleva en el frontal una placa iluminada en verde con el texto «RAZER». No se reproduce el logotipo de las tres serpientes, que es una obra registrada.
- IQUNIX EZ80: estaba mal. Ahora tiene alfas negras, modificadores grises, y Esc, Enter y espacio azules, con rótulos en mayúsculas arriba a la izquierda. También lleva la tapa plateada de la fila F con «EZ80» y la pantallita empotrada sobre las flechas, según las fotos oficiales de IQUNIX.

### Pruebas

- `npm ci` y `npm run build`: lo generado coincide byte a byte con lo que se sube.
- smoke en index.html y dist: OK.
- qa en dist: pasa entera con la acústica rápida (30 switches, 4 parejas).
- qa en index.html: pasan todas las fases (catálogo 3D con 170 entradas, 168 modelos y 197 switches; escritorio y móvil en los dos idiomas) salvo una comprobación de la acústica completa: «pitch only: MX Clear / Koala 1,35» (el umbral es 1,5). La misma comprobación falla igual en la versión de main (c412f37), ejecutada sola y sin carga en el equipo, y esta tanda no toca el audio ni las pruebas. Es un fallo previo de las voces simuladas; no se ha rebajado el umbral.
- Repaso visual en 3D de los 118 teclados de serie (miniaturas en una cuadrícula) y comprobación de cerca del EZ80, el PRO X2 RAPID, el G PRO X TKL y el BlackWidow V3, sin errores en la consola.

### Limitaciones y siguiente tarea

- Falta comprobar contra las fotos oficiales los keycaps de serie del resto de marcas, sobre todo de los modelos con el negro genérico (`TH_GAME`): ATK, MonsGeek, Attack Shark, Wooting, Akko 5075 V5 TMR, Glorious GMMK 3 HE, Qwertykeys Neo75 y Redragon.
- No consta dónde va el logotipo en los Razer BlackWidow V4 75%, Huntsman Mini, Huntsman V3 Pro TKL y Mini, BlackWidow V4 TKL HyperSpeed y Huntsman V3 Pro Low-profile; por eso no llevan placa.
- El rodillo del PRO X2 RAPID se representa con la rueda del editor.
- Datos ya encontrados que quedan para la próxima tanda: las keycaps del Qwertykeys Neo75 son de ABS de doble inyección, no de PBT ([Divinikey](https://divinikey.com/collections/frontpage/products/qwertykeys-neo75-prebuilt-keyboard)). Las de los MonsGeek M1 V5 HE y M3 V5 HE son de PC con leyendas tampografiadas, de perfil Cherry ([MonsGeek](https://monsgeek.eu/products/monsgeek-m3-v5-he-magnetic-keyboard)).
- Fallo previo de la acústica completa: las voces simuladas de MX Clear y Koala solo se diferencian en el tono.
- **Siguiente:** keycaps de serie marca por marca, con su foto oficial como referencia, y corregir la voz de MX Clear o de Koala.

## 9 · Rótulos gaming de serie y voz del MX Clear (tanda 9b, 2026-12-20)

### Qué cambia

- Los 23 teclados gaming que llevaban el negro genérico tienen ahora el set `gaming`: rótulos cuadrados en mayúsculas y los iconos de Windows y menú. Son los de Corsair, HyperX, SteelSeries, Wooting, ASUS ROG, Glorious, Mars Gaming, Newskill, Redragon, Krom, Tempest y Trust, más el Redragon PENUMBRA K687 HE y el NOVA K709 HE. No se cambian los colores: estos modelos salen de fábrica con keycaps negras retroiluminadas.
- Qwertykeys Neo75 montado: sus keycaps son de ABS de doble inyección con algo de PBT en la mezcla (Divinikey), no de PBT.
- ATK RS8 Air y Hex 80 V2: se revisaron y no estaban mal. Sus keycaps de serie son de policarbonato translúcido esmerilado, como ya constaba en la tanda 8.
- Acústica, fallo «pitch only: MX Clear / Koala»: el motor trataba los dos switches como lubricados de fábrica. Cherry solo lubrica la serie MX2A; el MX Clear se vende como MX1A-C1xx (Deskthority), y en las fichas de Cherry los MX1A no llevan lubricación adicional. Ahora el MX Clear suena en seco: roce del tallo y sin el ligero apagado de agudos de la lubricación. El Koala sí sale lubricado de fábrica (Milktooth, kbd.news), y se añade a su nota. Al volver a pasar la prueba falló la pareja «MX Clear / C³ Kiwi» (1,32): el Kiwi no tenía material y sonaba igual que la toma del Holy Panda. Milktooth da la carcasa de UHMWPE arriba y abajo y el tallo de POM, y se añaden al motor. La ficha es la del Kiwi que vende TKC; que sea el mismo switch que el C³ Kiwi del catálogo se da por hecho. Además, la toma del Holy Panda tiene ahora sus materiales (tapa de PC, base de nylon y tallo de POM, según Milktooth), para que el color del material se mida respecto al switch grabado, como dice la regla de la tanda 5.

### Pruebas

- `npm ci` y `npm run build`: lo generado coincide byte a byte con lo que se sube.
- smoke en index.html y dist: OK.
- qa en index.html y dist: pasan todas las fases salvo la acústica (catálogo 3D con 170 entradas, 168 modelos y 197 switches; escritorio y móvil en los dos idiomas).
- Revisión en 2D y 3D del Corsair K70 RGB PRO y del Redragon PENUMBRA K687 HE con el set gaming, sin errores en la consola.
- **Acústica sin verificar.** Una pasada intermedia, con el equipo menos cargado, ya pasó la pareja «MX Clear / Koala», pero falló «MX Clear / C³ Kiwi» (1,32); de ahí sale la corrección del Kiwi. Después, la prueba no pudo medir: se para en la comprobación de que el reloj de audio vaya a tiempo real, con el equipo al 25–42 % de CPU por otras aplicaciones. Una prueba aparte con un AudioContext suelto mostraba el reloj bien, y la versión de main falla en el mismo punto. Se publica así por decisión del usuario; no se ha rebajado ninguna comprobación.

### Limitaciones y siguiente tarea

- MonsGeek M1 V5 HE y M3 V5 HE: la ficha dice que sus keycaps son de PC con leyendas tampografiadas, pero el motor no tiene material PC opaco y no consta si son translúcidas. Se dejan como estaban hasta confirmarlo con fotos.
- La tipografía de cada marca (Corsair, HyperX, ROG...) se aproxima con la misma letra cuadrada; las fuentes de marca no se distribuyen.
- **Siguiente:** pasar la acústica completa con el equipo libre y comprobar la pareja MX Clear / C³ Kiwi; después, keycaps de serie de las marcas entusiastas (ATK, MonsGeek, Attack Shark, Akko, Yunzii) con sus fotos oficiales.

## 10 · Keycaps de serie de Akko y Glorious (tanda 9c, 2026-12-21)

- Akko 5075 V5 TMR (Glassy Carbon Fiber Black): keycaps negras de doble inyección con textura de fibra de carbono, perfil Cherry y leyendas laterales retroiluminadas, según la página oficial de Akko. La textura no se dibuja.
- Glorious GMMK 3 HE y GMMK 3 Pro HE 75%: keycaps GPBT negras de doble inyección con leyendas retroiluminadas arriba (página oficial de Glorious): set gaming con las leyendas retroiluminadas.
- Las tiendas de ATK, Attack Shark y MonsGeek bloquean el lector automático (429), así que se revisaron con el navegador integrado, con las fotos y los datos de producto de sus tiendas oficiales:
  - ATK Edge 75 HE (Obsidian Black): alfas y espacio blancos, modificadores negros, y Esc y Enter rojos.
  - ATK RS7 V3: tapas de PBT con laterales de PC (pudding) y modificadores de PC transparente, que se representan ahumados sobre la carcasa negra.
  - ATK RS7 Turbo: tapas negras con laterales translúcidos (pudding) y rótulos gaming.
  - ATK RS8 Air y Neo, RS6+ y RS6 V2: ya coincidían con alguna de sus versiones de serie; no se cambian.
  - Attack Shark X85 (Negro degradado): PBT de perfil Cherry con leyendas laterales y degradado de blanco a negro por filas. Para eso los teclados de serie pueden fijar ahora un degradado (`grad`), que antes se ponía siempre a cero.
  - Attack Shark X68 HE (Negro): PBT negro retroiluminado con rótulos gaming.
  - MonsGeek M1 V5 HE y M3 V5 HE (Black Transparent): keycaps negras translúcidas de PC con leyendas impresas arriba. Esto resuelve la duda de la tanda 9b.
- Keycaps translúcidas (`JEL`): un plástico tintado oscuro deja pasar menos luz. El brillo del RGB y la transparencia ahora dependen del tono de la keycap; las claras no cambian.
- Pruebas: smoke en index.html y dist, OK. Revisión en 3D del X85, el Edge 75 HE, el RS7 V3, el M3 V5 HE y el RS8 Neo, sin errores en la consola. La acústica completa sigue pendiente de un equipo sin carga.


## 11 · Espacio, Enter y retornos (2026-12-24)

Las tomas del banco están grabadas muy cerca del switch: el espacio salía casi con el mismo tono que una letra (centro espectral de 1,2–1,3 kHz tras el compresor en un 5075B Plus), frente a unos 640 Hz de la única barra grabada en un teclado completo parecido (Raspberry, Halo75 V2).

- `wideBody`: cuatro modos amortiguados para el cuerpo de la keycap ancha, según tecla, placa, espumas y tamaño. Solo se añade lo que le falta a la toma, así que el Halo75 y el Topre apenas cambian. Sustituye a los dos golpes de ruido anteriores, que a veces se cancelaban con la toma.
- `tightClip`: acorta el hueco cuando el golpe fuerte llegaba 20–40 ms después del primer roce (espacio del MX Red y del Box Navy, Enter y Retroceso del MX Brown PBT, varios retornos). No altera la velocidad.
- `heardPower`: acerca, sin igualarlos, el nivel de las teclas grandes, los retornos y las tomas Cherry. Los retornos modelados (Green, Apex, Lavender) estaban unos 10 dB por debajo de los grabados. Conserva fuerza, lubricación y tipo de switch.
- El espacio, el Enter y las demás teclas grandes alternan cuatro variantes; antes sonaban siempre idénticas.
- Los contactos del cable del estabilizador no cambian entre esas variantes: al variar, a veces se cancelaban con la toma y un Enter en seco apenas se distinguía de uno lubricado. En seco el traqueteo es algo mayor y, lubricado, algo menor.
- Pruebas nuevas en [audio.js](../../tests/audio.js) para los 197 switches: cuerpo grave del espacio, más grave que el Enter, nivel frente a una letra, variación y golpe único.
- Son ajustes hechos con medidas, no con una escucha humana ni contra una grabación de cada teclado.

## 12 · Switches de 2026, estabilizadores y salida (2026-12-24)

- 229 switches. Los 32 nuevos toman su tono de la ficha (`SW_TONE`) y no del nombre; [fuentes](../../docs/switches-y-stabs-2026.md).
- Banco: 19 paquetes. Everglide Oreo (grabación del propio switch) y Crystal Purple (familia del Crystal Violet), paquetes propios de Mechvibes.
- Los silenciosos parten de la toma del Silent Pink en vez de un switch normal con los agudos cortados: su centro baja de 1,3–2,6 kHz a unos 0,9–1 kHz. Suben unos 5 dB y siguen más de 10 dB por debajo de un lineal.
- Los lineales de recorrido corto (3,7 mm o menos) parten de Reaper o Raspberry, que tocan fondo con el poste del tallo. El centro de una letra pasa de unos 2,7 a 1,8 kHz. En los que usan Raspberry u Oreo sin serlo se deshace parte del grave de su barra (`TAKE_TRIM`).
- La base y la tapa de la carcasa se leen por separado y el tallo ya no se confunde con la carcasa. Materiales nuevos: PA12, PA66 con fibra, ABS y mezclas; tallos de UHMWPE y nylon.
- Estabilizadores: contactos, tono y agudos propios por tipo y modelo (`stabVoice`). Entre los atornillados y los de montaje superior apenas hay diferencia, como cabe esperar.
- Salida: el compresor, que aplastaba el ataque al escribir deprisa, se sustituye por un limitador suave. Se añade la respuesta de la mesa elegida o de una habitación (`listening.js`), y una variación de ±1 dB por pulsación. «De cerca» no añade nada.
- Medido con la misma frase y la misma secuencia antes y después. Son ajustes hechos con medidas, no con una escucha humana.
- [keyrig.js](../../tests/keyrig.js): la ventana de análisis empezaba en cero y borraba el golpe, así que medía casi solo la cola. Ahora conserva el ataque; el traqueteo se sigue midiendo en la cola. [acoustics.py](../../tests/acoustics.py) fija el azar de cada pulsación al comparar un factor del teclado.

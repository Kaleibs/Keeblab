# Cinco propuestas de interfaz

Rama `experiment/ui-redesign-5`. No toca `main` ni producción. Las cinco usan el mismo motor 3D, el mismo sonido, los mismos
catálogos y el mismo estado que la web original.

![Las cinco, con el mismo teclado](rediseno/comparativa.jpg)

## Probarlas

```bash
git fetch && git switch experiment/ui-redesign-5
npm ci && npm run build
python3 -m http.server 8080 --directory dist
```

| Dirección | Propuesta |
|---|---|
| `http://localhost:8080/` | Original |
| `http://localhost:8080/?ui=1` | 01 Sintonía |
| `http://localhost:8080/?ui=2` | 02 Plató |
| `http://localhost:8080/?ui=3` | 03 Sesión |
| `http://localhost:8080/?ui=4` | 04 Papel |
| `http://localhost:8080/?ui=5` | 05 Capas |

La tira superior cambia de propuesta sin recargar y sin perder el teclado. También Alt+0 a Alt+5. Alt+S, o tocar con tres
dedos, la esconde y la recupera; `&bar=0` abre sin ella. Para otro dispositivo de tu red, usa la IP del ordenador.

`python3 tests/ui.py dist/index.html` recorre las cinco en escritorio y móvil.

## Qué falla en la interfaz actual

- 220 controles en un acordeón lateral de más de 3.600 px de alto.
- A 1366×768 el teclado queda pequeño; en móvil, el panel tapa medio teclado.
- El comparador se abre encima del 3D y de entrada enfrenta el teclado consigo mismo.
- Degradados morados, tarjetas dentro de tarjetas y píldoras: el aspecto de plantilla que pedía evitar el briefing.

## 01 Sintonía (industrial)

![Escritorio](rediseno/01-escritorio-2560x1440.jpg)
[Menús](rediseno/01-menus.jpg) · [Móvil](rediseno/01-movil-390x844.jpg)

El catálogo es el dial de una radio. Cada teclado es una marca colocada por precio y cada tamaño, una banda; en Switches, la
escala es la fuerza. De un vistazo se ve dónde hay mucha oferta y dónde no hay nada. La rueda recorre la banda y el resto de
ajustes son mandos. El rojo solo señala lo que está sintonizado.

Referencias: Braun T1000 (V&A, Brooklyn Museum) y RT 20 (Cooper Hewitt), por la escala como protagonista y el rojo con una sola
función. Teenage Engineering OP-1 field, por los mandos según contexto. B612, la letra de cabina de Airbus, por la lectura en
tamaños pequeños. Glorious Boardsmith, como contraste: catálogo por pasos.

## 02 Plató (configurador inmersivo)

![Escritorio](rediseno/02-escritorio-2560x1440.jpg)
[Menús](rediseno/02-menus.jpg) · [Móvil](rediseno/02-movil-390x844.jpg)

No hay barra lateral. Cada etiqueta está unida a su pieza: tocas la pieza, la cámara va hasta ella y sube una bandeja con
muestras. «Hecho» te devuelve al teclado. El fondo cambia con el escenario elegido.

Referencias: configurador de Porsche (3D a pantalla completa, precio siempre a la vista), Nike By You y una crítica publicada en
Dribbble sobre él (no se sabe qué parte se edita: de ahí las líneas que unen etiqueta y pieza), keeb-finder.com y
keyboardsimulator.xyz (qué ofrecen y cuánto ocupa el panel).

## 03 Sesión (taller creativo)

![Escritorio](rediseno/03-escritorio-2560x1440.jpg)
[Menús](rediseno/03-menus.jpg) · [Móvil](rediseno/03-movil-390x844.jpg)

Una matriz: cada columna es un build y cada fila, una capa. Pulsar una celda pone esa capa en tu teclado; arrastrarla la copia a
otro build. A y B comparan dos columnas y marcan las diferencias. Biblioteca, inspector e historial se mueven, se estrechan y se
cierran. Ctrl+K busca cualquier switch, ajuste o acción. El gris es neutro para no engañar con los colores.

Referencias: vista Sesión de Ableton Live (manual) y Learning Synths, usevia.app y el Blackmagic ATEM Advanced Panel (una rejilla
de fuentes con su nombre en el botón).

## 04 Papel (editorial japonés)

![Escritorio](rediseno/04-escritorio-2560x1440.jpg)
[Menús](rediseno/04-menus.jpg) · [Móvil](rediseno/04-movil-390x844.jpg)

Un muestrario impreso. Cada capítulo es una hoja de otro papel y se pasa con el uñero del borde. El teclado es la figura que
recorre las hojas. Los ajustes se leen como frases («Perfil Cherry en PBT, con leyendas impresas») y las palabras subrayadas se
cambian. Los teclados del catálogo están dibujados a la misma escala. No lleva caracteres japoneses de adorno: el kana solo sale
como opción de leyenda.

Referencias: muestrarios y Paper Show de Takeo (el color del papel como navegación), Ikko Tanaka y Yusaku Kamekura en Cooper
Hewitt (planos de color liso y pocos elementos), plantillas de scrolltide.co (un mundo de color por producto).

## 05 Capas (comodín)

![Escritorio](rediseno/05-escritorio-2560x1440.jpg)
[Menús](rediseno/05-menus.jpg) · [Móvil](rediseno/05-movil-390x844.jpg)

La interfaz es otro teclado. Cada opción cae en una tecla que puedes pulsar en el tuyo, y los menús son capas, como en QMK. En la
capa Escribir, tecleas y oyes tu configuración. La de switches funciona como un probador: cada tecla lleva el color de su vástago
y suena. El mando se viste con tu carcasa y tus keycaps, así que cambia contigo.

Referencias: documentación de capas de QMK y guía de keebsforall, Optimus Maximus de Art. Lebedev (teclas que muestran su función),
Monokei × TGR Tomo, y Routed Gothic, la letra de los rótulos grabados.

### Otras consultas

RTINGS y Milktooth para los datos que se comparan en un switch, y la licencia de Fontshare. Sus fuentes no se usan porque el
repositorio es público y esa licencia no es abierta: todas las de aquí son OFL ([avisos](../vendor/fonts/ui/README.md)). Del resto
de la lista del briefing no hay referencias porque no se llegaron a consultar.

## Errores encontrados y corregidos

| Dónde | Qué pasaba |
|---|---|
| Archivo único | Abrir `index.html?ui=1` directamente fallaba. Lo detectó la prueba nueva |
| Encuadre | El teclado salía pequeño y descentrado porque la cámara no contaba con los menús |
| Fondos claros | Rayas de sombra bajo el teclado |
| Comparador | Enfrentaba el teclado consigo mismo, también si le habías cambiado el nombre |
| 01 | El dial no arrancaba en la banda de tu teclado; textos cortados y marcas oscuras invisibles |
| 02 | Al editar una tecla en móvil se recortaba el 3D; el título del USB-C no se leía; un trazo se dibujaba sin coordenadas |
| 03 | Las columnas se montaban unas sobre otras; subtítulos ilegibles sobre clips oscuros |
| 04 | La figura se encuadraba a media animación y salía cortada; el título pisaba el índice con nombres largos |
| 05 | En móvil las teclas ocupaban toda la fila; «Q1» se leía «QI» y «80HE», «8OHE» |
| 04 y 05 | Descargaban la hoja de artisans (331 KB) sin necesitarla |
| Asistente y probador | Salían oscuros y con el título ilegible dentro de las propuestas claras |

Lo que hizo perder tiempo: cada propuesta repetía al principio el mismo fallo de encuadre hasta que se arregló en la capa común, y
revisar capturas una a una. Desde la tercera, hojas de contacto y una auditoría automática de nombres, tamaños y contraste.

## Rendimiento

Mediana de tres cargas a 1920×1080, sin tarjeta gráfica (todo por procesador). Sirve para comparar entre ellas, no para predecir
fotogramas en un equipo real.

| | Descarga | 3D listo | Repintar un cambio | Elementos visibles |
|---|---|---|---|---|
| Original | 1.021 KB | 10,5 s | 5 ms | 287 |
| 01 Sintonía | 1.064 KB | 11,6 s | 12 ms | 493 |
| 02 Plató | 1.096 KB | 14,9 s | 5 ms | 66 |
| 03 Sesión | 1.089 KB | 9,5 s | 21 ms | 2.011 |
| 04 Papel | 1.059 KB | 11,4 s | 5 ms | 121 |
| 05 Capas | 1.048 KB | 11,3 s | 14 ms | 235 |

«3D listo» varió varios segundos entre dos tandas, así que esas diferencias no son concluyentes. Hay un solo visor 3D en todo
momento y cada propuesta se descarga solo al abrirla. No se ha añadido ninguna dependencia.

## Comprobado y sin comprobar

- `novelties.py` y `smoke.py` (los dos formatos) pasan. `qa.py` pasa con `index.html`. Con `dist/` falló una vez en la variación
  aleatoria entre pulsaciones (3,19 dB, límite 3). Midiendo solo eso doce veces en cada rama, `main` llega a 2,92 y esta a 2,95:
  es una prueba al límite, y el código de sonido no ha cambiado. Después de esa tanda hubo más ajustes en las propuestas, que se
  comprobaron con `ui.py`.
- `ui.py`: sin errores de consola ni desbordes en las cinco, y el teclado se conserva al cambiar.
- Resoluciones revisadas: 1366×768, 1920×1080, 2560×1440, 3440×1440, 3840×2160, tableta, 390×844, 412×915 y móvil apaisado.
- Foco visible, uso con tabulador y movimiento reducido, en las cinco.
- **Sin comprobar:** una GTX 1080 u otra gráfica real, un iPhone o un Android físicos, Safari, Firefox y lectores de pantalla.

## Notas, del 1 al 10

| | 01 Sintonía | 02 Plató | 03 Sesión | 04 Papel | 05 Capas |
|---|---|---|---|---|---|
| Originalidad | 8 | 6 | 7 | 9 | 10 |
| Identidad visual | 8 | 6 | 6 | 9 | 9 |
| Calidad estética | 7 | 8 | 6 | 9 | 8 |
| Facilidad de uso | 7 | 9 | 6 | 7 | 6 |
| Aprovechamiento del espacio | 8 | 8 | 9 | 7 | 7 |
| Experiencia móvil | 7 | 8 | 6 | 8 | 9 |
| Rendimiento | 7 | 9 | 6 | 9 | 7 |
| Accesibilidad | 7 | 7 | 8 | 7 | 7 |
| Potencial como producto | 7 | 8 | 7 | 9 | 8 |
| **Media** | **7,3** | **7,7** | **6,8** | **8,2** | **7,9** |

Puntos débiles: en 01, las marcas del dial son estrechas (9 px). 02 es la menos reconocible sin el teclado. 03 abruma al que entra
por primera vez. En 04, quien quiera cambiar muchas cosas seguidas leerá de más. En 05, los textos de las teclas son pequeños en
portátil y hay que aprender la idea.

## Recomendación

Base: **04 Papel**. Es la que se reconoce sin logo, de las más ligeras y la que mejor explica cada pieza. De las demás rescataría:

1. De **05**, la capa Escribir y el probador de switches, dentro de Switches y Sonido.
2. De **02**, tocar cualquier pieza para ir a su capítulo desde todas las hojas, no solo desde la portada.
3. De **03**, la matriz de builds como hoja Comparar, y Ctrl+K.
4. De **01**, el mapa de precios, como vista alternativa del catálogo.

Si pesa más que cualquiera se aclare a la primera, la base sería 02.

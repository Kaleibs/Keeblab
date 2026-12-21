# Correcciones de los Serike V2 y de las grabaciones personales

Base: `712610e`. Los ajustes son específicos de los modelos documentados; los TKL y los teclados completos genéricos no cambian.

## Serike V2

- Antes, al seleccionar el teclado en la interfaz inglesa se cargaban ANSI y leyendas inglesas. Las dos referencias comerciales son ISO-ES: se conservan ahora Enter en L, Shift izquierdo corto y Ñ con la interfaz en cualquiera de los dos idiomas. El usuario sigue pudiendo cambiar el layout en el editor.
- La [foto superior del TKL](https://newskillgaming.com/cdn/shop/files/SERIKE_V2_TKL_1.png?v=1759404642&width=1500) muestra Esc y F1–F12 en la fila de la rueda, sin Impr Pant ni Bloq Despl. El modelo representa 85 teclas visibles más rueda. La [ficha oficial](https://newskillgaming.com/products/serike-v2-tkl) publica un recuento distinto; se ha priorizado la geometría observable. El negro y el blanco se ofrecen como variantes; tonos aproximados.
- El [Ivory completo](https://newskillgaming.com/products/serike-v2?variant=52027297497427) conserva las 105 posiciones visibles en la foto, el teclado numérico, las tres teclas superiores de navegación y el reposamuñecas. No se le añade una rueda. Los dos modelos representan por separado la tecla de función a la derecha del espacio.
- Los cuerpos mantienen las huellas de referencia de 355 × 126 mm (TKL) y 444 × 138 mm (Ivory). El perfil exacto de las keycaps y el acabado no se han medido. No se han incorporado las fotos de los fabricantes a la aplicación.

## Attack Shark X85

La [ficha oficial](https://attackshark.com/products/attack-shark-x85) especifica 81 teclas ANSI y una rueda. La versión de fábrica ya no hereda el ISO-ES cuando se abre desde la interfaz española. La forma y dimensiones de la carcasa siguen marcadas como aproximación.

## Grabaciones

Se reprodujo que un WAV elegido primero, pero decodificado más tarde, podía sustituir al que se había elegido después. También podía restaurar una toma recién borrada. Se respeta ahora la última acción para cada teclado, switch, grupo de tecla y evento; las importaciones de otras ranuras siguen siendo independientes. No se modifica el formato de almacenamiento ni se suben archivos del usuario.

Pruebas: `tests/recordings.py` reproduce la carrera con WAV generados en memoria; `tests/models.js` y `tests/stock-render.py` verifican las variantes ISO-ES, guardado, teclas y vista real 2D→3D. La emulación móvil en Chromium no sustituye a Safari físico.

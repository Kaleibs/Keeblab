# Movimiento de la interfaz

Todo está en `src/motion.js` y al final de `src/styles.css` (bloque v55). Sin dependencias: se usan las animaciones
del propio navegador. Las ideas salen de estos repositorios; el código es propio.

| Qué se ve | Idea de | Función |
| --- | --- | --- |
| El precio y el contador del probador ruedan cifra a cifra | number-flow | `rollText` |
| La selección se desliza entre opciones (2D/3D, ISO/ANSI, idioma, comparador, barra del móvil) | Motion (`layoutId`), Motion Primitives | `glide` |
| Rebotes con curva de muelle real, en CSS y JS | Motion, react-spring | `springCurve` |
| La cámara 3D cambia de vista sin frenar en seco si se pulsa otra a medio camino | react-spring | `cameraSpring` |
| Un destello recorre una vez el borde de la ficha al cargar otro teclado | Magic UI (Border Beam) | `specBeam` |
| En la ficha solo se mueve el dato que ha cambiado | Motion Primitives (Text Morph) | `specDiff` |
| El icono pasa a ✓ al copiar el enlace o exportar el PNG | shadcn/ui | `confirmIcon` |
| Nombre de los botones de icono al pasar el ratón | shadcn/ui (Tooltip) | `tipInit` |
| Las ventanas se cierran con un fundido | Motion (`AnimatePresence`) | solo CSS (`allow-discrete`) |
| Al entrar en 3D sigue el dibujo 2D, atenuado, hasta que hay algo que enseñar | drei (`Suspense`) | `stagePrep`, `stageReady` |

## Reglas

- Cada efecto empieza y termina en el aspecto normal de la página. El texto real no se toca: `textContent` del precio
  siempre es el precio.
- Solo `transform` y `opacity` en lo que puede coincidir con el montaje del 3D: lo demás se entrecorta.
- Nada en bucle, salvo la barra de «Preparando el 3D» y el icono de giro automático.
- Con «reducir movimiento» en el sistema, los cambios son instantáneos.
- El lienzo 3D se vacía al cambiar de tamaño o de definición: tras tocarlo hay que llamar a `repaint3D()` en el acto.
- Las ventanas (`.wz`, `.modal`, `.tester`) necesitan `animation-fill-mode:backwards`; con `both` la entrada sigue
  mandando y el navegador se salta el fundido de salida.

No se usa nada de GSAP, anime.js, React Bits ni React Three Fiber: lo que ofrecen ya lo cubre lo de arriba o el motor 3D
(three.js) que KeebLab lleva desde antes.

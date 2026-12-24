# Render y artisans

## Cómo se dibuja el 3D

`src/render3d.js` dibuja la escena en HDR y la revela después.

1. **Al moverse** se dibuja una sola pasada con antialias de 4 muestras, un resplandor suave en los LED y una curva de color neutra (Khronos PBR Neutral), que deja las keycaps en el color elegido y solo comprime los brillos.
2. **Con la cámara quieta** la imagen se afina sola. Se suman hasta 96 muestras en Estudio y 48 en Ligero. Un tercio mueve el foco por la superficie de una ventana de estudio, de ahí las sombras blandas que se abren con la distancia. El resto lanza la luz desde puntos del cielo, y su media es la oclusión real entre teclas, carcasa y mesa.
3. **El PNG** usa todas las muestras de golpe, con un tope de 7 segundos.

Si el equipo no llega (ni una sola muestra por fotograma llega a tiempo) se queda con la pasada normal. Sin GPU, o sin texturas HDR, se dibuja como antes, directo a pantalla. `?hq` fuerza el revelado completo con dibujo por software, para capturas y pruebas.

En **Ajustes de cámara** hay un deslizador nuevo, *Desenfoque del fondo*, que abre el diafragma alrededor del punto al que miras.

## Artisans

- `src/artisans.js`: catálogo (id, nombre, color y tipo) y dibujo en 2D. Los ids antiguos se conservan para que los enlaces guardados sigan abriendo.
- `src/artisans3d.js`: la forma de cada figura, como volúmenes que se funden y se restan.
- `src/sculpt3d.js`: materiales, reparto del trabajo y montaje de la tecla.
- `src/sculptor.js`: convierte los volúmenes en malla la primera vez que se usan, en hilos aparte para no frenar la página. `build.mjs` lo junta con `artisans3d.js` en una función cerrada: ahí no se puede usar three.js ni nada de la app. En cada vértice hornea el hueco (tapa los reflejos), el grosor (lo fino deja pasar luz) y la curvatura (surcos y cantos).
- `src/artisans.webp`: fotos para el 2D, el panel y el PNG. Salen del mismo motor.

| Tipo | `k` | Qué es |
|---|---|---|
| Impresa en 3D | `pla` | capas de 0,2 mm visibles, PLA mate o seda |
| Pintada a mano | `paint` | pincelada, aguada en los surcos y pincel seco en los cantos, sobre una tecla de resina con vetas y mica |
| En resina | `resin` | tecla alta de resina transparente con la figura dentro, sobre un fondo de nubes, piedras, cristales o agua (`floorOf`); refracta la luz con la imagen quieta y es una transparencia normal al moverse |
| Dibujo impreso | `flat` | estampado plano en la keycap |

Las figuras son diseños propios: no se modelan personajes, logos ni objetos de marcas o juegos existentes.

Para añadir una figura: escribe su volumen en `artisans3d.js`, añádela a `ARTISANS` y repite las fotos.

```
node build.mjs --dev
node tools/artisan-photos.cjs     # tarda unos 5 minutos sin GPU
npm run build
```

`tests/models.js` comprueba que cada artisan tiene figura y foto, y que cabe en su tecla.

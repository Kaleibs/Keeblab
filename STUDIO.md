# KeebLab · avances del 19 de diciembre de 2026

Rama feat/board-fidelity-studio sobre b3141af. Para retomar, ejecutar node build.mjs desde la raíz y servir dist. Los artefactos se actualizan al cierre.

## 1. Geometría y catálogo

Rainy 75 Standard y Pro tienen distribución ANSI propia, flechas separadas, puentes de aluminio, inclinación de 7° y huella de 317,5 × 139,7 mm. La cara inferior es una aproximación visual. El cambio manual a ISO es una adaptación. PP tiene identidad propia en el selector y en el modelo acústico del Standard y Neo75. Los coeficientes son estimaciones.

- [Ficha de Wobkey](https://wiki.wobkey.com/en/Products/Rainy-75/Specs) y fichas de catálogo SPECS.
- [Referencias de audio](vendor/audio/REFERENCES.md) para AULA, Wooting y Akko. La referencia de 3068B Plus corresponde a otra variante. No atribuirle el switch Jelly Black sin verificarlo.
- Chrome local, HTML autónomo. Pasan tests/fidelity.js, tests/models.js y tests/audio.js. Comprobadas las vistas superior e inferior del Rainy y los enlaces del panel.
- Siguiente paso de geometría pendiente. Contrastar la trasera y los recortes de puertos con fotografías acotadas y ampliar plantillas a otras familias.

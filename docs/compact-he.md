# Compactos · diciembre de 2026

Los presets representan una combinación concreta. Las cotas sin plano, el bisel, el mecanizado, los gráficos y los acabados son aproximaciones visuales. La posición del USB y la base se representan mediante el perfil de cada modelo. No se deben sacar medidas de fabricación del visor.

| Modelo | Referencias y límites |
| --- | --- |
| [Magger60 HE](https://www.luminkey.com/products/magger60-he-magnetic-gaming-keyboard) | [Fotos de la base y del degradado](https://divinikey.com/products/luminkey-magger60-he-keyboard). 291 × 110 mm, frontal de 17,5 mm e inclinación de 7°. Geometría propia con base escalonada, cuatro tiras de goma, contrapeso biselado y placa FR4. Seis acabados disponibles en Variante de serie (Dead Space Grey, Moonlight Silver, Ano-Black, Ano-Gold, E-Cold White y E-Yellow). Impresiones reinterpretadas. Posición lateral exacta del USB estimada. Oferta de la captura sin gastos. |
| [QK60 HE](https://techxreviews.com/qwertykeys-qk60-he-review/) | USB izquierdo, peso espejo y montaje de láminas. Franjas, apoyos y grabado aproximados. Combinaciones de acabados y switches simuladas. |
| [Neo65 Sonic HE+](https://monacokeys.de/en/products/neo65-sonic-he-65-aluminium-hall-effect-keyboard) | Acabados simulados. ISO-DE adaptado a ISO-ES. El brillo inferior no se reproduce como iluminación por tecla. [NeoFlux y controlador de QK](https://www.qwertykeys.com/pages/fw). |
| [Reclusa X Mini](https://www.razer.com/es-es/gaming-keyboards/razer-reclusa-x-mini-65) | ISO-ES de la captura. Posición del cable observada desde arriba. Patas y gomas estimadas. |
| [Neo65](https://www.qwertykeys.com/products/neo65-1) | Original, separado del Core Plus. [Medidas y montaje](https://techjioblog.com/2023/08/25/review-neo65-custom-mechanical-keyboard/). |
| [Alumaze60](https://wooting.io/product/alumaze60) | Gomas traseras intercambiables, vista a 4°. Se presupuesta con el [módulo 60HE+](https://www.maxgaming.com/en/plates-pcb-plates/wooting-60he-module-ansi). |
| [Redux V2](https://kbdfans.com/products/tofu60-redux-v2-keyboard-case) | El ejemplo [Venom](https://geon.works/products/venom-60-he) usa la [placa FR4 de 6,25u](https://www.maxgaming.com/en/plates-pcb-plates/venom60he-plate-625u-fr4). El montaje no presupone que los componentes del Magger sean intercambiables. |
| Tofu60 3.0 HE | Ejemplo por piezas según los carritos de KBDfans y MaxGaming. Coste estimado, sin garantía de stock. |

Los dos packs están al principio de **Keycaps → Packs** para todos los teclados. Los dibujos Love Story R1 y R3 son reinterpretaciones de los motivos del kit. Las letras pequeñas son aproximadas. El SVG mantiene curvas en 2D y las texturas de los estampados se reducen tras el sobremuestreo en 3D. Las texturas finales conservan el presupuesto de memoria del visor.

Pruebas específicas con Chromium instalado en Playwright o con CHROMIUM_EXECUTABLE.

- python tests/compact-he.py
- python tests/factory-audit.py
- python tests/tofu-packs.py
- python tests/novelties.py

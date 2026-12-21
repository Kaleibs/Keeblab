# Tercera pasada · 21 de diciembre de 2026

## 1. Grabaciones por tecla y evento

Base b63d965. Antes del cambio, una toma estéreo solo en el canal derecho se rechazaba y el audio de una letra se reproducía idéntico en Espacio, Enter ANSI, Enter ISO y Retroceso. Se conserva el canal con mayor pico y se distinguen los diez eventos. La antigua clave de almacenamiento se mantiene para la pulsación normal. Las tomas que faltan siguen la ruta de audio incluida. El límite es de 200 ms por golpe y las muestras personales no se suben ni se distribuyen.

Prueba reproducible con python tests/recordings.py. Usa dos señales sintéticas creadas en memoria. Pasó en Chromium en español a 390 px y en inglés a 1360 px con recarga, borrado independiente, aislamiento entre teclados y reproducción en el motor. También pasaron models, audio y fidelity. No se han importado grabaciones de terceros. Los [créditos y licencias](../vendor/audio/README.md) siguen vigentes.

Siguiente paso en este corte. Comprobar la geometría del QL75 y del 5075 V5 TMR, contrastar las carcasas pendientes y regenerar ambas distribuciones.

# Comparativas del motor de audio

Grabadas con `python tests/render_comparisons.py index.html --before antes.html`: Playwright teclea en la vista 3D, cada tecla se hunde con su animación y se graba la salida de audio de la aplicación (compresor y panorama incluidos), mezclada a mono, 32 kHz y 16 bits. **Son la simulación de KeebLab, no grabaciones** de los teclados citados; las tomas de base son las del banco descrito en [README.md](../README.md).

Las tablas miden una pulsación aislada de cada tecla (mantenida 300 ms): RMS, RMS con ponderación A (la RMS plana infravalora el clic de un clicky, entre 2 y 5 kHz), pico del canal más alto (1 = fondo de escala), ataque del 10 % al pico, T95 hasta el 95 % de la energía, centroide espectral y fracción de energía en 150–400 Hz y por encima de 4 kHz.

### Perfiles: Cherry, XDA y SA

[Cherry-XDA-SA.wav](../Cherry-XDA-SA.wav) · Akko 5075B Plus con V3 Cream Yellow Pro y PBT. Por perfil: dos letras, Espacio, Enter y Retroceso en ANSI cada 430 ms; después Enter ISO.

| Pulsación | RMS (dBFS) | RMS A (dB) | Pico | Ataque (ms) | T95 (ms) | Centroide (Hz) | 150–400 Hz | > 4 kHz |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Cherry ANSI · letra | -29.3 | -29.3 | 0.603 | 0.40 | 7.67 | 1954 | 2.8 % | 10.8 % |
| Cherry ANSI · letra | -29.1 | -29.2 | 0.598 | 0.40 | 5.73 | 2059 | 3.4 % | 14.8 % |
| Cherry ANSI · Espacio | -27.2 | -32.8 | 0.702 | 0.35 | 16.04 | 443 | 81.3 % | 0.1 % |
| Cherry ANSI · Enter | -28.2 | -28.8 | 0.674 | 1.21 | 10.42 | 1093 | 21.1 % | 1.6 % |
| Cherry ANSI · Retroceso | -27.7 | -28.1 | 0.641 | 0.27 | 6.71 | 1269 | 22.6 % | 0.8 % |
| Cherry ISO · Enter | -27.7 | -30.8 | 0.679 | 1.23 | 10.81 | 697 | 58.5 % | 1.0 % |
| XDA ANSI · letra | -29.2 | -28.9 | 0.581 | 0.40 | 8.71 | 1924 | 1.6 % | 6.8 % |
| XDA ANSI · letra | -29.0 | -28.9 | 0.577 | 0.42 | 8.02 | 1778 | 1.5 % | 7.9 % |
| XDA ANSI · Espacio | -26.6 | -29.4 | 0.626 | 0.35 | 17.85 | 630 | 47.5 % | 0.1 % |
| XDA ANSI · Enter | -27.6 | -27.8 | 0.610 | 1.23 | 15.65 | 1057 | 5.3 % | 0.4 % |
| XDA ANSI · Retroceso | -27.4 | -27.5 | 0.600 | 0.27 | 11.85 | 1111 | 6.4 % | 0.3 % |
| XDA ISO · Enter | -27.5 | -28.8 | 0.661 | 1.23 | 16.73 | 806 | 17.3 % | 0.3 % |
| SA ANSI · letra | -29.1 | -29.7 | 0.556 | 0.40 | 16.58 | 1047 | 0.4 % | 1.5 % |
| SA ANSI · letra | -28.8 | -29.4 | 0.526 | 0.42 | 21.90 | 989 | 0.2 % | 0.8 % |
| SA ANSI · Espacio | -26.4 | -29.5 | 0.598 | 0.35 | 30.19 | 539 | 8.3 % | 0.0 % |
| SA ANSI · Enter | -27.4 | -27.9 | 0.554 | 1.23 | 22.25 | 950 | 1.4 % | 0.1 % |
| SA ANSI · Retroceso | -27.2 | -28.2 | 0.532 | 0.29 | 21.02 | 820 | 1.1 % | 0.0 % |
| SA ISO · Enter | -27.2 | -28.6 | 0.598 | 1.23 | 23.31 | 738 | 5.7 % | 0.1 % |

### Mismo switch en distintas carcasas

[carcasas.wav](carcasas.wav) · V3 Cream Yellow Pro en la construcción de serie de cada modelo (placa, montaje, espumas, estabilizadores) y su distribución de serie: cuatro letras, Espacio y Enter.

| Pulsación | RMS (dBFS) | RMS A (dB) | Pico | Ataque (ms) | T95 (ms) | Centroide (Hz) | 150–400 Hz | > 4 kHz |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 3068B Plus · letra | -27.4 | -27.0 | 0.806 | 0.33 | 6.62 | 3415 | 2.3 % | 34.7 % |
| 3068B Plus · Espacio | -26.3 | -29.4 | 0.775 | 0.29 | 18.58 | 808 | 71.8 % | 0.4 % |
| 3068B Plus · Enter | -25.9 | -28.3 | 0.744 | 0.21 | 14.88 | 879 | 65.8 % | 2.5 % |
| 5075B Plus · letra | -29.4 | -29.3 | 0.601 | 0.40 | 7.67 | 1958 | 2.8 % | 10.8 % |
| 5075B Plus · Espacio | -27.2 | -32.8 | 0.701 | 0.35 | 16.08 | 443 | 81.3 % | 0.1 % |
| 5075B Plus · Enter | -27.7 | -30.8 | 0.678 | 1.23 | 10.79 | 699 | 58.4 % | 1.0 % |
| AL71 (68%) · letra | -29.2 | -29.2 | 0.633 | 0.38 | 7.48 | 2347 | 3.5 % | 17.3 % |
| AL71 (68%) · Espacio | -27.2 | -32.6 | 0.711 | 0.33 | 16.00 | 438 | 85.1 % | 0.1 % |
| AL71 (68%) · Enter | -27.8 | -30.6 | 0.676 | 1.17 | 11.94 | 728 | 60.6 % | 1.3 % |
| Q1 Pro · letra | -29.2 | -29.3 | 0.539 | 0.40 | 12.73 | 1766 | 3.4 % | 10.1 % |
| Q1 Pro · Espacio | -26.6 | -31.4 | 0.675 | 0.35 | 23.52 | 443 | 69.5 % | 0.0 % |
| Q1 Pro · Enter | -27.4 | -29.5 | 0.626 | 1.19 | 18.38 | 681 | 29.5 % | 0.4 % |
| GMMK Pro · letra | -28.5 | -28.4 | 0.706 | 0.35 | 8.58 | 2982 | 4.2 % | 32.1 % |
| GMMK Pro · Espacio | -26.3 | -30.0 | 0.725 | 0.31 | 19.75 | 704 | 73.5 % | 0.3 % |
| GMMK Pro · Enter | -27.0 | -28.2 | 0.693 | 1.17 | 12.56 | 1186 | 41.1 % | 3.3 % |
| F75 · letra | -29.4 | -29.6 | 0.589 | 0.40 | 5.50 | 1893 | 2.5 % | 10.7 % |
| F75 · Espacio | -27.2 | -32.5 | 0.687 | 0.35 | 13.04 | 475 | 65.7 % | 0.1 % |
| F75 · Enter | -27.8 | -30.7 | 0.672 | 1.25 | 9.48 | 708 | 53.0 % | 0.9 % |

### Distintos switches en el mismo teclado

[switches.wav](switches.wav) · Akko 5075B Plus de serie, cuatro letras por switch. MX Red, MX Brown y MX Blue usan grabaciones reales de esos switches (banco Mechvibes); el resto parte de la toma más próxima del banco. Fairy es un lineal silencioso.

| Pulsación | RMS (dBFS) | RMS A (dB) | Pico | Ataque (ms) | T95 (ms) | Centroide (Hz) | 150–400 Hz | > 4 kHz |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| V3 Cream Yellow Pro · letra | -29.3 | -29.3 | 0.602 | 0.40 | 7.67 | 1968 | 2.8 % | 11.1 % |
| Oil King · letra | -28.3 | -28.3 | 0.612 | 0.31 | 10.33 | 1174 | 7.5 % | 0.1 % |
| MX Red · letra | -25.4 | -24.9 | 0.507 | 4.44 | 9.62 | 1217 | 0.2 % | 0.1 % |
| MX Brown · letra | -29.9 | -29.3 | 0.606 | 0.23 | 5.38 | 1742 | 2.5 % | 4.1 % |
| Holy Panda X · letra | -27.5 | -26.9 | 0.608 | 7.00 | 19.67 | 1655 | 6.7 % | 0.1 % |
| MX Blue · letra | -29.1 | -28.3 | 0.597 | 14.90 | 21.92 | 2162 | 1.9 % | 3.8 % |
| Box Jade · letra | -25.6 | -25.5 | 0.542 | 2.00 | 22.52 | 1704 | 18.6 % | 2.9 % |
| Fairy · letra | -45.0 | -47.8 | 0.125 | 0.40 | 3.50 | 964 | 10.2 % | 0.9 % |

### Teclas grandes antes y después

[teclas-grandes.wav](teclas-grandes.wav) (motor nuevo, de serie y con estabilizadores sin lubricar) y [teclas-grandes-antes.wav](teclas-grandes-antes.wav) (motor de main) · Akko 5075B Plus en ANSI (Shift izquierdo de 2,25u con estabilizador): Espacio, Enter, Retroceso, Shift y una letra.

| Pulsación | RMS (dBFS) | RMS A (dB) | Pico | Ataque (ms) | T95 (ms) | Centroide (Hz) | 150–400 Hz | > 4 kHz |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| antes · Espacio | -27.7 | -28.4 | 0.574 | 0.35 | 12.29 | 1439 | 26.4 % | 2.5 % |
| antes · Enter | -26.3 | -26.2 | 0.581 | 1.38 | 11.33 | 1322 | 6.1 % | 2.9 % |
| antes · Retroceso | -28.1 | -27.8 | 0.603 | 0.27 | 11.25 | 1624 | 8.8 % | 1.6 % |
| antes · Shift | -27.4 | -27.4 | 0.613 | 0.42 | 11.79 | 2087 | 9.1 % | 16.6 % |
| antes · letra | -27.6 | -27.2 | 0.572 | 0.42 | 7.60 | 2308 | 1.5 % | 14.4 % |
| ahora · Espacio | -27.2 | -32.8 | 0.702 | 0.35 | 16.04 | 443 | 81.3 % | 0.1 % |
| ahora · Enter | -28.1 | -28.8 | 0.681 | 1.21 | 10.38 | 1089 | 21.1 % | 1.5 % |
| ahora · Retroceso | -27.7 | -28.1 | 0.645 | 0.27 | 6.71 | 1265 | 22.6 % | 0.8 % |
| ahora · Shift | -27.6 | -30.7 | 0.599 | 0.40 | 13.50 | 930 | 28.0 % | 6.3 % |
| ahora · letra | -29.3 | -29.2 | 0.597 | 0.40 | 7.73 | 1959 | 2.7 % | 11.1 % |
| ahora, estabs secos · Espacio | -26.9 | -30.1 | 0.692 | 0.35 | 16.35 | 772 | 66.0 % | 0.2 % |
| ahora, estabs secos · Enter | -27.8 | -27.9 | 0.660 | 1.21 | 11.58 | 1326 | 14.9 % | 1.6 % |
| ahora, estabs secos · Retroceso | -27.4 | -27.2 | 0.638 | 0.27 | 6.98 | 1584 | 14.1 % | 0.8 % |
| ahora, estabs secos · Shift | -27.3 | -29.2 | 0.612 | 0.85 | 14.33 | 1287 | 21.8 % | 7.7 % |
| ahora, estabs secos · letra | -29.3 | -29.3 | 0.602 | 0.40 | 7.67 | 1976 | 2.8 % | 11.2 % |

### Escritura continua

[escritura.wav](escritura.wav) · Akko 5075B Plus de serie, 58 pulsaciones a ritmo variable (130–290 ms), dos correcciones con Retroceso y Enter final. Pico 0.778.

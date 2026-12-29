Tipografías incluidas en KeebLab (licencia SIL OFL 1.1, ver OFL.txt). Se generaron así desde los paquetes de Fontsource:
  @fontsource-variable/geist, @fontsource-variable/geist-mono, @fontsource-variable/bricolage-grotesque (archivo *-latin-wght-normal.woff2)
  fonttools varLib.instancer <archivo> wght=400:700 (geist) | 500:700 (bricolage) | 400:600 (mono) -o x.ttf
  pyftsubset x.ttf --unicodes="U+0020-007E,U+00A0-00FF,U+0131,U+0152-0153,U+02C6,U+02DA,U+02DC,U+2013-2014,U+2018-201E,U+2022,U+2026,U+2032-2033,U+20AC,U+2122,U+2191,U+2193,U+2212" \
    --layout-features='kern,liga,calt,tnum,lnum,case,ccmp,locl,mark,mkmk' --flavor=woff2
Los caracteres que no están (flechas, símbolos raros) los pinta la fuente del sistema automáticamente.
national-park.woff2 (letra de las keycaps) sale de @fontsource-variable/national-park con wght=400:700 y el mismo subconjunto de caracteres.

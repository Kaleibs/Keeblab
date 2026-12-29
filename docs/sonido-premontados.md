# Sonido de los premontados

Cada teclado de serie tiene su propio timbre en `src/board-voices.js`: cuánto sumar o quitar en once bandas (de 125 Hz a 11 kHz) en las letras, el espacio y el Enter, y cuánto dura la cola de la caja. **Son números medidos; la web no incluye ninguna de estas grabaciones.** Sus autores las comparten para uso personal.

## De dónde salen

Se midieron 63 grabaciones de usuarios de [Mechvibes](https://mechvibes.com/sound-packs). De cada una se tomó la mediana de las 26 letras. YouTube no se pudo escuchar desde el entorno de trabajo.

- **Medidos en su propio modelo:** 34.
- **Aproximados con la misma familia o un modelo parecido:** 53. A veces la grabación lleva otro switch, y por eso pesa menos.
- **Estimados:** 75. No se encontró grabación. Parten de la media de los de su material y llevan una pequeña firma propia para que no suenen iguales.

Las grabaciones cambian con el micrófono, la mesa y el switch. Por eso los graves pesan menos y ninguna corrección pasa de 16 dB. Al cambiar el switch de serie se aplica solo el 60 %.

## Por qué sonaba robótico

`capResponse` hacía resonar la keycap en las mismas cuatro notas en todas las teclas y en todos los teclados del mismo perfil. Ahora duran menos de la mitad y se mueven en cada golpe. La caja tampoco canta dos notas: reparte el golpe en reflexiones irregulares (`boxBloom`). Cada tecla tiene además un color propio (`keyTone`) y nunca repite la toma anterior.

| Medida | Antes | Ahora | Grabaciones reales |
|---|---|---|---|
| Energía de la cola en sus 6 notas más fuertes | 39 % | 21 % | 21 % |
| Teclados casi iguales a otro (menos de 1 dB) | 66 de 162 | 7 de 162 | |
| Diferencia con la grabación de su modelo | 6,6 dB | 2,1 dB | |

Son medidas, no una escucha.

## Modelos y fuentes

| Teclado | Grabación | |
|---|---|---|
| ASUS ROG Azoth | [asus-rog-azoth](https://mechvibes.com/sound-packs/asus-rog-azoth) | medido |
| ATK RS6 Ultra | [atk-rs6-ultra](https://mechvibes.com/sound-packs/atk-rs6-ultra) | medido |
| AULA F75 | [aula-f75](https://mechvibes.com/sound-packs/aula-f75) | medido |
| AULA F75 Max | [aula-f75-max-leobog-reaper-switch](https://mechvibes.com/sound-packs/aula-f75-max-leobog-reaper-switch) | medido |
| Ajazz AK820 Pro | [epomaker-ajazz-ak820](https://mechvibes.com/sound-packs/epomaker-ajazz-ak820) | medido |
| Attack Shark X68 HE | [attack-shark-x68-he](https://mechvibes.com/sound-packs/attack-shark-x68-he) | medido |
| Corsair K65 RGB MINI | [corsair-k65](https://mechvibes.com/sound-packs/corsair-k65) | medido |
| Corsair K70 RGB PRO | [corsair-k70-rgb-pro](https://mechvibes.com/sound-packs/corsair-k70-rgb-pro) | medido |
| Epomaker TH80 Pro | [epomaker-th80-gateron-pro-yellow](https://mechvibes.com/sound-packs/epomaker-th80-gateron-pro-yellow) | medido |
| Glorious GMMK Pro | [gmmk-pro-with-everglide-aqua-king-switches](https://mechvibes.com/sound-packs/gmmk-pro-with-everglide-aqua-king-switches) | medido |
| GravaStar Mercury K1 | [gravastar-mercury-k1-opaline-white](https://mechvibes.com/sound-packs/gravastar-mercury-k1-opaline-white) | medido |
| HyperX Alloy Origins 60 | [hyperx-alloy-origins-60](https://mechvibes.com/sound-packs/hyperx-alloy-origins-60) | medido |
| HyperX Alloy Origins Core | [hyperx-alloy-origins-core-tkl](https://mechvibes.com/sound-packs/hyperx-alloy-origins-core-tkl) | medido |
| IQUNIX EC75 | [iqunix-ec75](https://mechvibes.com/sound-packs/iqunix-ec75) | medido |
| IQUNIX EZ80 | [iqunix-ez80](https://mechvibes.com/sound-packs/iqunix-ez80) | medido |
| Keychron Q2 | [keychron-q2](https://mechvibes.com/sound-packs/keychron-q2) | medido |
| Keychron V1 (con rueda) | [keychron-v1-with-lubed-gateron-milky-yellow-switches](https://mechvibes.com/sound-packs/keychron-v1-with-lubed-gateron-milky-yellow-switches) | medido |
| Logitech G PRO X TKL | [logitech-pro-x-tkl](https://mechvibes.com/sound-packs/logitech-pro-x-tkl) | medido |
| MonsGeek M1W V3 | [monsgeek-m1w-black-inks-ceramic-keys](https://mechvibes.com/sound-packs/monsgeek-m1w-black-inks-ceramic-keys) | medido |
| NuPhy Air60 V2 | [nuphy-air75-v2](https://mechvibes.com/sound-packs/nuphy-air75-v2) | medido |
| NuPhy Halo75 V2 | [nuphy-halo75-v2-with-mint-switches](https://mechvibes.com/sound-packs/nuphy-halo75-v2-with-mint-switches) | medido |
| NuPhy Kick75 | [nuphy-kick75-brown-nano](https://mechvibes.com/sound-packs/nuphy-kick75-brown-nano) | medido |
| Razer BlackWidow V3 | [razer-blackwidow-v3-pro](https://mechvibes.com/sound-packs/razer-blackwidow-v3-pro) | medido |
| Razer BlackWidow V4 75% | [razer-blackwidow-v4-75-with-razer-orange-switches](https://mechvibes.com/sound-packs/razer-blackwidow-v4-75-with-razer-orange-switches) | medido |
| Razer Huntsman V3 Pro TKL | [razer-huntsman-v3-pro-tkl](https://mechvibes.com/sound-packs/razer-huntsman-v3-pro-tkl) | medido |
| Royal Kludge R75 | [royal-kludge-rkr75](https://mechvibes.com/sound-packs/royal-kludge-rkr75) | medido |
| Royal Kludge RK61 | [rk61-brown-switches](https://mechvibes.com/sound-packs/rk61-brown-switches) | medido |
| SteelSeries Apex Pro TKL | [steelseries-apex-pro-tkl-2023](https://mechvibes.com/sound-packs/steelseries-apex-pro-tkl-2023) | medido |
| Wobkey Rainy 75 Pro | [wobkey-rainy75-v2](https://mechvibes.com/sound-packs/wobkey-rainy75-v2) | medido |
| Wobkey Rainy 75 Standard | [rainy75-violet-natural-return](https://mechvibes.com/sound-packs/rainy75-violet-natural-return) | medido |
| Wooting 60HE | [wooting-60he-v2](https://mechvibes.com/sound-packs/wooting-60he-v2) | medido |
| Wooting 80HE | [wooting-80he-with-lekker-l60-switches](https://mechvibes.com/sound-packs/wooting-80he-with-lekker-l60-switches) | medido |
| Yunzii AL68 | [yunzii-milk-v2-yunzii-al65](https://mechvibes.com/sound-packs/yunzii-milk-v2-yunzii-al65) | medido |
| Yunzii B75 Pro | [yunzii-b75-pro-by-laika-raika](https://mechvibes.com/sound-packs/yunzii-b75-pro-by-laika-raika) | medido |
| ATK RS6 V2 | [atk-rs6-ultra](https://mechvibes.com/sound-packs/atk-rs6-ultra), [iqunix-ec75](https://mechvibes.com/sound-packs/iqunix-ec75) | aproximado |
| ATK RS6+ | [atk-rs6-ultra](https://mechvibes.com/sound-packs/atk-rs6-ultra) | aproximado |
| AULA F87 Pro | [aula-f75-max-leobog-reaper-switch](https://mechvibes.com/sound-packs/aula-f75-max-leobog-reaper-switch) | aproximado |
| AULA F99 | [aula-f75](https://mechvibes.com/sound-packs/aula-f75), [aula-f75-max-leobog-reaper-switch](https://mechvibes.com/sound-packs/aula-f75-max-leobog-reaper-switch) | aproximado |
| Ajazz AK680 MAX | [attack-shark-x68-he](https://mechvibes.com/sound-packs/attack-shark-x68-he) | aproximado |
| Akko 3068B Plus | [akko-5075s-matcha-green-l1ght](https://mechvibes.com/sound-packs/akko-5075s-matcha-green-l1ght) | aproximado |
| Akko 5075 V5 TMR | [akko-5075s-matcha-green-l1ght](https://mechvibes.com/sound-packs/akko-5075s-matcha-green-l1ght), [iqunix-ec75](https://mechvibes.com/sound-packs/iqunix-ec75) | aproximado |
| Akko 5075B Plus | [akko-5075s-matcha-green-l1ght](https://mechvibes.com/sound-packs/akko-5075s-matcha-green-l1ght) | aproximado |
| Akko Bun Wonderland 5075 V5 | [akko-5075s-matcha-green-l1ght](https://mechvibes.com/sound-packs/akko-5075s-matcha-green-l1ght) | aproximado |
| Corsair K100 RGB | [corsair-k70-cherry-mx-red](https://mechvibes.com/sound-packs/corsair-k70-cherry-mx-red), [corsair-k70-rgb-pro](https://mechvibes.com/sound-packs/corsair-k70-rgb-pro) | aproximado |
| Corsair K65 PLUS | [corsair-k65](https://mechvibes.com/sound-packs/corsair-k65), [yunzii-c75](https://mechvibes.com/sound-packs/yunzii-c75) | aproximado |
| Corsair K70 MAX | [corsair-k70-red-switch](https://mechvibes.com/sound-packs/corsair-k70-red-switch) | aproximado |
| Ducky One 3 Mini | [corsair-k70-rgb-pro](https://mechvibes.com/sound-packs/corsair-k70-rgb-pro), [ducky-one-2-mini](https://mechvibes.com/sound-packs/ducky-one-2-mini) | aproximado |
| Ducky One 3 SF | [corsair-k70-rgb-pro](https://mechvibes.com/sound-packs/corsair-k70-rgb-pro), [ducky-one-2-mini](https://mechvibes.com/sound-packs/ducky-one-2-mini) | aproximado |
| Glorious GMMK 2 65% | [glorious-gmmk-tkl-with-stock-glorious-panda-switches](https://mechvibes.com/sound-packs/glorious-gmmk-tkl-with-stock-glorious-panda-switches) | aproximado |
| Glorious GMMK 3 Pro 75% | [gmmk-pro-with-everglide-aqua-king-switches](https://mechvibes.com/sound-packs/gmmk-pro-with-everglide-aqua-king-switches) | aproximado |
| GravaStar Mercury K1 Pro | [gravastar-mercury-k1-lite](https://mechvibes.com/sound-packs/gravastar-mercury-k1-lite) | aproximado |
| IQUNIX ZX75 | [iqunix-ec75](https://mechvibes.com/sound-packs/iqunix-ec75), [iqunix-ez80](https://mechvibes.com/sound-packs/iqunix-ez80) | aproximado |
| Keychron K2 | [keychron-k2](https://mechvibes.com/sound-packs/keychron-k2) | aproximado |
| Keychron K6 | [keychron-k2](https://mechvibes.com/sound-packs/keychron-k2), [hyperx-alloy-origins-60](https://mechvibes.com/sound-packs/hyperx-alloy-origins-60) | aproximado |
| Keychron K8 | [keychron-k2](https://mechvibes.com/sound-packs/keychron-k2) | aproximado |
| Keychron Q1 HE | [keychron-k2-he](https://mechvibes.com/sound-packs/keychron-k2-he), [keychron-q2](https://mechvibes.com/sound-packs/keychron-q2) | aproximado |
| Keychron Q1 Pro | [keychron-q1-x-gateron-milky-yellow](https://mechvibes.com/sound-packs/keychron-q1-x-gateron-milky-yellow), [keychron-q2](https://mechvibes.com/sound-packs/keychron-q2) | aproximado |
| Keychron Q3 HE | [keychron-k2-he](https://mechvibes.com/sound-packs/keychron-k2-he), [keychron-q2](https://mechvibes.com/sound-packs/keychron-q2) | aproximado |
| Keychron Q65 Max | [keychron-q2](https://mechvibes.com/sound-packs/keychron-q2) | aproximado |
| Lofree Flow 2 84 | [lofree-flow-lite-84-gray-v3-exato](https://mechvibes.com/sound-packs/lofree-flow-lite-84-gray-v3-exato) | aproximado |
| Logitech G PRO X 60 | [logitech-pro-x-tkl](https://mechvibes.com/sound-packs/logitech-pro-x-tkl) | aproximado |
| Logitech G512 | [logitech-gx](https://mechvibes.com/sound-packs/logitech-gx), [logitech-pro-x-tkl](https://mechvibes.com/sound-packs/logitech-pro-x-tkl) | aproximado |
| MonsGeek M1 V5 HE | [monsgeek-m1w-black-inks-ceramic-keys](https://mechvibes.com/sound-packs/monsgeek-m1w-black-inks-ceramic-keys), [keychron-k2-he](https://mechvibes.com/sound-packs/keychron-k2-he) | aproximado |
| MonsGeek M3 V5 HE | [monsgeek-m1w-black-inks-ceramic-keys](https://mechvibes.com/sound-packs/monsgeek-m1w-black-inks-ceramic-keys), [iqunix-ec75](https://mechvibes.com/sound-packs/iqunix-ec75) | aproximado |
| NuPhy Air75 V3 | [nuphy-air75-v2](https://mechvibes.com/sound-packs/nuphy-air75-v2) | aproximado |
| NuPhy Halo65 V2 | [nuphy-halo75-v2-with-mint-switches](https://mechvibes.com/sound-packs/nuphy-halo75-v2-with-mint-switches) | aproximado |
| Qwertykeys Evo80 | [qwerty-keys-qk75](https://mechvibes.com/sound-packs/qwerty-keys-qk75), [neo65-with-hmx-xinhai-switches](https://mechvibes.com/sound-packs/neo65-with-hmx-xinhai-switches) | aproximado |
| Qwertykeys Neo75 | [qwerty-keys-qk75](https://mechvibes.com/sound-packs/qwerty-keys-qk75) | aproximado |
| Qwertykeys QK100 Mk2 | [qwerty-keys-qk75](https://mechvibes.com/sound-packs/qwerty-keys-qk75) | aproximado |
| Razer BlackWidow V4 Tenkeyless HyperSpeed | [razer-blackwidow-v4-75-with-razer-orange-switches](https://mechvibes.com/sound-packs/razer-blackwidow-v4-75-with-razer-orange-switches), [razer-blackwidow-v4](https://mechvibes.com/sound-packs/razer-blackwidow-v4) | aproximado |
| Razer Huntsman Mini | [razer-huntsman-v3-pro](https://mechvibes.com/sound-packs/razer-huntsman-v3-pro), [razer-huntsman-mini](https://mechvibes.com/sound-packs/razer-huntsman-mini) | aproximado |
| Razer Huntsman V3 Pro Low-profile TKL 8KHz | [razer-huntsman-v3-pro-8k](https://mechvibes.com/sound-packs/razer-huntsman-v3-pro-8k) | aproximado |
| Razer Huntsman V3 Pro Mini | [razer-huntsman-v3-pro](https://mechvibes.com/sound-packs/razer-huntsman-v3-pro) | aproximado |
| Razer Reclusa X Mini 65% | [razer-blackwidow-v4-75-with-razer-orange-switches](https://mechvibes.com/sound-packs/razer-blackwidow-v4-75-with-razer-orange-switches) | aproximado |
| Redragon K552 Kumara | [redragon-k552-with-clicky-blue-switches1](https://mechvibes.com/sound-packs/redragon-k552-with-clicky-blue-switches1) | aproximado |
| Royal Kludge M75 | [royal-kludge-rkr75](https://mechvibes.com/sound-packs/royal-kludge-rkr75) | aproximado |
| Royal Kludge R65 | [royal-kludge-rkr75](https://mechvibes.com/sound-packs/royal-kludge-rkr75) | aproximado |
| Royal Kludge RK84 | [rk61-brown-switches](https://mechvibes.com/sound-packs/rk61-brown-switches), [royal-kludge-rkr75](https://mechvibes.com/sound-packs/royal-kludge-rkr75) | aproximado |
| Royal Kludge S98 | [royal-kludge-rkr75](https://mechvibes.com/sound-packs/royal-kludge-rkr75) | aproximado |
| Womier SK75 TMR | [womier-sk75-tmr](https://mechvibes.com/sound-packs/womier-sk75-tmr) | aproximado |
| Yunzii AL66 | [yunzii-milk-v2-yunzii-al65](https://mechvibes.com/sound-packs/yunzii-milk-v2-yunzii-al65) | aproximado |
| Yunzii AL71 (68%) | [yunzii-milk-v2-yunzii-al65](https://mechvibes.com/sound-packs/yunzii-milk-v2-yunzii-al65) | aproximado |
| Yunzii AL75 Pro | [yunzii-c75](https://mechvibes.com/sound-packs/yunzii-c75), [yunzii-milk-v2-yunzii-al65](https://mechvibes.com/sound-packs/yunzii-milk-v2-yunzii-al65) | aproximado |
| Yunzii AL80 | [yunzii-milk-v2-yunzii-al65](https://mechvibes.com/sound-packs/yunzii-milk-v2-yunzii-al65), [yunzii-c75](https://mechvibes.com/sound-packs/yunzii-c75) | aproximado |
| Yunzii B75 Pro Max | [yunzii-b75-pro-by-laika-raika](https://mechvibes.com/sound-packs/yunzii-b75-pro-by-laika-raika), [yunzii-c75](https://mechvibes.com/sound-packs/yunzii-c75) | aproximado |
| Yunzii QL75 | [yunzii-c75](https://mechvibes.com/sound-packs/yunzii-c75) | aproximado |
| Yunzii Wood68 | [yunzii-c75](https://mechvibes.com/sound-packs/yunzii-c75), [yunzii-b75-pro-by-laika-raika](https://mechvibes.com/sound-packs/yunzii-b75-pro-by-laika-raika) | aproximado |

Sin grabación: 8BitDo Retro 108, 8BitDo Retro Mechanical Keyboard, ATK 68 V2, ATK Edge 75 HE, ATK Hex 80 V2, ATK RS7 Turbo, ATK RS7 V3, ATK RS8 Air, ATK RS8 Neo, Akko MOD68 HE, Attack Shark X85, Click Clack × Kochi Hummingbird68, Ducky One 3, Ducky One 3 TKL, Ducky One X Mini Wireless, Epomaker Galaxy70, Epomaker HE75 V2 TMR, Epomaker RT100, Epomaker RT82, Epomaker TH40, Evoworks Evo75, Filco Majestouch 3 TKL, Gamakay LK75, Gamakay TK75 Pro, Glorious GMMK 3 HE 75%, Glorious GMMK 3 Pro HE 75%, HHKB Professional HYBRID Type-S, HHKB Studio, Keychron C3 Pro 8K, Keychron K10 Max, Keychron K3 Max, Krom Kasic, Lemokey L3, Lemokey P1 Pro, Leopold FC750R, Leopold FC900R, Lofree Block 98, Logitech G515 RAPID TKL, Logitech PRO X2 RAPID, Luminkey Luminkey75 V2, Luminkey Luminkey80 MK II, Luminkey Magger60 HE, MCHOSE Ace 68 Turbo, MCHOSE GX87, Mars Gaming MK80, Mars Gaming MK80 Blanco, MelGeek Real81, MelGeek Viva63 HE, MonsGeek FUN60 Pro, MonsGeek FUN60 Ultra, Newskill Gungnyr TKL Pro, Newskill Serike V2 Ivory, Newskill Serike V2 TKL, NuPhyX BH65, PMO Wave 75 Pro, Qwertykeys Neo65 Sonic HE+, Qwertykeys QK60 HE, Realforce GX1 TKL, Realforce R4 TKL, Realforce RC1, Redragon K556 Devarajas, Redragon K617 Fizz, Redragon NOVA K709 HE, Redragon PENUMBRA K687 HE, Shortcut Studio Bridge75, Tempest K20 Beast, Trust GXT 865 Asta, Typface Kafka HE, Varmilo Minilo VXT81, Varmilo VA87M, Vortex Model M SSK, Weikav EG75, Wobkey Crush 80, Wobkey Zen 65, Womier SK80.

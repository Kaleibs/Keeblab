// Confirmed keycap alternatives. Shapes use physical rows (top, Q, A, lower), not
// vendor row numbering, which is reversed between some Cherry-profile kits.
// [art id, name ES, name EN, width u, row, height u?, ISO Enter?]
const NOVELTY_KITS = {
  "Love Story":[{en:"R3 · included in Base",es:"R3 · incluidas en el kit Base",source:"https://akeycap.com/products/retro-love-story-cherry-profile-pbt-keycap-set?variant=53818033209568",keys:[
    ["love_bksp","Ojos y lágrima","Eyes and tear",2,"top"],
    ["love_enter","Ella volverá · tachado","She will be back · crossed out",2.25,"a"],
    ["love_isoenter","Corazón · Intro ISO","Heart · ISO Enter",1.5,"a",2,true],
    ["love_kpenter","Corazón · Intro numérico","Heart · numpad Enter",1,"a",2],
    ["love_lctrl","No está en venta · negro","Not for sale · black",1.25,"lower"],
    ["love_lwin","Calavera · negro","Skull · black",1.25,"lower"],
    ["love_lalt","Love me · negro","Love me · black",1.25,"lower"],
    ["love_rwin","Calavera · crema","Skull · cream",1.25,"lower"],
    ["love_space","Fake Love · barra crema","Fake Love · cream spacebar",6.25,"lower"],
    ["nv_love_r3_gesture_brown","Pulgar sobre marrón","Thumb on brown",1,"top"],
    ["nv_love_r3_heart_brown","Corazón sobre marrón","Heart on brown",1,"top"],
    ["nv_love_r3_heart_cream","Corazón sobre crema","Heart on cream",1,"top"],
    ["nv_love_r3_moon_brown","Media luna sobre marrón","Moon on brown",1,"top"],
    ["nv_love_r3_crown_black","Corona sobre negro","Crown on black",1,"top"],
    ["nv_love_r3_cake_brown","Tarta sobre marrón","Cake on brown",1,"top"],
    ["nv_love_r3_heart_brown_alt","Corazón sobre marrón · variante","Heart on brown · alternate",1,"top"],
    ["nv_love_r3_broken_black_top","Corazón roto · fila superior","Broken heart · top row",1,"top"],
    ["nv_love_r3_skull_cream","Calavera sobre crema","Skull on cream",1,"top"],
    ["nv_love_r3_symbol_m_q","Símbolo masculino · fila Q","Male symbol · Q row",1,"q"],
    ["nv_love_r3_symbol_m","Símbolo masculino","Male symbol",1,"lower"],
    ["nv_love_r3_broken_black","Corazón roto · fila inferior","Broken heart · lower row",1,"lower"],
    ["nv_love_r3_tomato_black","Tomate","Tomato",1,"lower"],
    ["nv_love_r3_symbols_black","Símbolos de género","Gender symbols",1,"lower"],
    ["nv_love_r3_symbol_f_black","Símbolo femenino","Female symbol",1,"lower"]
  ]}],
  "Love Story R1":[{en:"R1 · included in Base",es:"R1 · incluidas en el kit Base",source:"https://akeycap.com/products/retro-love-story-cherry-profile-pbt-keycap-set?variant=53818033242336",keys:[
    ["love_r1_bksp","Ojos y lágrima","Eyes and tear",2,"top"],
    ["love_r1_backslash","Calavera · crema","Skull · cream",1.5,"q"],
    ["love_r1_enter","Ella volverá · tachado","She will be back · crossed out",2.25,"a"],
    ["love_r1_kpenter","Corazón · Intro numérico","Heart · numpad Enter",1,"a",2],
    ["love_r1_lshift","No está en venta · Mayús","Not for sale · Shift",2.25,"lower"],
    ["love_r1_lwin","Calavera · negro","Skull · black",1.25,"lower"],
    ["love_r1_rwin","Love me · negro","Love me · black",1.25,"lower"],
    ["love_r1_space","Fake Love · barra marrón","Fake Love · brown spacebar",6.25,"lower"],
    ["nv_love_r1_heart_white","Corazón sobre crema","Heart on cream",1,"top"],
    ["nv_love_r1_heart_green","Corazón sobre verde","Heart on green",1,"top"],
    ["nv_love_r1_heart_black","Corazón sobre negro","Heart on black",1,"top"],
    ["nv_love_r1_cake_black","Tarta sobre negro","Cake on black",1,"top"],
    ["nv_love_r1_crown_black","Corona sobre negro","Crown on black",1,"top"],
    ["nv_love_r1_gesture_black","Pulgar sobre negro","Thumb on black",1,"top"],
    ["nv_love_r1_moon_black","Media luna sobre negro","Moon on black",1,"top"],
    ["nv_love_r1_symbol_m_q","Símbolo masculino marrón · fila A","Male symbol on brown · A row",1,"a"],
    ["nv_love_r1_symbol_m","Símbolo masculino marrón","Male symbol on brown",1,"lower"],
    ["nv_love_r1_broken_black","Corazón roto","Broken heart",1,"lower"],
    ["nv_love_r1_tomato_black","Tomate","Tomato",1,"lower"],
    ["nv_love_r1_symbols_brown","Símbolos de género · marrón","Gender symbols · brown",1,"lower"],
    ["nv_love_r1_symbol_f_brown","Símbolo femenino marrón","Female symbol on brown",1,"lower"],
    ["nv_love_r1_ring_black","Anillo dorado","Gold ring",1,"lower"]
  ]}
  ]
};

// Sourced catalogue additions.
Object.assign(NOVELTY_KITS,{
  "GMK Olivia Light": [
    {
      "es": "Nº3 · Novelties",
      "en": "No. 3 · Novelties",
      "source": "https://oblotzky.industries/products/gmk-cyl-olivia-no3?variant=44100960387340",
      "image": "https://cdn.shopify.com/s/files/1/3099/8088/products/Olivia_Novelties.png?v=1701457064",
      "keys": [
        [
          "gmk_olivia_top_dark",
          "<2 · oscuro",
          "<2 · dark",
          1,
          "top"
        ],
        [
          "gmk_olivia_top_pink",
          "<2 · rosa",
          "<2 · pink",
          1,
          "top"
        ],
        [
          "gmk_olivia_hi_pink",
          "hihihi · Intro",
          "hihihi · Enter",
          2.25,
          "a"
        ],
        [
          "gmk_olivia_hi_dark",
          "hihihi · Intro",
          "hihihi · Enter",
          2.25,
          "a"
        ],
        [
          "gmk_olivia_low_dark_0",
          "<2 · modificador",
          "<2 · modifier",
          1.25,
          "lower"
        ],
        [
          "gmk_olivia_low_dark_1",
          "<2 · modificador",
          "<2 · modifier",
          1,
          "lower"
        ],
        [
          "gmk_olivia_low_pink_0",
          "<2 · modificador",
          "<2 · modifier",
          1.25,
          "lower"
        ],
        [
          "gmk_olivia_low_pink_1",
          "<2 · modificador",
          "<2 · modifier",
          1,
          "lower"
        ]
      ]
    }
  ],
  "GMK Olivia Dark": [
    {
      "es": "Nº3 · Novelties",
      "en": "No. 3 · Novelties",
      "source": "https://oblotzky.industries/products/gmk-cyl-olivia-no3?variant=44100960387340",
      "image": "https://cdn.shopify.com/s/files/1/3099/8088/products/Olivia_Novelties.png?v=1701457064",
      "keys": [
        [
          "gmk_olivia_top_dark",
          "<2 · oscuro",
          "<2 · dark",
          1,
          "top"
        ],
        [
          "gmk_olivia_top_pink",
          "<2 · rosa",
          "<2 · pink",
          1,
          "top"
        ],
        [
          "gmk_olivia_hi_pink",
          "hihihi · Intro",
          "hihihi · Enter",
          2.25,
          "a"
        ],
        [
          "gmk_olivia_hi_dark",
          "hihihi · Intro",
          "hihihi · Enter",
          2.25,
          "a"
        ],
        [
          "gmk_olivia_low_dark_0",
          "<2 · modificador",
          "<2 · modifier",
          1.25,
          "lower"
        ],
        [
          "gmk_olivia_low_dark_1",
          "<2 · modificador",
          "<2 · modifier",
          1,
          "lower"
        ],
        [
          "gmk_olivia_low_pink_0",
          "<2 · modificador",
          "<2 · modifier",
          1.25,
          "lower"
        ],
        [
          "gmk_olivia_low_pink_1",
          "<2 · modificador",
          "<2 · modifier",
          1,
          "lower"
        ]
      ]
    }
  ],
  "GMK Botanical": [
    {
      "es": "Botanical 2 · Novelties",
      "en": "Botanical 2 · Novelties",
      "source": "https://omnitype.com/products/gmk-botanical-2-keycap-set?variant=40811946705065",
      "image": "https://cdn.shopify.com/s/files/1/0054/0878/4458/products/03_Novelty_V2.png?v=1698338455",
      "keys": [
        [
          "gmk_bot_leaf",
          "Hoja",
          "Leaf",
          1,
          "top"
        ],
        [
          "gmk_bot_leafinv",
          "Hoja · clara",
          "Leaf · light",
          1,
          "top"
        ],
        [
          "gmk_bot_round",
          "Cactus redondo",
          "Round cactus",
          1,
          "top"
        ],
        [
          "gmk_bot_tall",
          "Cactus columnar",
          "Columnar cactus",
          1,
          "top"
        ],
        [
          "gmk_bot_pads",
          "Chumbera",
          "Prickly pear",
          1,
          "top"
        ],
        [
          "gmk_bot_pot",
          "Maceta",
          "Potted plant",
          1,
          "q"
        ],
        [
          "gmk_bot_roundq",
          "Cactus redondo",
          "Round cactus",
          1,
          "q"
        ],
        [
          "gmk_bot_rosette",
          "Roseta",
          "Rosette",
          1,
          "a"
        ],
        [
          "gmk_bot_talla",
          "Cactus columnar",
          "Columnar cactus",
          1,
          "a"
        ],
        [
          "gmk_bot_enterl",
          "Rama · Intro claro",
          "Branch · light Enter",
          2.25,
          "a"
        ],
        [
          "gmk_bot_enterd",
          "Rama · Intro oscuro",
          "Branch · dark Enter",
          2.25,
          "a"
        ],
        [
          "gmk_bot_seed",
          "Brote",
          "Seedling",
          1,
          "lower"
        ],
        [
          "gmk_bot_padslo",
          "Chumbera",
          "Prickly pear",
          1,
          "lower"
        ],
        [
          "gmk_bot_lotus",
          "Loto",
          "Lotus",
          1.25,
          "lower"
        ],
        [
          "gmk_bot_leaflo",
          "Hoja",
          "Leaf",
          1,
          "lower"
        ],
        [
          "gmk_bot_bamboo",
          "Bambú",
          "Bamboo",
          1.5,
          "lower"
        ]
      ]
    }
  ],
  "GMK Night Sakura": [
    {
      "es": "JTK original · Novelties",
      "en": "Original JTK · Novelties",
      "source": "https://www.switchkeys.com.au/products/jtk-night-sakura?variant=32927522685033",
      "image": "https://cdn.shopify.com/s/files/1/0265/3169/2649/products/NightSukura_Nov.jpg?v=1604620175",
      "keys": [
        [
          "jtk_ni_night_pink",
          "Noche · 夜 · rosa",
          "Night · 夜 · pink",
          1,
          "top"
        ],
        [
          "jtk_ni_night_dark",
          "Noche · 夜 · oscuro",
          "Night · 夜 · dark",
          1,
          "top"
        ],
        [
          "jtk_ni_flower_pink",
          "Cerezo · 桜 · rosa",
          "Cherry blossom · 桜 · pink",
          1,
          "top"
        ],
        [
          "jtk_ni_flower_dark",
          "Cerezo · 桜 · oscuro",
          "Cherry blossom · 桜 · dark",
          1,
          "top"
        ],
        [
          "jtk_ni_moon_pink",
          "Luna · rosa",
          "Moon · pink",
          1,
          "top"
        ],
        [
          "jtk_ni_moon_dark",
          "Luna · oscuro",
          "Moon · dark",
          1,
          "top"
        ],
        [
          "jtk_ni_crane_pink",
          "Grulla de origami · rosa",
          "Origami crane · pink",
          1,
          "top"
        ],
        [
          "jtk_ni_crane_dark",
          "Grulla de origami · oscuro",
          "Origami crane · dark",
          1,
          "top"
        ],
        [
          "jtk_ni_lantern_pink",
          "Farol · rosa",
          "Lantern · pink",
          1,
          "top"
        ],
        [
          "jtk_ni_lantern_dark",
          "Farol · oscuro",
          "Lantern · dark",
          1,
          "top"
        ],
        [
          "jtk_ni_parasol_pink",
          "Sombrilla · rosa",
          "Parasol · pink",
          1,
          "top"
        ],
        [
          "jtk_ni_parasol_dark",
          "Sombrilla · oscuro",
          "Parasol · dark",
          1,
          "top"
        ],
        [
          "jtk_ni_koi_pink",
          "Carpa koi · rosa",
          "Koi fish · pink",
          1,
          "top"
        ],
        [
          "jtk_ni_koi_dark",
          "Carpa koi · oscuro",
          "Koi fish · dark",
          1,
          "top"
        ],
        [
          "jtk_ni_fuji",
          "Monte Fuji · Retroceso",
          "Mount Fuji · Backspace",
          2,
          "top"
        ],
        [
          "jtk_ni_sake_pink",
          "Sake",
          "Sake",
          1,
          "q"
        ],
        [
          "jtk_ni_bridge_pink",
          "Puente",
          "Bridge",
          1,
          "a"
        ],
        [
          "jtk_ni_enter_pink",
          "Rama de sakura · Intro",
          "Sakura branch · Enter",
          2.25,
          "a"
        ],
        [
          "jtk_ni_dango_pink",
          "Dango",
          "Dango",
          1,
          "lower"
        ],
        [
          "jtk_ni_sake_dark",
          "Sake",
          "Sake",
          1,
          "q"
        ],
        [
          "jtk_ni_bridge_dark",
          "Puente",
          "Bridge",
          1,
          "a"
        ],
        [
          "jtk_ni_enter_dark",
          "Rama de sakura · Intro",
          "Sakura branch · Enter",
          2.25,
          "a"
        ],
        [
          "jtk_ni_dango_dark",
          "Dango",
          "Dango",
          1,
          "lower"
        ],
        [
          "jtk_ni_torii",
          "Torii",
          "Torii",
          1.25,
          "lower"
        ],
        [
          "jtk_ni_fan",
          "Abanico",
          "Folding fan",
          1.5,
          "lower"
        ],
        [
          "jtk_ni_dark_up",
          "Pétalo · arriba",
          "Petal · up",
          1,
          "lower"
        ],
        [
          "jtk_ni_dark_left",
          "Pétalo · izquierda",
          "Petal · left",
          1,
          "lower"
        ],
        [
          "jtk_ni_dark_down",
          "Pétalo · abajo",
          "Petal · down",
          1,
          "lower"
        ],
        [
          "jtk_ni_dark_right",
          "Pétalo · derecha",
          "Petal · right",
          1,
          "lower"
        ],
        [
          "jtk_ni_pink_up",
          "Pétalo · arriba",
          "Petal · up",
          1,
          "lower"
        ],
        [
          "jtk_ni_pink_left",
          "Pétalo · izquierda",
          "Petal · left",
          1,
          "lower"
        ],
        [
          "jtk_ni_pink_down",
          "Pétalo · abajo",
          "Petal · down",
          1,
          "lower"
        ],
        [
          "jtk_ni_pink_right",
          "Pétalo · derecha",
          "Petal · right",
          1,
          "lower"
        ]
      ]
    }
  ],
  "GMK Dracula": [
    {
      "es": "Dracula V2.0 · Highlight",
      "en": "Dracula V2.0 · Highlight",
      "source": "https://omnitype.com/products/gmk-dracula-v2-0-keycaps?variant=41621401305257",
      "image": "https://cdn.shopify.com/s/files/1/0054/0878/4458/products/GMK_DRACV2_06_Highlight_MODULE_dist_V1.1.jpg?v=1708015588",
      "keys": [
        [
          "gmk_dr_eye_blue",
          "Ojo tachado · azul",
          "Slashed eye · blue",
          1,
          "top"
        ],
        [
          "gmk_dr_eye_lilac",
          "Ojo tachado · lila",
          "Slashed eye · lilac",
          1,
          "top"
        ],
        [
          "gmk_dr_eye_pink",
          "Ojo tachado · rosa",
          "Slashed eye · pink",
          1,
          "top"
        ],
        [
          "gmk_dr_eye_yellow",
          "Ojo tachado · amarillo",
          "Slashed eye · yellow",
          1,
          "top"
        ],
        [
          "gmk_dr_eye_green",
          "Ojo tachado · verde",
          "Slashed eye · green",
          1,
          "top"
        ]
      ]
    },
    {
      "es": "Dracula V2.0 · ERR!",
      "en": "Dracula V2.0 · ERR!",
      "source": "https://omnitype.com/products/gmk-dracula-v2-0-keycaps?variant=41621408907433",
      "image": "https://cdn.shopify.com/s/files/1/0054/0878/4458/products/GMK_DRACV2_08_ERR__MODULE_dist_V1.1.jpg?v=1708015588",
      "keys": [
        [
          "gmk_dr_err_esc",
          "ERR! · rojo",
          "ERR! · red",
          1,
          "top"
        ],
        [
          "gmk_dr_err_escblack",
          "ERR! · oscuro",
          "ERR! · dark",
          1,
          "top"
        ],
        [
          "gmk_dr_err_bksp",
          "ERROR! · Retroceso",
          "ERROR! · Backspace",
          2,
          "top"
        ],
        [
          "gmk_dr_err_box",
          "Caja con X",
          "Boxed X",
          1,
          "top"
        ],
        [
          "gmk_dr_err_eyered",
          "Ojo tachado",
          "Slashed eye",
          1,
          "top"
        ],
        [
          "gmk_dr_err_tab",
          "ERROR! · Tab",
          "ERROR! · Tab",
          1.5,
          "q"
        ],
        [
          "gmk_dr_err_caps",
          "ERROR! · Bloq Mayús",
          "ERROR! · Caps Lock",
          1.75,
          "a"
        ],
        [
          "gmk_dr_err_enter",
          "CRITICAL ERROR! · Intro",
          "CRITICAL ERROR! · Enter",
          2.25,
          "a"
        ],
        [
          "gmk_dr_err_mod1",
          "ERR! · 1u",
          "ERR! · 1u",
          1,
          "lower"
        ],
        [
          "gmk_dr_err_mod125",
          "ERROR! · 1.25u",
          "ERROR! · 1.25u",
          1.25,
          "lower"
        ],
        [
          "gmk_dr_err_mod150",
          "ERROR! · 1.50u",
          "ERROR! · 1.50u",
          1.5,
          "lower"
        ]
      ]
    }
  ],
  "GMK Mizu": [
    {
      "es": "Mizu R2 · Novelties",
      "en": "Mizu R2 · Novelties",
      "source": "https://cannonkeys.com/products/gmk-mizu?variant=43322733002863",
      "image": "https://cdn.shopify.com/s/files/1/0238/7342/1376/files/Novs-Labeled_1.png?v=1756933555",
      "keys": [
        [
          "gmk_mz_head",
          "Flecha y ojos",
          "Arrow and eyes",
          1,
          "top"
        ],
        [
          "gmk_mz_headi",
          "Flecha y ojos · claro",
          "Arrow and eyes · light",
          1,
          "top"
        ],
        [
          "gmk_mz_moon",
          "Luna",
          "Moon",
          1,
          "top"
        ],
        [
          "gmk_mz_mooni",
          "Luna · clara",
          "Moon · light",
          1,
          "top"
        ],
        [
          "gmk_mz_bear",
          "Oso polar · Intro",
          "Polar bear · Enter",
          2.25,
          "a"
        ],
        [
          "gmk_mz_beari",
          "Oso polar · Intro claro",
          "Polar bear · light Enter",
          2.25,
          "a"
        ],
        [
          "gmk_mz_waves",
          "Olas · Intro",
          "Waves · Enter",
          2.25,
          "a"
        ],
        [
          "gmk_mz_wavesi",
          "Olas · Intro claro",
          "Waves · light Enter",
          2.25,
          "a"
        ],
        [
          "gmk_mz_water",
          "Agua · 水",
          "Water · 水",
          1,
          "lower"
        ],
        [
          "gmk_mz_spirit125",
          "Espíritu · 1.25u",
          "Spirit · 1.25u",
          1.25,
          "lower"
        ],
        [
          "gmk_mz_spirit150",
          "Espíritu · 1.50u",
          "Spirit · 1.50u",
          1.5,
          "lower"
        ],
        [
          "gmk_mz_koi125",
          "Carpas · 1.25u",
          "Koi · 1.25u",
          1.25,
          "lower"
        ],
        [
          "gmk_mz_koi150",
          "Carpas · 1.50u",
          "Koi · 1.50u",
          1.5,
          "lower"
        ]
      ]
    },
    {
      "es": "Mizu R1 · Novelties",
      "en": "Mizu R1 · Novelties",
      "source": "https://geekhack.org/index.php?topic=100454.0",
      "image": "https://i.postimg.cc/zv02Lkkj/Kit-Novelty2-glow.jpg",
      "keys": [
        [
          "gmk_mz1_arrow_g",
          "Flecha y ojos · luminiscente",
          "Arrow and eyes · glow",
          1,
          "top"
        ],
        [
          "gmk_mz1_arrow",
          "Flecha y ojos · clara",
          "Arrow and eyes · light",
          1,
          "top"
        ],
        [
          "gmk_mz1_bksp",
          "Oso polar · Retroceso",
          "Polar bear · Backspace",
          2,
          "top"
        ],
        [
          "gmk_mz1_orb_d",
          "Ola circular",
          "Circular wave",
          1,
          "top"
        ],
        [
          "gmk_mz1_orb_l",
          "Ola circular · clara",
          "Circular wave · light",
          1,
          "top"
        ],
        [
          "gmk_mz1_wave",
          "Olas · Intro",
          "Waves · Enter",
          2.25,
          "a"
        ],
        [
          "gmk_mz1_wavel",
          "Olas · Intro",
          "Waves · Enter",
          2.25,
          "a"
        ],
        [
          "gmk_mz1_bear",
          "Oso polar · Intro",
          "Polar bear · Enter",
          2.25,
          "a"
        ],
        [
          "gmk_mz1_bearl",
          "Oso polar · Intro",
          "Polar bear · Enter",
          2.25,
          "a"
        ],
        [
          "gmk_mz1_spirit125",
          "Espíritu · 1.25u",
          "Spirit · 1.25u",
          1.25,
          "lower"
        ],
        [
          "gmk_mz1_spirit150",
          "Espíritu · 1.50u",
          "Spirit · 1.50u",
          1.5,
          "lower"
        ],
        [
          "gmk_mz1_orb125",
          "Ola circular · 1.25u",
          "Circular wave · 1.25u",
          1.25,
          "lower"
        ],
        [
          "gmk_mz1_water",
          "Agua · 水",
          "Water · 水",
          1,
          "lower"
        ]
      ]
    }
  ],
  "GMK Bento": [
    {
      "es": "Bento R2 · Salmon",
      "en": "Bento R2 · Salmon",
      "source": "https://dailyclack.com/products/gmk-bento-round-2",
      "image": "https://cdn.shopify.com/s/files/1/1674/0405/files/Bento-round-2_kit-novelties_2048x2048.png?v=1596424411",
      "keys": [
        [
          "gmk_bento_0_r1_vert",
          "Símbolo vertical",
          "Vertical glyph",
          1,
          "top"
        ],
        [
          "gmk_bento_0_r1_cross",
          "Cruz",
          "Cross",
          1,
          "top"
        ],
        [
          "gmk_bento_0_r1_horiz",
          "Símbolo horizontal",
          "Horizontal glyph",
          1,
          "top"
        ],
        [
          "gmk_bento_0_r1_noodle",
          "Cuenco de fideos",
          "Noodle bowl",
          1,
          "top"
        ],
        [
          "gmk_bento_0_r1_tiles",
          "Azulejos",
          "Tiles",
          1,
          "top"
        ],
        [
          "gmk_bento_0_r2_cross",
          "Cruz",
          "Cross",
          1,
          "q"
        ],
        [
          "gmk_bento_0_r2_plate",
          "Plato",
          "Plate",
          1,
          "q"
        ],
        [
          "gmk_bento_0_r2_torii",
          "Torii",
          "Torii",
          1,
          "q"
        ],
        [
          "gmk_bento_0_r3_circle",
          "Plato redondo",
          "Round plate",
          1,
          "a"
        ],
        [
          "gmk_bento_0_r3_cross",
          "Cruz",
          "Cross",
          1,
          "a"
        ],
        [
          "gmk_bento_0_r3_shrimp",
          "Gamba",
          "Shrimp",
          1,
          "a"
        ],
        [
          "gmk_bento_0_r3_enter",
          "Bento y palillos · Intro",
          "Bento and chopsticks · Enter",
          2.25,
          "a"
        ],
        [
          "gmk_bento_0_r4_plate150a",
          "Plato y círculo",
          "Plate and circle",
          1.5,
          "lower"
        ],
        [
          "gmk_bento_0_r4_plate150b",
          "Plato y círculo",
          "Plate and circle",
          1.5,
          "lower"
        ],
        [
          "gmk_bento_0_r4_plate125a",
          "Círculo y plato",
          "Circle and plate",
          1.25,
          "lower"
        ],
        [
          "gmk_bento_0_r4_plate125b",
          "Círculo y plato",
          "Circle and plate",
          1.25,
          "lower"
        ],
        [
          "gmk_bento_0_r4_circ1",
          "Símbolo vertical",
          "Vertical glyph",
          1,
          "lower"
        ],
        [
          "gmk_bento_0_r4_tiles",
          "Azulejos",
          "Tiles",
          1,
          "lower"
        ]
      ]
    },
    {
      "es": "Bento R2 · Seafood",
      "en": "Bento R2 · Seafood",
      "source": "https://dailyclack.com/products/gmk-bento-round-2",
      "image": "https://cdn.shopify.com/s/files/1/1674/0405/files/Bento-round-2_kit-novelties_2048x2048.png?v=1596424411",
      "keys": [
        [
          "gmk_bento_1_r1_vert",
          "Símbolo vertical",
          "Vertical glyph",
          1,
          "top"
        ],
        [
          "gmk_bento_1_r1_cross",
          "Cruz",
          "Cross",
          1,
          "top"
        ],
        [
          "gmk_bento_1_r1_horiz",
          "Símbolo horizontal",
          "Horizontal glyph",
          1,
          "top"
        ],
        [
          "gmk_bento_1_r1_noodle",
          "Cuenco de fideos",
          "Noodle bowl",
          1,
          "top"
        ],
        [
          "gmk_bento_1_r1_tiles",
          "Azulejos",
          "Tiles",
          1,
          "top"
        ],
        [
          "gmk_bento_1_r2_cross",
          "Cruz",
          "Cross",
          1,
          "q"
        ],
        [
          "gmk_bento_1_r2_plate",
          "Plato",
          "Plate",
          1,
          "q"
        ],
        [
          "gmk_bento_1_r2_torii",
          "Torii",
          "Torii",
          1,
          "q"
        ],
        [
          "gmk_bento_1_r3_circle",
          "Plato redondo",
          "Round plate",
          1,
          "a"
        ],
        [
          "gmk_bento_1_r3_cross",
          "Cruz",
          "Cross",
          1,
          "a"
        ],
        [
          "gmk_bento_1_r3_shrimp",
          "Gamba",
          "Shrimp",
          1,
          "a"
        ],
        [
          "gmk_bento_1_r3_enter",
          "Bento y palillos · Intro",
          "Bento and chopsticks · Enter",
          2.25,
          "a"
        ],
        [
          "gmk_bento_1_r4_plate150a",
          "Plato y círculo",
          "Plate and circle",
          1.5,
          "lower"
        ],
        [
          "gmk_bento_1_r4_plate150b",
          "Plato y círculo",
          "Plate and circle",
          1.5,
          "lower"
        ],
        [
          "gmk_bento_1_r4_plate125a",
          "Círculo y plato",
          "Circle and plate",
          1.25,
          "lower"
        ],
        [
          "gmk_bento_1_r4_plate125b",
          "Círculo y plato",
          "Circle and plate",
          1.25,
          "lower"
        ],
        [
          "gmk_bento_1_r4_circ1",
          "Símbolo vertical",
          "Vertical glyph",
          1,
          "lower"
        ],
        [
          "gmk_bento_1_r4_tiles",
          "Azulejos",
          "Tiles",
          1,
          "lower"
        ]
      ]
    },
    {
      "es": "Bento R2 · RAMA (separadas)",
      "metal": true,
      "en": "Bento R2 · RAMA (separate)",
      "source": "https://en.zfrontier.com/products/in-stock-gmk-bento-r2",
      "image": "https://matrixzj.github.io/assets/images/gmk-keycaps/bentor2/kits_pics/rama-1.jpg",
      "keys": [
        [
          "gmk_bento_rama_o",
          "RAMA · Ō",
          "RAMA · Ō",
          1,
          "top"
        ],
        [
          "gmk_bento_rama_kanji",
          "RAMA · 弁当",
          "RAMA · 弁当",
          1,
          "top"
        ],
        [
          "gmk_bento_rama_waves",
          "RAMA · olas",
          "RAMA · waves",
          1,
          "top"
        ]
      ]
    }
  ],
  "GMK Godspeed": [
    {
      "es": "Godspeed CYL · Novelties",
      "en": "Godspeed CYL · Novelties",
      "source": "https://matrixzj.github.io/docs/gmk-keycaps/GodSpeed/#novelties",
      "image": "https://matrixzj.github.io/assets/images/gmk-keycaps/godspeed/kits_pics/novelties.jpg",
      "keys": [
        [
          "gmk_gs_orbit1",
          "Órbita",
          "Orbit",
          1,
          "top"
        ],
        [
          "gmk_gs_ship",
          "Nave",
          "Spaceship",
          1,
          "top"
        ],
        [
          "gmk_gs_planet0",
          "Cometa",
          "Comet",
          1,
          "top"
        ],
        [
          "gmk_gs_planet1",
          "Sol",
          "Sun",
          1,
          "top"
        ],
        [
          "gmk_gs_planet2",
          "Planeta con cráteres",
          "Cratered planet",
          1,
          "top"
        ],
        [
          "gmk_gs_planet3",
          "Planeta rayado",
          "Striped planet",
          1,
          "top"
        ],
        [
          "gmk_gs_planet4",
          "Anillos",
          "Rings",
          1,
          "top"
        ],
        [
          "gmk_gs_planet5",
          "Anillo vertical",
          "Vertical ring",
          1,
          "top"
        ],
        [
          "gmk_gs_planet6",
          "Gigante gaseoso",
          "Gas giant",
          1,
          "top"
        ],
        [
          "gmk_gs_planet7",
          "Planeta creciente",
          "Crescent planet",
          1,
          "top"
        ],
        [
          "gmk_gs_p0_224",
          "Planeta terrestre",
          "Terrestrial planet",
          1,
          "top"
        ],
        [
          "gmk_gs_p0_277",
          "Planeta terrestre",
          "Terrestrial planet",
          1,
          "top"
        ],
        [
          "gmk_gs_p1_224",
          "Luna",
          "Moon",
          1,
          "top"
        ],
        [
          "gmk_gs_p1_277",
          "Luna",
          "Moon",
          1,
          "top"
        ],
        [
          "gmk_gs_p2_224",
          "Planeta ondulado",
          "Wavy planet",
          1,
          "top"
        ],
        [
          "gmk_gs_p2_277",
          "Planeta ondulado",
          "Wavy planet",
          1,
          "top"
        ],
        [
          "gmk_gs_p3_224",
          "Gigante rayado",
          "Striped giant",
          1,
          "top"
        ],
        [
          "gmk_gs_p3_277",
          "Gigante rayado",
          "Striped giant",
          1,
          "top"
        ],
        [
          "gmk_gs_orbit_0",
          "Órbita",
          "Orbit",
          1,
          "q"
        ],
        [
          "gmk_gs_orbit_1",
          "Órbita",
          "Orbit",
          1,
          "a"
        ],
        [
          "gmk_gs_orbit_2",
          "Órbita",
          "Orbit",
          1,
          "lower"
        ],
        [
          "gmk_gs_orbit_3",
          "Órbita",
          "Orbit",
          1.25,
          "lower"
        ],
        [
          "gmk_gs_orbit_4",
          "Órbita",
          "Orbit",
          1.5,
          "lower"
        ],
        [
          "gmk_gs_nav_0",
          "Retícula",
          "Reticle",
          1,
          "lower"
        ],
        [
          "gmk_gs_nav_1",
          "Alerta triangular",
          "Triangle warning",
          1,
          "lower"
        ],
        [
          "gmk_gs_nav_2",
          "Antena",
          "Antenna",
          1,
          "lower"
        ],
        [
          "gmk_gs_nav_3",
          "Triángulos",
          "Triangles",
          1,
          "lower"
        ]
      ]
    }
  ],
  "GMK Laser": [
    {
      "es": "Laser R1 · Mitowaves",
      "en": "Laser R1 · Mitowaves",
      "source": "https://geekhack.org/index.php?topic=89079.0",
      "image": "https://matrixzj.github.io/assets/images/gmk-keycaps/laser/kits_pics/mitowaves.jpg",
      "keys": [
        [
          "gmk_ls_sun",
          "Sol retro",
          "Retro sunset",
          1,
          "top"
        ],
        [
          "gmk_ls_visor",
          "Visor",
          "Visor",
          1,
          "top"
        ],
        [
          "gmk_ls_dex",
          "DEX",
          "DEX",
          1,
          "top"
        ],
        [
          "gmk_ls_circuit",
          "Circuito",
          "Circuit",
          1,
          "top"
        ],
        [
          "gmk_ls_noodle",
          "Cuenco de fideos",
          "Noodle bowl",
          1,
          "top"
        ],
        [
          "gmk_ls_skull",
          "Calavera",
          "Skull",
          1,
          "top"
        ],
        [
          "gmk_ls_btc",
          "Bitcoin",
          "Bitcoin",
          1,
          "top"
        ],
        [
          "gmk_ls_ray",
          "Destello láser",
          "Laser flare",
          1,
          "top"
        ],
        [
          "gmk_ls_bio",
          "Riesgo biológico",
          "Biohazard",
          1,
          "top"
        ],
        [
          "gmk_ls_face",
          "Cara y barras",
          "Face and bars",
          1,
          "top"
        ],
        [
          "gmk_ls_diamond",
          "Rombo",
          "Diamond",
          1,
          "top"
        ],
        [
          "gmk_ls_pill",
          "Cápsula",
          "Capsule",
          1,
          "top"
        ],
        [
          "gmk_ls_maze",
          "Laberinto",
          "Maze",
          1,
          "top"
        ],
        [
          "gmk_ls_stick",
          "Palanca",
          "Joystick",
          1,
          "top"
        ],
        [
          "gmk_ls_trigger",
          "Texto Trigger",
          "Trigger text",
          1,
          "top"
        ],
        [
          "gmk_ls_tape",
          "Casete",
          "Cassette",
          1,
          "top"
        ],
        [
          "gmk_ls_011",
          "011",
          "011",
          1,
          "top"
        ],
        [
          "gmk_ls_glasses",
          "Gafas",
          "Glasses",
          1,
          "top"
        ],
        [
          "gmk_ls_rad",
          "RAD!",
          "RAD!",
          1,
          "top"
        ],
        [
          "gmk_ls_net",
          "Tres nodos",
          "Three nodes",
          1,
          "top"
        ],
        [
          "gmk_ls_loop",
          "Cuatro anillos",
          "Four rings",
          1,
          "top"
        ],
        [
          "gmk_ls_bird",
          "Pájaro de origami",
          "Origami bird",
          1,
          "top"
        ],
        [
          "gmk_ls_suninv",
          "Sol retro · inverso",
          "Retro sunset · inverse",
          1,
          "top"
        ],
        [
          "gmk_ls_esc",
          "Esc amarillo",
          "Yellow Esc",
          1,
          "top"
        ],
        [
          "gmk_ls_q_bird",
          "Pájaro de origami",
          "Origami bird",
          1,
          "q"
        ],
        [
          "gmk_ls_wasd_w",
          "W",
          "W",
          1,
          "q"
        ],
        [
          "gmk_ls_wasd_a",
          "A",
          "A",
          1,
          "a"
        ],
        [
          "gmk_ls_wasd_s",
          "S",
          "S",
          1,
          "a"
        ],
        [
          "gmk_ls_wasd_d",
          "D",
          "D",
          1,
          "a"
        ],
        [
          "gmk_ls_a_noodle",
          "Cuenco de fideos",
          "Noodle bowl",
          1,
          "a"
        ],
        [
          "gmk_ls_arr_0",
          "Flecha Izquierda",
          "Arrow Left",
          1,
          "lower"
        ],
        [
          "gmk_ls_arr_1",
          "Flecha Arriba",
          "Arrow Up",
          1,
          "lower"
        ],
        [
          "gmk_ls_arr_2",
          "Flecha Derecha",
          "Arrow Right",
          1,
          "lower"
        ],
        [
          "gmk_ls_arr_3",
          "Flecha Abajo",
          "Arrow Down",
          1,
          "lower"
        ],
        [
          "gmk_ls_r4_sun",
          "Sol retro",
          "Retro sunset",
          1,
          "lower"
        ],
        [
          "gmk_ls_r4_88",
          "88 digital",
          "Digital 88",
          1.25,
          "lower"
        ],
        [
          "gmk_ls_r4_car",
          "Coche deportivo",
          "Sports car",
          1.25,
          "lower"
        ]
      ]
    },
    {
      "es": "Laser R2 · Novelties",
      "en": "Laser R2 · Novelties",
      "source": "https://mitormk.wordpress.com/2020/07/31/gmk-laser-2-last-24h-to-pre-order-99-and-110/",
      "image": "https://matrixzj.github.io/assets/images/gmk-keycaps/laserr2/kits_pics/novelties.jpg",
      "keys": [
        [
          "gmk_ls2_sun",
          "Sol retro",
          "Retro sunset",
          1,
          "top"
        ],
        [
          "gmk_ls2_visor",
          "Visor",
          "Visor",
          1,
          "top"
        ],
        [
          "gmk_ls2_dex",
          "DEX",
          "DEX",
          1,
          "top"
        ],
        [
          "gmk_ls2_circuit",
          "Circuito",
          "Circuit",
          1,
          "top"
        ],
        [
          "gmk_ls2_noodle",
          "Cuenco de fideos",
          "Noodle bowl",
          1,
          "top"
        ],
        [
          "gmk_ls2_skull",
          "Calavera",
          "Skull",
          1,
          "top"
        ],
        [
          "gmk_ls2_btc",
          "Bitcoin",
          "Bitcoin",
          1,
          "top"
        ],
        [
          "gmk_ls2_ray",
          "Destello láser",
          "Laser flare",
          1,
          "top"
        ],
        [
          "gmk_ls2_bio",
          "Riesgo biológico",
          "Biohazard",
          1,
          "top"
        ],
        [
          "gmk_ls2_face",
          "Cara y barras",
          "Face and bars",
          1,
          "top"
        ],
        [
          "gmk_ls2_diamond",
          "Rombo",
          "Diamond",
          1,
          "top"
        ],
        [
          "gmk_ls2_pill",
          "Cápsula",
          "Capsule",
          1,
          "top"
        ],
        [
          "gmk_ls2_maze",
          "Laberinto",
          "Maze",
          1,
          "top"
        ],
        [
          "gmk_ls2_stick",
          "Palanca",
          "Joystick",
          1,
          "top"
        ],
        [
          "gmk_ls2_trigger",
          "Texto Trigger",
          "Trigger text",
          1,
          "top"
        ],
        [
          "gmk_ls2_tape",
          "Casete",
          "Cassette",
          1,
          "top"
        ],
        [
          "gmk_ls2_helmet",
          "Casco",
          "Helmet",
          1,
          "top"
        ],
        [
          "gmk_ls2_glasses",
          "Gafas",
          "Glasses",
          1,
          "top"
        ],
        [
          "gmk_ls2_rad",
          "RAD!",
          "RAD!",
          1,
          "top"
        ],
        [
          "gmk_ls2_net",
          "Tres nodos",
          "Three nodes",
          1,
          "top"
        ],
        [
          "gmk_ls2_loop",
          "Cuatro anillos",
          "Four rings",
          1,
          "top"
        ],
        [
          "gmk_ls2_bird",
          "Pájaro de origami",
          "Origami bird",
          1,
          "top"
        ],
        [
          "gmk_ls2_suninv",
          "Sol retro · inverso",
          "Retro sunset · inverse",
          1,
          "top"
        ],
        [
          "gmk_ls2_esc",
          "Esc amarillo",
          "Yellow Esc",
          1,
          "top"
        ],
        [
          "gmk_ls2_q_ray",
          "Destello láser",
          "Laser flare",
          1,
          "q"
        ],
        [
          "gmk_ls2_q_bird",
          "Pájaro de origami",
          "Origami bird",
          1,
          "q"
        ],
        [
          "gmk_ls2_a_ray",
          "Destello láser",
          "Laser flare",
          1,
          "a"
        ],
        [
          "gmk_ls2_a_noodle",
          "Cuenco de fideos",
          "Noodle bowl",
          1,
          "a"
        ],
        [
          "gmk_ls2_wasd_w",
          "W",
          "W",
          1,
          "q"
        ],
        [
          "gmk_ls2_wasd_a",
          "A",
          "A",
          1,
          "a"
        ],
        [
          "gmk_ls2_wasd_s",
          "S",
          "S",
          1,
          "a"
        ],
        [
          "gmk_ls2_wasd_d",
          "D",
          "D",
          1,
          "a"
        ],
        [
          "gmk_ls2_arr_0",
          "Flecha Arriba",
          "Arrow Up",
          1,
          "lower"
        ],
        [
          "gmk_ls2_arr_1",
          "Flecha Izquierda",
          "Arrow Left",
          1,
          "lower"
        ],
        [
          "gmk_ls2_arr_2",
          "Flecha Abajo",
          "Arrow Down",
          1,
          "lower"
        ],
        [
          "gmk_ls2_arr_3",
          "Flecha Derecha",
          "Arrow Right",
          1,
          "lower"
        ],
        [
          "gmk_ls2_r4_noodle",
          "Cuenco de fideos",
          "Noodle bowl",
          1,
          "lower"
        ],
        [
          "gmk_ls2_r4_sun",
          "Sol retro",
          "Retro sunset",
          1,
          "lower"
        ],
        [
          "gmk_ls2_r4_88",
          "88 digital",
          "Digital 88",
          1.25,
          "lower"
        ],
        [
          "gmk_ls2_r4_car",
          "Coche deportivo",
          "Sports car",
          1.25,
          "lower"
        ]
      ]
    }
  ],
  "GMK Red Samurai": [
    {
      "es": "Red Samurai · Novelties",
      "en": "Red Samurai · Novelties",
      "source": "https://geekhack.org/index.php?topic=106928.0",
      "image": "https://matrixzj.github.io/assets/images/gmk-keycaps/redsamurair2/kits_pics/novelties.jpg",
      "keys": [
        [
          "gmk_sam_red_gold_helmet",
          "Kabuto",
          "Kabuto",
          1,
          "top"
        ],
        [
          "gmk_sam_red_gold_nin",
          "Kanji 忍",
          "忍 kanji",
          1,
          "top"
        ],
        [
          "gmk_sam_red_gold_sam",
          "Kanji 侍",
          "侍 kanji",
          1,
          "top"
        ],
        [
          "gmk_sam_red_gold_sun",
          "Sol",
          "Sun",
          1,
          "top"
        ],
        [
          "gmk_sam_red_helmet_accent",
          "Kabuto",
          "Kabuto",
          1,
          "top"
        ],
        [
          "gmk_sam_red_helmet_dark",
          "Kabuto",
          "Kabuto",
          1,
          "top"
        ],
        [
          "gmk_sam_red_sickle_accent",
          "Kama",
          "Kama",
          1,
          "top"
        ],
        [
          "gmk_sam_red_sickle_dark",
          "Kama",
          "Kama",
          1,
          "top"
        ],
        [
          "gmk_sam_red_dango_accent",
          "Dango",
          "Dango",
          1,
          "top"
        ],
        [
          "gmk_sam_red_dango_dark",
          "Dango",
          "Dango",
          1,
          "top"
        ],
        [
          "gmk_sam_red_blade_accent",
          "Shuriken",
          "Shuriken",
          1,
          "top"
        ],
        [
          "gmk_sam_red_blade_dark",
          "Shuriken",
          "Shuriken",
          1,
          "top"
        ],
        [
          "gmk_sam_red_kunai_accent",
          "Kunai",
          "Kunai",
          1,
          "top"
        ],
        [
          "gmk_sam_red_kunai_dark",
          "Kunai",
          "Kunai",
          1,
          "top"
        ],
        [
          "gmk_sam_red_triple_accent",
          "Tres shuriken",
          "Three shuriken",
          1,
          "top"
        ],
        [
          "gmk_sam_red_triple_dark",
          "Tres shuriken",
          "Three shuriken",
          1,
          "top"
        ],
        [
          "gmk_sam_red_quad_accent",
          "Shuriken curvo",
          "Curved shuriken",
          1,
          "top"
        ],
        [
          "gmk_sam_red_quad_dark",
          "Shuriken curvo",
          "Curved shuriken",
          1,
          "top"
        ],
        [
          "gmk_sam_red_orb",
          "Disco lunar",
          "Lunar disc",
          1,
          "top"
        ],
        [
          "gmk_sam_red_skull",
          "Calavera",
          "Skull",
          1,
          "top"
        ],
        [
          "gmk_sam_red_q_tomoe",
          "Tomoe en llamas",
          "Flaming tomoe",
          1,
          "q"
        ],
        [
          "gmk_sam_red_q_mask",
          "Insignia con picos",
          "Spiked badge",
          1.5,
          "q"
        ],
        [
          "gmk_sam_red_a_kama",
          "Kama anudada",
          "Tied kama",
          1,
          "a"
        ],
        [
          "gmk_sam_red_enter0",
          "Rombos · Intro",
          "Diamonds · Enter",
          2.25,
          "a"
        ],
        [
          "gmk_sam_red_enter1",
          "Katana · Intro",
          "Katana · Enter",
          2.25,
          "a"
        ],
        [
          "gmk_sam_red_enter2",
          "Rombos · Intro",
          "Diamonds · Enter",
          2.25,
          "a"
        ],
        [
          "gmk_sam_red_enter3",
          "Katana · Intro",
          "Katana · Enter",
          2.25,
          "a"
        ],
        [
          "gmk_sam_red_shift0",
          "Nube · Mayús",
          "Cloud · Shift",
          1.75,
          "lower"
        ],
        [
          "gmk_sam_red_shift1",
          "Nube · Mayús",
          "Cloud · Shift",
          2.25,
          "lower"
        ],
        [
          "gmk_sam_red_shift2",
          "Nube · Mayús",
          "Cloud · Shift",
          2.75,
          "lower"
        ],
        [
          "gmk_sam_red_wave",
          "Ola",
          "Wave",
          1,
          "lower"
        ],
        [
          "gmk_sam_red_cloud",
          "Nube",
          "Cloud",
          1,
          "lower"
        ],
        [
          "gmk_sam_red_arrow0",
          "Flecha Arriba",
          "Arrow Up",
          1,
          "lower"
        ],
        [
          "gmk_sam_red_arrow1",
          "Flecha Izquierda",
          "Arrow Left",
          1,
          "lower"
        ],
        [
          "gmk_sam_red_arrow2",
          "Flecha Abajo",
          "Arrow Down",
          1,
          "lower"
        ],
        [
          "gmk_sam_red_arrow3",
          "Flecha Derecha",
          "Arrow Right",
          1,
          "lower"
        ],
        [
          "gmk_sam_red_kanji0",
          "Kanji 忍",
          "忍 kanji",
          1.25,
          "lower"
        ],
        [
          "gmk_sam_red_kanji2",
          "Kanji 侍",
          "侍 kanji",
          1.5,
          "lower"
        ]
      ]
    },
    {
      "es": "Samurai · Novelties Text",
      "en": "Samurai · Novelties Text",
      "source": "https://geekhack.org/index.php?topic=106928.0",
      "image": "https://matrixzj.github.io/assets/images/gmk-keycaps/bluesamurai/kits_pics/novelties-text.jpg",
      "keys": [
        [
          "gmk_sam_text_oni0",
          "Oni",
          "Oni",
          1,
          "top"
        ],
        [
          "gmk_sam_text_tengu0",
          "Tengu",
          "Tengu",
          1,
          "top"
        ],
        [
          "gmk_sam_text_ghost0",
          "Ghost",
          "Ghost",
          1,
          "top"
        ],
        [
          "gmk_sam_text_oni1",
          "Oni",
          "Oni",
          1,
          "q"
        ],
        [
          "gmk_sam_text_tengu1",
          "Tengu",
          "Tengu",
          1,
          "q"
        ],
        [
          "gmk_sam_text_ghost1",
          "Ghost",
          "Ghost",
          1,
          "q"
        ],
        [
          "gmk_sam_text_oni2",
          "Oni",
          "Oni",
          1,
          "a"
        ],
        [
          "gmk_sam_text_tengu2",
          "Tengu",
          "Tengu",
          1,
          "a"
        ],
        [
          "gmk_sam_text_ghost2",
          "Ghost",
          "Ghost",
          1,
          "a"
        ],
        [
          "gmk_sam_text_oni3",
          "Oni",
          "Oni",
          1,
          "lower"
        ],
        [
          "gmk_sam_text_tengu3",
          "Tengu",
          "Tengu",
          1,
          "lower"
        ],
        [
          "gmk_sam_text_ghost3",
          "Ghost",
          "Ghost",
          1,
          "lower"
        ],
        [
          "gmk_sam_text_demon",
          "Demon",
          "Demon",
          1.5,
          "q"
        ],
        [
          "gmk_sam_text_human",
          "Human",
          "Human",
          1.5,
          "q"
        ],
        [
          "gmk_sam_text_shinigami0",
          "Shinigami",
          "Shinigami",
          2.25,
          "a"
        ],
        [
          "gmk_sam_text_shinigami1",
          "Shinigami",
          "Shinigami",
          2.25,
          "a"
        ],
        [
          "gmk_sam_text_shinigami2",
          "Shinigami",
          "Shinigami",
          2.25,
          "a"
        ],
        [
          "gmk_sam_text_dragon0",
          "Dragon",
          "Dragon",
          1.25,
          "lower"
        ],
        [
          "gmk_sam_text_corps0",
          "Corps",
          "Corps",
          1.25,
          "lower"
        ],
        [
          "gmk_sam_text_squad0",
          "Squad",
          "Squad",
          1.25,
          "lower"
        ],
        [
          "gmk_sam_text_captain0",
          "Captain",
          "Captain",
          1.25,
          "lower"
        ],
        [
          "gmk_sam_text_dragon1",
          "Dragon",
          "Dragon",
          1.5,
          "lower"
        ],
        [
          "gmk_sam_text_corps1",
          "Corps",
          "Corps",
          1.5,
          "lower"
        ],
        [
          "gmk_sam_text_squad1",
          "Squad",
          "Squad",
          1.5,
          "lower"
        ],
        [
          "gmk_sam_text_captain1",
          "Captain",
          "Captain",
          1.5,
          "lower"
        ]
      ]
    },
    {
      "es": "Red Samurai R1 · Novelties",
      "en": "Red Samurai R1 · Novelties",
      "source": "https://redsunsrmk.github.io/",
      "image": "https://redsunsrmk.github.io/images/redsamurai/rs_noveltieskit.png",
      "keys": [
        [
          "gmk_rs1_masked_red",
          "Samurái enmascarado",
          "Masked samurai",
          1,
          "top"
        ],
        [
          "gmk_rs1_masked_dark",
          "Samurái enmascarado",
          "Masked samurai",
          1,
          "top"
        ],
        [
          "gmk_rs1_ninja_red",
          "Kanji 忍者",
          "忍者 kanji",
          1,
          "top"
        ],
        [
          "gmk_rs1_ninja_dark",
          "Kanji 忍者",
          "忍者 kanji",
          1,
          "top"
        ],
        [
          "gmk_rs1_shuriken_red",
          "Tres shuriken",
          "Three shuriken",
          1,
          "top"
        ],
        [
          "gmk_rs1_shuriken_dark",
          "Tres shuriken",
          "Three shuriken",
          1,
          "top"
        ],
        [
          "gmk_rs1_fan_red",
          "Gunbai y kama",
          "Gunbai and kama",
          1,
          "top"
        ],
        [
          "gmk_rs1_fan_dark",
          "Gunbai y kama",
          "Gunbai and kama",
          1,
          "top"
        ],
        [
          "gmk_rs1_cloud_red",
          "Nube",
          "Cloud",
          1,
          "top"
        ],
        [
          "gmk_rs1_cloud_dark",
          "Nube",
          "Cloud",
          1,
          "top"
        ],
        [
          "gmk_rs1_armor_red",
          "Armadura y katanas",
          "Armour and katanas",
          1,
          "top"
        ],
        [
          "gmk_rs1_armor_dark",
          "Armadura y katanas",
          "Armour and katanas",
          1,
          "top"
        ],
        [
          "gmk_rs1_bksp",
          "Katanas · Retroceso",
          "Katana pair · Backspace",
          2,
          "top"
        ],
        [
          "gmk_rs1_q_bell",
          "Campana",
          "Bell",
          1,
          "q"
        ],
        [
          "gmk_rs1_viH",
          "H · Vim",
          "H · Vim",
          1,
          "a"
        ],
        [
          "gmk_rs1_viJ",
          "J · Vim",
          "J · Vim",
          1,
          "a"
        ],
        [
          "gmk_rs1_viK",
          "K · Vim",
          "K · Vim",
          1,
          "a"
        ],
        [
          "gmk_rs1_viL",
          "L · Vim",
          "L · Vim",
          1,
          "a"
        ],
        [
          "gmk_rs1_a_gold",
          "Katanas · Intro dorado",
          "Katana pair · Gold Enter",
          2.25,
          "a"
        ],
        [
          "gmk_rs1_a_dark",
          "Katanas · Intro",
          "Katana pair · Enter",
          2.25,
          "a"
        ],
        [
          "gmk_rs1_low_hack",
          "Hack",
          "Hack",
          1,
          "lower"
        ],
        [
          "gmk_rs1_kanji125",
          "Kanji 侍",
          "侍 kanji",
          1.25,
          "lower"
        ],
        [
          "gmk_rs1_kamon125",
          "Emblema",
          "Crest",
          1.25,
          "lower"
        ],
        [
          "gmk_rs1_kanji150",
          "Kanji 侍",
          "侍 kanji",
          1.5,
          "lower"
        ],
        [
          "gmk_rs1_kamon150",
          "Emblema",
          "Crest",
          1.5,
          "lower"
        ],
        [
          "gmk_rs1_arr0",
          "Flecha Arriba",
          "Arrow Up",
          1,
          "lower"
        ],
        [
          "gmk_rs1_arr1",
          "Flecha Izquierda",
          "Arrow Left",
          1,
          "lower"
        ],
        [
          "gmk_rs1_arr2",
          "Flecha Abajo",
          "Arrow Down",
          1,
          "lower"
        ],
        [
          "gmk_rs1_arr3",
          "Flecha Derecha",
          "Arrow Right",
          1,
          "lower"
        ]
      ]
    }
  ],
  "GMK Blue Samurai": [
    {
      "es": "Blue Samurai · Novelties",
      "en": "Blue Samurai · Novelties",
      "source": "https://geekhack.org/index.php?topic=106928.0",
      "image": "https://matrixzj.github.io/assets/images/gmk-keycaps/bluesamurai/kits_pics/novelties.jpg",
      "keys": [
        [
          "gmk_sam_blue_gold_nin",
          "Kanji 忍",
          "忍 kanji",
          1,
          "top"
        ],
        [
          "gmk_sam_blue_gold_sam",
          "Kanji 侍",
          "侍 kanji",
          1,
          "top"
        ],
        [
          "gmk_sam_blue_gold_moon",
          "Luna creciente",
          "Crescent moon",
          1,
          "top"
        ],
        [
          "gmk_sam_blue_blade_accent",
          "Shuriken",
          "Shuriken",
          1,
          "top"
        ],
        [
          "gmk_sam_blue_blade_dark",
          "Shuriken",
          "Shuriken",
          1,
          "top"
        ],
        [
          "gmk_sam_blue_kunai_accent",
          "Kunai",
          "Kunai",
          1,
          "top"
        ],
        [
          "gmk_sam_blue_kunai_dark",
          "Kunai",
          "Kunai",
          1,
          "top"
        ],
        [
          "gmk_sam_blue_triple_accent",
          "Tres shuriken",
          "Three shuriken",
          1,
          "top"
        ],
        [
          "gmk_sam_blue_triple_dark",
          "Tres shuriken",
          "Three shuriken",
          1,
          "top"
        ],
        [
          "gmk_sam_blue_quad_accent",
          "Shuriken curvo",
          "Curved shuriken",
          1,
          "top"
        ],
        [
          "gmk_sam_blue_quad_dark",
          "Shuriken curvo",
          "Curved shuriken",
          1,
          "top"
        ],
        [
          "gmk_sam_blue_moon",
          "Luna creciente",
          "Crescent moon",
          1,
          "top"
        ],
        [
          "gmk_sam_blue_orb",
          "Disco lunar",
          "Lunar disc",
          1,
          "top"
        ],
        [
          "gmk_sam_blue_q_blade",
          "Shuriken",
          "Shuriken",
          1,
          "q"
        ],
        [
          "gmk_sam_blue_a_kunai",
          "Kunai",
          "Kunai",
          1,
          "a"
        ],
        [
          "gmk_sam_blue_a_three",
          "Tres shuriken",
          "Three shuriken",
          1,
          "a"
        ],
        [
          "gmk_sam_blue_enter0",
          "Rombos · Intro",
          "Diamonds · Enter",
          2.25,
          "a"
        ],
        [
          "gmk_sam_blue_enter1",
          "Rombos · Intro",
          "Diamonds · Enter",
          2.25,
          "a"
        ],
        [
          "gmk_sam_blue_enter2",
          "Katana · Intro",
          "Katana · Enter",
          2.25,
          "a"
        ],
        [
          "gmk_sam_blue_shift0",
          "Cuadros · Mayús",
          "Checkers · Shift",
          1.75,
          "lower"
        ],
        [
          "gmk_sam_blue_shift1",
          "Nube · Mayús",
          "Cloud · Shift",
          1.75,
          "lower"
        ],
        [
          "gmk_sam_blue_shift2",
          "Nube · Mayús",
          "Cloud · Shift",
          2.25,
          "lower"
        ],
        [
          "gmk_sam_blue_shift3",
          "Cuadros · Mayús",
          "Checkers · Shift",
          2.25,
          "lower"
        ],
        [
          "gmk_sam_blue_shift4",
          "Nube · Mayús",
          "Cloud · Shift",
          2.75,
          "lower"
        ],
        [
          "gmk_sam_blue_low0",
          "Shuriken curvo",
          "Curved shuriken",
          1,
          "lower"
        ],
        [
          "gmk_sam_blue_low1",
          "Calavera",
          "Skull",
          1,
          "lower"
        ],
        [
          "gmk_sam_blue_low2",
          "Tomoe",
          "Tomoe",
          1,
          "lower"
        ],
        [
          "gmk_sam_blue_triarrow0",
          "Triángulo Arriba",
          "Triangle Up",
          1,
          "lower"
        ],
        [
          "gmk_sam_blue_triarrow1",
          "Triángulo Izquierda",
          "Triangle Left",
          1,
          "lower"
        ],
        [
          "gmk_sam_blue_triarrow2",
          "Triángulo Abajo",
          "Triangle Down",
          1,
          "lower"
        ],
        [
          "gmk_sam_blue_triarrow3",
          "Triángulo Derecha",
          "Triangle Right",
          1,
          "lower"
        ],
        [
          "gmk_sam_blue_arrow0",
          "Flecha Arriba",
          "Arrow Up",
          1,
          "lower"
        ],
        [
          "gmk_sam_blue_arrow1",
          "Flecha Izquierda",
          "Arrow Left",
          1,
          "lower"
        ],
        [
          "gmk_sam_blue_arrow2",
          "Flecha Abajo",
          "Arrow Down",
          1,
          "lower"
        ],
        [
          "gmk_sam_blue_arrow3",
          "Flecha Derecha",
          "Arrow Right",
          1,
          "lower"
        ],
        [
          "gmk_sam_blue_kanji0",
          "Kanji 忍",
          "忍 kanji",
          1.25,
          "lower"
        ],
        [
          "gmk_sam_blue_kanji2",
          "Kanji 侍",
          "侍 kanji",
          1.5,
          "lower"
        ]
      ]
    },
    {
      "es": "Samurai · Novelties Text",
      "en": "Samurai · Novelties Text",
      "source": "https://geekhack.org/index.php?topic=106928.0",
      "image": "https://matrixzj.github.io/assets/images/gmk-keycaps/bluesamurai/kits_pics/novelties-text.jpg",
      "keys": [
        [
          "gmk_sam_text_oni0",
          "Oni",
          "Oni",
          1,
          "top"
        ],
        [
          "gmk_sam_text_tengu0",
          "Tengu",
          "Tengu",
          1,
          "top"
        ],
        [
          "gmk_sam_text_ghost0",
          "Ghost",
          "Ghost",
          1,
          "top"
        ],
        [
          "gmk_sam_text_oni1",
          "Oni",
          "Oni",
          1,
          "q"
        ],
        [
          "gmk_sam_text_tengu1",
          "Tengu",
          "Tengu",
          1,
          "q"
        ],
        [
          "gmk_sam_text_ghost1",
          "Ghost",
          "Ghost",
          1,
          "q"
        ],
        [
          "gmk_sam_text_oni2",
          "Oni",
          "Oni",
          1,
          "a"
        ],
        [
          "gmk_sam_text_tengu2",
          "Tengu",
          "Tengu",
          1,
          "a"
        ],
        [
          "gmk_sam_text_ghost2",
          "Ghost",
          "Ghost",
          1,
          "a"
        ],
        [
          "gmk_sam_text_oni3",
          "Oni",
          "Oni",
          1,
          "lower"
        ],
        [
          "gmk_sam_text_tengu3",
          "Tengu",
          "Tengu",
          1,
          "lower"
        ],
        [
          "gmk_sam_text_ghost3",
          "Ghost",
          "Ghost",
          1,
          "lower"
        ],
        [
          "gmk_sam_text_demon",
          "Demon",
          "Demon",
          1.5,
          "q"
        ],
        [
          "gmk_sam_text_human",
          "Human",
          "Human",
          1.5,
          "q"
        ],
        [
          "gmk_sam_text_shinigami0",
          "Shinigami",
          "Shinigami",
          2.25,
          "a"
        ],
        [
          "gmk_sam_text_shinigami1",
          "Shinigami",
          "Shinigami",
          2.25,
          "a"
        ],
        [
          "gmk_sam_text_shinigami2",
          "Shinigami",
          "Shinigami",
          2.25,
          "a"
        ],
        [
          "gmk_sam_text_dragon0",
          "Dragon",
          "Dragon",
          1.25,
          "lower"
        ],
        [
          "gmk_sam_text_corps0",
          "Corps",
          "Corps",
          1.25,
          "lower"
        ],
        [
          "gmk_sam_text_squad0",
          "Squad",
          "Squad",
          1.25,
          "lower"
        ],
        [
          "gmk_sam_text_captain0",
          "Captain",
          "Captain",
          1.25,
          "lower"
        ],
        [
          "gmk_sam_text_dragon1",
          "Dragon",
          "Dragon",
          1.5,
          "lower"
        ],
        [
          "gmk_sam_text_corps1",
          "Corps",
          "Corps",
          1.5,
          "lower"
        ],
        [
          "gmk_sam_text_squad1",
          "Squad",
          "Squad",
          1.5,
          "lower"
        ],
        [
          "gmk_sam_text_captain1",
          "Captain",
          "Captain",
          1.5,
          "lower"
        ]
      ]
    }
  ],
  "GMK 8008": [
    {
      "es": "8008 · Omniikari (separada)",
      "en": "8008 · Omniikari (separate)",
      "source": "https://omnitype.com/products/gmk-8008-2-novelty-cap",
      "image": "https://cdn.shopify.com/s/files/1/0054/0878/4458/products/image_4563fa7f-7934-4219-bc6b-74114169774d.jpg?v=1665456679",
      "keys": [
        [
          "gmk_8008_omniikari",
          "Omniikari · rosa",
          "Omniikari · pink",
          1,
          "top"
        ]
      ]
    },
    {
      "es": "80082 · RAMA X (separadas)",
      "en": "80082 · RAMA X (separate)",
      "source": "https://oblotzky.industries/products/gmk-cyl-80082",
      "image": "https://matrixzj.github.io/assets/images/gmk-keycaps/80082/kits_pics/rama-pink.png",
      "keys": [
        [
          "gmk_8008_rama_p",
          "RAMA X · rosa",
          "RAMA X · pink",
          1,
          "top"
        ],
        [
          "gmk_8008_rama_b",
          "RAMA X · BL00",
          "RAMA X · BL00",
          1,
          "top"
        ]
      ]
    }
  ],
  "GMK Taro": [
    {
      "en": "Side Snacks · Taro R2",
      "es": "Side Snacks · Taro R2",
      "source": "https://geekhack.org/index.php?topic=104934.0",
      "keys": [
        [
          "taro_top_0_0",
          "Vaso inclinado · morado oscuro",
          "Tilted cup · dark purple",
          1,
          "top"
        ],
        [
          "taro_top_0_1",
          "Vaso inclinado · lavanda",
          "Tilted cup · lavender",
          1,
          "top"
        ],
        [
          "taro_top_0_2",
          "Vaso inclinado · turquesa",
          "Tilted cup · teal",
          1,
          "top"
        ],
        [
          "taro_top_0_3",
          "Vaso inclinado · amarillo",
          "Tilted cup · yellow",
          1,
          "top"
        ],
        [
          "taro_top_1_0",
          "Tres perlas · morado oscuro",
          "Three pearls · dark purple",
          1,
          "top"
        ],
        [
          "taro_top_1_1",
          "Tres perlas · lavanda",
          "Three pearls · lavender",
          1,
          "top"
        ],
        [
          "taro_top_1_2",
          "Tres perlas · turquesa",
          "Three pearls · teal",
          1,
          "top"
        ],
        [
          "taro_top_1_3",
          "Tres perlas · amarillo",
          "Three pearls · yellow",
          1,
          "top"
        ],
        [
          "taro_top_2_0",
          "Vaso recto · morado oscuro",
          "Upright cup · dark purple",
          1,
          "top"
        ],
        [
          "taro_top_2_1",
          "Vaso recto · lavanda",
          "Upright cup · lavender",
          1,
          "top"
        ],
        [
          "taro_top_2_2",
          "Vaso recto · turquesa",
          "Upright cup · teal",
          1,
          "top"
        ],
        [
          "taro_top_2_3",
          "Vaso recto · amarillo",
          "Upright cup · yellow",
          1,
          "top"
        ],
        [
          "taro_q_230",
          "Helado",
          "Ice cream",
          1,
          "q"
        ],
        [
          "taro_q_285",
          "Tres perlas",
          "Three pearls",
          1,
          "q"
        ],
        [
          "taro_a_230",
          "Gofre",
          "Waffle",
          1,
          "a"
        ],
        [
          "taro_a_285",
          "Perlas",
          "Pearls",
          1,
          "a"
        ],
        [
          "taro_lower_230",
          "Pastel de pez",
          "Fish pastry",
          1,
          "lower"
        ],
        [
          "taro_lower_cup_0",
          "Vaso de boba",
          "Bubble tea cup",
          1.25,
          "lower"
        ],
        [
          "taro_lower_cup_2",
          "Vaso de boba",
          "Bubble tea cup",
          1,
          "lower"
        ]
      ],
      "image": "https://i.imgur.com/94giOPr.jpg"
    }
  ],
  "GMK Tako": [
    {
      "en": "Tako · Novelties",
      "es": "Tako · Novelties",
      "source": "https://oblotzky.industries/products/gmk-cyl-tako",
      "keys": [
        [
          "tako_eye1",
          "Cara · ojos juntos",
          "Face · close eyes",
          1,
          "top"
        ],
        [
          "tako_eye2",
          "Cara · dorada",
          "Face · gold",
          1,
          "top"
        ],
        [
          "tako_kanji",
          "Kanji de pulpo",
          "Octopus kanji",
          1,
          "top"
        ],
        [
          "tako_kanjig",
          "Kanji de pulpo · dorado",
          "Octopus kanji · gold",
          1,
          "top"
        ],
        [
          "tako_bonksp",
          "Bonkspace",
          "Bonkspace",
          2,
          "top"
        ],
        [
          "tako_eyeq",
          "Cara · ojos abiertos",
          "Face · open eyes",
          1,
          "q"
        ],
        [
          "tako_bonk",
          "Bonk",
          "Bonk",
          1.5,
          "q"
        ],
        [
          "tako_eyea",
          "Cara · ojos cerrados",
          "Face · closed eyes",
          1,
          "a"
        ],
        [
          "tako_tent",
          "Tentáculo · morado",
          "Tentacle · purple",
          2.25,
          "a"
        ],
        [
          "tako_tentg",
          "Tentáculo · dorado",
          "Tentacle · gold",
          2.25,
          "a"
        ],
        [
          "tako_eyel",
          "Cara · ojos curvos",
          "Face · curved eyes",
          1,
          "lower"
        ],
        [
          "tako_eyelu",
          "Cara · ojos en U",
          "Face · U-shaped eyes",
          1,
          "lower"
        ],
        [
          "tako_text1",
          "Tako",
          "Tako",
          1,
          "lower"
        ],
        [
          "tako_text125",
          "Tako",
          "Tako",
          1.25,
          "lower"
        ],
        [
          "tako_spiral125",
          "Espiral de tentáculos",
          "Tentacle spiral",
          1.25,
          "lower"
        ],
        [
          "tako_spiral15",
          "Espiral de tentáculos",
          "Tentacle spiral",
          1.5,
          "lower"
        ]
      ],
      "image": "https://cdn.shopify.com/s/files/1/0335/2087/7700/files/gmk_cyl_tako_kit_03_novelties.jpg?v=1725486325"
    }
  ],
  "GMK Nautilus": [
    {
      "en": "Nautilus 2 · Novelties",
      "es": "Nautilus 2 · Novelties",
      "source": "https://zambumon.com/portfolio/nautilus-2/",
      "keys": [
        [
          "naut_compyt",
          "Rosa de los vientos · amarilla",
          "Compass rose · yellow",
          1,
          "top"
        ],
        [
          "naut_compbt",
          "Rosa de los vientos · azul",
          "Compass rose · navy",
          1,
          "top"
        ],
        [
          "naut_squidyt",
          "Cefalópodo · amarillo",
          "Cephalopod · yellow",
          2.25,
          "a"
        ],
        [
          "naut_squidbt",
          "Cefalópodo · azul",
          "Cephalopod · navy",
          2.25,
          "a"
        ],
        [
          "naut_j1",
          "Jules",
          "Jules",
          1,
          "lower"
        ],
        [
          "naut_v1",
          "Verne",
          "Verne",
          1,
          "lower"
        ],
        [
          "naut_j125",
          "Jules",
          "Jules",
          1.25,
          "lower"
        ],
        [
          "naut_v125",
          "Verne",
          "Verne",
          1.25,
          "lower"
        ],
        [
          "naut_compbl",
          "Rosa de los vientos · azul",
          "Compass rose · navy",
          1,
          "lower"
        ],
        [
          "naut_compbl125",
          "Rosa de los vientos · azul",
          "Compass rose · navy",
          1.25,
          "lower"
        ]
      ],
      "image": "https://zambumon.com/wp-content/uploads/2020/02/zmb-gmk_nautilus_2_kit_06_novelties-portfolio-1.jpg"
    }
  ],
  "GMK Metropolis": [
    {
      "en": "Signs · Metropolis R2",
      "es": "Signs · Metropolis R2",
      "source": "https://novelkeys.com/products/gmk-cyl-metropolis-r2-keycaps",
      "keys": [
        [
          "metro_nav",
          "Flecha diagonal punteada",
          "Dotted diagonal arrow",
          1,
          "top"
        ],
        [
          "metro_bksp",
          "Retroceso punteado",
          "Dotted Backspace",
          2,
          "top"
        ],
        [
          "metro_tab",
          "Tabulador punteado",
          "Dotted Tab",
          1.5,
          "q"
        ],
        [
          "metro_back",
          "Flecha izquierda punteada",
          "Dotted left arrow",
          1.5,
          "q"
        ],
        [
          "metro_enter",
          "Intro escalonado",
          "Stepped Enter",
          2.25,
          "a"
        ],
        [
          "metro_arc125",
          "Arco punteado",
          "Dotted arc",
          1.25,
          "lower"
        ],
        [
          "metro_arc15",
          "Arco punteado",
          "Dotted arc",
          1.5,
          "lower"
        ],
        [
          "metro_pipe225",
          "Línea punteada",
          "Dotted line",
          2.25,
          "lower"
        ],
        [
          "metro_pipe175",
          "Línea punteada",
          "Dotted line",
          1.75,
          "lower"
        ],
        [
          "metro_top_654",
          "Círculo turquesa",
          "Teal ring",
          1,
          "top"
        ],
        [
          "metro_top_712",
          "Círculo amarillo",
          "Yellow ring",
          1,
          "top"
        ],
        [
          "metro_top_771",
          "Círculo rojo",
          "Red ring",
          1,
          "top"
        ],
        [
          "metro_top_830",
          "Diana",
          "Target",
          1,
          "top"
        ],
        [
          "metro_top_888",
          "Arco",
          "Arc",
          1,
          "top"
        ],
        [
          "metro_top_947",
          "Círculo tachado",
          "Slashed ring",
          1,
          "top"
        ],
        [
          "metro_q_654",
          "Círculo turquesa",
          "Teal ring",
          1,
          "q"
        ],
        [
          "metro_q_712",
          "Diana",
          "Target",
          1,
          "q"
        ],
        [
          "metro_a_654",
          "Círculo amarillo",
          "Yellow ring",
          1,
          "a"
        ],
        [
          "metro_a_712",
          "Arco",
          "Arc",
          1,
          "a"
        ],
        [
          "metro_lower_654",
          "Círculo rojo",
          "Red ring",
          1,
          "lower"
        ],
        [
          "metro_lower_712",
          "Círculo tachado",
          "Slashed ring",
          1,
          "lower"
        ]
      ],
      "image": "https://cdn.shopify.com/s/files/1/3099/8088/products/Signs.png?v=1673910266"
    }
  ],
  "GMK Jamon": [
    {
      "en": "Novelties · Jamón 2",
      "es": "Novelties · Jamón 2",
      "source": "https://zambumon.com/jamon-2/",
      "keys": [
        [
          "jamon_esc",
          "Esc · negro",
          "Esc · black",
          1,
          "top"
        ],
        [
          "jamon_acorn",
          "Bellota",
          "Acorn",
          1,
          "top"
        ],
        [
          "jamon_pig",
          "Cerdo · negro",
          "Pig · black",
          1,
          "top"
        ],
        [
          "jamon_shank",
          "Pata de jamón",
          "Ham shank",
          1,
          "top"
        ],
        [
          "jamon_bacon",
          "Bacon · rojo",
          "Bacon · red",
          1,
          "top"
        ],
        [
          "jamon_egg",
          "Huevo",
          "Egg",
          1,
          "top"
        ],
        [
          "jamon_enye",
          "Ñ",
          "Ñ",
          1,
          "a"
        ],
        [
          "jamon_enyes",
          "Ñ y signos",
          "Ñ and punctuation",
          1,
          "a"
        ],
        [
          "jamon_enter",
          "Intro ANSI · negro",
          "ANSI Enter · black",
          2.25,
          "a"
        ],
        [
          "jamon_pig125",
          "Cerdo · rojo",
          "Pig · red",
          1.25,
          "lower"
        ],
        [
          "jamon_pig15",
          "Cerdo · rojo",
          "Pig · red",
          1.5,
          "lower"
        ],
        [
          "jamon_bacon125",
          "Bacon · rojo",
          "Bacon · red",
          1.25,
          "lower"
        ],
        [
          "jamon_bacon15",
          "Bacon · rojo",
          "Bacon · red",
          1.5,
          "lower"
        ],
        [
          "jamon_iso",
          "Intro ISO · negro",
          "ISO Enter · black",
          1.5,
          "q",
          2,
          true
        ],
        [
          "jamon_kp",
          "Intro numérico · negro",
          "Numpad Enter · black",
          1,
          "a",
          2,
          false
        ]
      ],
      "image": "https://cdn.shopify.com/s/files/1/0335/2087/7700/products/ZAMBUMON-GMK_JAMON_2-KIT_03-NOVELTIES.jpg?v=1648130883"
    },
    {
      "en": "HIBI x Jamón (separate metal pieces)",
      "es": "HIBI x Jamón (piezas metálicas separadas)",
      "metal": true,
      "source": "https://oblotzky.industries/products/gmk-cyl-jamon-2",
      "keys": [
        [
          "jamon_hibiegg",
          "Huevo · HIBI",
          "Egg · HIBI",
          1,
          "top"
        ],
        [
          "jamon_hibibacon",
          "Bacon · HIBI",
          "Bacon · HIBI",
          1,
          "top"
        ]
      ],
      "image": "https://cdn.shopify.com/s/files/1/0335/2087/7700/products/ZAMBUMON-GMK_JAMON_2-KIT_04-HIBI_EGG.jpg?v=1648130883"
    }
  ],
  "GMK CYL Ramune": [
    {
      "en": "Summer Fizz · Ramune",
      "es": "Summer Fizz · Ramune",
      "source": "https://prototypist.net/products/group-buy-gmk-cyl-ramune",
      "keys": [
        [
          "ramune_dropb",
          "Gota y burbujas · azul",
          "Splash and bubbles · blue",
          1,
          "top"
        ],
        [
          "ramune_dropp",
          "Gota y burbujas · rosa",
          "Splash and bubbles · pink",
          1,
          "top"
        ],
        [
          "ramune_bottleb",
          "Botella · azul",
          "Bottle · blue",
          2.25,
          "a"
        ],
        [
          "ramune_bottlep",
          "Botella · rosa",
          "Bottle · pink",
          2.25,
          "a"
        ],
        [
          "ramune_katab",
          "ラムネ · azul claro",
          "ラムネ · light blue",
          2.25,
          "a"
        ],
        [
          "ramune_katap",
          "ラムネ · rosa",
          "ラムネ · pink",
          2.25,
          "a"
        ]
      ],
      "image": "https://cdn.shopify.com/s/files/1/0252/3958/4834/files/GMK_RAMUNE_SUMMMER_FIZZ.png?v=1778488198"
    }
  ],
  "GMK Arctic": [
    {
      "en": "Novelties · Arctic",
      "es": "Novelties · Arctic",
      "source": "https://oblotzky.industries/products/gmk-cyl-arctic",
      "keys": [
        [
          "arctic_top_0",
          "Copo de nieve",
          "Snowflake",
          1,
          null
        ],
        [
          "arctic_top_1",
          "Liebre",
          "Hare",
          1,
          null
        ],
        [
          "arctic_top_2",
          "Oso",
          "Bear",
          1,
          null
        ],
        [
          "arctic_top_3",
          "Reno",
          "Reindeer",
          1,
          null
        ],
        [
          "arctic_top_4",
          "Buey almizclero",
          "Muskox",
          1,
          null
        ],
        [
          "arctic_animal_0",
          "Pingüino",
          "Penguin",
          1,
          null
        ],
        [
          "arctic_animal_1",
          "Zorro ártico",
          "Arctic fox",
          1,
          null
        ],
        [
          "arctic_animal_2",
          "Morsa",
          "Walrus",
          1,
          null
        ],
        [
          "arctic_animal_3",
          "Felino",
          "Wildcat",
          1,
          null
        ],
        [
          "arctic_animal_4",
          "Oso polar",
          "Polar bear",
          1,
          null
        ],
        [
          "arctic_animal_5",
          "Búho nival",
          "Snowy owl",
          1,
          null
        ],
        [
          "arctic_animal_6",
          "Foca",
          "Seal",
          1,
          null
        ],
        [
          "arctic_animal_7",
          "Nutria",
          "Otter",
          1,
          null
        ],
        [
          "arctic_iso",
          "Muñeco de nieve · Intro ISO",
          "Snowman · ISO Enter",
          1.5,
          "q",
          2,
          true
        ],
        [
          "arctic_enter",
          "Trío abrigado · Intro",
          "Bundled trio · Enter",
          2.25,
          "a"
        ],
        [
          "arctic_snow_0",
          "Copo de nieve",
          "Snowflake",
          1,
          "lower"
        ],
        [
          "arctic_snow_2",
          "Copo de nieve",
          "Snowflake",
          1.25,
          "lower"
        ],
        [
          "arctic_snow_4",
          "Copo de nieve",
          "Snowflake",
          1.5,
          "lower"
        ]
      ],
      "image": "https://cdn.shopify.com/s/files/1/0335/2087/7700/files/arctic_04_novelties.jpg?v=1700769758"
    }
  ],
  "GMK Café": [
    {
      "en": "With Cream · Base",
      "es": "With Cream · Base",
      "source": "https://cannonkeys.com/products/gmk-cafe",
      "keys": [
        [
          "cafe_bean_0",
          "Granos de café",
          "Coffee beans",
          1,
          "lower"
        ],
        [
          "cafe_cup_0",
          "Taza de café",
          "Coffee cup",
          1,
          "lower"
        ],
        [
          "cafe_bean_1",
          "Granos de café",
          "Coffee beans",
          1.25,
          "lower"
        ],
        [
          "cafe_cup_1",
          "Taza de café",
          "Coffee cup",
          1.25,
          "lower"
        ],
        [
          "cafe_bean_2",
          "Granos de café",
          "Coffee beans",
          1.5,
          "lower"
        ],
        [
          "cafe_cup_2",
          "Taza de café",
          "Coffee cup",
          1.5,
          "lower"
        ]
      ],
      "image": "https://cdn.shopify.com/s/files/1/0238/7342/1376/products/81TNLp1.png?v=1651531450"
    },
    {
      "en": "RAMA · separate metal keycaps",
      "es": "RAMA · piezas metálicas separadas",
      "metal": true,
      "source": "https://cannonkeys.com/products/gmk-cafe",
      "keys": [
        [
          "cafe_rama_bean",
          "Granos de café · RAMA",
          "Coffee beans · RAMA",
          1,
          "top"
        ],
        [
          "cafe_rama_preparer",
          "Préparer · RAMA",
          "Préparer · RAMA",
          2.25,
          "a"
        ]
      ],
      "image": "https://cdn.shopify.com/s/files/1/0238/7342/1376/products/90ExGPX.png?v=1651531450"
    }
  ],
  "GMK Striker": [
    {
      "en": "Salvun · Classic Football (separate artisan)",
      "es": "Salvun · Balón clásico (artisan aparte)",
      "metal": true,
      "source": "https://zambumon.com/striker/",
      "keys": [
        [
          "striker_salvun_football",
          "Balón clásico · Salvun",
          "Classic Football · Salvun",
          1,
          "top"
        ]
      ],
      "image": "https://zambumon.com/wp-content/uploads/2021/02/zambumon-gmk_striker_2-kit_04-salvun-db.jpg"
    }
  ],
  "GMK CYL Chocolatier 2": [
    {
      "en": "Core · Chocolatier 2",
      "es": "Core · Chocolatier 2",
      "source": "https://oblotzky.industries/products/gmk-cyl-chocolatier-2",
      "keys": [
        [
          "choco_core_ticket",
          "Billete dorado",
          "Golden Ticket",
          2.25,
          "a"
        ],
        [
          "choco_core_swirl_125",
          "Espiral clara",
          "Light curl",
          1.25,
          "lower"
        ],
        [
          "choco_core_swirl_1",
          "Espiral clara",
          "Light curl",
          1,
          "lower"
        ],
        [
          "choco_core_goldiso",
          "Intro ISO dorado",
          "Gold ISO Enter",
          1.5,
          "q",
          2,
          true
        ],
        [
          "choco_core_goldkp",
          "Intro numérico dorado",
          "Gold Numpad Enter",
          1,
          "a",
          2,
          false
        ]
      ],
      "image": "https://cdn.shopify.com/s/files/1/0335/2087/7700/files/ZAMBUMON-GMK_CHOCOLATIER_2-OBLOTZKY-03-PRODUCT-KIT_01-CORE.jpg?v=1774187018"
    },
    {
      "en": "Extension · Chocolatier 2",
      "es": "Extension · Chocolatier 2",
      "source": "https://oblotzky.industries/products/gmk-cyl-chocolatier-2",
      "keys": [
        [
          "choco_ext_swirl_15",
          "Espiral clara",
          "Light curl",
          1.5,
          "lower"
        ],
        [
          "choco_ext_enter15",
          "Intro dorado",
          "Gold Enter",
          1.5,
          "a"
        ],
        [
          "choco_ext_enter175",
          "Intro dorado",
          "Gold Enter",
          1.75,
          "a"
        ]
      ],
      "image": "https://cdn.shopify.com/s/files/1/0335/2087/7700/files/ZAMBUMON-GMK_CHOCOLATIER_2-OBLOTZKY-03-PRODUCT-KIT_02-EXTENSION.jpg?v=1774187018"
    }
  ],
  "GMK CYL Orange Alert": [
    {
      "en": "Extension · Orange Alert",
      "es": "Extension · Orange Alert",
      "source": "https://kbdfans.com/products/gmk-cyl-orange-alert",
      "keys": [
        [
          "orange_cherrygray",
          "Cerezas · gris",
          "Cherries · grey",
          1,
          "top"
        ],
        [
          "orange_cherryorange",
          "Cerezas · naranja",
          "Cherries · orange",
          1,
          "top"
        ],
        [
          "orange_geek",
          "GEEK HACK",
          "GEEK HACK",
          1,
          "top"
        ],
        [
          "orange_joker",
          "Joker",
          "Joker",
          1,
          "top"
        ],
        [
          "orange_cherrylogo",
          "CHERRY · gris",
          "CHERRY · grey",
          2.25,
          "a"
        ],
        [
          "orange_cherrylogoo",
          "CHERRY · naranja",
          "CHERRY · orange",
          2.25,
          "a"
        ],
        [
          "orange_menu",
          "Menú clásico",
          "Classic menu",
          1.25,
          "lower"
        ],
        [
          "orange_win125",
          "Windows clásico",
          "Classic Windows",
          1.25,
          "lower"
        ],
        [
          "orange_win1",
          "Windows clásico",
          "Classic Windows",
          1,
          "lower"
        ]
      ],
      "image": "https://cdn.shopify.com/s/files/1/1473/3902/files/orange-alert-extension-2k_51cda7ec-8a82-4d2c-8d38-dad5a66f8bc6.jpg?v=1786595977"
    }
  ],
  "GMK Hennessey": [
    {
      "en": "Hennessey Base · included",
      "es": "Hennessey Base · incluidas",
      "source": "https://enjoykeycap.github.io/docs/gmk-keycaps/Hennessey/",
      "keys": [
        [
          "hennessey_base_h",
          "H",
          "H",
          1,
          "top"
        ],
        [
          "hennessey_base_op",
          "Operation Hennessey",
          "Operation Hennessey",
          2.25,
          "a"
        ]
      ],
      "image": "https://enjoykeycap.github.io/assets/images/gmk-keycaps/hennessey/kits_pics/base.png"
    },
    {
      "en": "Decorations · archival kitting",
      "es": "Decorations · referencia de archivo",
      "source": "https://enjoykeycap.github.io/docs/gmk-keycaps/Hennessey/",
      "keys": [
        [
          "hen_zzzred",
          "Zzz · rojo",
          "Zzz · red",
          1,
          "top"
        ],
        [
          "hen_zzzyellow",
          "Zzz · amarillo",
          "Zzz · yellow",
          1,
          "top"
        ],
        [
          "hen_zzzteal",
          "Zzz · turquesa",
          "Zzz · teal",
          1,
          "top"
        ],
        [
          "hen_smile",
          "Cara sonriente",
          "Smiley",
          1,
          "top"
        ],
        [
          "hen_anchor1",
          "Ancla",
          "Anchor",
          1,
          "top"
        ],
        [
          "hen_prop1",
          "Pistola de atrezo",
          "Prop pistol",
          1,
          "q"
        ],
        [
          "hen_life1",
          "Salvavidas",
          "Lifebuoy",
          1,
          "a"
        ],
        [
          "hen_jacq",
          "Jacqueline tachado · Deep Search",
          "Crossed-out Jacqueline · Deep Search",
          2.25,
          "a"
        ],
        [
          "hen_bela",
          "Belafonte",
          "Belafonte",
          2.25,
          "a"
        ],
        [
          "hen_calypso",
          "Calypso",
          "Calypso",
          2.25,
          "a"
        ],
        [
          "hen_life125",
          "Salvavidas",
          "Lifebuoy",
          1.25,
          "lower"
        ],
        [
          "hen_anchor125",
          "Ancla",
          "Anchor",
          1.25,
          "lower"
        ],
        [
          "hen_dolphin1",
          "Delfín 1",
          "Dolphin 1",
          1.25,
          "lower"
        ],
        [
          "hen_dolphin2",
          "Delfín 2",
          "Dolphin 2",
          1.25,
          "lower"
        ],
        [
          "hen_uparr",
          "Flecha triangular arriba",
          "Triangular up arrow",
          1,
          "lower"
        ],
        [
          "hen_leftarr",
          "Flecha triangular izquierda",
          "Triangular left arrow",
          1,
          "lower"
        ],
        [
          "hen_downarr",
          "Flecha triangular abajo",
          "Triangular down arrow",
          1,
          "lower"
        ],
        [
          "hen_rightarr",
          "Flecha triangular derecha",
          "Triangular right arrow",
          1,
          "lower"
        ],
        [
          "hen_anchor15",
          "Ancla",
          "Anchor",
          1.5,
          "lower"
        ],
        [
          "hen_life4",
          "Salvavidas",
          "Lifebuoy",
          1,
          "lower"
        ],
        [
          "hen_anchort",
          "Ancla turquesa",
          "Teal anchor",
          1.25,
          "lower"
        ],
        [
          "hen_helmet",
          "Escafandra",
          "Diving helmet",
          1.25,
          "lower"
        ],
        [
          "hen_box125",
          "Caja negra",
          "Black box",
          1.25,
          "lower"
        ],
        [
          "hen_box15",
          "Caja negra",
          "Black box",
          1.5,
          "lower"
        ]
      ],
      "image": "https://enjoykeycap.github.io/assets/images/gmk-keycaps/hennessey/kits_pics/decorations.png"
    }
  ],
  "GMK Pulse": [
    {
      "en": "Novelties · Pulse (2019 archived kitting)",
      "es": "Novelties · Pulse (archivo de 2019)",
      "source": "https://mitormk.wordpress.com/2019/07/29/pulse-gmk-keycap-set-last-day-to-order-and-500-moq-reached/",
      "keys": [
        [
          "pulse_hearttop",
          "Pulso",
          "Pulse",
          1,
          "top"
        ],
        [
          "pulse_corner1",
          "Esquina y punto",
          "Corner and dot",
          1,
          "top"
        ],
        [
          "pulse_bin1",
          "Papelera",
          "Trash bin",
          1,
          "top"
        ],
        [
          "pulse_escred",
          "Esc · magenta",
          "Esc · magenta",
          1,
          "top"
        ],
        [
          "pulse_rekt",
          "Rekt",
          "Rekt",
          1,
          "top"
        ],
        [
          "pulse_print",
          "Impresora",
          "Printer",
          1,
          "top"
        ],
        [
          "pulse_pause",
          "Pausa",
          "Pause",
          1,
          "top"
        ],
        [
          "pulse_corner2",
          "Esquina y punto",
          "Corner and dot",
          1,
          "q"
        ],
        [
          "pulse_return",
          "Entrada",
          "Entry",
          1,
          "q"
        ],
        [
          "pulse_home2",
          "Casa",
          "House",
          1,
          "q"
        ],
        [
          "pulse_triup",
          "Triángulo arriba",
          "Up triangle",
          1,
          "q"
        ],
        [
          "pulse_corner3",
          "Esquina y punto",
          "Corner and dot",
          1,
          "a"
        ],
        [
          "pulse_bin3",
          "Papelera",
          "Trash bin",
          1,
          "a"
        ],
        [
          "pulse_home3",
          "Casa",
          "House",
          1,
          "a"
        ],
        [
          "pulse_tridown",
          "Triángulo abajo",
          "Down triangle",
          1,
          "a"
        ],
        [
          "pulse_caps",
          "Altavoz",
          "Speaker",
          1.75,
          "a"
        ],
        [
          "pulse_capsblack",
          "Altavoz · negro",
          "Speaker · black",
          1.75,
          "a"
        ],
        [
          "pulse_entchev",
          "Puntos y chevrón",
          "Dots and chevron",
          2.25,
          "a"
        ],
        [
          "pulse_entred",
          "Intro · magenta",
          "Enter · magenta",
          2.25,
          "a"
        ],
        [
          "pulse_hl1",
          "Pulso · turquesa",
          "Pulse · teal",
          1,
          "lower"
        ],
        [
          "pulse_hl125",
          "Pulso · turquesa",
          "Pulse · teal",
          1.25,
          "lower"
        ],
        [
          "pulse_hl15",
          "Pulso · turquesa",
          "Pulse · teal",
          1.5,
          "lower"
        ],
        [
          "pulse_hbl1",
          "Pulso · negro",
          "Pulse · black",
          1,
          "lower"
        ],
        [
          "pulse_hbl125",
          "Pulso · negro",
          "Pulse · black",
          1.25,
          "lower"
        ],
        [
          "pulse_hbl15",
          "Pulso · negro",
          "Pulse · black",
          1.5,
          "lower"
        ]
      ],
      "image": "https://matrixzj.github.io/assets/images/gmk-keycaps/pulse/kits_pics/novelties.png"
    },
    {
      "en": "Keyluminatti · Pulse (archived)",
      "es": "Keyluminatti · Pulse (archivo)",
      "source": "https://matrixzj.github.io/docs/gmk-keycaps/Pulse/",
      "keys": [
        [
          "pulsek_top_0",
          "Ojo triangular · negro",
          "Triangular eye · black",
          1,
          "top"
        ],
        [
          "pulsek_q_0",
          "Ojo triangular · negro",
          "Triangular eye · black",
          1,
          "q"
        ],
        [
          "pulsek_lower_0",
          "Ojo triangular · negro",
          "Triangular eye · black",
          1,
          "lower"
        ],
        [
          "pulsek_top_1",
          "Ojo triangular · turquesa",
          "Triangular eye · teal",
          1,
          "top"
        ],
        [
          "pulsek_q_1",
          "Ojo triangular · turquesa",
          "Triangular eye · teal",
          1,
          "q"
        ],
        [
          "pulsek_lower_1",
          "Ojo triangular · turquesa",
          "Triangular eye · teal",
          1,
          "lower"
        ],
        [
          "pulsek_top_2",
          "Ojo triangular · violeta",
          "Triangular eye · violet",
          1,
          "top"
        ],
        [
          "pulsek_q_2",
          "Ojo triangular · violeta",
          "Triangular eye · violet",
          1,
          "q"
        ],
        [
          "pulsek_lower_2",
          "Ojo triangular · violeta",
          "Triangular eye · violet",
          1,
          "lower"
        ],
        [
          "pulsek_top_3",
          "Ojo triangular · salvia",
          "Triangular eye · sage",
          1,
          "top"
        ],
        [
          "pulsek_q_3",
          "Ojo triangular · salvia",
          "Triangular eye · sage",
          1,
          "q"
        ],
        [
          "pulsek_lower_3",
          "Ojo triangular · salvia",
          "Triangular eye · sage",
          1,
          "lower"
        ],
        [
          "pulsek_top_4",
          "Ojo triangular · morado oscuro",
          "Triangular eye · dark purple",
          1,
          "top"
        ],
        [
          "pulsek_q_4",
          "Ojo triangular · morado oscuro",
          "Triangular eye · dark purple",
          1,
          "q"
        ],
        [
          "pulsek_lower_4",
          "Ojo triangular · morado oscuro",
          "Triangular eye · dark purple",
          1,
          "lower"
        ]
      ],
      "image": "https://matrixzj.github.io/assets/images/gmk-keycaps/pulse/kits_pics/keyluminatti.png"
    }
  ],
  "Carbon Purple (morado y crema)": [
    {
      "es": "Jaycomia · incluidas en la variante de referencia",
      "en": "Jaycomia · supplied with the reference variant",
      "source": "https://jaycomia.com/products/carbon-purple",
      "image": "https://jaycomia.com/cdn/shop/files/carbon-purple-lang-english_20fc353a-0f42-4320-97bc-8e548b6ca899.jpg?v=1789645350",
      "keys": [
        [
          "nv_carbon_0",
          "Tarjeta",
          "Ticket",
          1,
          "top"
        ],
        [
          "nv_carbon_1",
          "Cometa",
          "Comet",
          1,
          "top"
        ],
        [
          "nv_carbon_2",
          "Luna con cráteres",
          "Cratered moon",
          1,
          "top"
        ],
        [
          "nv_carbon_3",
          "Saturno",
          "Saturn",
          1,
          "top"
        ],
        [
          "nv_carbon_4",
          "Cara sonriente",
          "Smiling face",
          1,
          "top"
        ],
        [
          "nv_carbon_5",
          "Cara sonriente",
          "Smiling face",
          1,
          "lower"
        ]
      ]
    }
  ],
  "MoonLight (morado y rosa)": [
    {
      "es": "Jaycomia / ktechs · incluidas en la variante de referencia",
      "en": "Jaycomia / ktechs · supplied with the reference variant",
      "source": "https://ktechs.store/products/moonlight-keycaps",
      "image": "https://ktechs.store/cdn/shop/files/ktechs-Moonlight-01.webp?v=1792228005",
      "keys": [
        [
          "nv_moonlight_0",
          "Glifo dorado",
          "Golden glyph",
          1,
          "top"
        ],
        [
          "nv_moonlight_1",
          "Planeta con antena",
          "Planet with antenna",
          1,
          "top"
        ],
        [
          "nv_moonlight_2",
          "Astronauta",
          "Astronaut",
          1,
          "top"
        ],
        [
          "nv_moonlight_3",
          "Róver",
          "Rover",
          1,
          "top"
        ],
        [
          "nv_moonlight_4",
          "Saturno morado",
          "Purple Saturn",
          1,
          "top"
        ],
        [
          "nv_moonlight_5",
          "Saturno rosa",
          "Pink Saturn",
          1,
          "top"
        ],
        [
          "nv_moonlight_6",
          "Exploración",
          "Exploration",
          1.25,
          "lower"
        ],
        [
          "nv_moonlight_7",
          "Astronauta",
          "Astronaut",
          1.25,
          "lower"
        ],
        [
          "nv_moonlight_8",
          "Onda · Enter ANSI",
          "Wave · ANSI Enter",
          2.25,
          "a"
        ],
        [
          "nv_moonlight_9",
          "Planetas · barra",
          "Planets · spacebar",
          6.25,
          "lower"
        ],
        [
          "nv_moonlight_10",
          "Platillo · Enter ISO",
          "Saucer · ISO Enter",
          1.5,
          "a",
          2,
          true
        ],
        [
          "nv_moonlight_11",
          "Ovni · Intro numérico",
          "UFO · numpad Enter",
          1,
          "a",
          2
        ]
      ]
    }
  ],
  "TAPTEMPO negro (kana rojo)": [
    {
      "es": "TAPTEMPO · incluidas en la variante de referencia",
      "en": "TAPTEMPO · supplied with the reference variant",
      "source": "https://taptempokeyboard.com/products/roman-japanese-keycaps-black-white-cherry-profile-pbt-with-red-kana-sub-legends",
      "image": "https://taptempokeyboard.com/cdn/shop/files/1_1__1_e6b36174-c802-48ab-bdc4-99892bd06caf.jpg?v=1787380919",
      "keys": [
        [
          "nv_tap_0",
          "Roseta solar",
          "Sun rosette",
          1,
          "top"
        ],
        [
          "nv_tap_1",
          "Planeta anillado",
          "Ringed planet",
          1,
          "top"
        ],
        [
          "nv_tap_2",
          "Cruz de puntos",
          "Dotted cross",
          1,
          "lower"
        ],
        [
          "nv_tap_3",
          "Disco",
          "Disc",
          1,
          "lower"
        ],
        [
          "nv_tap_4",
          "Radio",
          "Radio",
          1,
          "lower"
        ],
        [
          "nv_tap_5",
          "Óvalo con barras",
          "Barred oval",
          1,
          "lower"
        ],
        [
          "nv_tap_6",
          "Glifo geométrico",
          "Geometric glyph",
          1,
          "lower"
        ],
        [
          "nv_tap_7",
          "Cuadrícula celeste",
          "Celestial grid",
          1,
          "lower"
        ]
      ]
    }
  ],
  "WoB PBT · Jaycomia": [
    {
      "es": "Jaycomia · incluidas en la variante de referencia",
      "en": "Jaycomia · supplied with the reference variant",
      "source": "https://jaycomia.com/products/wob",
      "image": "https://jaycomia.com/cdn/shop/files/wob-lang-english_15b3c2c1-42ec-445b-8671-b521e6bf8f40.jpg",
      "keys": [
        [
          "nv_clone_wob_0",
          "Róver",
          "Rover",
          1,
          "top"
        ],
        [
          "nv_clone_wob_1",
          "Planeta con antenas",
          "Planet with antennas",
          1,
          "top"
        ],
        [
          "nv_clone_wob_2",
          "Astronauta",
          "Astronaut",
          1,
          "top"
        ],
        [
          "nv_clone_wob_3",
          "Saturno",
          "Saturn",
          1,
          "top"
        ],
        [
          "nv_clone_wob_4",
          "Sonrisa",
          "Smile",
          1,
          "top"
        ]
      ]
    }
  ],
  "BoW PBT · Jaycomia": [
    {
      "es": "Jaycomia · incluidas en la variante de referencia",
      "en": "Jaycomia · supplied with the reference variant",
      "source": "https://jaycomia.com/products/bow",
      "image": "https://jaycomia.com/cdn/shop/files/bow-lang-english_e95de036-636f-4fee-963a-aeb37c72b4c0.jpg",
      "keys": [
        [
          "nv_clone_bow_0",
          "Róver",
          "Rover",
          1,
          "top"
        ],
        [
          "nv_clone_bow_1",
          "Planeta con antenas",
          "Planet with antennas",
          1,
          "top"
        ],
        [
          "nv_clone_bow_2",
          "Astronauta",
          "Astronaut",
          1,
          "top"
        ],
        [
          "nv_clone_bow_3",
          "Saturno",
          "Saturn",
          1,
          "top"
        ],
        [
          "nv_clone_bow_4",
          "Sonrisa",
          "Smile",
          1,
          "top"
        ]
      ]
    }
  ],
  "Red Samurai PBT · Jaycomia": [
    {
      "es": "Jaycomia · incluidas en la variante de referencia",
      "en": "Jaycomia · supplied with the reference variant",
      "source": "https://jaycomia.com/products/red-samurai-cherry-non-translucent-pbt-keycap-set",
      "image": "https://jaycomia.com/cdn/shop/files/red-samurai-cherry-non-translucent-pbt-keycap-set-english.jpg",
      "keys": [
        [
          "nv_clone_red-samurai_0",
          "Destellos",
          "Sparkles",
          1,
          "top"
        ],
        [
          "nv_clone_red-samurai_1",
          "Kunai",
          "Kunai",
          1,
          "top"
        ],
        [
          "nv_clone_red-samurai_2",
          "Shuriken",
          "Shuriken",
          1,
          "top"
        ],
        [
          "nv_clone_red-samurai_3",
          "Calavera",
          "Skull",
          1,
          "top"
        ],
        [
          "nv_clone_red-samurai_4",
          "Ninja · 忍",
          "Ninja · 忍",
          1,
          "top"
        ],
        [
          "nv_clone_red-samurai_5",
          "Ninja · 忍",
          "Ninja · 忍",
          1,
          "lower"
        ],
        [
          "nv_clone_red-samurai_6",
          "Espada · Enter ISO",
          "Sword · ISO Enter",
          1.5,
          "a",
          2,
          true
        ]
      ]
    }
  ],
  "Blue Samurai PBT · Jaycomia": [
    {
      "es": "Jaycomia · incluidas en la variante de referencia",
      "en": "Jaycomia · supplied with the reference variant",
      "source": "https://jaycomia.com/products/blue-samurai-cherry-non-translucent-pbt-keycap-set",
      "image": "https://jaycomia.com/cdn/shop/files/blue-samurai-cherry-non-translucent-pbt-keycap-set-english.jpg",
      "keys": [
        [
          "nv_clone_blue-samurai_0",
          "Torii",
          "Torii",
          1,
          "top"
        ],
        [
          "nv_clone_blue-samurai_1",
          "Destellos",
          "Sparkles",
          1,
          "top"
        ],
        [
          "nv_clone_blue-samurai_2",
          "Kunai",
          "Kunai",
          1,
          "top"
        ],
        [
          "nv_clone_blue-samurai_3",
          "Calavera",
          "Skull",
          1,
          "top"
        ],
        [
          "nv_clone_blue-samurai_4",
          "Shuriken",
          "Shuriken",
          1,
          "top"
        ],
        [
          "nv_clone_blue-samurai_5",
          "Armas cruzadas",
          "Crossed weapons",
          1,
          "top"
        ],
        [
          "nv_clone_blue-samurai_6",
          "Ninja · 忍",
          "Ninja · 忍",
          1,
          "top"
        ],
        [
          "nv_clone_blue-samurai_7",
          "Samurái · 侍",
          "Samurai · 侍",
          1,
          "lower"
        ],
        [
          "nv_clone_blue-samurai_8",
          "Espada · Enter ISO",
          "Sword · ISO Enter",
          1.5,
          "a",
          2,
          true
        ]
      ]
    }
  ],
  "Olivia Light PBT · Jaycomia": [
    {
      "es": "Jaycomia · incluidas en la variante de referencia",
      "en": "Jaycomia · supplied with the reference variant",
      "source": "https://jaycomia.com/products/olivia-cherry-non-translucent-pbt-keycap-set",
      "image": "https://jaycomia.com/cdn/shop/files/olivia-cherry-non-translucent-pbt-keycap-set-english.jpg",
      "keys": [
        [
          "nv_clone_olivia_0",
          "Róver",
          "Rover",
          1,
          "top"
        ],
        [
          "nv_clone_olivia_1",
          "Planeta con antenas",
          "Planet with antennas",
          1,
          "top"
        ],
        [
          "nv_clone_olivia_2",
          "Astronauta",
          "Astronaut",
          1,
          "top"
        ],
        [
          "nv_clone_olivia_3",
          "Saturno",
          "Saturn",
          1,
          "top"
        ],
        [
          "nv_clone_olivia_4",
          "Sonrisa",
          "Smile",
          1,
          "top"
        ],
        [
          "nv_clone_olivia_5",
          "Sonrisa",
          "Smile",
          1,
          "lower"
        ]
      ]
    }
  ],
  "Night Sakura PBT · Jaycomia": [
    {
      "es": "Jaycomia · incluidas en la variante de referencia",
      "en": "Jaycomia · supplied with the reference variant",
      "source": "https://jaycomia.com/products/night-sakura-cherry-non-translucent-pbt-keycap-set",
      "image": "https://jaycomia.com/cdn/shop/files/night-sakura-cherry-non-translucent-pbt-keycap-set-english.jpg",
      "keys": [
        [
          "nv_clone_night-sakura_0",
          "Flor · 桜",
          "Blossom · 桜",
          1,
          "top"
        ],
        [
          "nv_clone_night-sakura_1",
          "Torii",
          "Torii",
          1,
          "top"
        ],
        [
          "nv_clone_night-sakura_2",
          "Flor circular",
          "Round flower",
          1,
          "top"
        ],
        [
          "nv_clone_night-sakura_3",
          "Flor · 桜",
          "Blossom · 桜",
          1,
          "top"
        ],
        [
          "nv_clone_night-sakura_4",
          "Grulla",
          "Crane",
          1,
          "top"
        ],
        [
          "nv_clone_night-sakura_5",
          "Noche · 夜",
          "Night · 夜",
          1,
          "top"
        ],
        [
          "nv_clone_night-sakura_6",
          "Santuario",
          "Shrine",
          1,
          "top"
        ],
        [
          "nv_clone_night-sakura_7",
          "Noche · 夜",
          "Night · 夜",
          1,
          "top"
        ],
        [
          "nv_clone_night-sakura_8",
          "Samurái · 侍",
          "Samurai · 侍",
          1,
          "lower"
        ]
      ]
    }
  ],
  "Botanical PBT · Jaycomia": [
    {
      "es": "Jaycomia · incluidas en la variante de referencia",
      "en": "Jaycomia · supplied with the reference variant",
      "source": "https://jaycomia.com/products/botanical-garden-cherry-non-translucent-pbt-keycap-set",
      "image": "https://jaycomia.com/cdn/shop/files/botanical-garden-cherry-non-translucent-pbt-keycap-set-english.jpg",
      "keys": [
        [
          "nv_clone_botanical-garden_0",
          "Hoja",
          "Leaf",
          1,
          "top"
        ],
        [
          "nv_clone_botanical-garden_1",
          "Cactus redondo",
          "Round cactus",
          1,
          "top"
        ],
        [
          "nv_clone_botanical-garden_2",
          "Cactus columna",
          "Tall cactus",
          1,
          "top"
        ],
        [
          "nv_clone_botanical-garden_3",
          "Brote",
          "Sprout",
          1,
          "top"
        ],
        [
          "nv_clone_botanical-garden_4",
          "Hoja clara",
          "Light leaf",
          1,
          "top"
        ],
        [
          "nv_clone_botanical-garden_5",
          "Brote claro",
          "Light sprout",
          1,
          "lower"
        ]
      ]
    }
  ],
  "8008-1 PBT · CyberHole ES": [
    {
      "es": "CyberHole · incluidas en la variante de referencia",
      "en": "CyberHole · supplied with the reference variant",
      "source": "https://cyberhole.es/producto/8008/",
      "image": "https://cyberhole.es/wp-content/uploads/2026/06/8008-3.png",
      "keys": [
        [
          "nv_clone_8008_0",
          "Tarjeta",
          "Ticket",
          1,
          "top"
        ],
        [
          "nv_clone_8008_1",
          "Cometa",
          "Comet",
          1,
          "top"
        ],
        [
          "nv_clone_8008_2",
          "Meteoro",
          "Meteor",
          1,
          "top"
        ],
        [
          "nv_clone_8008_3",
          "Saturno",
          "Saturn",
          1,
          "top"
        ],
        [
          "nv_clone_8008_4",
          "Sonrisa",
          "Smile",
          1,
          "top"
        ],
        [
          "nv_clone_8008_5",
          "Sonrisa",
          "Smile",
          1,
          "lower"
        ]
      ]
    }
  ],
  "KAP Ghost": [
    {
      "es": "Kit Novelty · se vende por separado",
      "en": "Novelty kit · sold separately",
      "source": "https://cannonkeys.com/products/kap-ghost?variant=52747174543471",
      "image": "https://cannonkeys.com/cdn/shop/files/lIV1PHH.jpg?v=1772234331",
      "keys": [
        [
          "nv_ghost_oni_black",
          "Kanji 鬼 · Negro",
          "Oni kanji · Black",
          1,
          "top"
        ],
        [
          "nv_ghost_oni_pink",
          "Kanji 鬼 · Fucsia",
          "Oni kanji · Fuchsia",
          1,
          "top"
        ],
        [
          "nv_ghost_oni_violet",
          "Kanji 鬼 · Morado",
          "Oni kanji · Purple",
          1,
          "top"
        ],
        [
          "nv_ghost_card_black",
          "Tarjeta · Negro",
          "Keycard · Black",
          1,
          "q"
        ],
        [
          "nv_ghost_flameface_black",
          "Cara en llamas · Negro",
          "Flame face · Black",
          1,
          "a"
        ],
        [
          "nv_ghost_iso_black",
          "Fantasma venenoso · ISO · Negro",
          "Poison ghost · ISO · Black",
          1.5,
          "a",
          2,
          true
        ],
        [
          "nv_ghost_iso_pink",
          "Fantasma venenoso · ISO · Fucsia",
          "Poison ghost · ISO · Fuchsia",
          1.5,
          "a",
          2,
          true
        ],
        [
          "nv_ghost_iso_violet",
          "Fantasma venenoso · ISO · Morado",
          "Poison ghost · ISO · Purple",
          1.5,
          "a",
          2,
          true
        ],
        [
          "nv_ghost_ansi_black",
          "Fantasma venenoso · ANSI · Negro",
          "Poison ghost · ANSI · Black",
          2.25,
          "a"
        ],
        [
          "nv_ghost_ansi_pink",
          "Fantasma venenoso · ANSI · Fucsia",
          "Poison ghost · ANSI · Fuchsia",
          2.25,
          "a"
        ],
        [
          "nv_ghost_ansi_violet",
          "Fantasma venenoso · ANSI · Morado",
          "Poison ghost · ANSI · Purple",
          2.25,
          "a"
        ],
        [
          "nv_ghost_grin_black",
          "Sonrisa · Negro",
          "Grin · Black",
          1,
          "lower"
        ],
        [
          "nv_ghost_grin_black",
          "Sonrisa · Negro",
          "Grin · Black",
          1.25,
          "lower"
        ],
        [
          "nv_ghost_frown_black",
          "Ceño fruncido · Negro",
          "Frown · Black",
          1,
          "lower"
        ],
        [
          "nv_ghost_frown_black",
          "Ceño fruncido · Negro",
          "Frown · Black",
          1.25,
          "lower"
        ],
        [
          "nv_ghost_imp_black",
          "Diablillo · Negro",
          "Imp · Black",
          1.5,
          "lower"
        ],
        [
          "nv_ghost_imp_pink",
          "Diablillo · Fucsia",
          "Imp · Fuchsia",
          1.25,
          "lower"
        ],
        [
          "nv_ghost_imp_violet",
          "Diablillo · Morado",
          "Imp · Purple",
          1.25,
          "lower"
        ],
        [
          "nv_ghost_imp_violet",
          "Diablillo · Morado",
          "Imp · Purple",
          1.5,
          "lower"
        ],
        [
          "nv_ghost_flames_black",
          "Tres llamas · Negro",
          "Three flames · Black",
          1.25,
          "lower"
        ],
        [
          "nv_ghost_flames_black",
          "Tres llamas · Negro",
          "Three flames · Black",
          1.5,
          "lower"
        ],
        [
          "nv_ghost_flames_violet",
          "Tres llamas · Morado",
          "Three flames · Purple",
          1.25,
          "lower"
        ],
        [
          "nv_ghost_flames_violet",
          "Tres llamas · Morado",
          "Three flames · Purple",
          1.5,
          "lower"
        ]
      ]
    }
  ]
});

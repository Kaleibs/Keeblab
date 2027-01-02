// Tanda de Navidad de 2026: switches, estabilizadores y colores de carcasa. Los datos y los colores salen de la ficha
// y las fotos de cada tienda (docs/switches-y-stabs-2026.md). El tono y la toma de sonido son una estimación.
// [marca, modelo, tipo, actuación gf, recorrido mm, pre-recorrido mm, color del tallo, carcasa "tapa/base", fondo gf, verificado,
//  nota, € por unidad, [tapa, base, tallo], tono, toma, respuesta, ficha]. Los precios convierten los de la tienda (USD, IVA incluido).
const SW_2026=[
  ["Geon","Raw HE 40","HE",27,3.4,null,"#ffffff","raw/m",40,1,"27 → 40 gf · HE",0.55,["pc","nylon","pom"],"mid","reaper","linear","https://geon.works/products/geon-raw-he-switch"],
  ["Geon","Raw HE 50","HE",36,3.4,null,"#ffffff","raw/m",50,1,"36 → 50 gf · HE",0.55,["pc","nylon","pom"],"mid","reaper","linear","https://geon.works/products/geon-raw-he-switch"],
  ["Gateron","Optical Red (KS-22)","L",45,4,2,"#e0392a","c/k",null,1,"Óptico V2 · requiere PCB KS-22",0.35,["pc","nylon","pom"],"mid","reaper","linear","https://www.gateron.co/products/gateron-ks-22-optical-switch-set"],
  ["Gateron","Optical Brown (KS-22)","T",55,4,2,"#8a4930","c/k",null,1,"Óptico táctil V2 · requiere PCB KS-22",0.35,["pc","nylon","pom"],"mid","oreo","bright","https://www.gateron.co/products/gateron-ks-22-optical-switch-set"],
  ["HMX","Xmas","L",40,3.8,2,"#e9dccb","rd/gd",48,1,"edición de Navidad 2026 con 80Retros, lata de 35: 40→48 gf, tapa P3 granate, base de PA66 verde, tallo T2",0.43,["blend","nylon","h2"],"mid","reaper","linear","hmx-xmas-linear-switch-factory-lubed-35pcs"],
  ["HMX","Summer Cyan","L",37,3.7,2,"#8fd0a4","g",45,1,"lineal 37→45 gf (también 45→55), cremoso; tapa PA12, base P4, tallo H5",0.38,["pa12","blend","h2"],"cream","raspberry","soft","hmx-summer-cyan-linear-switch-factory-lubed-10pcs"],
  ["HMX","Flying Squirrel Silent","SL",45,3.65,2,"#f4c3bb","aq/w",52,1,"silencioso lineal 45→52 gf, grave y apagado; tapa PA12, base de nylon, tallo de POM con TPE",0.38,["pa12","nylon","pom"],"mid","silentpink","silent","hmx-flying-squirrel-silent-linear-switch-factory-lubed-10pcs"],
  ["HMX","White Meteor","T",45,2.9,2.5,"#f2cf1d","m",50,1,"táctil 45→50 gf de recorrido corto (2,9 mm), agudo; tapa PA12, base N3+, tallo POM",0.45,["pa12","blend","pom"],"clack","oreo","bright","hmx-white-meteor-tactile-switch-factory-lubed-10pcs"],
  ["HMX","Quantum","L",42,3.5,2,"#e6e6e2","c/m",53,1,"lineal 42→53 gf, crujiente; tapa PA12 con purpurina, base N4, tallo POM",0.38,["pa12","blend","pom"],"clack","turquoise","bright","hmx-quantum-linear-switch-factory-lubed-10pcs"],
  ["HMX","Grey","L",45,3.7,2,"#e9e4d3","cs/gy",53,1,"lineal 45→53 gf (también 37→45), nítido; tapa PA12 ahumada, base PA66 con fibra de carbono, tallo POM",0.38,["pa12","gf","pom"],"clack","turquoise","bright","hmx-grey-linear-switch-factory-lubed-10pcs"],
  ["HMX","Hazelnut V2","L",43,3.5,2,"#efc09a","ca/ab",50,1,"lineal 43→50 gf, crujiente; tapa PA12, base P3 con 35 % de fibra de vidrio, tallo LY",0.38,["pa12","gf","ly"],"clack","reaper","bright","hmx-hazelnut-v2-linear-switch-factory-lubed-10pcs"],
  ["HMX","Nono","L",45,3.7,2,"#c2b0d6","w/lv",53,1,"lineal 45→53 gf, claro pero redondo; tapa PA12, base P4, tallo LY",0.38,["pa12","blend","ly"],"mid","raspberry","bright","hmx-nono-linear-switch-factory-lubed-10pcs"],
  ["HMX","Iris","L",45,3.6,2,"#f1ede4","r",52,1,"lineal 45→52 gf (también 40→48), tono medio; tapa PA12, base P3, tallo UPE con PTFE",0.38,["pa12","blend","pe"],"mid","raspberry","linear","hmx-iris-linear-switch-factory-lubed-10pcs"],
  ["HMX","Cinnamon","L",37,3.8,2,"#8fb9ec","w/b",45,1,"lineal semisilencioso 37→45 gf (también 30→37 y 45→53), grave; tapa PA12, base de nylon, tallo LY",0.41,["pa12","nylon","ly"],"thock","silentpink","deep","hmx-cinnamon-semi-silent-linear-switch-10pcs"],
  ["HMX","Meme","L",37,3.6,2,"#dccbe6","lv",45,1,"lineal 37→45 gf (también 30→37 y 45→53), grave y cremoso; tapa PA12, base PA66, tallo H5 (UPE)",0.41,["pa12","nylon","pe"],"cream","raspberry","deep","hmx-meme-linear-switch-factory-lubed-10pcs"],
  ["HMX","Rain","L",42,4,2,"#dccdae","tp",53,1,"lineal 42→53 gf con tope en los raíles y tacto texturizado; carcasa PA66, tallo con mezcla de POM",0.41,["nylon","nylon","pom"],"clack","alpaca","bright","hmx-rain-rail-bottom-out-linear-switch-factory-lubed-10pcs"],
  ["HMX","Azalea","L",42,3.8,2,"#c8352b","m",50,1,"lineal 42→50 gf (también 45→55), texturizado y crujiente; tapa PA66 con fibra de vidrio, base N1, tallo POM cerámico",0.38,["gf","blend","cer"],"clack","alpaca","bright","hmx-azalea-linear-switch-factory-lubed-10pcs"],
  ["HMX","Reze","T",45,3.5,2,"#86b56b","cp/pd",50,1,"táctil 45→50 gf (también 35→45 y 50→55), grave y cremoso; tapa PA12, base P4, tallo H2 (UPE)",0.45,["pa12","blend","pe"],"cream","holypanda","deep","hmx-reze-tactile-switch-factory-lubed-10pcs"],
  ["HMX","Rosa Centifolia","L",45,3.5,2,"#d2434a","cr/k",53,1,"lineal 45→53 gf (también 37→45), brillante y nítido; tapa PA12, base P7 con 50 % de fibra de vidrio, tallo LY",0.4,["pa12","gf","ly"],"clack","turquoise","bright","hmx-rosa-centifolia-linear-switch-factory-lubed-10pcs"],
  ["HMX","Waverider V2","T",42,3.8,2,"#f3ece0","cb/nb",55,1,"táctil 42→55 gf de Sillyworks, crujiente; tapa PC, base PA66, tallo POM",0.43,["pc","nylon","pom"],"clack","oreo","bright","hmx-waverider-v2-tactile-switch-factory-lubed-10pcs"],
  ["HMX","Black Cat","T",35,3,2.5,"#f4f2ec","o/k",48,1,"táctil 35→48 gf de recorrido corto (3,0 mm); tapa PA12 naranja, base P3 negra, tallo POM",0.38,["pa12","blend","pom"],"clack","oreo","bright","hmx-black-cat-tactile-switch-factory-lubed-10pcs"],
  ["HMX","Cthulhu","L",45,3.5,2,"#232326","cv/k",50,1,"lineal 45→50 gf (también 50→55), agudo y crujiente; tapa PC, base P7, tallo M1 (POM)",0.38,["pc","gf","pom"],"clack","turquoise","bright","hmx-cthulhu-linear-switch-factory-lubed-10pcs"],
  ["HMX","Egg Yolk","L",43,3.6,2,"#f0ece2","am/y",53,1,"lineal 43→53 gf (también 37→45), claro; tapa PC, base PA66, tallo M2 (PP)",0.45,["pc","nylon","pp"],"clack","reaper","bright","hmx-egg-yolk-linear-switch-factory-lubed-10pcs"],
  ["HMX","Cream Tea","T",42,3.9,2,"#ecc75f","w/bp",49,1,"táctil ligero 42→49 gf (también 48→53), grave y cremoso; carcasa PA66, tallo H2",0.45,["nylon","nylon","h2"],"cream","holypanda","deep","hmx-cream-tea-light-tactile-switch-factory-lubed-edition-10pcs"],
  ["HMX","Moonlight Silent","ST",45,3.3,2.5,"#e9e08f","gl",53,1,"silencioso táctil 45→53 gf (también 37→43); carcasa PA66, tallo POM con TPE",0.45,["nylon","nylon","pom"],"mid","silentpink","silent","hmx-moonlight-silent-tactile-switch-factory-lubed-35pcs"],
  ["HMX","Blush Charm SP","HE",36,3.35,null,"#f2d3dc","pk",46,1,"magnético 36→46 gf de 80Retros, 3,35 mm; tapa PC, base P2, tallo POM",0.43,["pc","blend","pom"],"clack","turquoise","magnetic","hmx-blush-charm-sp-hall-effect-switch-factory-lubed-35pcs"],
  ["Keygeek","Taro Cheese","L",40,3.8,null,"#f3c4b1","lv",48,1,"lineal 40→48 gf (también 48→55), grave y apagado; tapa PA12, base PA6, tallo S4",0.38,["pa12","pa6","h2"],"thock","reaper","deep","keygeek-taro-cheese-linear-switch-factory-lubed-10pcs"],
  ["Keygeek","Arctic","L",43,3.5,2,"#ece7d3","c",48,1,"lineal 43→48 gf (también 48→55), crujiente; carcasa PC, tallo M5 (POM cerámico)",0.38,["pc","pc","cer"],"clack","turquoise","bright","keygeek-arctic-linear-switch-factory-lubed-10pcs"],
  ["Keygeek","Celadon","L",42,3.7,1.8,"#c9c9c9","gp",48,1,"lineal 42→48 gf (también 35→40 y 45→53), grave y cremoso; carcasa PA66, tallo de nylon modificado",0.38,["nylon","nylon","nylon"],"thock","raspberry","deep","keygeek-celadon-linear-switch-factory-lubed-10pcs"],
  ["Keygeek","TT Blue","L",43,3.6,2,"#3f7bdc","n",48,1,"lineal 43→48 gf; tapa PA66, base N6 con 60 % de fibra de vidrio, tallo LY",0.38,["nylon","gf","ly"],"mid","reaper","linear","keygeek-tt-blue-linear-switch-factory-lubed-10pcs"],
  ["Keygeek","Ultraviolet","L",40,3.8,2,"#dfe2e2","gv",45,1,"lineal 40→45 gf (también 48→53), fuerte y crujiente; carcasa de POM con Kevlar, tallo LY",0.38,["kpom","kpom","ly"],"clack","turquoise","bright","keygeek-ultraviolet-linear-switch-factory-lubed-10pcs"],
  ["BSUN","Bunny","T",45,3.2,2,"#cbc6d2","pu/pd",50,1,"táctil 45→50 gf (también 35→40), nítido; tapa PC, base PA66 con 30 % de fibra de vidrio, tallo POM",0.38,["pc","gf","pom"],"clack","oreo","bright","bsun-bunny-tactile-switch-factory-lubed-10pcs"],
  ["Wingtree","Nezuko","T",45,4,2.4,"#6f9347","ro/rr",58,1,"táctil ligero 45→58 gf (también 38→53 y 50→62), texturizado; carcasa PA66, tallo POM",0.38,["nylon","nylon","pom"],"clack","holypanda","tactile","wingtree-nezuko-light-tactile-switch-factory-lubed-10pcs"],
  ["Wingtree","Pumpkin Silent HP","ST",45,3.6,2.4,"#f08a50","am/gm",52,1,"silencioso táctil 45→52 gf con Lichicx; tapa PC, base de nylon, tallo POM",0.43,["pc","nylon","pom"],"mid","silentpink","silent","wingtree-x-lichicx-pumpkin-silent-hp-tactile-switch-factory-lubed-10pcs"],
  ["Gateron","Icey Spring","L",45,3.7,2,"#5b3fa0","p/w",53,1,"lineal 45→53 gf, tono medio y con cuerpo; tapa PA66, base de PC y nylon, tallo POM",0.41,["nylon","nylon","pom"],"mid","reaper","linear","gateron-icey-spring-linear-switch-factory-lubed-10pcs"],
  ["Everglide","Crystal Violet","T",45,4,null,"#7e57c2","cv",55,1,"táctil 45→55 gf, suave y grave; carcasa ABS, tallo POM, lubricado de fábrica",0.45,["abs","abs","pom"],null,null,"soft","https://milktooth.com/products/switches/crystal-violet"],
  ["Geon","Raptor MX Extreme","L",45,3.1,.9,"#1b191e","rx/k",52,1,"HMX · PC, nylon y POM · 22 mm · 45 → 52 gf",.32,["pc","nylon","pom"],null,null,"linear","https://geon.works/products/raptor-mx-extreme-gaming-switch"],
];
const SHOP_2026="https://unikeyboards.com/products/";
// Carcasas: un color, "clear" o "clear:#color" para el plástico transparente teñido.
const HOUSING_2026={aq:"#cbe8e8",rx:"clear:#ef542d",raw:"clear:#dbd7c8","rd":"#97232f","gd":"#1f4a35","gm":"#4f8a66","gp":"#dfe9d4","r":"#b93431","ro":"#c3767f","rr":"#a64a52","o":"#ef8a1d","am":"#eda44e","ab":"#a5652f","lv":"#ddd3ea","gl":"#bdb9c8","gv":"#857fa3","pu":"#8e62ad","pd":"#3f3355","tp":"#7d766a","gy":"#6d7076","n":"#3a4670","nb":"#2c4f9e","bp":"#cfe2f4","cs":"clear:#4a4d54","ca":"clear:#b5703c","cp":"clear:#4b3168","cr":"clear:#e05244","cb":"clear:#4f86cc","cv":"clear:#a35fd0"};
const HOUSING_N_2026={aq:"Aguamarina pálida",rx:"Raptor translúcida",raw:"PC ahumado claro","rd":"Granate","gd":"Verde oscuro","gm":"Verde hoja","gp":"Verde pálido","r":"Roja","ro":"Rosa viejo","rr":"Rojo teja","o":"Naranja","am":"Ámbar","ab":"Avellana","lv":"Lavanda","gl":"Gris lila","gv":"Gris violeta","pu":"Violeta","pd":"Morado oscuro","tp":"Gris topo","gy":"Gris","n":"Azul marino","nb":"Azul cobalto","bp":"Azul pálido","cs":"Ahumada transparente","ca":"Avellana transparente","cp":"Morada transparente","cr":"Roja transparente","cb":"Azul transparente","cv":"Violeta transparente"};
// Con difusor de serie según las fotos y fichas de cada tienda; el resto lleva la ventana abierta.
const DIFFUSER_SW=new Set(["HMX Summer Cyan","HMX White Meteor","HMX Quantum","HMX Grey","HMX Nono","HMX Iris","HMX Cinnamon",
  "HMX Meme","HMX Reze","HMX Rosa Centifolia","HMX Black Cat","HMX Cream Tea","HMX Moonlight Silent","HMX Blush Charm SP",
  "Keygeek Taro Cheese","Keygeek Celadon","Wingtree Pumpkin Silent HP"]);
// Tono descrito por la tienda o las reseñas: evita deducirlo del nombre ("White Meteor", "Icey Spring").
const SW_TONE=new Map();
function addSwitches(rows){
  for(const [brand,name,,,,,,,,,,,mats,tone,pack,response,page] of rows){
    const id=brand+" "+name;
    SWITCH_GUIDE.set(id,[response,0,page.startsWith("https:")?page:SHOP_2026+page,0,0]);
    SW_MAT.set(id,mats);
    if(tone)SW_TONE.set(id,[tone,pack])
  }
}
addSwitches(SW_2026);
// Materiales de switches que ya estaban, según las fichas de keeb-finder.com.
for(const [id,mats] of [
  ["HMX Ash",["nylon","nylon","pok"]],["HMX Macchiato V2",["nylon","nylon","pok"]],["HMX YG Macchiato",["nylon","nylon","pok"]],
  ["HMX Blossom",["nylon","nylon","pe"]],["HMX Sogurt V2",["nylon","nylon","ly"]],["HMX Retro C",["pc","nylon","pom"]],
  ["HMX Retro R",["pc","nylon","pom"]],["HMX Retro T",["nylon","nylon","pom"]],["HMX Dirty Pink",["nylon","nylon","pom"]],
  ["HMX Butter Silent Tactile",["nylon","nylon","pom"]],["HMX Lulu Silent",["pc","nylon","pom"]]
])if(!SW_MAT.has(id))SW_MAT.set(id,mats);

const STABS_2026={
  costar:{n:"Costar (de placa, con insertos)",c:"Costar",d:"Se enganchan a la placa con clips y llevan un inserto que se mete en la keycap; el alambre queda a la vista. Dan un tacto directo, sin la sensación blanda de los Cherry, pero suenan más metálicos y cuesta más poner y quitar las teclas grandes. Ej.: teclados Filco y placas compatibles con Costar."},
  top:{n:"Montaje superior (top clip-in)",c:"Superior",d:"Entran en el PCB desde arriba y se bloquean con una cuña o una pinza. Se cambian sin sacar el PCB ni desmontar el teclado, y quedan casi tan firmes como los atornillados. Ej.: TX AP Top Clip-in o Consi Studio V3."},
  low:{n:"De perfil bajo (Choc V2 y KS-33)",c:"Perfil bajo",d:"Más bajos que los Cherry, para teclados planos con switches Kailh Choc V2 o Gateron KS-33. Van a la placa y tienen menos recorrido, así que el golpe es corto y seco. No sirven en un teclado de altura normal. Ej.: Kailh Choc V2 o Gateron Low Profile."}
};
const STAB_EUR_2026={"costar":13.4,"top":16.1,"low":10.7};
const STAB_PROD_2026=[
  {"id":"costar_generic","n":"Juego Costar genérico","t":"costar","eur":13.4,"ex":0,"lube":false,"note":"Clips de placa, insertos para la keycap y alambres; se venden sueltos, unos 2,50 $ por tecla."},
  {"id":"tx_ap_top","n":"TX AP Top Clip-in","t":"top","eur":16.1,"ex":0,"lube":false,"note":"Se bloquean con una cuña desde arriba; tallo de POM con almohadilla de TPU; 4x2u + 6.25u + 7u, para PCB de 1,2 o 1,6 mm."},
  {"id":"consi_v3","n":"Consi Studio V3","t":"top","eur":16.7,"ex":0,"lube":true,"note":"Pinza que se expande con un tornillo desde arriba, sin tocar el PCB; 4x2u + 6.25u + 7u."},
  {"id":"kailh_choc_v2","n":"Kailh Choc V2","t":"low","eur":10.7,"ex":0,"lube":false,"note":"De placa para switches Choc V2; 1,99 $ por tecla, el precio es de cinco."},
  {"id":"gateron_low","n":"Gateron Low Profile Sky","t":"low","eur":10.8,"ex":0,"lube":false,"note":"De placa para switches KS-33, con alambres plateados; kit de 60 % (10 $)."},
  {"id":"knight_v4","n":"Swagkeys Knight V4 Screw-in","t":"screw","eur":16.1,"ex":0,"lube":false,"note":"Carcasa de PC, con un sonido algo más claro que los de nylon o POM; 4x2u + 6.25u + 7u."},
  {"id":"tx_ap_long","n":"TX AP Long Pole Screw-in","t":"screw","eur":19.4,"ex":0,"lube":false,"note":"Pensados para switches de recorrido corto (3,5 a 3,7 mm), para que la tecla grande toque fondo a la vez que el switch."},
  {"id":"staebies_v21","n":"Staebies V2.1 Screw-in","t":"screw","eur":23.7,"ex":0,"lube":false,"note":"Tolerancias muy ajustadas y poco bamboleo; gama alta."},
  {"id":"maiz_clip","n":"Unikeys × Maiz Clip-in","t":"clip","eur":12.9,"ex":0,"lube":false,"note":"Tallo de PC, carcasa de POM e inserto de TPU que amortigua el tope."},
  {"id":"neo_clip","n":"Neo Clip-in","t":"clip","eur":12.9,"ex":0,"lube":false,"note":"Los que montan muchos kits Neo y QK; entran a presión en el PCB (12 $)."},
  {"id":"fl_cmmk","n":"FL CMMK de placa","t":"plate","eur":11.8,"ex":0,"lube":false,"note":"Todo POM con alambres bañados en oro, para montar en placa."}
];
